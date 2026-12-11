import { Check, FileText, GitMerge, MapPin } from 'lucide-react';
import { type ProjectItem } from '../data/portfolio';

interface ProjectSchematicProps {
  kind: ProjectItem['visualKind'];
  isHovered: boolean;
}

export function ProjectSchematic({ kind, isHovered }: ProjectSchematicProps) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0D0D10] p-3 text-left select-none">
      {kind === 'geofence' && (
        <>
          {/* Top Header */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] text-[#A1A1AA]">
              <MapPin className="h-3 w-3 text-[#71717A]" />
              <span>Civic Triage</span>
            </span>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-code text-[9px] text-[#E4E4E7]">
              Verified • Ward 14
            </span>
          </div>

          {/* Triage Rows */}
          <div
            className={`my-1.5 overflow-hidden rounded-xl border bg-[#121216]/90 transition-colors duration-300 ${
              isHovered ? 'border-white/[0.14]' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-2.5 py-2">
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium text-[#F4F4F5]">
                  Stormwater Drain Overflow
                </div>
                <div className="mt-0.5 font-mono-code text-[9px] text-[#71717A]">
                  17.385°N, 78.486°E · EXIF OK
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono-code text-[9px] text-[#D4D4D8]">
                3 reports linked
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
              <span className="font-mono-code text-[9px] text-[#71717A]">
                Spatial cluster lock
              </span>
              <span className="font-mono-code text-[9px] font-medium text-[#A1A1AA]">
                18.4m radius
              </span>
            </div>
          </div>

          {/* Footer Meta */}
          <div className="flex items-center justify-between font-mono-code text-[9px] text-[#71717A]">
            <span>PostGIS ST_DWithin</span>
            <span className="text-[#A1A1AA]">SHA-256 Dedupe</span>
          </div>
        </>
      )}

      {kind === 'dispatch' && (
        <>
          {/* Top Header */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
              <span>Dispatch Queue</span>
            </span>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-code text-[9px] text-[#A1A1AA]">
              Live · 14ms RTT
            </span>
          </div>

          {/* Dispatch Rows */}
          <div
            className={`my-1.5 overflow-hidden rounded-xl border bg-[#121216]/90 transition-colors duration-300 ${
              isHovered ? 'border-white/[0.14]' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-2.5 py-2">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="font-mono-code text-[10px] font-medium text-[#F4F4F5]">
                  Incident #1042
                </span>
              </div>
              <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono-code text-[9px] text-[#E4E4E7]">
                Unit Assigned
              </span>
              <span className="font-mono-code text-[10px] text-[#D4D4D8]">ETA 04m 12s</span>
            </div>

            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[#71717A]">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#52525B]" />
                <span className="font-mono-code text-[10px]">Incident #1041</span>
              </div>
              <span className="font-mono-code text-[9px]">En Route</span>
              <span className="font-mono-code text-[9px]">ETA 09m 30s</span>
            </div>
          </div>

          {/* Footer Meta */}
          <div className="flex items-center justify-between font-mono-code text-[9px] text-[#71717A]">
            <span>Socket.io · Unit-07</span>
            <span className="text-[#A1A1AA]">Bed #04 Locked</span>
          </div>
        </>
      )}

      {kind === 'ocr' && (
        <>
          {/* Top Header */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] text-[#A1A1AA]">
              <FileText className="h-3 w-3 text-[#71717A]" />
              <span>grant_receipt_402.pdf</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-code text-[9px] text-[#E4E4E7]">
              <Check className="h-2.5 w-2.5 text-white" />
              <span>Hash Unique</span>
            </span>
          </div>

          {/* Audit Table Preview */}
          <div
            className={`my-1.5 overflow-hidden rounded-xl border bg-[#121216]/90 transition-colors duration-300 ${
              isHovered ? 'border-white/[0.14]' : 'border-white/[0.08]'
            }`}
          >
            <div className="grid grid-cols-12 border-b border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono-code text-[8px] uppercase tracking-wider text-[#71717A]">
              <span className="col-span-4">Field</span>
              <span className="col-span-4">Extracted</span>
              <span className="col-span-4 text-right">Audit</span>
            </div>

            <div className="grid grid-cols-12 items-center border-b border-white/[0.08] px-2.5 py-1.5">
              <span className="col-span-4 font-mono-code text-[9px] text-[#A1A1AA]">Invoice</span>
              <span className="col-span-4 truncate text-[10px] font-medium text-[#F4F4F5]">
                ₹42,800
              </span>
              <span className="col-span-4 text-right font-mono-code text-[9px] text-[#D4D4D8]">
                OCR Match: 99.1%
              </span>
            </div>

            <div className="grid grid-cols-12 items-center px-2.5 py-1.5">
              <span className="col-span-4 font-mono-code text-[9px] text-[#71717A]">pHash 64b</span>
              <span className="col-span-4 truncate font-mono-code text-[9px] text-[#A1A1AA]">
                0x9a4f…c12
              </span>
              <span className="col-span-4 inline-flex items-center justify-end gap-1 font-mono-code text-[9px] text-[#A1A1AA]">
                <GitMerge className="h-2.5 w-2.5 text-[#71717A]" />
                <span>No Duplicate</span>
              </span>
            </div>
          </div>

          {/* Footer Meta */}
          <div className="flex items-center justify-between font-mono-code text-[9px] text-[#71717A]">
            <span>OpenCV + Tesseract</span>
            <span className="text-[#A1A1AA]">Verified Grant</span>
          </div>
        </>
      )}
    </div>
  );
}
