'use client';

import { motion, useMotionTemplate, useMotionValue } from 'motion/react';

interface SpotlightGridProps {
  children: React.ReactNode;
}

/** Grade cujas bordas acendem em carmim perto do cursor. */
export const SpotlightGrid = ({ children }: SpotlightGridProps) => {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const background = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, rgb(222 16 79 / 0.55), transparent 70%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    x.set(-500);
    y.set(-500);
  };

  return (
    <div onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} className="group relative grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <motion.div aria-hidden="true" className="pointer-events-none absolute -inset-px rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background }} />
      {children}
    </div>
  );
};
