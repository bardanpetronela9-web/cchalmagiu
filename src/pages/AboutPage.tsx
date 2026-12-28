import { ArrowRight, ExternalLink } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Cine suntem"
        title="O comunitate creștină la început de drum, cu inima deschisă spre oameni."
        subtitle="Asociația Centru Creștin Hălmagiu s-a născut din dorința sinceră de a face cunoscută Evanghelia lui Isus Hristos și de a oferi un sprijin real oamenilor din zona Hălmagiu."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Editorial reading column */}
            <div className="lg:col-span-7 space-y-6 text-[var(--text-body)] leading-[1.78]">
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                De la un fost autoservice, la un Centru Creștin
              </h2>
              <p>
                Clădirea în care ne desfășurăm astăzi activitatea a fost cândva
                un autoservice. Când privim spre acești pereți, nu vedem doar
                o construcție industrială pe care o renovăm pas cu pas, ci o
                mărturie vie despre felul în care Dumnezeu transformă locuri și
                vieți.
              </p>
              <p>
                Cu răbdare, muncă voluntară și generozitatea celor care cred în
                această viziune, transformăm spațiul într-un centru primitor:
                am amenajat sala principală pentru întâlnirile duminicale și
                renovăm încăperile dedicate copiilor și activităților pentru
                comunitate.
              </p>

              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] pt-4">
                Simplitate, respect și apropiere de oameni
              </h2>
              <p>
                Suntem o comunitate aflată la început, fără pretenții și fără
                etichete confesionale. Dorim să fim un loc liniștit și deschis,
                unde orice om — indiferent de trecutul sau situația lui — poate
                veni să asculte Cuvântul lui Dumnezeu, să pună întrebări sincere
                și să simtă că este primit cu dragoste și respect.
              </p>
              <p>
                Centrul Creștin Hălmagiu este înrudit ca viziune și administrare
                cu proiectul televiziunii creștine{' '}
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--accent-forest)] dark:text-[#7FD1B2] underline underline-offset-2 inline-flex items-center gap-1"
                >
                  <span>{SITE_INFO.sisterSiteName} ({SITE_INFO.sisterSiteDisplay})</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                , prin care dorim să ducem mesajul Evangheliei și dincolo de
                pereții clădirii noastre.
              </p>

              <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold text-[var(--accent-gold)] mb-1">
                    Întâlnire săptămânală
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {SITE_INFO.scheduleTitle}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] mt-0.5 tabular-nums">
                    {SITE_INFO.scheduleTime}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[var(--accent-gold)] mb-1">
                    Date asociație
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {SITE_INFO.associationName}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] mt-0.5">
                    CUI {SITE_INFO.cui} · Hălmagiu, jud. Arad
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/ce-credem')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
                >
                  <span>Află ce credem</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/sustine-ne')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors cursor-pointer"
                >
                  <span>Susține renovarea</span>
                </button>
              </div>
            </div>

            {/* Side generic editorial photos */}
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-[16/10] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.building}
                  alt="Imagine ilustrativă a unui centru comunitar creștin"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="aspect-[16/10] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.heroHall}
                  alt="Sală de întâlnire creștină luminoasă și primitoare"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="aspect-[4/3] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.openBible}
                  alt="Sfânta Scriptură deschisă pe o masă de lemn"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/galerie-foto')}
                className="text-xs font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
              >
                Vezi fotografiile reale ale centrului în galeria foto
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
