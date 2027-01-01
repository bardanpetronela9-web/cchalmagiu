import type { MouseEvent as ReactMouseEvent } from 'react';
import { ExternalLink, Mail, Phone } from 'lucide-react';
import type { PageRoute } from '../types';
import { LEGAL_LINKS, SITE_INFO } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLink = (route: PageRoute, e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[var(--footer-bg)] text-[#FAF8F3] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand & Mission */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white tracking-tight">
              {SITE_INFO.brandShort}
            </h2>
            <p className="text-sm text-[#FAF8F3]/80 leading-relaxed max-w-xs">
              {SITE_INFO.associationName} — o comunitate creștină deschisă
              tuturor, dedicată Cuvântului lui Dumnezeu, rugăciunii și slujirii
              oamenilor din Hălmagiu.
            </p>
            <div className="pt-2 text-xs text-[#DFBA73] font-medium">
              În fiecare duminică, ora 15:00 • Calea Moților nr. 108
            </div>
          </div>

          {/* Column 2: Comunitate & Slujiri */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Comunitate și slujiri
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF8F3]/80">
              {[
                { label: 'Cine suntem', route: '/cine-suntem' as PageRoute },
                { label: 'Ce credem', route: '/ce-credem' as PageRoute },
                { label: 'Slujiri și proiecte', route: '/slujiri-si-proiecte' as PageRoute },
                { label: 'Programe pentru copii', route: '/programe-pentru-copii' as PageRoute },
                { label: 'Ajutor pentru comunitate', route: '/ajutor-pentru-comunitate' as PageRoute },
                { label: 'Implică-te și voluntariat', route: '/implica-te' as PageRoute },
                { label: 'Televiziunea creștină', route: '/televiziunea-crestina' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleLink(link.route, e)}
                    className="inline-block py-0.5 hover:text-[#DFBA73] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Media & Susținere */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Media și susținere
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF8F3]/80">
              {[
                { label: 'Galerie foto', route: '/galerie-foto' as PageRoute },
                { label: 'Videoclipuri', route: '/videoclipuri' as PageRoute },
                { label: 'Susține-ne', route: '/sustine-ne' as PageRoute },
                { label: 'Donații (IBAN și card)', route: '/donatii' as PageRoute },
                { label: 'Undelemn Special Biblic (10 ml)', route: '/undelemn-sfant' as PageRoute },
                { label: 'Contact și rugăciune', route: '/contact' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleLink(link.route, e)}
                    className="inline-block py-0.5 hover:text-[#DFBA73] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DFBA73] hover:text-white transition-colors"
                >
                  <span>Proiect partener: {SITE_INFO.sisterSiteDisplay}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Contact direct
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/85">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#DFBA73] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#DFBA73] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#DFBA73] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#DFBA73] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay} (Tel / WhatsApp)</span>
              </a>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-[#FAF8F3]/75 hover:text-[#DFBA73] leading-relaxed pt-1 transition-colors"
              >
                {SITE_INFO.address}
                <br />
                CUI: {SITE_INFO.cui} · Vezi pe Google Maps
              </a>
              <a
                href={SITE_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F3]/85 hover:text-[#DFBA73] transition-colors pt-1"
              >
                <span>Canalul nostru YouTube</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.tiktokProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-[#FAF8F3]/85 hover:text-[#DFBA73] transition-colors"
              >
                <span>TikTok: {SITE_INFO.tiktokHandle}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Hairline Row */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#FAF8F3]/75">
          <div>
            © {year} {SITE_INFO.associationName}. Toate drepturile rezervate.
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLink(item.route, e)}
                className="hover:text-[#FAF8F3] transition-colors text-left"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
