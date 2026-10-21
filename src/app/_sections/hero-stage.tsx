'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { CircleCheck, ShoppingBag, Truck } from 'lucide-react';
import { HeroGlobe } from './hero-globe';

/** Globo 3D com pedidos chegando de vários lugares; reage ao scroll. */
export const HeroStage = () => {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 900], [1, 1.25]);
  const y = useTransform(scrollY, [0, 900], [0, 140]);
  const opacity = useTransform(scrollY, [0, 800], [1, 0.1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scale, y, opacity }}
      className="pointer-events-none absolute -end-[30%] top-[4%] aspect-square w-[125vw] max-w-none opacity-45 lg:pointer-events-auto lg:relative lg:end-0 lg:top-0 lg:ms-auto lg:w-full lg:max-w-[660px] lg:opacity-100"
    >
      <HeroGlobe scrollY={scrollY} />
      <OrderToasts />
    </motion.div>
  );
};

const ORDERS = [
  { icon: ShoppingBag, title: 'Novo pedido', detail: 'Salvador, BA · R$ 289,90' },
  { icon: CircleCheck, title: 'Pix aprovado', detail: 'Pagamento em 1 clique' },
  { icon: ShoppingBag, title: 'Novo pedido', detail: 'São Paulo, SP · R$ 512,00' },
  { icon: Truck, title: 'Pedido enviado', detail: 'Rastreio enviado no WhatsApp' },
  { icon: ShoppingBag, title: 'Novo pedido', detail: 'Lisboa, Portugal · € 79,00' },
] as const;

const OrderToasts = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % ORDERS.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  const order = ORDERS[index] ?? ORDERS[0];
  const Icon = order.icon;
  const isLeft = index % 2 === 0;

  return (
    <div className="absolute inset-0 hidden lg:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 16, scale: 0.96, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, scale: 0.98, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={
            isLeft
              ? 'absolute start-0 top-[20%] flex items-center gap-3 rounded-2xl bg-surface/80 py-3 ps-3 pe-5 shadow-2xl ring-1 ring-line backdrop-blur-xl'
              : 'absolute end-0 bottom-[18%] flex items-center gap-3 rounded-2xl bg-surface/80 py-3 ps-3 pe-5 shadow-2xl ring-1 ring-line backdrop-blur-xl'
          }
        >
          <span className="grid size-10 place-items-center rounded-xl bg-brand">
            <Icon className="size-5" />
          </span>
          <span className="text-sm leading-tight">
            <strong className="block font-semibold">{order.title}</strong>
            <span className="text-mist">{order.detail}</span>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
