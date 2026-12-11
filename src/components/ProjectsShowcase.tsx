import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PORTFOLIO, type ProjectItem } from '../data/portfolio';
import { Reveal, StaggerGroup, StaggerItem } from './motion';
import { ProjectModal } from './ProjectModal';
import { ProjectSchematic } from './ProjectSchematics';

export function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const featured = PORTFOLIO.projects.filter((p) => p.tier === 'featured');
  const additional = PORTFOLIO.projects.filter((p) => p.tier === 'additional');

  return (
    <section id="projects" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#D4D4D8]">
            Projects Showcase
          </span>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl">
            Featured <span className="text-[#9CA3AF]">systems &amp; builds.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
            Click any system card to inspect full architecture, verification notes, and source links.
          </p>
        </Reveal>

        {/* Tier 1: Featured Systems */}
        <StaggerGroup className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((project) => {
            const isHovered = hoveredId === project.id;
            return (
              <StaggerItem key={project.id}>
                <article
                  onClick={() => setSelectedProject(project)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                  onFocus={() => setHoveredId(project.id)}
                  onBlur={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${project.title} architecture details`}
                  className="glass-card-editorial group flex h-full cursor-pointer flex-col justify-between rounded-3xl p-4 text-left focus:outline-none focus:ring-2 focus:ring-white/40"
                >
                  <div>
                    {/* 16:9 Editorial Product UI Preview */}
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { y: isHovered ? -4 : 0, scale: isHovered ? 1.015 : 1 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="mb-4 aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10] shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors duration-300 group-hover:border-white/[0.16]"
                    >
                      <ProjectSchematic kind={project.visualKind} isHovered={isHovered} />
                    </motion.div>

                    <div className="px-1">
                      <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                        {project.category}
                      </span>
                      <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-tight text-[#F4F4F5]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-white/[0.08] px-1 pt-3">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.09] bg-[#050505] px-2.5 py-0.5 font-mono-code text-[10px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E4E4E7] transition-colors group-hover:text-white">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View More</span>
                      </span>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
                      >
                        <span>Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Tier 2: Additional Builds */}
        <Reveal className="mb-5">
          <h3 className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
            Additional Builds
          </h3>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {additional.map((project) => (
            <StaggerItem key={project.id}>
              <article
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} details`}
                className="glass-card-editorial group flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-left focus:outline-none focus:ring-2 focus:ring-white/40"
              >
                <div>
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    {project.category}
                  </span>
                  <h4 className="mt-1.5 text-[15px] font-semibold tracking-tight text-[#F4F4F5]">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{project.summary}</p>
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-3">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.09] bg-[#050505] px-2.5 py-0.5 font-mono-code text-[10px] text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-[#E4E4E7] group-hover:text-white">
                      View More
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#F4F4F5]"
                    >
                      <span>{project.linkLabel === 'View Repository' ? 'Code' : 'Profile'}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
