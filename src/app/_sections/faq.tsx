import { WhatsappIcon } from '@/components/brand-icons';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { buildWhatsappUrl } from '@/lib/whatsapp';
import { FaqAccordion } from './faq-accordion';

export const Faq = () => (
  <section id="faq" aria-labelledby="faq-title" className="bg-void py-28 md:py-40">
    <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <p className="mb-5 inline-flex items-center gap-3 text-sm font-medium text-mist">
          <span aria-hidden="true" className="h-px w-8 bg-brand" />
          FAQ
        </p>
        <Reveal variant="clip">
          <h2 id="faq-title" className="mb-6 text-title font-semibold tracking-[-0.025em]">
            Ficou com dúvida? Temos respostas claras
          </h2>
        </Reveal>
        <p className="mb-8 max-w-[42ch] text-lead text-mist">Antes de tirar sua loja do papel, veja as principais dúvidas sobre planos, implantação e prazos.</p>
        <MagneticLink href={buildWhatsappUrl('Olá! Tenho uma dúvida sobre a criação da minha loja virtual.')} tone="ghost" isExternal>
          <WhatsappIcon />
          Perguntar no WhatsApp
        </MagneticLink>
      </div>
      <FaqAccordion items={QUESTIONS} />
    </div>
  </section>
);

const QUESTIONS = [
  {
    question: 'Quanto custa para colocar minha loja no ar?',
    answer: 'Os planos de implantação começam em R$ 849 (Start), com opções até R$ 4.909 (Premium) e o Expert, sob consulta. Todos podem ser pagos à vista no PIX ou em até 3x no cartão sem juros.',
  },
  {
    question: 'Existe mensalidade da Coder Mundi?',
    answer: 'Não. Você paga uma única vez pela implantação. A única mensalidade é a da própria plataforma escolhida (Nuvemshop ou Shopify), contratada diretamente no seu nome.',
  },
  {
    question: 'Nuvemshop ou Shopify: qual é melhor para mim?',
    answer: 'A Nuvemshop costuma ser a escolha mais ágil para quem vende no Brasil, com ecossistema nacional de pagamentos e frete. A Shopify é ideal para operações que querem escalar, vender para outros países ou usar apps avançados. No diagnóstico gratuito indicamos a melhor para o seu caso.',
  },
  {
    question: 'Preciso de conhecimento técnico para implantar minha loja?',
    answer: 'Não. Nossa equipe cuida de tudo: cadastro de produtos, categorias, pagamentos, frete, SEO e layout. Você só acompanha o lançamento.',
  },
  {
    question: 'Em quanto tempo minha loja fica pronta?',
    answer: 'Os planos de implantação entregam em 15 a 30 dias úteis, dependendo do nível escolhido. O prazo exato está descrito em cada plano e no contrato.',
  },
  {
    question: 'E se eu precisar de tema personalizado ou migração de plataforma?',
    answer: 'Criamos temas exclusivos para Nuvemshop e Shopify e fazemos a migração de produtos, clientes e URLs a partir de outras plataformas. Fale conosco no WhatsApp para um orçamento expresso.',
  },
  {
    question: 'Vocês integram a loja com ERP e outros sistemas?',
    answer: 'Sim. Integramos com Bling, Tiny, transportadoras, marketplaces e com o MundiOps, nosso ERP próprio, que conecta pedidos, estoque e financeiro sem trabalho manual.',
  },
] as const;
