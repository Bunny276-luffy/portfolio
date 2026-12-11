import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface GridDot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface WaveRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

const DOT_SPACING = 12;
const DOT_TILE_OFFSET = 6; // Matches center of 12px x 12px CSS radial-gradient tile
const DOT_BASE_RADIUS = 0.85;
const DOT_MAX_GROW = 0.6; // 0.85px -> 1.45px peak radius
const CURSOR_RADIUS = 115;
const CURSOR_RADIUS_SQ = CURSOR_RADIUS * CURSOR_RADIUS;
const IDLE_STOP_MS = 300;
const SPRING_STIFFNESS = 0.15;
const DAMPING = 0.72;
const RIPPLE_SPEED = 9.0;
const RIPPLE_BAND = 64;
const MAX_RIPPLES = 4;
const TWO_PI = Math.PI * 2;
const ENERGY_THRESHOLD = 0.02;
const HUE_SECTORS = 16;
const ENERGY_LEVELS = 6;
const TOTAL_BUCKETS = HUE_SECTORS * ENERGY_LEVELS;

// Monochrome silver-white & cool platinum spectrum
const REST_RGB = [161, 161, 170] as const;
const REST_ALPHA = 0.14;
const MAX_ALPHA = 0.85;

const RADIANT_STOPS = [
  { pos: 0.0, rgb: [255, 255, 255] as const },   // Pure White #FFFFFF
  { pos: 0.42, rgb: [212, 212, 216] as const },  // Cool Platinum #D4D4D8
  { pos: 0.74, rgb: [161, 161, 170] as const },  // Silver #A1A1AA
  { pos: 1.0, rgb: [255, 255, 255] as const },   // Wrap to Pure White
];

function sampleSpectrum(phase: number): [number, number, number] {
  const t = ((phase % 1) + 1) % 1;
  for (let i = 0; i < RADIANT_STOPS.length - 1; i++) {
    const a = RADIANT_STOPS[i];
    const b = RADIANT_STOPS[i + 1];
    if (t >= a.pos && t <= b.pos) {
      const local = (t - a.pos) / (b.pos - a.pos);
      return [
        a.rgb[0] + (b.rgb[0] - a.rgb[0]) * local,
        a.rgb[1] + (b.rgb[1] - a.rgb[1]) * local,
        a.rgb[2] + (b.rgb[2] - a.rgb[2]) * local,
      ];
    }
  }
  return [255, 255, 255];
}

// Precompute quantized (hueSector x energyLevel) fill styles & radii for zero-GC batched rendering
const BUCKET_COLORS: string[] = [];
const BUCKET_RADII: number[] = [];
for (let h = 0; h < HUE_SECTORS; h++) {
  const [sr, sg, sb] = sampleSpectrum((h + 0.5) / HUE_SECTORS);
  for (let e = 0; e < ENERGY_LEVELS; e++) {
    const energy = ENERGY_THRESHOLD + ((e + 0.5) / ENERGY_LEVELS) * (1 - ENERGY_THRESHOLD);
    const colorMix = Math.pow(energy, 0.65);
    const r = Math.round(REST_RGB[0] + (sr - REST_RGB[0]) * colorMix);
    const g = Math.round(REST_RGB[1] + (sg - REST_RGB[1]) * colorMix);
    const bl = Math.round(REST_RGB[2] + (sb - REST_RGB[2]) * colorMix);
    const alpha = REST_ALPHA + energy * (MAX_ALPHA - REST_ALPHA);
    BUCKET_COLORS.push(`rgba(${r}, ${g}, ${bl}, ${alpha.toFixed(3)})`);
    BUCKET_RADII.push(DOT_BASE_RADIUS + energy * DOT_MAX_GROW);
  }
}

