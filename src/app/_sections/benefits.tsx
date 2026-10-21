import { Boxes, LayoutTemplate, Timer } from 'lucide-react';
import { CountUp } from '@/components/count-up';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { siteConfig } from '@/config/site';

export const Benefits = () => (
  <section aria-labelledby="beneficios-title" className="bg-ink py-28 md:py-40">
    <div className="container-page">
      <SectionHeading
        id="beneficios-title"
        eyebrow="Benefícios"
        title="Por que marcas escolhem a Coder Mundi para vender na internet"
        lead="Soluções que eliminam o trabalho manual, reduzem custos e crescem junto com o seu negócio, em vez de travar quando as vendas aumentam."
      />
      <div className="grid gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line md:grid-cols-3">
        {BENEFITS.map((benefit, index) => (
          <Reveal key={benefit.title} delay={index * 0.08} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-surface md:p-10">
            <benefit.icon className="mb-12 size-6 text-brand" aria-hidden="true" />
            <p className="mb-4 font-display text-[clamp(3.6rem,6vw,5.4rem)] leading-[0.85] font-extrabold">
              <CountUp to={benefit.value} prefix={benefit.prefix} suffix={benefit.suffix} />
            </p>
            <h3 className="mb-2 text-xl font-semibold">{benefit.title}</h3>
            <p className="text-mist">{benefit.description}</p>
            <span aria-hidden="true" className="absolute inset-x-10 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-700 ease-out group-hover:scale-x-100" />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const BENEFITS = [
  {
    icon: Timer,
    value: siteConfig.yearsInMarket,
    prefix: '',
    suffix: ' anos',
    title: 'Experiência que acelera',
    description: 'Quase uma década colocando negócios na internet, de pequenas marcas a operações em crescimento.',
  },
  {
    icon: LayoutTemplate,
    value: 15,
    prefix: '',
    suffix: ' dias',
    title: 'Loja no ar rápido',
    description: 'Implantação completa em até 15 dias úteis no plano Start, com prazo definido em contrato.',
  },
  {
    icon: Boxes,
    value: 849,
    prefix: 'R$ ',
    suffix: '',
    title: 'Investimento acessível',
    description: 'Sua loja pronta a partir de R$ 849, no PIX ou em até 3x sem juros. Sem mensalidade da Coder Mundi.',
  },
] as const;
