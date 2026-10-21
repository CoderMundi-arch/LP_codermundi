'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { BellRing, PackageCheck, ShoppingCart, Wallet } from 'lucide-react';

/** Fluxo do pedido desenhado conforme o scroll: loja → estoque → financeiro → cliente. */
export const MundiOpsFlow = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[560px]">
      <svg viewBox="0 0 560 560" className="absolute inset-0 size-full">
        <circle cx="280" cy="280" r="200" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="1.5" strokeDasharray="3 8" />
        <motion.circle
          cx="280"
          cy="280"
          r="200"
          fill="none"
          stroke="#de104f"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength }}
          transform="rotate(-90 280 280)"
        />
      </svg>
      <div className="absolute inset-[30%] grid place-items-center rounded-full bg-gradient-to-b from-surface-2 to-ink text-center ring-1 ring-line shadow-[0_0_80px_-10px_rgb(222_16_79/0.5)]">
        <span>
          <strong className="block font-display text-4xl font-extrabold tracking-wide uppercase">
            <span className="text-brand">M</span>undiOps
          </strong>
          <span className="text-sm text-mist">ERP Coder Mundi</span>
        </span>
      </div>
      {NODES.map((node, index) => (
        <FlowNode key={node.label} node={node} progress={scrollYProgress} threshold={index / NODES.length} />
      ))}
    </div>
  );
};

interface FlowNodeProps {
  node: (typeof NODES)[number];
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  threshold: number;
}

const FlowNode = ({ node, progress, threshold }: FlowNodeProps) => {
  const opacity = useTransform(progress, [threshold, threshold + 0.12], [0.35, 1]);
  const scale = useTransform(progress, [threshold, threshold + 0.12], [0.9, 1]);
  const Icon = node.icon;

  return (
    <motion.div style={{ opacity, scale }} className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-2xl bg-surface py-2.5 ps-2.5 pe-4 ring-1 ring-line ${node.position}`}>
      <span className="grid size-10 place-items-center rounded-xl bg-brand">
        <Icon className="size-5" />
      </span>
      <span className="text-sm font-semibold whitespace-nowrap">{node.label}</span>
    </motion.div>
  );
};

const NODES = [
  { label: 'Pedido na loja', icon: ShoppingCart, position: 'left-1/2 top-[14%]' },
  { label: 'Baixa no estoque', icon: PackageCheck, position: 'left-[86%] top-1/2' },
  { label: 'Financeiro', icon: Wallet, position: 'left-1/2 top-[86%]' },
  { label: 'Aviso ao cliente', icon: BellRing, position: 'left-[14%] top-1/2' },
] as const;
