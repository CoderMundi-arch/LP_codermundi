import { SectionHeading } from '@/components/section-heading';
import { MagneticLink } from '@/components/magnetic-link';
import { ProcessTimeline } from './process-timeline';

export const Process = () => (
  <section id="processo" aria-labelledby="processo-title" className="bg-ink py-28 md:py-40">
    <div className="container-page">
      <SectionHeading
        id="processo-title"
        eyebrow="Processo de trabalho"
        title="Como colocamos sua loja no ar"
        lead="Cada etapa é desenhada para minimizar fricção e maximizar resultado. Você aprova cada fase e acompanha tudo de perto."
      />
      <ProcessTimeline steps={STEPS} />
      <div className="mt-16 flex flex-wrap gap-3">
        <MagneticLink href="#orcamento">Começar pelo diagnóstico</MagneticLink>
        <MagneticLink href="#planos" tone="ghost">
          Ver planos
        </MagneticLink>
      </div>
    </div>
  </section>
);

const STEPS = [
  { title: 'Discovery e diagnóstico', description: 'Entendemos seu negócio, produtos, público e objetivos para mapear exatamente o que sua loja precisa.' },
  { title: 'Planejamento estratégico', description: 'Definimos escopo, prazos, plataforma, estrutura de categorias, meios de pagamento e metas de lançamento.' },
  { title: 'Design e desenvolvimento', description: 'Criamos o layout, personalizamos o tema e desenvolvemos as integrações sob medida para a sua marca.' },
  { title: 'Implantação e configuração', description: 'Cadastramos produtos, configuramos pagamentos, frete, SEO e tudo o que sua operação exige.' },
  { title: 'Treinamento e lançamento', description: 'Treinamos sua equipe e colocamos a loja no ar, pronta para receber os primeiros pedidos.' },
  { title: 'Otimização e escala', description: 'Acompanhamos os resultados, ajustamos a operação e preparamos a loja para crescer.' },
] as const;
