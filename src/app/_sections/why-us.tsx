import { BadgeCheck, Code2, Headset, LayoutTemplate, Megaphone, Rocket } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { SpotlightGrid } from './spotlight-grid';

export const WhyUs = () => (
  <section aria-labelledby="diferenciais-title" className="bg-ink py-28 md:py-40">
    <div className="container-page">
      <SectionHeading
        id="diferenciais-title"
        eyebrow="Por que a Coder Mundi"
        title="Construído para a transformação real do seu negócio"
        lead="Especialistas em e-commerce e desenvolvimento, com processos claros e resultados mensuráveis em cada etapa do projeto."
      />
      <SpotlightGrid>
        {REASONS.map((reason, index) => (
          <Reveal key={reason.title} delay={(index % 3) * 0.08} className="relative h-full">
            <article className="relative flex h-full flex-col rounded-[24px] bg-surface/80 p-8 ring-1 ring-line backdrop-blur-sm">
              <span className="mb-10 grid size-12 place-items-center rounded-2xl bg-paper/5 text-brand ring-1 ring-line">
                <reason.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mb-3 text-xl font-semibold tracking-tight">{reason.title}</h3>
              <p className="text-mist">{reason.description}</p>
            </article>
          </Reveal>
        ))}
      </SpotlightGrid>
    </div>
  </section>
);

const REASONS = [
  {
    icon: BadgeCheck,
    title: 'Especialistas em Nuvemshop e Shopify',
    description: 'Escolhemos dominar duas plataformas em vez de atender todas. Conhecemos cada recurso, limite e atalho de ambas.',
  },
  {
    icon: LayoutTemplate,
    title: 'Layouts exclusivos que convertem',
    description: 'Nada de tema genérico. Desenhamos a loja com a identidade da sua marca e foco total em vender pelo celular.',
  },
  {
    icon: Rocket,
    title: 'Implantação completa da loja',
    description: 'Cadastro de produtos, categorias, pagamentos, frete, SEO e layout: sua loja pronta para vender em até 30 dias úteis.',
  },
  {
    icon: Code2,
    title: 'Desenvolvimento sob medida',
    description: 'Integrações via API, automações, apps e o MundiOps, nosso ERP próprio conectado à sua loja.',
  },
  {
    icon: Headset,
    title: 'Suporte que resolve',
    description: 'Atendimento direto via WhatsApp, no horário comercial, com gente de verdade e resposta rápida.',
  },
  {
    icon: Megaphone,
    title: 'Campanhas de tráfego pago',
    description: 'Google Ads e Meta Ads para atrair o público certo, aumentar a visibilidade da marca e gerar mais vendas.',
  },
] as const;
