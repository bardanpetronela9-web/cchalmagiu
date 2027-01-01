import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';
import { REAL_HOME_PHOTOS } from '../data/siteConfig';
import { toWebpSrc } from '../data/media';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface KidsProgramPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function KidsProgramPage({ onNavigate }: KidsProgramPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Programe pentru copii"
        title="Un loc luminos în care copiii cresc cu valori creștine și bucurie"
        subtitle="Ne dorim ca fiecare copil din zona Hălmagiu să cunoască dragostea lui Dumnezeu într-un mediu prietenos, curat și sigur."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Învățătură biblică pe înțelesul lor
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                Colaborarea cu Vestea Bună România – AMEC
              </h2>
              <p className="text-[var(--text-muted)] leading-relaxed">
                În activitățile noastre cu cei mici colaborăm cu{' '}
                <span className="font-medium text-[var(--text-primary)]">
                  Vestea Bună România – AMEC
                </span>
                , punând la dispoziția copiilor povești biblice, cântări,
                versete ușor de înțeles și activități creative care le cultivă
                bunătatea, respectul și credința în Isus Hristos.
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                O parte importantă a clădirii fostului autoservice este acum în
                plină transformare pentru a deveni un spațiu dedicat special
                copiilor — cu pereți luminoși, scaune potrivite vârstei lor și
                condiții bune pentru orice anotimp.
              </p>
              <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                Pentru informații despre următoarea întâlnire pentru copii, ne
                poți contacta direct prin telefon sau WhatsApp la 0772 211 762.
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={REAL_HOME_PHOTOS.kidsActivity}
                    webpSrc={toWebpSrc(REAL_HOME_PHOTOS.kidsActivity)}
                    alt="Copii reali cântând și lăudându-L pe Dumnezeu la Centrul Creștin Hălmagiu"
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="text-xs text-[var(--text-muted)] mt-2">
                  Fotografie reală — copii cântând în cadrul programului de la Centrul Creștin Hălmagiu.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <figure>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)]">
                <SafeImage
                  src={REAL_HOME_PHOTOS.kidsNativity}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.kidsNativity)}
                  alt="Doi copii privind scena Nașterii Domnului la Centrul Creștin Hălmagiu"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="text-xs text-[var(--text-muted)] mt-2">
                Fotografie reală — copii descoperind povestea Nașterii lui Isus Hristos.
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)]">
                <SafeImage
                  src={REAL_HOME_PHOTOS.renovationKidsRoom}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.renovationKidsRoom)}
                  alt="Lucrări reale de renovare în camera dedicată copiilor"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-[var(--text-muted)] mt-2">
                Fotografie reală — renovarea spațiului dedicat activităților pentru copii.
              </figcaption>
            </figure>
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={() => onNavigate('/galerie-foto')}
              className="text-xs font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
            >
              Vezi toate fotografiile reale în galeria foto
            </button>
          </div>

          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Ajută-ne să finalizăm spațiul pentru copii
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Donațiile tale contribuie direct la renovarea, dotarea și
                pregătirea acestui loc primitor pentru cei mici.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/donatii')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Susține lucrarea</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
