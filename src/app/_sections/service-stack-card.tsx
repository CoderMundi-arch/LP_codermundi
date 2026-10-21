'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/cn';

interface ServiceStackCardProps {
  children: React.ReactNode;
  index: number;
  total: number;
}

/** Cartões que grudam no topo e se empilham; o de baixo encolhe e escurece quando o próximo chega. */
export const ServiceStackCard = ({ children, index, total }: ServiceStackCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.9]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.45]);
  const filter = useTransform(brightness, (value) => `brightness(${value})`);

  return (
    <div ref={ref} className={cn('h-auto pb-6 lg:sticky lg:h-[86vh]', STACK_TOPS[index] ?? 'lg:top-24')}>
      <motion.article
        style={{ scale, filter }}
        className="origin-top overflow-hidden rounded-[32px] bg-gradient-to-br from-surface-2 via-surface to-ink ring-1 ring-line shadow-[0_-30px_80px_-40px_#000]"
      >
        {children}
      </motion.article>
    </div>
  );
};

const STACK_TOPS = ['lg:top-24', 'lg:top-[118px]', 'lg:top-[140px]', 'lg:top-[162px]', 'lg:top-[184px]'] as const;
