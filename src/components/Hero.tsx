import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';
import { PORTFOLIO, type ViewId } from '../data/portfolio';
import { EASE_LUXURY, MagneticButton, StaggerGroup, StaggerItem } from './motion';

interface HeroProps {
  onNavigate: (view: ViewId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { identity, metrics } = PORTFOLIO;

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Top Ambient Radial Glow (lets canvas dot-matrix shine cleanly) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.14) 0%, rgba(16, 185, 129, 0.03) 45%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-3xl">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
            className="mb-7 inline-flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#10B981]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              {identity.statusText}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
              {identity.location}
            </span>
          </motion.div>

          {/* Masked Line-by-Line Headline */}
          <h1 className="mb-5 tracking-[-0.03em]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.06, ease: EASE_LUXURY }}
                className="block text-4xl font-semibold text-[#F4F4F5] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
              >
                {identity.name}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EASE_LUXURY }}
                className="font-serif-italic mt-1 block text-3xl font-normal text-[#A1A1AA] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                {identity.roleTitle}
              </motion.span>
            </span>
          </h1>

          {/* Concise Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_LUXURY }}
            className="mb-8 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {identity.shortBio} Built for deterministic reliability — from spatial PostGIS backends to uncertainty-calibrated vision pipelines.
          </motion.p>

          {/* Primary CTA & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE_LUXURY }}
            className="mb-12 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-200 hover:bg-[#34D399]"
            >
              <span>Explore Featured Systems</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={identity.github}
              target="_blank"
              rel="noreferrer"
              ariaLabel="GitHub Profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.08] bg-[#121215] px-5 py-3 text-sm font-medium text-[#F4F4F5] transition-colors duration-200 hover:border-white/25"
            >
              <GitHubIcon className="h-4 w-4 text-[#A1A1AA]" />
              <span>GitHub</span>
            </MagneticButton>

            <MagneticButton
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
              ariaLabel="LinkedIn Profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-[#121215] text-[#A1A1AA] transition-colors duration-200 hover:border-white/25 hover:text-[#F4F4F5]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={`mailto:${identity.email}`}
              ariaLabel="Send Email"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-[#121215] text-[#A1A1AA] transition-colors duration-200 hover:border-white/25 hover:text-[#F4F4F5]"
            >
              <Mail className="h-4 w-4" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Key Metrics Strip */}
        <StaggerGroup className="grid max-w-4xl grid-cols-2 gap-3.5 sm:grid-cols-4">
          {metrics.map((metric) => (
            <StaggerItem key={metric.label}>
              <div className="glass-card rounded-2xl p-4 sm:p-5">
                <div className="font-mono-code text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-[#A1A1AA]">{metric.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
