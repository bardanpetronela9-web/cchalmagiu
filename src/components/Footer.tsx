import { ExternalLink, Mail, Phone } from 'lucide-react';
import type { PageRoute } from '../types';
import { LEGAL_LINKS, SITE_INFO } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--footer-bg)] text-[#FAF8F3] border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand & Mission */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white tracking-tight">
              {SITE_INFO.brandShort}
            </h2>
            <p className="text-sm text-[#FAF8F3]/75 leading-relaxed max-w-xs">
              {SITE_INFO.associationName} — o comunitate creștină în formare,
              dedicată Evangheliei simple a lui Isus Hristos și slujirii
              oamenilor din zona Hălmagiu.
            </p>
            <div className="pt-2 text-xs text-[#C6A96E] font-medium">
              {SITE_INFO.scheduleTime}
            </div>
          </div>

          {/* Column 2: Comunitate & Slujiri */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Comunitate și slujiri
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/75">
              {[
                { label: 'Cine suntem', route: '/cine-suntem' as PageRoute },
                { label: 'Ce credem', route: '/ce-credem' as PageRoute },
                { label: 'Slujiri și proiecte', route: '/slujiri-si-proiecte' as PageRoute },
                { label: 'Programe pentru copii', route: '/programe-pentru-copii' as PageRoute },
                { label: 'Ajutor pentru comunitate', route: '/ajutor-pentru-comunitate' as PageRoute },
                { label: 'Televiziunea creștină', route: '/televiziunea-crestina' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#C6A96E] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Media & Susținere */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Media și susținere
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/75">
              {[
                { label: 'Galerie foto', route: '/galerie-foto' as PageRoute },
                { label: 'Videoclipuri', route: '/videoclipuri' as PageRoute },
                { label: 'Susține-ne', route: '/sustine-ne' as PageRoute },
                { label: 'Donații (IBAN și card)', route: '/donatii' as PageRoute },
                { label: 'Undelemn Special Biblic (10 ml)', route: '/undelemn-sfant' as PageRoute },
                { label: 'Contact și rugăciune', route: '/contact' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#C6A96E] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C6A96E] hover:text-white transition-colors"
                >
                  <span>Portal partener: {SITE_INFO.sisterSiteDisplay}</span>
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
            <div className="space-y-3 text-sm text-[#FAF8F3]/80">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#C6A96E] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#C6A96E] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#C6A96E] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C6A96E] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay} (Tel / WhatsApp)</span>
              </a>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-[#FAF8F3]/65 hover:text-[#C6A96E] leading-relaxed pt-1 transition-colors"
              >
                {SITE_INFO.address}
                <br />
                CUI: {SITE_INFO.cui} · Vezi pe Google Maps
              </a>
              <a
                href={SITE_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F3]/85 hover:text-[#C6A96E] transition-colors pt-1"
              >
                <span>Canalul nostru YouTube</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.tiktokProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-[#FAF8F3]/85 hover:text-[#C6A96E] transition-colors"
              >
                <span>TikTok: {SITE_INFO.tiktokHandle}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Hairline Row */}
        <div className="mt-14 pt-8 border-t border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#FAF8F3]/60">
          <div>
            © {year} {SITE_INFO.associationName}. Toate drepturile rezervate.
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="hover:text-[#FAF8F3] transition-colors cursor-pointer text-left"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
