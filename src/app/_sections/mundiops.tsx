import { ArrowRight } from 'lucide-react';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { MundiOpsFlow } from './mundiops-flow';

export const MundiOps = () => (
  <section aria-labelledby="mundiops-title" className="grain relative overflow-hidden bg-void py-28 md:py-40">
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
    <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      <div>
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand ring-1 ring-brand/30">
          Exclusivo Coder Mundi
        </p>
        <Reveal variant="clip">
          <h2 id="mundiops-title" className="mb-6 text-title font-semibold tracking-[-0.025em]">
            MundiOps: a loja conectada a toda a sua operação
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-10 max-w-[48ch] text-lead text-mist">
            Nosso ERP próprio recebe cada pedido da Nuvemshop ou da Shopify e cuida do resto: estoque, financeiro e avisos ao cliente, sem ninguém digitar nada duas
            vezes.
          </p>
        </Reveal>
        <dl className="mb-10 grid grid-cols-2 gap-x-6 gap-y-8">
          {FACTS.map((fact) => (
            <div key={fact.term} className="border-t border-line pt-5">
              <dt className="mb-1 font-semibold">{fact.term}</dt>
              <dd className="text-sm text-mist">{fact.detail}</dd>
            </div>
          ))}
        </dl>
        <MagneticLink href="#orcamento" tone="ghost">
          Quero minha loja integrada
          <ArrowRight />
        </MagneticLink>
      </div>
      <MundiOpsFlow />
    </div>
  </section>
);

const FACTS = [
  { term: 'Pedidos sincronizados', detail: 'Da loja para o ERP no mesmo instante' },
  { term: 'Estoque em tempo real', detail: 'Sem vender o que acabou' },
  { term: 'Financeiro integrado', detail: 'Contas e conciliação no mesmo lugar' },
  { term: 'Avisos automáticos', detail: 'Status do pedido no WhatsApp do cliente' },
] as const;
