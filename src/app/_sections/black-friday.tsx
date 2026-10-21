import { WhatsappIcon } from '@/components/brand-icons';
import { MagneticLink } from '@/components/magnetic-link';
import { Reveal } from '@/components/reveal';
import { blackFridayCampaign } from '@/config/site';
import { buildWhatsappUrl } from '@/lib/whatsapp';
import { Countdown } from './countdown';

export const BlackFriday = () => {
  if (!blackFridayCampaign.isEnabled) return null;

  return (
    <section aria-labelledby="black-title" className="bg-void py-28 md:py-36">
      <div className="container-page">
        <Reveal variant="scale">
          <div className="grain relative overflow-hidden rounded-[32px] bg-ink p-8 ring-1 ring-line md:p-14">
            <div aria-hidden="true" className="absolute inset-0 bg-[conic-gradient(from_200deg_at_85%_0%,rgb(222_16_79/0.35),transparent_25%,transparent_75%,rgb(222_16_79/0.2))]" />
            <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="mb-4 inline-flex rounded-full bg-paper px-3 py-1 text-xs font-bold tracking-wide text-ink uppercase">Black Friday 2026</p>
                <h2 id="black-title" className="mb-5 text-title font-semibold tracking-[-0.025em]">
                  Na Black Friday, sua loja fica pronta para vender
                </h2>
                <p className="mb-8 max-w-[46ch] text-lead text-mist">
                  Ganhe <strong className="text-paper">{blackFridayCampaign.pixDiscount}</strong> ou <strong className="text-paper">{blackFridayCampaign.cardDiscount}</strong> com o cupom{' '}
                  <strong className="rounded-md bg-brand/15 px-1.5 py-0.5 font-mono text-brand">{blackFridayCampaign.coupon}</strong>. Condição especial por tempo limitado.
                </p>
                <MagneticLink href={buildWhatsappUrl(`Olá! Quero aproveitar a Black Friday da Coder Mundi com o cupom ${blackFridayCampaign.coupon}.`)} isExternal>
                  <WhatsappIcon />
                  Garantir minha condição
                </MagneticLink>
                <p className="mt-4 text-sm text-dust">Condição válida enquanto durar a campanha · Sem compromisso</p>
              </div>
              <div>
                <p className="mb-4 text-sm text-mist">Faltam para a Black Friday 2026</p>
                <Countdown endsAt={blackFridayCampaign.endsAt} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
