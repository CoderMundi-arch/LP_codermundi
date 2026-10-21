'use client';

import { motion, type Variants } from 'motion/react';

type RevealVariant = 'up' | 'clip' | 'scale';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

/** Entrada única do elemento quando ele chega na tela. */
export const Reveal = ({ children, variant = 'up', delay = 0, className }: RevealProps) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    variants={VARIANTS[variant]}
    transition={{ duration: 1, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

const EASE = [0.16, 1, 0.3, 1] as const;

const VARIANTS: Record<RevealVariant, Variants> = {
  up: { hidden: { opacity: 0, y: 40 }, shown: { opacity: 1, y: 0 } },
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 24 },
    shown: { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 },
  },
  scale: { hidden: { opacity: 0, scale: 0.94, y: 30 }, shown: { opacity: 1, scale: 1, y: 0 } },
};
