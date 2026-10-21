import Image from 'next/image';
import { pageAnchors, siteConfig } from '@/config/site';
import { buildWhatsappUrl } from '@/lib/whatsapp';

export const Footer = () => (
  <footer className="border-t border-line bg-void pt-16 pb-28 lg:pb-12">
    <div className="container-page">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/brand/logo.png" alt="Coder Mundi" width={520} height={467} className="mb-5 h-auto w-40" />
          <p className="max-w-[38ch] text-mist">
            Agência especialista em criação de lojas virtuais Nuvemshop e Shopify. Colocamos sua marca para vender no mundo.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <h3 className="mb-4 font-semibold">Nesta página</h3>
          <ul className="grid gap-2.5">
            {pageAnchors.map((anchor) => (
              <li key={anchor.id}>
                <a href={`#${anchor.id}`} className="text-mist transition-colors hover:text-paper">
                  {anchor.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="mb-4 font-semibold">Contato</h3>
          <ul className="grid gap-2.5 text-mist">
            <li>
              <a href={buildWhatsappUrl('Olá! Vim pelo site da Coder Mundi.')} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                WhatsApp {siteConfig.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-paper">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                Instagram {siteConfig.instagramHandle}
              </a>
            </li>
            <li>
              {siteConfig.city}, {siteConfig.region}
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-dust">
        <p>© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</p>
        <p>Nuvemshop e Shopify são marcas de seus respectivos donos.</p>
      </div>
    </div>
  </footer>
);
