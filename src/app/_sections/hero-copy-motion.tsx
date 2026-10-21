'use client';

import { motion, useScroll, useTransform } from 'motion/react';

interface HeroCopyMotionProps {
  children: React.ReactNode;
}

/** O texto do hero sobe e desaparece suavemente enquanto o visitante rola. */
export const HeroCopyMotion = ({ children }: HeroCopyMotionProps) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -90]);
  const opacity = useTransform(scrollY, [0, 520], [1, 0]);
  const filter = useTransform(scrollY, [0, 520], ['blur(0px)', 'blur(6px)']);

  return (
    <motion.div className="relative z-10" style={{ y, opacity, filter }}>
      {children}
    </motion.div>
  );
};
