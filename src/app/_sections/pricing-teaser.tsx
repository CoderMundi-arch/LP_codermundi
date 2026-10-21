import { ArrowRight } from 'lucide-react';
import { WhatsappIcon } from '@/components/brand-icons';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { buildWhatsappUrl } from '@/lib/whatsapp';

export const PricingTeaser = () => (
  <section aria-labelledby="teaser-title" className="bg-void pb-28 md:pb-40">
    <div className="container-page">
      <Reveal variant="scale">
        <div className="grain relative overflow-hidden rounded-[32px] bg-brand p-8 md:p-14">
          <div aria-hidden="true" className="absolute -end-24 -top-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.28)_1.2px,transparent_1.6px)] [background-size:14px_14px] [mask-image:radial-gradient(circle,#000_35%,transparent_70%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold text-paper/80">Comece hoje</p>
              <h2 id="teaser-title" className="mb-5 font-display text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.88] font-extrabold uppercase">
                Sua loja pronta a partir de R$ 849
              </h2>
              <p className="max-w-[46ch] text-lg text-paper/90">
                Entrega em até 15 dias úteis, em Nuvemshop ou Shopify. Sem mensalidade da Coder Mundi: você paga só a plataforma.
              </p>
            </div>
            <div className="grid gap-3">
              {TIERS.map((tier) => (
                <a
                  key={tier.name}
                  href="#planos"
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-ink/25 px-6 py-5 ring-1 ring-paper/20 backdrop-blur transition-all duration-500 hover:bg-ink hover:ring-paper/40"
                >
                  <span>
                    <strong className="block text-lg font-semibold">{tier.name}</strong>
                    <span className="text-sm text-paper/75">{tier.delivery}</span>
                  </span>
                  <span className="flex items-center gap-3 font-display text-3xl font-bold">
                    {tier.price}
                    <ArrowRight className="size-5 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </a>
              ))}
              <div className="mt-3 flex flex-wrap gap-3">
                <MagneticLink href="#planos" tone="light">
                  Ver planos e preços
                </MagneticLink>
                <MagneticLink href={buildWhatsappUrl(TEASER_MESSAGE)} tone="dark" isExternal>
                  <WhatsappIcon />
                  Tirar dúvida no WhatsApp
                </MagneticLink>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const TIERS = [
  { name: 'Start', price: 'R$ 849', delivery: 'Entrega em 15 dias úteis' },
  { name: 'Impulso', price: 'R$ 1.849', delivery: 'Entrega em 20 dias úteis' },
  { name: 'Premium', price: 'R$ 4.909', delivery: 'Entrega em 30 dias úteis' },
] as const;

const TEASER_MESSAGE = 'Olá! Vim pelo site da Coder Mundi e quero ajuda para escolher o plano ideal para minha loja.';
