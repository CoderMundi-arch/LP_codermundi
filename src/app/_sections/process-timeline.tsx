'use client';

import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';

interface ProcessStep {
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: readonly ProcessStep[];
}

/** Linha do tempo vertical que se preenche com o scroll e acende cada etapa ao passar. */
export const ProcessTimeline = ({ steps }: ProcessTimelineProps) => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative grid gap-4 ps-12 md:grid-cols-2 md:gap-x-10 md:ps-0 lg:grid-cols-3">
      <span aria-hidden="true" className="absolute start-[15px] top-2 bottom-2 w-px bg-line-strong md:hidden" />
      <motion.span aria-hidden="true" style={{ scaleY: fill }} className="absolute start-[15px] top-2 bottom-2 w-px origin-top bg-brand md:hidden" />
      {steps.map((step, index) => (
        <TimelineStep key={step.title} step={step} index={index} total={steps.length} progress={scrollYProgress} />
      ))}
    </ol>
  );
};

interface TimelineStepProps {
  step: ProcessStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const TimelineStep = ({ step, index, total, progress }: TimelineStepProps) => {
  const start = index / total;
  const lit = useTransform(progress, [start, start + 0.12], [0, 1]);
  const borderColor = useTransform(lit, [0, 1], ['rgba(255,255,255,0.08)', 'rgba(222,16,79,0.55)']);
  const dotColor = useTransform(lit, [0, 1], ['#18181b', '#de104f']);
  const numberColor = useTransform(lit, [0, 1], ['#6c6c74', '#de104f']);

  return (
    <motion.li style={{ borderColor }} className="relative rounded-[24px] border bg-surface/60 p-7 md:p-8">
      <motion.span aria-hidden="true" style={{ backgroundColor: dotColor }} className="absolute -start-[42px] top-9 size-[13px] rounded-full ring-4 ring-ink md:hidden" />
      <motion.span style={{ color: numberColor }} className="mb-8 block font-display text-5xl leading-none font-extrabold">
        {String(index + 1).padStart(2, '0')}
      </motion.span>
      <h3 className="mb-2.5 text-xl font-semibold tracking-tight">{step.title}</h3>
      <p className="text-mist">{step.description}</p>
    </motion.li>
  );
};
