# Coder Mundi · Landing Page (Next.js)

Landing page de alta conversão para criação de lojas virtuais **Nuvemshop e Shopify**.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 · Motion (animações) · Lenis (scroll suave) · Lucide (ícones).

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção (página 100% estática)
npm run typecheck
```

Deploy recomendado: **Vercel**. Importe o repositório e o deploy sai sem nenhuma configuração extra.

## Antes de publicar

| O que | Onde |
| --- | --- |
| Número do WhatsApp, e-mail e domínio | `src/config/site.ts` (`whatsappNumber`, `whatsappDisplay`, `email`, `url`) |
| Campanha de Black Friday (cupom, descontos, data, ligar/desligar) | `src/config/site.ts` → `blackFridayCampaign` |
| Preços e itens dos planos | `src/app/_sections/plans.tsx` → `PLANS` |
| Textos de cada seção | o array `as const` no fim de cada arquivo em `src/app/_sections/` |

## Estrutura

```
src/
  app/
    layout.tsx          fontes locais, metadata, providers
    page.tsx            só compõe as seções
    _sections/          uma seção por arquivo; interatividade em componentes client pequenos
    fonts/              Saira e Saira Extra Condensed (woff2 locais, sem depender do Google Fonts)
    sitemap.ts, robots.ts, icon.png
  components/           peças usadas por várias seções (Reveal, MagneticLink, CountUp…)
  config/site.ts        dados da marca e âncoras do menu
  lib/                  whatsapp, cn, page-metadata
public/brand/           logotipo e wordmark com fundo transparente
```

## Efeitos

- **Scroll e movimento:** scroll suave com Lenis e barra de progresso de leitura no topo.
- **Hero:** globo 3D de pontos em canvas, com pedidos pulsando em carmim. Ele reage ao scroll e ao mouse. Uma luz carmim também segue o cursor.
- **Faixa de plataformas:** marquee que acelera e inverte de direção com a velocidade do scroll.
- **Cartões:** inclinação 3D com brilho nos cards de plataforma e grade de diferenciais com borda iluminada pelo cursor.
- **MundiOps:** fluxo do ERP desenhado conforme o scroll.
- **Serviços:** cartões que grudam no topo e se empilham.
- **Jornada de compra:** seção fixa em que o celular troca de tela conforme a rolagem.
- **Processo, Black Friday e planos:** linha do processo que acende etapa por etapa, contagem regressiva com troca animada de dígitos e borda animada no plano mais vendido.
- **Interações:** botões magnéticos, FAQ com altura animada, CTA flutuante no desktop e barra de conversão no celular.
- **Acessibilidade de movimento:** todas as animações respeitam `prefers-reduced-motion`.

## Analytics

Os CTAs abrem o WhatsApp com mensagens diferentes por origem (plano, plataforma, hero). Isso permite identificar de onde veio cada lead. Para GA4 ou Meta Pixel, adicione `@next/third-parties` ou o script do pixel no `layout.tsx`.
