'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { useEffect } from 'react';

/** Luz carmim suave que segue o cursor pelo hero. */
export const HeroSpotlight = () => {
  const x = useSpring(useMotionValue(70), SPRING);
  const y = useSpring(useMotionValue(40), SPRING);
  const background = useMotionTemplate`radial-gradient(900px circle at ${x}% ${y}%, rgb(222 16 79 / 0.16), transparent 55%)`;

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      x.set((event.clientX / window.innerWidth) * 100);
      y.set((event.clientY / window.innerHeight) * 100);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [x, y]);

  return <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background }} />;
};

const SPRING = { stiffness: 40, damping: 20 } as const;
