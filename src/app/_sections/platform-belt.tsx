import { VelocityMarquee } from './velocity-marquee';

export const PlatformBelt = () => (
  <section aria-label="Plataformas e integrações com que trabalhamos" className="border-y border-line bg-ink py-7">
    <VelocityMarquee>
      {ITEMS.map((item) => (
        <span key={item.name} className="flex items-center gap-12 font-display text-[1.75rem] font-bold whitespace-nowrap uppercase">
          <span className={item.isCore ? 'text-paper' : 'text-[#4a4a52]'}>{item.name}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
        </span>
      ))}
    </VelocityMarquee>
  </section>
);

const ITEMS = [
  { name: 'Nuvemshop', isCore: true },
  { name: 'Shopify', isCore: true },
  { name: 'Pix', isCore: false },
  { name: 'Mercado Pago', isCore: false },
  { name: 'Pagar.me', isCore: false },
  { name: 'Melhor Envio', isCore: false },
  { name: 'Frenet', isCore: false },
  { name: 'Bling', isCore: false },
  { name: 'Tiny', isCore: false },
  { name: 'Google Analytics 4', isCore: false },
  { name: 'Meta Ads', isCore: false },
  { name: 'TikTok Shop', isCore: false },
  { name: 'MundiOps', isCore: true },
] as const;
