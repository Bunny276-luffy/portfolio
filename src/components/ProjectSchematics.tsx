import { motion, useReducedMotion } from 'framer-motion';
import { type ProjectItem } from '../data/portfolio';
import { EASE_LUXURY } from './motion';

interface ProjectSchematicProps {
  kind: ProjectItem['visualKind'];
  isHovered: boolean;
}

const WAVEFORM_BARS = [
  { id: 'b1', base: 0.35, active: 0.68, delay: 0 },
  { id: 'b2', base: 0.55, active: 0.92, delay: 0.06 },
  { id: 'b3', base: 0.28, active: 0.58, delay: 0.12 },
  { id: 'b4', base: 0.72, active: 0.98, delay: 0.18 },
  { id: 'b5', base: 0.44, active: 0.78, delay: 0.24 },
  { id: 'b6', base: 0.62, active: 0.88, delay: 0.3 },
  { id: 'b7', base: 0.38, active: 0.74, delay: 0.36 },
  { id: 'b8', base: 0.80, active: 0.95, delay: 0.42 },
  { id: 'b9', base: 0.48, active: 0.66, delay: 0.48 },
  { id: 'b10', base: 0.32, active: 0.82, delay: 0.54 },
];

const PHASH_BITS = [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0];

export function ProjectSchematic({ kind, isHovered }: ProjectSchematicProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const active = isHovered && !prefersReducedMotion;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09090B] p-3 text-left select-none">
      {/* Crisp Architectural Grid Backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`ui-grid-${kind}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="rgba(255,255,255,0.045)" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ui-grid-${kind})`} />
      </svg>

      {kind === 'geofence' && (
        <>
          {/* Top Geospatial HUD Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/[0.08] bg-[#121215]/90 px-2 py-0.5 font-mono-code text-[9px] tracking-wider text-[#A1A1AA]">
              17.385°N · 78.486°E
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-2 py-0.5 font-mono-code text-[9px] font-semibold tracking-wider text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              98.4% VERIFIED
            </span>
          </div>

          {/* Center Multi-Layered Geospatial Telemetry Canvas */}
          <div className="relative z-10 my-1.5 grid flex-1 grid-cols-12 gap-2">
            {/* Radar / Cluster Map Frame */}
            <div className="relative col-span-7 overflow-hidden rounded-xl border border-white/[0.08] bg-[#121215]/80">
              <svg className="h-full w-full" viewBox="0 0 180 100" fill="none" aria-hidden="true">
                {/* 100m & 50m Haversine Rings */}
                <circle
                  cx="82"
                  cy="52"
                  r="40"
                  stroke="#10B981"
                  strokeOpacity="0.22"
                  strokeDasharray="3 3"
                />
                <circle cx="82" cy="52" r="24" stroke="#10B981" strokeOpacity="0.48" />
                {/* Cluster polygon linking duplicate citizen pings */}
                <polygon
                  points="82,52 60,39 102,67"
                  fill="rgba(16, 185, 129, 0.08)"
                  stroke="#10B981"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />
                <circle cx="60" cy="39" r="2.5" fill="#F4F4F5" fillOpacity="0.8" />
                <circle cx="102" cy="67" r="2.5" fill="#F4F4F5" fillOpacity="0.8" />
                <circle cx="122" cy="36" r="2" fill="#A1A1AA" fillOpacity="0.6" />
              </svg>

              {/* Pulsing Incident Pin */}
              <div className="pointer-events-none absolute left-[45.5%] top-[52%] -translate-x-1/2 -translate-y-1/2">
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{
                      scale: active ? [1, 2.2, 1] : [1, 1.7, 1],
                      opacity: [0.65, 0, 0.65],
                    }}
                    transition={{ duration: active ? 1.3 : 2.2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute -inset-2 rounded-full border border-[#10B981]"
                  />
                )}
                <span className="relative block h-2.5 w-2.5 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
              </div>

              {/* Bounding-Box Corner Brackets + Hover Scan Sweep */}
              <motion.div
                animate={{ scale: active ? 0.96 : 1, opacity: active ? 1 : 0.65 }}
                transition={{ duration: 0.35, ease: EASE_LUXURY }}
                className="pointer-events-none absolute inset-3"
              >
                <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-[#10B981]" />
                <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-[#10B981]" />
                <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-[#10B981]" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-[#10B981]" />
              </motion.div>

              {!prefersReducedMotion && (
                <motion.div
                  animate={{ y: active ? [0, 82, 0] : [12, 68, 12], opacity: active ? 0.85 : 0.3 }}
                  transition={{
                    duration: active ? 1.8 : 3.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-x-3 top-2 h-[1.5px] bg-[#10B981] shadow-[0_0_8px_#10B981]"
                />
              )}
            </div>

            {/* Right Telemetry Verification Readout Stack */}
            <div className="col-span-5 flex flex-col justify-between gap-1.5">
              <div className="rounded-lg border border-white/[0.08] bg-[#121215]/90 px-2.5 py-1.5">
                <div className="font-mono-code text-[8px] uppercase text-[#A1A1AA]">Geofence</div>
                <div className="mt-0.5 font-mono-code text-[10px] font-semibold text-[#F4F4F5]">
                  18.4m / 100m
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-[#121215]/90 px-2.5 py-1.5">
                <div className="font-mono-code text-[8px] uppercase text-[#A1A1AA]">EXIF Audit</div>
                <div className="mt-0.5 font-mono-code text-[10px] font-semibold text-[#10B981]">
                  SHA-256 OK
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-[#121215]/90 px-2.5 py-1.5">
                <div className="font-mono-code text-[8px] uppercase text-[#A1A1AA]">Dedupe</div>
                <div className="mt-0.5 font-mono-code text-[10px] font-semibold text-[#F4F4F5]">
                  3 → 1 MERGED
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Live Status Ticker */}
          <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#121215]/90 px-2.5 py-1 font-mono-code text-[9px] text-[#A1A1AA]">
            <span className="truncate">STATUS: WARD-12 QUEUE LOCKED</span>
            <span className="text-[#10B981]">50m CLUSTER</span>
          </div>
        </>
      )}

      {kind === 'dispatch' && (
        <>
          {/* Top Socket.io HUD Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/[0.08] bg-[#121215]/90 px-2 py-0.5 font-mono-code text-[9px] tracking-wider text-[#A1A1AA]">
              SOCKET.IO MESH
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#06B6D4]/35 bg-[#06B6D4]/12 px-2 py-0.5 font-mono-code text-[9px] font-semibold tracking-wider text-[#06B6D4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
              14ms RTT · LIVE
            </span>
          </div>

          {/* Center Node Topology + Latency Waveform Stage */}
          <div className="relative z-10 my-1.5 flex flex-1 flex-col justify-between gap-2">
            {/* Multi-Node Dispatch Route */}
            <div className="relative flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#121215]/85 px-3 py-2.5">
              <div className="z-10 flex flex-col items-center">
                <span className="h-2.5 w-2.5 rounded-full border border-[#06B6D4] bg-[#06B6D4]/30" />
                <span className="mt-1 font-mono-code text-[8px] text-[#F4F4F5]">SOS PING</span>
              </div>

              <div className="relative mx-2 h-[2px] flex-1 overflow-hidden bg-white/[0.10]">
                <motion.div
                  animate={active ? { x: ['-30%', '130%'] } : { x: ['-20%', '120%'] }}
                  transition={{
                    duration: active ? 1.1 : 2.4,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="h-full w-10 bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]"
                />
              </div>

              <div className="z-10 flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-[#06B6D4] shadow-[0_0_10px_rgba(6,182,212,0.7)]" />
                <span className="mt-1 font-mono-code text-[8px] text-[#06B6D4]">UNIT-07</span>
              </div>

              <div className="relative mx-2 h-[2px] flex-1 overflow-hidden bg-white/[0.10]">
                <motion.div
                  animate={active ? { x: ['-30%', '130%'] } : { x: ['-20%', '120%'] }}
                  transition={{
                    duration: active ? 1.1 : 2.4,
                    delay: 0.35,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="h-full w-10 bg-[#10B981] shadow-[0_0_8px_#10B981]"
                />
              </div>

              <div className="z-10 flex flex-col items-center">
                <span className="h-2.5 w-2.5 rounded-full border border-[#10B981] bg-[#10B981]/30" />
                <span className="mt-1 font-mono-code text-[8px] text-[#F4F4F5]">BED #04</span>
              </div>
            </div>

            {/* Latency Waveform Bars + Telemetry Readout */}
            <div className="grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-8 flex items-end justify-between gap-1 rounded-xl border border-white/[0.08] bg-[#121215]/85 px-2.5 py-2">
                {WAVEFORM_BARS.map((bar) => (
                  <motion.span
                    key={bar.id}
                    animate={
                      prefersReducedMotion
                        ? { scaleY: bar.base }
                        : active
                          ? { scaleY: [bar.base, bar.active, bar.base * 0.85, bar.active] }
                          : { scaleY: bar.base }
                    }
                    transition={{
                      duration: 0.9,
                      delay: bar.delay,
                      repeat: active ? Infinity : 0,
                      ease: EASE_LUXURY,
                    }}
                    style={{ originY: 1 }}
                    className="h-9 w-1.5 rounded-full bg-gradient-to-t from-[#06B6D4]/40 to-[#06B6D4]"
                  />
                ))}
              </div>

              <div className="col-span-4 flex flex-col justify-center rounded-xl border border-white/[0.08] bg-[#121215]/90 px-2.5 py-1.5">
                <span className="font-mono-code text-[8px] uppercase text-[#A1A1AA]">ETA Lock</span>
                <span className="mt-0.5 font-mono-code text-xs font-semibold text-[#F4F4F5]">
                  04m 12s
                </span>
                <span className="mt-0.5 font-mono-code text-[8px] text-[#10B981]">TX COMMIT</span>
              </div>
            </div>
          </div>

          {/* Bottom Dispatch Status Ticker */}
          <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#121215]/90 px-2.5 py-1 font-mono-code text-[9px] text-[#A1A1AA]">
            <span className="truncate">STREAM: CITIZEN ↔ UNIT-07 ↔ ER</span>
            <span className="text-[#06B6D4]">ACID LOCK</span>
          </div>
        </>
      )}

      {kind === 'ocr' && (
        <>
          {/* Top OCR Pipeline HUD Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/[0.08] bg-[#121215]/90 px-2 py-0.5 font-mono-code text-[9px] tracking-wider text-[#A1A1AA]">
              OCR + PHASH LEDGER
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-2 py-0.5 font-mono-code text-[9px] font-semibold tracking-wider text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              99.1% EXTRACTED
            </span>
          </div>

          {/* Split Document Segmentation Mask & Perceptual Hash Matrix */}
          <div className="relative z-10 my-1.5 grid flex-1 grid-cols-12 gap-2">
            {/* Document Frame with Neural Segmentation Masks */}
            <div className="relative col-span-7 overflow-hidden rounded-xl border border-white/[0.08] bg-[#121215]/85 p-2.5">
              <div className="space-y-1.5">
                <div
                  className={`flex items-center justify-between rounded border px-1.5 py-1 transition-colors duration-300 ${
                    active
                      ? 'border-[#10B981]/75 bg-[#10B981]/15'
                      : 'border-[#10B981]/30 bg-[#10B981]/[0.06]'
                  }`}
                >
                  <span className="font-mono-code text-[8px] text-[#10B981]">VENDOR_ID</span>
                  <span className="h-1.5 w-12 rounded-full bg-white/30" />
                </div>

                <div
                  className={`flex items-center justify-between rounded border px-1.5 py-1 transition-colors duration-300 ${
                    active
                      ? 'border-[#06B6D4]/75 bg-[#06B6D4]/12'
                      : 'border-white/[0.12] bg-white/[0.03]'
                  }`}
                >
                  <span className="font-mono-code text-[8px] text-[#06B6D4]">LINE_ITEM</span>
                  <span className="h-1.5 w-14 rounded-full bg-white/25" />
                </div>

                <div
                  className={`flex items-center justify-between rounded border px-1.5 py-1 transition-colors duration-300 ${
                    active
                      ? 'border-[#10B981]/85 bg-[#10B981]/[0.18]'
                      : 'border-[#10B981]/30 bg-[#10B981]/[0.07]'
                  }`}
                >
                  <span className="font-mono-code text-[8px] text-[#F4F4F5]">TOTAL</span>
                  <span className="font-mono-code text-[8px] font-semibold text-[#10B981]">
                    ₹42,800
                  </span>
                </div>
              </div>

              {/* Vertical OCR Laser Scan Sweep */}
              {!prefersReducedMotion && (
                <motion.div
                  animate={{ y: active ? [0, 74, 0] : [6, 62, 6], opacity: active ? 0.95 : 0.35 }}
                  transition={{
                    duration: active ? 1.5 : 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-x-1.5 top-2 h-[1.5px] bg-[#10B981] shadow-[0_0_8px_#10B981]"
                />
              )}
            </div>

            {/* Perceptual Hash 4x4 Matrix */}
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121215]/90 p-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[8px] uppercase text-[#A1A1AA]">pHash 64b</span>
                <span className="font-mono-code text-[8px] text-[#10B981]">0.02</span>
              </div>

              <div className="my-1 grid grid-cols-4 gap-1">
                {PHASH_BITS.map((bit, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      opacity: active ? (bit ? 1 : 0.28) : bit ? 0.72 : 0.16,
                      scale: active && bit ? 1.08 : 1,
                    }}
                    transition={{ duration: 0.25, delay: idx * 0.015 }}
                    className={`h-2.5 rounded-[2px] ${
                      bit ? 'bg-[#10B981]' : 'bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <div className="font-mono-code text-[8px] text-[#F4F4F5]">UNIQUE GRANT</div>
            </div>
          </div>

          {/* Bottom OCR Audit Status Ticker */}
          <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#121215]/90 px-2.5 py-1 font-mono-code text-[9px] text-[#A1A1AA]">
            <span className="truncate">PIPELINE: OPENCV → TESSERACT</span>
            <span className="text-[#10B981]">NO DUPLICATE</span>
          </div>
        </>
      )}
    </div>
  );
}
