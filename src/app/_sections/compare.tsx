import { Check, X } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

export const Compare = () => (
  <section aria-labelledby="comparativo-title" className="bg-void py-28 md:py-40">
    <div className="container-page">
      <SectionHeading
        id="comparativo-title"
        eyebrow="Por que escolher a Coder Mundi"
        title="A escolha clara para a sua operação de e-commerce"
        lead="Enquanto a maioria entrega “qualquer loja”, nós entregamos uma operação pronta para vender, com prazo, SEO e suporte."
      />
      <Reveal variant="scale">
        <div className="grid overflow-hidden rounded-[32px] ring-1 ring-line md:grid-cols-2">
          <div className="relative bg-gradient-to-b from-brand/20 via-brand/5 to-transparent p-8 md:p-12">
            <p className="mb-1 text-sm font-medium text-brand">Recomendado</p>
            <h3 className="mb-2 text-3xl font-semibold tracking-tight">Coder Mundi</h3>
            <p className="mb-9 text-mist">Uma operação completa, do zero ao lançamento.</p>
            <ul className="grid gap-4">
              {US.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line bg-ink p-8 md:border-t-0 md:border-s md:p-12">
            <p className="mb-1 text-sm font-medium text-dust">Alternativa</p>
            <h3 className="mb-2 text-3xl font-semibold tracking-tight text-mist">Fazer por conta própria</h3>
            <p className="mb-9 text-dust">Meses de configuração e resultados incertos.</p>
            <ul className="grid gap-4 text-mist">
              {THEM.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ring-1 ring-line-strong">
                    <X className="size-3.5 text-dust" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const US = [
  'Layouts exclusivos que convertem em Nuvemshop e Shopify',
  'Especialistas nas duas maiores plataformas do mercado',
  'Implantação completa com prazo definido (15 a 30 dias)',
  'SEO, pagamentos e frete configurados para vender',
  'Integrações e ERP próprio, o MundiOps',
  'Suporte direto via WhatsApp no horário comercial',
] as const;

const THEM = [
  'Configuração demorada que adia seu lançamento',
  'Layout genérico que não transmite confiança',
  'Produtos e SEO mal estruturados nos buscadores',
  'Sem suporte quando algo der errado',
  'O tempo perdido acaba custando mais caro',
  'Sem integrações e recursos avançados',
] as const;
