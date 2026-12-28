import { ArrowRight, ExternalLink } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface ChristianTvPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ChristianTvPage({ onNavigate }: ChristianTvPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Proiectul televiziunii creștine"
        title="O platformă creștină fără etichetă confesională"
        subtitle="În parteneriat strâns cu Lumina Vie TV (luminavietv.ro), dezvoltăm un spațiu media dedicat lui Dumnezeu, Bibliei și Evangheliei simple a lui Isus Hristos."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
                Viziune media · {SITE_INFO.sisterSiteDisplay}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                Respect între oameni. Accent pe Dumnezeu, nu pe competiții.
              </h2>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Ne propunem o platformă unde invitați din diferite confesiuni
                creștine pot vorbi cu respect și bun-simț, fără favorizarea sau
                denigrarea vreunei biserici. Accentul este pus pe Dumnezeu, pe
                Sfânta Scriptură și pe Evanghelia lui Isus Hristos, nu pe
                dispute sau competiții între oameni și organizații.
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Site-ul nostru este înrudit cu portalul{' '}
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] underline underline-offset-2"
                >
                  {SITE_INFO.sisterSiteName} ({SITE_INFO.sisterSiteDisplay})
                </a>
                , administrat de aceeași asociație —{' '}
                {SITE_INFO.associationName}.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors"
                >
                  <span>Vizitează {SITE_INFO.sisterSiteDisplay}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/donatii')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-card)] rounded-md transition-colors cursor-pointer"
                >
                  <span>Susține proiectul</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.tvStudio}
                  alt="Studio calm de dialog și televiziune creștină fără etichete confesionale"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Disclaimer box */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-7 sm:p-9 max-w-4xl space-y-3">
            <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
              Precizare editorială și disclaimer
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              Responsabilitatea opiniilor exprimate
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Opiniile invitaților aparțin exclusiv acestora și nu reprezintă
              automat poziția oficială a Asociației Centru Creștin Hălmagiu.
              Întregul conținut trebuie prezentat cu respect, fără discriminare,
              calomnie, incitare la ură sau atacuri la persoană.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
