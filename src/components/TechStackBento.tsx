import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpDown,
  BookOpen,
  Box,
  Braces,
  Brain,
  Code2,
  Cpu,
  Database,
  FileText,
  HardDrive,
  Layers,
  MapPin,
  Palette,
  Radio,
  Scan,
  Server,
  Sparkles,
  Terminal,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { EASE_LUXURY, Reveal, StaggerGroup, StaggerItem } from './motion';

const ICON_MAP: Record<string, LucideIcon> = {
  code: Code2,
  terminal: Terminal,
  cpu: Cpu,
  braces: Braces,
  database: Database,
  brain: Brain,
  activity: Activity,
  scan: Scan,
  fileText: FileText,
  sparkles: Sparkles,
  layers: Layers,
  palette: Palette,
  wind: Wind,
  arrowUpDown: ArrowUpDown,
  radio: Radio,
  server: Server,
  zap: Zap,
  mapPin: MapPin,
  hardDrive: HardDrive,
  box: Box,
};

export function TechStackBento() {
  return (
    <section id="stack" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#D4D4D8]">
            Technical Stack
          </span>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl">
            Tools, systems &amp; <span className="text-[#9CA3AF]">CS foundations.</span>
          </h2>
        </Reveal>

        {/* Bento Grid */}
        <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {PORTFOLIO.skillGroups.map((group) => {
            const colClass =
              group.id === 'languages' || group.id === 'aiml' ? 'md:col-span-3' : 'md:col-span-3';
            return (
              <StaggerItem key={group.id} className={colClass}>
                <div className="glass-card-hover h-full rounded-3xl p-6 sm:p-7">
                  <div className="mb-5 flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#F4F4F5]">{group.title}</h3>
                      <p className="mt-0.5 text-xs text-[#A1A1AA]">{group.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => {
                      const Icon = ICON_MAP[skill.iconKey] ?? Code2;
                      return (
                        <motion.div
                          key={skill.name}
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2, ease: EASE_LUXURY }}
                          className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#050505] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:border-white/25"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#A1A1AA] transition-colors duration-200 group-hover:text-white" />
                          <span>{skill.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Core Computer Science Coursework */}
        <Reveal delay={0.1} className="mt-5">
          <div className="glass-card-hover rounded-3xl p-6 sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#E4E4E7]" />
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                Core Computer Science Coursework
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-white/[0.09] bg-[#050505] px-3.5 py-1.5 text-xs text-[#A1A1AA] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
