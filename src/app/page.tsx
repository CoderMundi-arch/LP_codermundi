import { siteConfig } from '@/config/site';
import { buildPageMetadata } from '@/lib/page-metadata';
import { BlackFriday } from './_sections/black-friday';
import { Benefits } from './_sections/benefits';
import { Compare } from './_sections/compare';
import { Faq } from './_sections/faq';
import { FinalCta } from './_sections/final-cta';
import { FloatingContact } from './_sections/floating-contact';
import { Footer } from './_sections/footer';
import { Header } from './_sections/header';
import { Hero } from './_sections/hero';
import { Journey } from './_sections/journey';
import { MundiOps } from './_sections/mundiops';
import { PlatformBelt } from './_sections/platform-belt';
import { Platforms } from './_sections/platforms';
import { Plans } from './_sections/plans';
import { PricingTeaser } from './_sections/pricing-teaser';
import { Process } from './_sections/process';
import { Services } from './_sections/services';
import { WhyUs } from './_sections/why-us';

export const metadata = buildPageMetadata({ description: siteConfig.description, path: '/' });

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }} />
      <Header />
      <main id="conteudo">
        <Hero />
        <PlatformBelt />
        <Benefits />
        <Platforms />
        <PricingTeaser />
        <WhyUs />
        <MundiOps />
        <Services />
        <Journey />
        <BlackFriday />
        <Process />
        <Compare />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  image: `${siteConfig.url}/og.jpg`,
  areaServed: 'BR',
  priceRange: 'R$ 849 - R$ 4.909',
  address: { '@type': 'PostalAddress', addressLocality: siteConfig.city, addressRegion: siteConfig.region, addressCountry: 'BR' },
  sameAs: [siteConfig.instagram],
  knowsAbout: ['Nuvemshop', 'Shopify', 'E-commerce', 'Loja virtual', 'Integrações', 'ERP'],
} as const;
