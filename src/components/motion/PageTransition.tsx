import { useEffect, useState, type ReactNode } from 'react';
import {
  motion,
  useScroll,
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
  direction?: 'left' | 'right';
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
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-white shadow-[0_0_10px_rgba(255,255,255,0.45)]"
    />
  );
}

export function SectionTransition({
  children,
  isHero = false,
  direction = 'left',
  className = '',
}: SectionTransitionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  if (prefersReducedMotion || isHero) {
    return <div className={className}>{children}</div>;
  }

  const initialX = direction === 'left' ? -72 : 72;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children, wipeKey }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeWipe, setActiveWipe] = useState(0);

  useEffect(() => {
    if (!prefersReducedMotion && wipeKey > 0) {
      setActiveWipe(wipeKey);
    }
  }, [wipeKey, prefersReducedMotion]);

  return (
    <>
      {/* Horizontal Monochrome Curtain Slide on Navbar Clicks */}
      {!prefersReducedMotion && activeWipe > 0 && (
        <motion.div
          key={`monochrome-curtain-${activeWipe}`}
          aria-hidden="true"
          initial={{ x: '-100%' }}
          animate={{ x: ['-100%', '0%', '100%'] }}
          transition={{
            duration: 0.5,
            times: [0, 0.45, 1],
            ease: EASE_LUXURY,
          }}
          onAnimationComplete={() => setActiveWipe(0)}
          style={{ willChange: 'transform' }}
          className="pointer-events-none fixed inset-0 z-50 border-x border-white/85 bg-[#111114]"
        />
      )}

      {children}
    </>
  );
}
