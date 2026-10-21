import { Check, ShieldCheck } from 'lucide-react';
import { WhatsappIcon } from '@/components/brand-icons';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/cn';
import { buildWhatsappUrl } from '@/lib/whatsapp';

export const Plans = () => (
  <section id="planos" aria-labelledby="planos-title" className="relative bg-paper py-28 text-ink md:py-40">
    <div className="container-page">
      <SectionHeading
        id="planos-title"
        tone="light"
        eyebrow="Planos para implantação de loja"
        title="Tire sua loja do papel e comece a vender"
        lead={
          <>
            Escolha o nível de entrega e receba a loja pronta, com checklist, em <strong className="text-ink">Nuvemshop ou Shopify</strong>.{' '}
            <strong className="text-ink">Sem mensalidade da Coder Mundi</strong>: você paga apenas o plano da plataforma.
          </>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan, index) => (
          <Reveal key={plan.name} delay={index * 0.07} className="h-full">
            <PlanCard plan={plan} />
          </Reveal>
        ))}
      </div>
      <div className="mt-12 grid gap-4 rounded-[24px] bg-cloud p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <p className="flex items-start gap-3 text-graphite">
          <ShieldCheck className="mt-0.5 size-6 shrink-0 text-brand" aria-hidden="true" />
          <span>
            <strong className="text-ink">Risco zero:</strong> se algo não ficar como combinado no escopo, ajustamos sem custo até ficar certo. Não sabe qual escolher?
            Falamos com você em 5 minutos e indicamos o ideal para o seu nicho.
          </span>
        </p>
        <MagneticLink href={buildWhatsappUrl(HELP_MESSAGE)} tone="dark" isExternal>
          <WhatsappIcon />
          Tirar dúvida no WhatsApp
        </MagneticLink>
      </div>
    </div>
  </section>
);

interface Plan {
  name: string;
  delivery: string;
  price: string;
  payment: string;
  isFeatured: boolean;
  cta: string;
  features: readonly string[];
}

interface PlanCardProps {
  plan: Plan;
}

const PlanCard = ({ plan }: PlanCardProps) => (
  <article
    className={cn(
      'group relative flex h-full flex-col rounded-[28px] p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2',
      plan.isFeatured ? 'bg-ink text-paper shadow-[0_40px_80px_-30px_rgb(222_16_79/0.55)]' : 'bg-paper ring-1 ring-line-dark hover:shadow-[0_30px_60px_-30px_rgb(11_11_12/0.25)]',
    )}
  >
    {plan.isFeatured ? (
      <>
        <span aria-hidden="true" className="pointer-events-none absolute -inset-px -z-10 overflow-hidden rounded-[29px]">
          <span className="absolute inset-[-60%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0_65%,#de104f_80%,transparent_95%)]" />
        </span>
        <span className="absolute -top-3 start-7 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-paper">Mais vendido</span>
      </>
    ) : null}
    <h3 className="font-display text-4xl leading-none font-extrabold uppercase">{plan.name}</h3>
    <p className={cn('mt-2 text-sm', plan.isFeatured ? 'text-mist' : 'text-graphite')}>{plan.delivery}</p>
    <p className="mt-7 font-display text-[3.1rem] leading-none font-extrabold tracking-tight">{plan.price}</p>
    <p className={cn('mt-2 mb-7 text-sm', plan.isFeatured ? 'text-mist' : 'text-graphite')}>{plan.payment}</p>
    <ul className={cn('mb-9 grid gap-3 border-t pt-7 text-[0.95rem]', plan.isFeatured ? 'border-line' : 'border-line-dark')}>
      {plan.features.map((feature) => (
        <li key={feature} className="flex gap-2.5">
          <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>
    <MagneticLink
      href={buildWhatsappUrl(`Olá! Tenho interesse no plano ${plan.name} (${plan.price}) para implantação da minha loja. Vim pelo site da Coder Mundi.`)}
      tone={plan.isFeatured ? 'brand' : 'dark'}
      isExternal
      className="mt-auto w-full"
    >
      {plan.cta}
    </MagneticLink>
  </article>
);

const BASE_FEATURES = [
  'Pagamentos e frete configurados para começar a vender',
  'Sua loja funcionando em um domínio profissional',
  'Layout configurado e preparado para sua operação',
  'Checkout personalizado com a identidade da sua marca',
] as const;

const PLANS: readonly Plan[] = [
  {
    name: 'Start',
    delivery: 'Entrega em 15 dias úteis',
    price: 'R$ 849',
    payment: 'à vista no PIX ou em até 3x no cartão sem juros',
    isFeatured: false,
    cta: 'Quero este plano',
    features: [
      '50 produtos cadastrados e otimizados para os buscadores',
      '10 categorias estruturadas e otimizadas para SEO',
      ...BASE_FEATURES,
      '2 banners profissionais para destacar sua oferta',
      '3 páginas institucionais configuradas',
    ],
  },
  {
    name: 'Impulso',
    delivery: 'Entrega em 20 dias úteis',
    price: 'R$ 1.849',
    payment: 'à vista no PIX ou em até 3x no cartão sem juros',
    isFeatured: true,
    cta: 'Quero este plano',
    features: [
      '150 produtos cadastrados e otimizados para os buscadores',
      '20 categorias estruturadas e otimizadas para SEO',
      ...BASE_FEATURES,
      '4 banners profissionais para destacar sua oferta',
      '3 páginas institucionais configuradas',
      'Google Analytics configurado para acompanhar os resultados',
    ],
  },
  {
    name: 'Premium',
    delivery: 'Entrega em 30 dias úteis',
    price: 'R$ 4.909',
    payment: 'à vista no PIX ou em até 3x no cartão sem juros',
    isFeatured: false,
    cta: 'Quero este plano',
    features: [
      '400 produtos cadastrados e otimizados para os buscadores',
      '25 categorias estruturadas e otimizadas para SEO',
      ...BASE_FEATURES,
      '8 banners profissionais para destacar sua oferta',
      '3 páginas institucionais configuradas',
      'Google Analytics configurado para acompanhar os resultados',
      'Google Tag Manager configurado para facilitar o rastreamento',
      '2 horas de treinamento para sua equipe',
    ],
  },
  {
    name: 'Expert',
    delivery: 'Prazo sob consulta',
    price: 'Sob consulta',
    payment: 'em até 3x no cartão sem juros',
    isFeatured: false,
    cta: 'Falar com especialista',
    features: [
      'Tudo do plano Premium',
      'Suporte prioritário por 90 dias',
      '2 meses de gestão de tráfego pago',
      '2 meses de Social Media',
      'TikTok Shop configurado para ampliar seus canais de venda',
    ],
  },
];

const HELP_MESSAGE = 'Olá! Vim pelo site da Coder Mundi e quero ajuda para escolher o plano ideal para minha loja.';
