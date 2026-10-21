import { ArrowRight, Star } from 'lucide-react';
import { WhatsappIcon } from '@/components/brand-icons';
import { MagneticLink } from '@/components/magnetic-link';
import { siteConfig } from '@/config/site';
import { buildWhatsappUrl } from '@/lib/whatsapp';
import { HeroCopyMotion } from './hero-copy-motion';
import { HeroSpotlight } from './hero-spotlight';
import { HeroStage } from './hero-stage';

export const Hero = () => (
  <section id="inicio" aria-labelledby="hero-title" className="grain relative flex min-h-svh items-center overflow-hidden bg-void pt-32 pb-20 lg:pt-28">
    <HeroSpotlight />
    <div className="container-page relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
      <HeroCopyMotion>
        <p className="mb-7 inline-flex animate-rise items-center gap-3 rounded-full bg-surface/70 py-1.5 ps-1.5 pe-4 text-sm text-mist ring-1 ring-line backdrop-blur">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-paper">
            <Star className="size-3 fill-current" aria-hidden="true" />
            {siteConfig.yearsInMarket} anos
          </span>
          Especialistas em Nuvemshop e Shopify
        </p>
        <h1 id="hero-title" className="mb-8 font-display text-hero font-extrabold uppercase">
          {HEADLINE.map((line, index) => (
            <span key={line.rest} className="block overflow-hidden pb-[0.04em] whitespace-nowrap">
              <span className={`inline-block animate-rise ${LINE_DELAYS[index] ?? ''}`}>
                {line.initial ? <span className="text-brand">{line.initial}</span> : null}
                {line.rest}
              </span>
            </span>
          ))}
        </h1>
        <p className="mb-10 max-w-[50ch] text-lead text-mist">
          Desenvolvemos lojas virtuais em <strong className="font-semibold text-paper">Nuvemshop e Shopify</strong> com layout que converte, implantação completa e
          integrações que automatizam sua operação. Sua loja no ar em até 15 dias úteis, a partir de R$ 849.
        </p>
        <div className="flex flex-wrap gap-3">
          <MagneticLink href="#planos">
            Ver planos e preços
            <ArrowRight />
          </MagneticLink>
          <MagneticLink href={buildWhatsappUrl(HERO_MESSAGE)} tone="ghost" isExternal>
            <WhatsappIcon />
            Falar com especialista
          </MagneticLink>
        </div>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-dust">
          {MICRO_PROOF.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      </HeroCopyMotion>
      <HeroStage />
    </div>
  </section>
);

const HEADLINE = [
  { initial: 'C', rest: 'riamos lojas' },
  { initial: '', rest: 'que vendem' },
  { initial: 'M', rest: 'undo afora' },
] as const;

const LINE_DELAYS = ['', '[animation-delay:90ms]', '[animation-delay:180ms]'] as const;

const MICRO_PROOF = ['Diagnóstico gratuito', 'Resposta em até 2h úteis', 'Sem mensalidade da Coder Mundi'] as const;

const HERO_MESSAGE = 'Olá! Vim pelo site da Coder Mundi e quero um diagnóstico gratuito para minha loja virtual.';
