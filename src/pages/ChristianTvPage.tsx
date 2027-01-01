import { ArrowRight, ExternalLink, Info, Users } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO, TV_VOLUNTEER_ROLES } from '../data/siteConfig';
import { toWebpSrc } from '../data/media';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface ChristianTvPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ChristianTvPage({ onNavigate }: ChristianTvPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Proiect media în dezvoltare"
        title="Lumina Vie TV — o platformă creștină nondenominațională"
        subtitle="Un proiect creștin nondenominațional în dezvoltare, dedicat dialogului respectuos între confesiuni, emisiunilor biblice, interviurilor, mărturiilor și rugăciunii."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Clear status notice: own TV does NOT broadcast yet */}
          <div className="bg-[var(--surface-card)] border-l-4 border-[var(--accent-gold)] border-y border-r border-y-[var(--border-subtle)] border-r-[var(--border-subtle)] rounded-r-xl p-5 sm:p-6 flex items-start gap-3.5 max-w-4xl">
            <Info className="w-5 h-5 text-[var(--accent-gold-text)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
              <strong className="text-[var(--text-primary)]">
                Precizare importantă: televiziunea proprie nu emite încă.
              </strong>{' '}
              Proiectul{' '}
              <a
                href={SITE_INFO.sisterSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent-link)] underline underline-offset-2"
              >
                luminavietv.ro
              </a>{' '}
              se află în etapă de dezvoltare și pregătire a echipei de voluntari.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
                Viziune media · {SITE_INFO.sisterSiteDisplay}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                Dialog respectuos, emisiuni biblice, interviuri, mărturii și rugăciune
              </h2>
              <p className="text-[var(--text-body)] leading-relaxed">
                Lumina Vie TV este un proiect creștin nondenominațional care își
                propune să ofere un spațiu de dialog respectuos între
                confesiunile creștine, fără favorizarea sau denigrarea vreunei
                biserici. Accentul este pus pe Dumnezeu, pe Sfânta Scriptură și
                pe Evanghelia lui Isus Hristos.
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Portalul{' '}
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent-link)] underline underline-offset-2"
                >
                  {SITE_INFO.sisterSiteName} ({SITE_INFO.sisterSiteDisplay})
                </a>{' '}
                este administrat de aceeași asociație — {SITE_INFO.associationName}.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-lg transition-colors"
                >
                  <span>Vizitează {SITE_INFO.sisterSiteDisplay}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/donatii')}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Susține proiectul</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={EDITORIAL_IMAGES.tvStudio}
                    webpSrc={toWebpSrc(EDITORIAL_IMAGES.tvStudio)}
                    alt="Imagine ilustrativă pentru conceptul de studio Lumina Vie TV — nu reprezintă studioul actual"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs italic text-[var(--text-muted)] mt-2.5">
                  Imagine ilustrativă de concept — nu reprezintă un studio real al
                  asociației. Televiziunea proprie nu emite încă.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Volunteer Invitation across all TV disciplines */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-7 sm:p-10 space-y-6 editorial-shadow">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-soft)] pb-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
                  <Users className="w-4 h-4 text-[var(--accent-gold-text)]" aria-hidden="true" />
                  <span>Căutăm voluntari media</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Invităm voluntari din toate domeniile televiziunii
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Dacă ai experiență sau pur și simplu dorința sinceră de a
                  învăța și a sluji în acest proiect, ne bucurăm să te cunoaștem.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/implica-te')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
              >
                <span>Înscrie-te ca voluntar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TV_VOLUNTEER_ROLES.map((role, idx) => (
                <div
                  key={role}
                  className="bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="font-serif text-lg font-semibold text-[var(--accent-gold-text)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer box */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-7 sm:p-9 max-w-4xl space-y-3">
            <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold-text)]">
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
