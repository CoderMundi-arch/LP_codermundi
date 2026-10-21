'use client';

import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { useRef } from 'react';

interface VelocityMarqueeProps {
  children: React.ReactNode;
}

/** Faixa infinita que acelera e inverte de direção conforme a velocidade do scroll. */
export const VelocityMarquee = ({ children }: VelocityMarqueeProps) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2000, 0, 2000], [6, 0, -6]);
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    if (factor > 0) direction.current = 1;
    const move = direction.current * -1.6 * (delta / 1000) * (1 + Math.abs(factor));
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <motion.div className="flex w-max gap-12" style={{ x, skewX }}>
        <div className="flex gap-12">{children}</div>
        <div className="flex gap-12" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

const wrap = (min: number, max: number, value: number): number => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};
