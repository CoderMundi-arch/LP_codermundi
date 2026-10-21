import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Providers } from '@/components/providers';
import { ScrollProgress } from '@/components/scroll-progress';
import { siteConfig } from '@/config/site';
import './globals.css';

const saira = localFont({
  src: './fonts/saira-variable.woff2',
  variable: '--font-saira',
  weight: '400 700',
  display: 'swap',
});

const sairaCondensed = localFont({
  src: [
    { path: './fonts/saira-extra-condensed-700.woff2', weight: '700' },
    { path: './fonts/saira-extra-condensed-800.woff2', weight: '800' },
  ],
  variable: '--font-saira-condensed',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    template: `%s | ${siteConfig.name}`,
    default: `Criação de Loja Virtual Nuvemshop e Shopify | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ['criação de loja virtual', 'loja Nuvemshop', 'loja Shopify', 'agência de e-commerce', 'tema Nuvemshop', 'tema Shopify', 'implantação de loja virtual', 'Salvador'],
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { siteName: siteConfig.name, locale: 'pt_BR', type: 'website' },
};

export const viewport: Viewport = {
  themeColor: '#0b0b0c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${saira.variable} ${sairaCondensed.variable}`}>
      <body>
        <a href="#conteudo" className="fixed -top-20 left-4 z-[70] rounded-full bg-brand px-5 py-3 font-semibold focus:top-4">
          Pular para o conteúdo
        </a>
        <ScrollProgress />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
