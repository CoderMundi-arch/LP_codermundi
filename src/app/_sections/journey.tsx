import { JourneyScroller } from './journey-scroller';

export const Journey = () => (
  <section aria-labelledby="jornada-title" className="bg-void">
    <h2 id="jornada-title" className="sr-only">
      A experiência de compra que construímos, etapa por etapa
    </h2>
    <JourneyScroller />
  </section>
);
