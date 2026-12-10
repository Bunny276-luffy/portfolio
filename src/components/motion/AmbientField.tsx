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

const DOT_SPACING = 22;
const DOT_BASE_RADIUS = 1.5;
const CURSOR_RADIUS = 175;
const CURSOR_RADIUS_SQ = CURSOR_RADIUS * CURSOR_RADIUS;
const SPRING_STIFFNESS = 0.09;
const DAMPING = 0.77;
const RIPPLE_SPEED = 8.5;
const RIPPLE_BAND = 72;
const MAX_RIPPLES = 5;

// Colors: Muted Slate #3F3F46 -> Emerald #10B981
const SLATE_RGB = [63, 63, 70] as const;
const EMERALD_RGB = [16, 185, 129] as const;

export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots: GridDot[] = [];
    const ripples: WaveRipple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / DOT_SPACING) + 1;
      const rows = Math.ceil(height / DOT_SPACING) + 1;
      const offsetX = ((width - (cols - 1) * DOT_SPACING) * 0.5) | 0;
      const offsetY = ((height - (rows - 1) * DOT_SPACING) * 0.5) | 0;

      const nextDots: GridDot[] = [];
      for (let r = 0; r < rows; r++) {
        const py = offsetY + r * DOT_SPACING;
        for (let c = 0; c < cols; c++) {
          const px = offsetX + c * DOT_SPACING;
          nextDots.push({
            baseX: px,
            baseY: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
          });
        }
      }
      dots = nextDots;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(63, 63, 70, 0.45)';
      ctx.beginPath();
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        ctx.moveTo(dot.baseX + DOT_BASE_RADIUS, dot.baseY);
        ctx.arc(dot.baseX, dot.baseY, DOT_BASE_RADIUS, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    buildGrid();

    if (prefersReducedMotion) {
      drawStatic();
      const onResizeStatic = () => {
        buildGrid();
        drawStatic();
      };
      window.addEventListener('resize', onResizeStatic, { passive: true });
      return () => {
        window.removeEventListener('resize', onResizeStatic);
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }
      const maxDim = Math.hypot(width, height) * 0.88;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: Math.max(460, maxDim),
        strength: 1,
      });
    };

    window.addEventListener('resize', buildGrid, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Advance expanding click wave ripples
      for (let w = ripples.length - 1; w >= 0; w--) {
        const wave = ripples[w];
        wave.radius += RIPPLE_SPEED;
        wave.strength = Math.max(0, 1 - wave.radius / wave.maxRadius);
        if (wave.radius >= wave.maxRadius) {
          ripples.splice(w, 1);
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let forceX = 0;
        let forceY = 0;
        let energy = 0;

        // 1. Magnetic cursor repel within 175px
        if (pointer.active) {
          const dx = dot.baseX - pointer.x;
          const dy = dot.baseY - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < CURSOR_RADIUS_SQ && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / CURSOR_RADIUS;
            const eased = falloff * falloff;
            const repelMag = eased * 24;
            forceX += (dx / dist) * repelMag;
            forceY += (dy / dist) * repelMag;
            energy = Math.max(energy, falloff);
          }
        }

        // 2. Click-triggered expanding 2D wave ripples
        for (let w = 0; w < ripples.length; w++) {
          const wave = ripples[w];
          const dx = dot.baseX - wave.x;
          const dy = dot.baseY - wave.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const delta = Math.abs(dist - wave.radius);

          if (delta < RIPPLE_BAND && dist > 0.001) {
            const bandFalloff = 1 - delta / RIPPLE_BAND;
            const waveEnergy = Math.sin(bandFalloff * Math.PI * 0.5) * wave.strength;
            const push = waveEnergy * 18;
            forceX += (dx / dist) * push;
            forceY += (dy / dist) * push;
            energy = Math.max(energy, waveEnergy * 0.96);
          }
        }

        // Spring physics back to rest position + disturbance target
        const targetX = dot.baseX + forceX;
        const targetY = dot.baseY + forceY;
        dot.vx = (dot.vx + (targetX - dot.x) * SPRING_STIFFNESS) * DAMPING;
        dot.vy = (dot.vy + (targetY - dot.y) * SPRING_STIFFNESS) * DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;

        // Visual blend: muted slate (#3F3F46) -> bright glowing emerald (#10B981)
        const radius = DOT_BASE_RADIUS + energy * 1.45;
        const alpha = 0.44 + energy * 0.51; // settles at 0.44, peaks at 0.95

        if (energy > 0.02) {
          const r = Math.round(SLATE_RGB[0] + (EMERALD_RGB[0] - SLATE_RGB[0]) * energy);
          const g = Math.round(SLATE_RGB[1] + (EMERALD_RGB[1] - SLATE_RGB[1]) * energy);
          const b = Math.round(SLATE_RGB[2] + (EMERALD_RGB[2] - SLATE_RGB[2]) * energy);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = 'rgba(63, 63, 70, 0.42)';
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: -1 }}
    />
  );
}
