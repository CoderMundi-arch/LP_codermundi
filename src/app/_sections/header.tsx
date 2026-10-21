import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { MagneticLink } from '@/components/magnetic-link';
import { pageAnchors } from '@/config/site';
import { HeaderShell } from './header-shell';

export const Header = () => (
  <HeaderShell>
    <div className="container-page flex h-[76px] items-center justify-between gap-6">
      <a href="#inicio" aria-label="Coder Mundi, voltar ao início" className="shrink-0">
        <Image src="/brand/wordmark.png" alt="Coder Mundi" width={360} height={190} priority className="h-10 w-auto" />
      </a>
      <nav aria-label="Seções da página" className="hidden items-center gap-1 rounded-full bg-surface/60 p-1 ring-1 ring-line backdrop-blur-md lg:flex">
        {pageAnchors.map((anchor) => (
          <a
            key={anchor.id}
            href={`#${anchor.id}`}
            data-anchor={anchor.id}
            className="rounded-full px-4 py-2 text-[0.92rem] font-medium text-mist transition-colors duration-300 hover:text-paper data-[active=true]:bg-paper data-[active=true]:text-ink"
          >
            {anchor.label}
          </a>
        ))}
      </nav>
      <MagneticLink href="#orcamento" className="min-h-11 px-5 text-[0.92rem]">
        <span className="hidden sm:inline">Solicitar orçamento</span>
        <span className="sm:hidden">Orçamento</span>
        <ArrowRight />
      </MagneticLink>
    </div>
  </HeaderShell>
);
