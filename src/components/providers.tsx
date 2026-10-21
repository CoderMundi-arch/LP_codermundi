'use client';

import { ReactLenis } from 'lenis/react';
import { MotionConfig } from 'motion/react';

interface ProvidersProps {
  children: React.ReactNode;
}

/** Scroll suave (Lenis) e preferências de movimento do usuário aplicadas a toda a página. */
export const Providers = ({ children }: ProvidersProps) => (
  <MotionConfig reducedMotion="user">
    <ReactLenis root options={LENIS_OPTIONS}>
      {children}
    </ReactLenis>
  </MotionConfig>
);

const LENIS_OPTIONS = { lerp: 0.1, anchors: { offset: -88 }, autoRaf: true } as const;
