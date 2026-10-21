import { ArrowRight } from 'lucide-react';
import { MagneticLink } from '@/components/magnetic-link';
import { SectionHeading } from '@/components/section-heading';
import { buildWhatsappUrl } from '@/lib/whatsapp';
import { ServiceStackCard } from './service-stack-card';
import { ServiceVisual } from './service-visual';

export const Services = () => (
  <section id="servicos" aria-labelledby="servicos-title" className="bg-ink py-28 md:py-40">
    <div className="container-page">
      <SectionHeading
        id="servicos-title"
        eyebrow="Serviços"
        title="Soluções que realmente movem o ponteiro"
        lead="Cada solução é feita sob medida para o seu negócio, com foco em resultado e conversão. Contrate o projeto completo ou só o que está travando o seu crescimento."
      />
      <div className="relative">
        {SERVICES.map((service, index) => (
          <ServiceStackCard key={service.title} index={index} total={SERVICES.length}>
            <div className="grid gap-10 p-7 md:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="mb-4 text-sm font-medium text-brand">Serviço {String(index + 1).padStart(2, '0')}</p>
                <h3 className="mb-5 text-[clamp(1.9rem,1.3rem+2vw,3rem)] leading-[1.05] font-semibold tracking-[-0.02em]">{service.title}</h3>
                <p className="mb-7 max-w-[52ch] text-mist">{service.description}</p>
                <p className="mb-7 text-sm text-paper/85">{service.proof}</p>
                <ul className="mb-9 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="rounded-full px-3.5 py-1.5 text-sm text-paper/80 ring-1 ring-line-strong">
                      {tag}
                    </li>
                  ))}
                </ul>
                <MagneticLink href={buildWhatsappUrl(service.message)} isExternal>
                  {service.cta}
                  <ArrowRight />
                </MagneticLink>
                <p className="mt-4 text-sm text-dust">Resposta em até 2h úteis · Sem compromisso</p>
              </div>
              <ServiceVisual kind={service.visual} />
            </div>
          </ServiceStackCard>
        ))}
      </div>
    </div>
  </section>
);

const SERVICES = [
  {
    title: 'Layout que faz seu cliente comprar',
    description: 'Chega de layout genérico que não converte. Criamos temas exclusivos e de alta conversão para Nuvemshop e Shopify, do jeito que a sua marca merece.',
    proof: 'Design mobile first · Identidade da sua marca · Foco em conversão',
    tags: ['Nuvemshop', 'Shopify', 'UI/UX'],
    cta: 'Quero um layout que vende',
    message: 'Olá! Quero um layout exclusivo para minha loja virtual.',
    visual: 'layout',
  },
  {
    title: 'Sua loja no ar e vendendo em até 15 dias',
    description: 'Pare de perder semanas configurando tudo sozinho. Cadastramos produtos, categorias, pagamentos, frete e SEO. Você só acompanha o lançamento.',
    proof: 'Planos Start a Expert · PIX ou 3x sem juros · Sem mensalidade da Coder Mundi',
    tags: ['Start', 'Impulso', 'Premium', 'Expert'],
    cta: 'Quero minha loja no ar',
    message: 'Olá! Quero colocar minha loja virtual no ar com a Coder Mundi.',
    visual: 'launch',
  },
  {
    title: 'Automatize sua operação e ganhe horas por dia',
    description: 'Pare de fazer tudo na mão. Integrações via API, sistemas web e o MundiOps conectam a loja ao seu estoque, financeiro e atendimento.',
    proof: 'APIs e integrações sob medida · ERP MundiOps · Automações no WhatsApp',
    tags: ['API', 'MundiOps', 'Automação'],
    cta: 'Quero um orçamento do meu projeto',
    message: 'Olá! Quero integrar e automatizar a operação da minha loja.',
    visual: 'automation',
  },
  {
    title: 'Sua loja rápida, segura e encontrada no Google',
    description: 'Chega de perder venda com página lenta. Otimizamos imagens, código e SEO técnico para a loja carregar rápido e aparecer nas buscas.',
    proof: 'Performance · SEO técnico · Google Merchant Center',
    tags: ['Performance', 'SEO', 'Segurança'],
    cta: 'Quero minha loja mais rápida',
    message: 'Olá! Quero melhorar a velocidade e o SEO da minha loja.',
    visual: 'speed',
  },
  {
    title: 'Tráfego pago que traz cliente, não curtida',
    description: 'Campanhas no Google e no Instagram que conectam sua oferta a quem já está pronto para comprar, no momento exato da decisão.',
    proof: 'Google Ads · Meta Ads · Relatório transparente · Sem contrato de fidelidade',
    tags: ['Google Ads', 'Meta Ads', 'Performance'],
    cta: 'Quero clientes todo dia',
    message: 'Olá! Quero saber mais sobre tráfego pago para minha loja.',
    visual: 'ads',
  },
] as const;
