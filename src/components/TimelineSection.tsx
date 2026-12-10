import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, ChevronDown, Award } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { EASE_LUXURY, Reveal, StaggerGroup, StaggerItem } from './motion';

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const toggleEntry = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="timeline" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#10B981]">
            Experience &amp; Education
          </span>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Production work &amp; <span className="font-serif-italic font-normal text-[#A1A1AA]">academic timeline.</span>
          </h2>
        </Reveal>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* 2D Animated SVG Vertical Scroll Progress Line */}
          <svg
            className="pointer-events-none absolute left-[11px] top-2 h-[calc(100%-16px)] w-6 sm:left-[19px]"
            viewBox="0 0 24 1000"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="1000"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <motion.line
              x1="12"
              y1="0"
              x2="12"
              y2="1000"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={prefersReducedMotion ? 1 : undefined}
              style={prefersReducedMotion ? undefined : { pathLength: lineProgress }}
            />
          </svg>

          <div className="space-y-6">
            {PORTFOLIO.timeline.map((entry, idx) => {
              const isExpanded = !!expandedIds[entry.id];
              const isExperience = entry.kind === 'experience';

              return (
                <Reveal key={entry.id} delay={idx * 0.04} className="relative">
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-12 ${
                      isExperience
                        ? 'border-[#10B981]/50 bg-[#09090B] text-[#10B981]'
                        : 'border-white/20 bg-[#09090B] text-[#A1A1AA]'
                    }`}
                  >
                    {isExperience ? (
                      <Briefcase className="h-3 w-3" />
                    ) : (
                      <GraduationCap className="h-3 w-3" />
                    )}
                  </span>

                  <article className="glass-card-hover rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-semibold text-[#F4F4F5]">{entry.title}</h3>
                          <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono-code text-[10px] text-[#10B981]">
                            {entry.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#A1A1AA]">{entry.organization}</p>
                      </div>

                      <span className="font-mono-code text-xs text-[#A1A1AA]">{entry.period}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{entry.summary}</p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-[#09090B]/75 px-2.5 py-0.5 font-mono-code text-[11px] text-[#A1A1AA]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleEntry(entry.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#09090B] px-3.5 py-1.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#10B981]/45 hover:text-[#10B981]"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.22, ease: EASE_LUXURY }}
                          className="inline-flex"
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </motion.span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.24, ease: EASE_LUXURY }}
                          className="mt-4 border-t border-white/[0.08] pt-4"
                        >
                          <ul className="space-y-2">
                            {entry.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA]"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#10B981]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Credentials Strip */}
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PORTFOLIO.credentials.map((cred) => (
            <StaggerItem key={cred.title}>
              <div className="glass-card flex h-full items-start gap-3 rounded-2xl p-5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <div>
                  <h4 className="text-sm font-semibold text-[#F4F4F5]">{cred.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{cred.detail}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
