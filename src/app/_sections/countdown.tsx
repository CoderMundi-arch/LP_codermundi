'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface CountdownProps {
  endsAt: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Contagem regressiva com troca animada de dígitos. */
export const Countdown = ({ endsAt }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const target = new Date(endsAt).getTime();
    const tick = () => setTimeLeft(calculateTimeLeft(target - Date.now()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [endsAt]);

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-3" role="timer" aria-live="off">
      {UNITS.map((unit) => (
        <div key={unit.key} className="rounded-2xl bg-paper/[0.04] px-2 py-5 text-center ring-1 ring-line backdrop-blur">
          <div className="relative h-[1em] overflow-hidden font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-none font-extrabold tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={timeLeft ? timeLeft[unit.key] : 'vazio'}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {timeLeft ? String(timeLeft[unit.key]).padStart(2, '0') : '00'}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="mt-2 block text-xs text-mist">{unit.label}</span>
        </div>
      ))}
    </div>
  );
};

const UNITS = [
  { key: 'days', label: 'dias' },
  { key: 'hours', label: 'horas' },
  { key: 'minutes', label: 'min' },
  { key: 'seconds', label: 'seg' },
] as const;

const calculateTimeLeft = (milliseconds: number): TimeLeft => {
  const total = Math.max(0, Math.floor(milliseconds / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};
