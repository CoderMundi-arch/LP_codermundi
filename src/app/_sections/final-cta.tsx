import { Clock, MapPin } from 'lucide-react';
import { InstagramIcon, WhatsappIcon } from '@/components/brand-icons';
import { Reveal } from '@/components/reveal';
import { siteConfig } from '@/config/site';
import { buildWhatsappUrl } from '@/lib/whatsapp';
import { LeadForm } from './lead-form';

export const FinalCta = () => (
  <section id="orcamento" aria-labelledby="orcamento-title" className="bg-void pb-28 md:pb-40">
    <div className="container-page">
      <Reveal variant="scale">
        <div className="grain relative grid gap-12 overflow-hidden rounded-[36px] bg-surface p-7 ring-1 ring-line md:p-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div aria-hidden="true" className="absolute -start-40 -top-40 size-[560px] rounded-full bg-brand/30 blur-[120px]" />
          <div className="relative">
            <p className="mb-5 text-sm font-medium text-brand">Fale com a gente</p>
            <h2 id="orcamento-title" className="mb-6 font-display text-[clamp(3rem,6vw,5.6rem)] leading-[0.88] font-extrabold uppercase">
              Bora colocar sua loja no <span className="text-brand">M</span>undo?
            </h2>
            <p className="mb-10 max-w-[44ch] text-lead text-mist">
              Descubra em 5 minutos o melhor caminho para o seu negócio: Nuvemshop, Shopify, integrações ou tudo junto. Diagnóstico gratuito e sem compromisso.
            </p>
            <ul className="grid gap-4 text-paper/90">
              <li>
                <a href={buildWhatsappUrl('Olá! Vim pelo site da Coder Mundi e quero um orçamento.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-paper">
                  <WhatsappIcon className="size-5 text-whatsapp" />
                  WhatsApp {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-paper">
                  <InstagramIcon className="size-5 text-brand" />
                  {siteConfig.instagramHandle}
                </a>
              </li>
              <li className="inline-flex items-center gap-3">
                <Clock className="size-5 text-brand" aria-hidden="true" />
                Atendemos por ordem de chegada · Resposta em até 2h úteis
              </li>
              <li className="inline-flex items-center gap-3">
                <MapPin className="size-5 text-brand" aria-hidden="true" />
                {siteConfig.city}, {siteConfig.region}, atendendo todo o Brasil
              </li>
            </ul>
          </div>
          <LeadForm />
        </div>
      </Reveal>
    </div>
  </section>
);
