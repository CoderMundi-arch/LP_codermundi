import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/cn';

type SectionHeadingTone = 'dark' | 'light';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  tone?: SectionHeadingTone;
  id: string;
}

/** Cabeçalho padrão das seções: título à esquerda, texto de apoio à direita. */
export const SectionHeading = ({ eyebrow, title, lead, tone = 'dark', id }: SectionHeadingProps) => (
  <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-16">
    <div>
      <p className={cn('mb-5 inline-flex items-center gap-3 text-sm font-medium', tone === 'dark' ? 'text-mist' : 'text-graphite')}>
        <span aria-hidden="true" className="h-px w-8 bg-brand" />
        {eyebrow}
      </p>
      <Reveal variant="clip">
        <h2 id={id} className="max-w-[18ch] text-title font-semibold tracking-[-0.025em] text-balance-safe">
          {title}
        </h2>
      </Reveal>
    </div>
    <Reveal delay={0.1}>
      <p className={cn('max-w-[52ch] text-lead md:justify-self-end', tone === 'dark' ? 'text-mist' : 'text-graphite')}>{lead}</p>
    </Reveal>
  </div>
);
