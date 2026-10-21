'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { WhatsappIcon } from '@/components/brand-icons';
import { buildWhatsappUrl } from '@/lib/whatsapp';

/** Botão flutuante de WhatsApp (desktop) e barra fixa de conversão (celular), exibidos após o hero. */
export const FloatingContact = () => {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => setIsVisible(latest > 640));

  return (
    <AnimatePresence>
      {isVisible ? (
        <>
          <motion.a
            key="flutuante"
            href={buildWhatsappUrl(MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a Coder Mundi no WhatsApp"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ scale: 1.08 }}
            className="fixed end-6 bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] z-40 hidden size-15 place-items-center rounded-full bg-whatsapp text-paper shadow-[0_14px_34px_-10px_rgb(37_211_102/0.7)] lg:grid"
          >
            <span aria-hidden="true" className="absolute inset-0 animate-ping-soft rounded-full ring-2 ring-whatsapp" />
            <WhatsappIcon className="size-7" />
          </motion.a>
          <motion.div
            key="barra"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '110%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2.5 border-t border-line bg-ink/90 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur-xl lg:hidden"
          >
            <a href="#planos" className="grid min-h-12 place-items-center rounded-full bg-brand font-semibold">
              Ver planos a partir de R$ 849
            </a>
            <a href={buildWhatsappUrl(MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-12 place-items-center rounded-full bg-whatsapp text-ink">
              <WhatsappIcon className="size-6" />
            </a>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
};

const MESSAGE = 'Olá! Vim pelo site da Coder Mundi e quero criar minha loja virtual.';
