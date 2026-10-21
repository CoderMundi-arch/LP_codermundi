'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

interface TiltCardProps {
  children: React.ReactNode;
}

/** Cartão com inclinação 3D e brilho que segue o cursor. */
export const TiltCard = ({ children }: TiltCardProps) => {
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgb(222 16 79 / 0.2), transparent 55%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    rotateY.set((relX - 0.5) * 9);
    rotateX.set((0.5 - relY) * 7);
    glowX.set(relX * 100);
    glowY.set(relY * 100);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="h-full [perspective:1400px]">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY }}
        className="relative flex h-full flex-col overflow-hidden rounded-[30px] bg-gradient-to-b from-surface-2 to-ink p-8 ring-1 ring-line transition-shadow duration-500 [transform-style:preserve-3d] hover:ring-brand/40 md:p-12"
      >
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glow }} />
        <div className="relative flex h-full flex-col">{children}</div>
      </motion.div>
    </div>
  );
};

const SPRING = { stiffness: 180, damping: 20 } as const;