export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let cols = 0;
    let rows = 0;
    let dots: GridDot[] = [];
    let frameStamp = new Uint32Array(0);
    let frameId = 1;
    let settlingIndices: number[] = [];
    let nextSettlingIndices: number[] = [];
    const ripples: WaveRipple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      lastMoveAt: 0,
    };

    let rafId = 0;

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      cols = Math.ceil(width / DOT_SPACING) + 1;
      rows = Math.ceil(height / DOT_SPACING) + 1;

      const nextDots: GridDot[] = new Array(rows * cols);
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        const py = DOT_TILE_OFFSET + r * DOT_SPACING;
        for (let c = 0; c < cols; c++) {
          const px = DOT_TILE_OFFSET + c * DOT_SPACING;
          nextDots[idx++] = {
            baseX: px,
            baseY: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
          };
        }
      }
      dots = nextDots;
      frameStamp = new Uint32Array(dots.length);
      frameId = 1;
      settlingIndices = [];
      nextSettlingIndices = [];
    };

    buildGrid();

    const candidateIndices: number[] = [];
    const activeBuckets: GridDot[][] = Array.from({ length: TOTAL_BUCKETS }, () => []);

    const pushCandidate = (idx: number) => {
      if (frameStamp[idx] !== frameId) {
        frameStamp[idx] = frameId;
        candidateIndices.push(idx);
      }
    };

    const tick = (now: number) => {
      // Keep canvas completely transparent outside the active 115px cursor / ripple regions
      ctx.clearRect(0, 0, width, height);

      // Advance expanding click ripples
      for (let w = ripples.length - 1; w >= 0; w--) {
        const wave = ripples[w];
        wave.radius += RIPPLE_SPEED;
        wave.strength = Math.max(0, 1 - wave.radius / wave.maxRadius);
        if (wave.radius >= wave.maxRadius) {
          ripples.splice(w, 1);
        }
      }

      const hasPointer = pointer.active;
      const rippleCount = ripples.length;

      if (!hasPointer && rippleCount === 0 && settlingIndices.length === 0) {
        rafId = 0;
        return;
      }

      frameId++;
      if (frameId >= 0xfffffffe) {
        frameStamp.fill(0);
        frameId = 1;
      }

      candidateIndices.length = 0;

      // 1. Collect ONLY dots inside the 115px cursor bounding box
      if (hasPointer) {
        const c0 = Math.max(0, Math.floor((pointer.x - CURSOR_RADIUS - DOT_TILE_OFFSET) / DOT_SPACING));
        const c1 = Math.min(cols - 1, Math.ceil((pointer.x + CURSOR_RADIUS - DOT_TILE_OFFSET) / DOT_SPACING));
        const r0 = Math.max(0, Math.floor((pointer.y - CURSOR_RADIUS - DOT_TILE_OFFSET) / DOT_SPACING));
        const r1 = Math.min(rows - 1, Math.ceil((pointer.y + CURSOR_RADIUS - DOT_TILE_OFFSET) / DOT_SPACING));

        for (let r = r0; r <= r1; r++) {
          const rowBase = r * cols;
          for (let c = c0; c <= c1; c++) {
            pushCandidate(rowBase + c);
          }
        }
      }

      // 2. Collect ONLY dots along active click ripple rings
      for (let w = 0; w < rippleCount; w++) {
        const wave = ripples[w];
        const minR = Math.max(0, wave.radius - RIPPLE_BAND);
        const maxR = wave.radius + RIPPLE_BAND;
        const maxRSq = maxR * maxR;
        const minRSq = minR * minR;

        const r0 = Math.max(0, Math.floor((wave.y - maxR - DOT_TILE_OFFSET) / DOT_SPACING));
        const r1 = Math.min(rows - 1, Math.ceil((wave.y + maxR - DOT_TILE_OFFSET) / DOT_SPACING));

        for (let r = r0; r <= r1; r++) {
          const dy = DOT_TILE_OFFSET + r * DOT_SPACING - wave.y;
          const dySq = dy * dy;
          if (dySq > maxRSq) continue;

          const outerDx = Math.sqrt(maxRSq - dySq);
          const rowBase = r * cols;

          if (dySq >= minRSq) {
            const c0 = Math.max(0, Math.floor((wave.x - outerDx - DOT_TILE_OFFSET) / DOT_SPACING));
            const c1 = Math.min(cols - 1, Math.ceil((wave.x + outerDx - DOT_TILE_OFFSET) / DOT_SPACING));
            for (let c = c0; c <= c1; c++) {
              pushCandidate(rowBase + c);
            }
          } else {
            const innerDx = Math.sqrt(minRSq - dySq);
            const left0 = Math.max(0, Math.floor((wave.x - outerDx - DOT_TILE_OFFSET) / DOT_SPACING));
            const left1 = Math.min(cols - 1, Math.ceil((wave.x - innerDx - DOT_TILE_OFFSET) / DOT_SPACING));
            for (let c = left0; c <= left1; c++) {
              pushCandidate(rowBase + c);
            }
            const right0 = Math.max(0, Math.floor((wave.x + innerDx - DOT_TILE_OFFSET) / DOT_SPACING));
            const right1 = Math.min(cols - 1, Math.ceil((wave.x + outerDx - DOT_TILE_OFFSET) / DOT_SPACING));
            for (let c = right0; c <= right1; c++) {
              pushCandidate(rowBase + c);
            }
          }
        }
      }

      // 3. Collect previously disturbed dots still springing back to rest
      for (let s = 0; s < settlingIndices.length; s++) {
        pushCandidate(settlingIndices[s]);
      }

      nextSettlingIndices.length = 0;
      let anyMoved = false;

      // 4. Process ONLY active/settling dots inside the small bounding boxes
      for (let k = 0; k < candidateIndices.length; k++) {
        const idx = candidateIndices[k];
        const dot = dots[idx];
        let forceX = 0;
        let forceY = 0;
        let energy = 0;
        let huePhase = 0;
        let dominantEnergy = 0;

        if (hasPointer) {
          const dx = dot.baseX - pointer.x;
          const dy = dot.baseY - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < CURSOR_RADIUS_SQ) {
            if (distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / CURSOR_RADIUS;
              const eased = falloff * falloff;
              const repelMag = eased * 13;
              forceX += (dx / dist) * repelMag;
              forceY += (dy / dist) * repelMag;
              energy = falloff;
              dominantEnergy = falloff;
              const angleNorm = (Math.atan2(dy, dx) + Math.PI) / TWO_PI;
              huePhase = (angleNorm + (1 - falloff) * 0.42) % 1;
            } else {
              energy = 1;
              dominantEnergy = 1;
              huePhase = 0;
            }
          }
        }

        for (let w = 0; w < rippleCount; w++) {
          const wave = ripples[w];
          const minR = Math.max(0, wave.radius - RIPPLE_BAND);
          const maxR = wave.radius + RIPPLE_BAND;
          const dx = dot.baseX - wave.x;
          const dy = dot.baseY - wave.y;
          const distSq = dx * dx + dy * dy;

          if (distSq >= minR * minR && distSq <= maxR * maxR && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const delta = Math.abs(dist - wave.radius);
            const bandFalloff = 1 - delta / RIPPLE_BAND;
            const waveEnergy = Math.sin(bandFalloff * Math.PI * 0.5) * wave.strength;
            const push = waveEnergy * 13;
            forceX += (dx / dist) * push;
            forceY += (dy / dist) * push;
            const rippleGlow = waveEnergy * 0.94;
            if (rippleGlow > energy) {
              energy = rippleGlow;
            }
            if (rippleGlow > dominantEnergy) {
              dominantEnergy = rippleGlow;
              const angleNorm = (Math.atan2(dy, dx) + Math.PI) / TWO_PI;
              huePhase = (angleNorm + (dist / wave.maxRadius) * 0.65) % 1;
            }
          }
        }

        const targetX = dot.baseX + forceX;
        const targetY = dot.baseY + forceY;
        const dxTarget = targetX - dot.x;
        const dyTarget = targetY - dot.y;

        if (
          Math.abs(dxTarget) >= 0.03 ||
          Math.abs(dyTarget) >= 0.03 ||
          Math.abs(dot.vx) >= 0.03 ||
          Math.abs(dot.vy) >= 0.03
        ) {
          dot.vx = (dot.vx + dxTarget * SPRING_STIFFNESS) * DAMPING;
          dot.vy = (dot.vy + dyTarget * SPRING_STIFFNESS) * DAMPING;
          dot.x += dot.vx;
          dot.y += dot.vy;
          anyMoved = true;
        } else {
          dot.x = targetX;
          dot.y = targetY;
          dot.vx = 0;
          dot.vy = 0;
        }

        if (dot.x !== dot.baseX || dot.y !== dot.baseY) {
          nextSettlingIndices.push(idx);
        }

        if (energy > ENERGY_THRESHOLD) {
          const hueIdx = Math.min(HUE_SECTORS - 1, ((((huePhase % 1) + 1) % 1) * HUE_SECTORS) | 0);
          const normalized = (energy - ENERGY_THRESHOLD) / (1 - ENERGY_THRESHOLD);
          const energyIdx = Math.min(ENERGY_LEVELS - 1, (normalized * ENERGY_LEVELS) | 0);
          activeBuckets[hueIdx * ENERGY_LEVELS + energyIdx].push(dot);
        }
      }

      const tmp = settlingIndices;
      settlingIndices = nextSettlingIndices;
      nextSettlingIndices = tmp;

      // 5. Draw ONLY illuminated silver-white dots inside the 115px cursor / ripple region
      for (let b = 0; b < TOTAL_BUCKETS; b++) {
        const bucket = activeBuckets[b];
        if (bucket.length === 0) continue;

        const radius = BUCKET_RADII[b];
        ctx.fillStyle = BUCKET_COLORS[b];
        ctx.beginPath();
        for (let j = 0; j < bucket.length; j++) {
          const dot = bucket[j];
          ctx.moveTo(dot.x + radius, dot.y);
          ctx.arc(dot.x, dot.y, radius, 0, TWO_PI);
        }
        ctx.fill();
        bucket.length = 0;
      }

      // Stop RAF completely when cursor hasn't moved for 300ms and no ripple is active
      const cursorIdle = !hasPointer || now - pointer.lastMoveAt >= IDLE_STOP_MS;
      if (rippleCount > 0 || !cursorIdle || (anyMoved && settlingIndices.length > 0)) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMoveAt = performance.now();
      startLoop();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }
      const maxDim = Math.hypot(width, height) * 0.85;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: Math.max(380, maxDim),
        strength: 1,
      });
      startLoop();
    };

    const onResize = () => {
      buildGrid();
      if (pointer.active || ripples.length > 0) {
        startLoop();
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Pure GPU CSS radial-gradient micro-dot matrix (0% CPU) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          zIndex: -2,
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.14) 0.85px, transparent 0.85px)',
          backgroundSize: '12px 12px',
        }}
      />

      {/* Transparent Canvas: renders ONLY the 115px disturbed silver-white dots */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0"
          style={{ zIndex: -1 }}
        />
      )}
    </>
  );
}
