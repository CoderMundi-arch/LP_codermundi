import { Check } from 'lucide-react';
import { WhatsappIcon } from '@/components/brand-icons';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { buildWhatsappUrl } from '@/lib/whatsapp';
import { TiltCard } from './tilt-card';

export const Platforms = () => (
  <section id="plataformas" aria-labelledby="plataformas-title" className="relative overflow-hidden bg-void py-28 md:py-40">
    <div className="container-page">
      <SectionHeading
        id="plataformas-title"
        eyebrow="É simples: 2 plataformas"
        title="O que a Coder Mundi faz pela sua loja"
        lead="Escolha a plataforma ideal para o seu momento. Se ainda não sabe qual, indicamos a melhor no diagnóstico gratuito, antes de qualquer orçamento."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {PLATFORMS.map((platform, index) => (
          <Reveal key={platform.name} variant="scale" delay={index * 0.1}>
            <TiltCard>
              <p className="mb-3 text-sm font-medium text-brand">{platform.label}</p>
              <h3 className="font-display text-[clamp(3.4rem,7vw,6rem)] leading-[0.82] font-extrabold uppercase">{platform.name}</h3>
              <p className="mt-5 mb-3 text-2xl font-semibold tracking-tight">{platform.headline}</p>
              <p className="mb-8 max-w-[42ch] text-mist">{platform.description}</p>
              <ul className="mb-10 grid gap-3.5">
                {platform.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
              <MagneticLink href={buildWhatsappUrl(platform.message)} isExternal className="mt-auto self-start">
                <WhatsappIcon />
                {platform.cta}
              </MagneticLink>
            </TiltCard>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-10 text-center text-mist">
          Não sabe por onde começar?{' '}
          <a href={buildWhatsappUrl(DIAGNOSIS_MESSAGE)} target="_blank" rel="noopener noreferrer" className="font-medium text-paper underline decoration-brand underline-offset-4 hover:decoration-2">
            Peça um diagnóstico gratuito no WhatsApp
          </a>
        </p>
      </Reveal>
    </div>
  </section>
);

const PLATFORMS = [
  {
    name: 'Nuvemshop',
    label: 'Para vender no Brasil',
    headline: 'Sua estrutura pronta para vender',
    description: 'Plataforma líder em e-commerce na América Latina, com Pix, frete e apps nacionais prontos para a sua operação.',
    bullets: ['Loja no ar em até 15 dias a partir de R$ 849', 'Layout exclusivo com a identidade da sua marca', 'Integração com Bling, Tiny, Melhor Envio e MundiOps'],
    cta: 'Quero loja Nuvemshop',
    message: 'Olá! Quero criar minha loja na Nuvemshop com a Coder Mundi.',
  },
  {
    name: 'Shopify',
    label: 'Para escalar sem limites',
    headline: 'Sua marca pronta para crescer',
    description: 'Uma das maiores plataformas de e-commerce do mundo, ideal para quem quer escalar, vender para outros países e usar apps avançados.',
    bullets: ['Tema sob medida, rápido e editável no painel', 'Venda internacional com moedas e idiomas', 'Checkout otimizado com pagamento em 1 clique'],
    cta: 'Quero loja Shopify',
    message: 'Olá! Quero criar minha loja na Shopify com a Coder Mundi.',
  },
] as const;

const DIAGNOSIS_MESSAGE = 'Olá! Não sei se preciso de Nuvemshop ou Shopify. Pode me ajudar com um diagnóstico gratuito?';
