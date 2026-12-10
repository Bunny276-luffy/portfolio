import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ShieldCheck, Layers, Cpu } from 'lucide-react';
import { type ProjectItem } from '../data/portfolio';
import { EASE_LUXURY, MagneticButton } from './motion';
import { GitHubIcon } from './icons/BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_LUXURY }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_LUXURY }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <span className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[#10B981]">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-[#09090B] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F4F4F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <h4 className="mb-1.5 flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.14em] text-[#F4F4F5]">
                  <Layers className="h-3.5 w-3.5 text-[#10B981]" />
                  <span>Overview</span>
                </h4>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{project.summary}</p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#09090B]/70 p-4 sm:p-5">
                <h4 className="mb-1.5 flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.14em] text-[#F4F4F5]">
                  <Cpu className="h-3.5 w-3.5 text-[#10B981]" />
                  <span>System Architecture</span>
                </h4>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{project.architecture}</p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#09090B]/70 p-4 sm:p-5">
                <h4 className="mb-1.5 flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.14em] text-[#F4F4F5]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                  <span>Verification &amp; Testing</span>
                </h4>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">{project.verification}</p>
              </div>

              <div>
                <span className="mb-2.5 block font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                  Key Capabilities &amp; Stack
                </span>
                <div className="mb-3 flex flex-wrap gap-2">
                  {project.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#10B981]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-[#09090B] px-3 py-1 font-mono-code text-[11px] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <span className="text-xs text-[#A1A1AA]">
                Source code &amp; engineering documentation
              </span>
              <MagneticButton
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F4F4F5] px-5 py-2.5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#10B981]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{project.linkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
