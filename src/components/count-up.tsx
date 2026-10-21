'use client';

import { animate, useInView, useMotionValue, useTransform, motion } from 'motion/react';
import { useEffect, useRef } from 'react';

interface CountUpProps {
  to: number;
  prefix?: string;
  suffix?: string;
}

/** Número que conta até o valor final quando entra na tela. */
export const CountUp = ({ to, prefix = '', suffix = '' }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const value = useMotionValue(0);
  const text = useTransform(value, (latest) => `${prefix}${Math.round(latest).toLocaleString('pt-BR')}${suffix}`);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(value, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [isInView, to, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{`${prefix}${to}${suffix}`}</span>
      <motion.span aria-hidden="true">{text}</motion.span>
    </span>
  );
};
