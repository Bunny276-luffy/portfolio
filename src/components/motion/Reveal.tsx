import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  direction?: 'left' | 'right' | 'up';
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  x,
  direction = 'up',
}: RevealProps) {
  const initialX =
    x !== undefined ? x : direction === 'left' ? -28 : direction === 'right' ? 28 : 0;
  const initialY = direction === 'up' && x === undefined ? y : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
