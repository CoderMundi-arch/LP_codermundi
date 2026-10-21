'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { cn } from '@/lib/cn';

type MagneticLinkTone = 'brand' | 'ghost' | 'light' | 'dark' | 'whatsapp';

interface MagneticLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: MagneticLinkTone;
  isExternal?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** Botão-link que acompanha levemente o cursor e acende um brilho no ponto de contato. */
export const MagneticLink = ({ href, children, tone = 'brand', isExternal = false, className, ariaLabel }: MagneticLinkProps) => {
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(140px circle at ${glowX}% ${glowY}%, rgb(255 255 255 / 0.3), transparent 60%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    x.set((relX - 0.5) * 12);
    y.set((relY - 0.5) * 10);
    glowX.set(relX * 100);
    glowY.set(relY * 100);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={{ scale: 0.97 }}
      style={{ x, y }}
      className={cn(BASE, TONES[tone], className)}
    >
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </motion.a>
  );
};

const SPRING = { stiffness: 260, damping: 18, mass: 0.4 } as const;

const BASE =
  'group relative inline-flex min-h-13 items-center justify-center overflow-hidden rounded-full px-7 text-[0.98rem] font-semibold tracking-[0.005em] transition-[box-shadow,background-color,color] duration-300 [&_svg]:size-[1.15em]';

const TONES: Record<MagneticLinkTone, string> = {
  brand: 'bg-brand text-paper shadow-[0_14px_40px_-14px_rgb(222_16_79/0.8)] hover:shadow-[0_20px_50px_-12px_rgb(222_16_79/0.9)]',
  ghost: 'text-paper ring-1 ring-line-strong ring-inset hover:ring-paper/60',
  light: 'bg-paper text-ink hover:bg-cloud',
  dark: 'bg-ink text-paper hover:bg-surface-2',
  whatsapp: 'bg-whatsapp text-ink',
};
