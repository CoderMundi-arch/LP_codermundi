'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { PhoneScreen } from './phone-screen';

/** Seção fixa na tela: o celular troca de tela e o texto avança conforme o visitante rola. */
export const JourneyScroller = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-16, 0, 14]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [8, -4]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setActiveStep(Math.min(STEPS.length - 1, Math.max(0, Math.floor(latest * STEPS.length))));
  });

  const step = STEPS[activeStep] ?? STEPS[0];

  return (
    <div ref={ref} className="relative h-[460vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <motion.div aria-hidden="true" style={{ opacity: glowOpacity }} className="absolute inset-0 bg-[radial-gradient(700px_circle_at_72%_50%,rgb(222_16_79/0.2),transparent_60%)]" />
        <div className="container-page relative grid w-full items-center gap-8 pt-20 lg:grid-cols-[1fr_420px] lg:gap-16 lg:pt-0">
          <div className="order-2 lg:order-1">
            <p className="mb-5 inline-flex items-center gap-3 text-sm font-medium text-mist">
              <span aria-hidden="true" className="h-px w-8 bg-brand" />
              Experiência de compra
            </p>
            <StepProgress activeStep={activeStep} />
            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                aria-live="polite"
              >
                <h3 className="mb-5 max-w-[14ch] text-[clamp(2.2rem,1.4rem+3vw,4.2rem)] leading-[1] font-semibold tracking-[-0.03em]">{step.title}</h3>
                <p className="mb-7 max-w-[48ch] text-lead text-mist">{step.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <li key={tag} className="rounded-full px-3.5 py-1.5 text-sm text-paper/85 ring-1 ring-line-strong">
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
          <div aria-hidden="true" className="order-1 grid place-items-center [perspective:1600px] lg:order-2">
            <motion.div
              style={{ rotateY, rotateX }}
              className="relative aspect-[9/19] w-[150px] overflow-hidden rounded-[30px] bg-[#050506] shadow-[0_0_0_6px_#141417,0_40px_120px_-30px_rgb(222_16_79/0.55)] ring-1 ring-[#2a2a30] sm:w-[200px] lg:w-[320px] lg:rounded-[46px] lg:shadow-[0_0_0_9px_#141417,0_50px_140px_-30px_rgb(222_16_79/0.6)]"
            >
              <span className="absolute top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black lg:top-3 lg:h-6 lg:w-24" />
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <PhoneScreen step={activeStep} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StepProgressProps {
  activeStep: number;
}

const StepProgress = ({ activeStep }: StepProgressProps) => (
  <div className="mb-8 flex items-center gap-4">
    <span className="font-display text-xl font-bold text-brand">
      {String(activeStep + 1).padStart(2, '0')}
      <span className="text-dust"> / {String(STEPS.length).padStart(2, '0')}</span>
    </span>
    <div className="flex flex-1 gap-1.5">
      {STEPS.map((item, index) => (
        <span key={item.title} className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong">
          <motion.span className="block h-full origin-left bg-brand" animate={{ scaleX: index <= activeStep ? 1 : 0 }} transition={{ duration: 0.5 }} />
        </span>
      ))}
    </div>
  </div>
);

const STEPS = [
  {
    title: 'Vitrine que prende',
    description: 'Em três segundos o visitante entende o que você vende e por que comprar de você. Banners, busca e navegação levam direto ao produto certo.',
    tags: ['Hierarquia visual', 'Busca inteligente', 'Mobile first'],
  },
  {
    title: 'Produto que convence',
    description: 'Fotos grandes, preço claro, variações fáceis e frete calculado na própria página. As objeções são respondidas antes de virarem dúvida.',
    tags: ['Prova social', 'Frete na página', 'Parcelamento visível'],
  },
  {
    title: 'Carrinho sem surpresa',
    description: 'Frete, prazo e desconto aparecem antes do pagamento. Sem susto no final, sem carrinho abandonado por falta de informação.',
    tags: ['Cupom aplicado', 'Upsell no carrinho', 'Recuperação por e-mail'],
  },
  {
    title: 'Checkout em uma etapa',
    description: 'Menos campos, mais formas de pagamento e Pix aprovado na hora. Cada segundo a menos aqui é venda a mais para você.',
    tags: ['Pix', 'Cartão em 1 clique', 'Checkout com sua marca'],
  },
  {
    title: 'Pós-venda no automático',
    description: 'Pedido confirmado, estoque atualizado e cliente avisado sem ninguém digitar nada. É aqui que entra o MundiOps.',
    tags: ['Rastreio automático', 'ERP integrado', 'Avisos no WhatsApp'],
  },
] as const;
