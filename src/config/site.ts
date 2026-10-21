/**
 * Dados da marca usados em toda a landing page.
 * Troque `whatsappNumber` pelo número real (DDI + DDD + número, só dígitos) antes de publicar.
 */
export const siteConfig = {
  name: 'Coder Mundi',
  url: 'https://codermundi.com.br',
  tagline: 'Lojas virtuais Nuvemshop e Shopify',
  description:
    'Criação de lojas virtuais Nuvemshop e Shopify a partir de R$ 849, com entrega em até 15 dias úteis. Layout que converte, implantação completa, integrações e o ERP MundiOps.',
  whatsappNumber: '5571900000000',
  whatsappDisplay: '(71) 90000-0000',
  email: 'contato@codermundi.com.br',
  instagram: 'https://www.instagram.com/codermundi/',
  instagramHandle: '@codermundi',
  city: 'Salvador',
  region: 'BA',
  yearsInMarket: 9,
} as const;

/** Âncoras da página única: menu, rodapé e sitemap leem daqui. */
export const pageAnchors = [
  { id: 'plataformas', label: 'Plataformas' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'processo', label: 'Processo' },
  { id: 'planos', label: 'Planos' },
  { id: 'faq', label: 'Dúvidas' },
] as const;

/** Campanha de Black Friday. Desligue com `isEnabled: false` quando terminar. */
export const blackFridayCampaign = {
  isEnabled: true,
  endsAt: '2026-11-27T00:00:00-03:00',
  coupon: 'CODERBLACK26',
  pixDiscount: '20% OFF no PIX',
  cardDiscount: '10% OFF no cartão',
} as const;
