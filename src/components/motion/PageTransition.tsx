import { useRef, type ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { EASE_LUXURY } from './Reveal';

interface PageTransitionProps {
  children: ReactNode;
  wipeKey: number;
}

interface SectionTransitionProps {
  children: ReactNode;
  isHero?: boolean;
  className?: string;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.5)]"
    />
  );
}

export function SectionTransition({
  children,
  isHero = false,
  className = '',
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const opacity = useTransform(
    smoothProgress,
    isHero ? [0, 0.72, 1] : [0, 0.16, 0.84, 1],
    isHero ? [1, 1, 0.25] : [0.15, 1, 1, 0.25]
  );

  const scale = useTransform(
    smoothProgress,
    isHero ? [0, 0.72, 1] : [0, 0.16, 0.84, 1],
    isHero ? [1, 1, 0.95] : [0.94, 1, 1, 0.95]
  );

  const y = useTransform(
    smoothProgress,
    isHero ? [0, 0.72, 1] : [0, 0.16, 0.84, 1],
    isHero ? [0, 0, -24] : [48, 0, 0, -24]
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children, wipeKey }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Full-Screen 2D Dark-Emerald Editorial Shutter Sweep on Load & Navbar Jumps */}
      <AnimatePresence mode="wait">
        {!prefersReducedMotion && wipeKey > 0 && (
          <motion.div
            key={`emerald-shutter-${wipeKey}`}
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0.96 }}
            animate={{ scaleY: [0, 1, 0], opacity: [0.96, 0.98, 0] }}
            transition={{
              duration: 0.55,
              times: [0, 0.44, 1],
              ease: EASE_LUXURY,
            }}
            style={{ originY: 0 }}
            className="pointer-events-none fixed inset-0 z-50 flex flex-col justify-end bg-gradient-to-b from-[#09090B]/95 via-[#071A13]/92 to-[#09090B]/95 backdrop-blur-md will-change-transform"
          >
            <div className="h-[1px] w-full bg-[#10B981] shadow-[0_0_20px_rgba(16,185,129,0.9)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </>
  );
}
