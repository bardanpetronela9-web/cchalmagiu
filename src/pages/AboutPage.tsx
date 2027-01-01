import { ArrowRight, ExternalLink } from 'lucide-react';
import type { PageRoute } from '../types';
import { REAL_HOME_PHOTOS, SITE_INFO } from '../data/siteConfig';
import { toWebpSrc } from '../data/media';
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
        title="O comunitate creștină deschisă tuturor, cu inima orientată spre oameni."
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
                un autoservice, situat pe Calea Moților nr. 108, în Hălmagiu.
                Pas cu pas, prin muncă voluntară, rugăciune și sprijinul
                oamenilor cu inimă bună, o transformăm într-un spațiu primitor
                dedicat Cuvântului lui Dumnezeu, copiilor și comunității.
              </p>

              {/* Confirmed real stages only — no invented dates or figures */}
              <div className="border-l-2 border-[var(--accent-gold)] pl-5 space-y-4 my-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
                    Etapa 1 · Înainte
                  </div>
                  <p className="text-sm text-[var(--text-body)]">
                    Fosta clădire de autoservice de pe Calea Moților nr. 108 (DN76), Hălmagiu.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
                    Etapa 2 · În desfășurare
                  </div>
                  <p className="text-sm text-[var(--text-body)]">
                    Amenajarea și vopsirea încăperii pentru copii, îmbunătățirea
                    sălii principale și pregătirea lucrărilor de finisare.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
                    Etapa 3 · În prezent
                  </div>
                  <p className="text-sm text-[var(--text-body)]">
                    Sala principală găzduiește întâlnirile duminicale săptămânale
                    de la ora 15:00, în timp ce lucrările de renovare continuă.
                  </p>
                </div>
              </div>

              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] pt-4">
                Simplitate, respect și apropiere de oameni
              </h2>
              <p>
                Suntem o comunitate aflată în dezvoltare, fără etichete
                confesionale. Dorim să fim un loc liniștit și deschis, unde
                orice om poate veni să asculte Cuvântul lui Dumnezeu, să pună
                întrebări sincere și să fie primit cu dragoste și respect.
              </p>
              <p>
                Centrul Creștin Hălmagiu este înrudit ca viziune și administrare
                cu proiectul media creștin nondenominațional în dezvoltare{' '}
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--accent-link)] underline underline-offset-2 inline-flex items-center gap-1"
                >
                  <span>{SITE_INFO.sisterSiteName} ({SITE_INFO.sisterSiteDisplay})</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                . Televiziunea proprie nu emite încă.
              </p>

              <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold text-[var(--accent-gold-text)] mb-1">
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
                  <div className="text-xs font-semibold text-[var(--accent-gold-text)] mb-1">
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
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Află ce credem</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/implica-te')}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Implică-te ca voluntar</span>
                </button>
              </div>
            </div>

            {/* Real gallery photos documenting transformation */}
            <div className="lg:col-span-5 space-y-6">
              <figure>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={REAL_HOME_PHOTOS.beforeExterior}
                    webpSrc={toWebpSrc(REAL_HOME_PHOTOS.beforeExterior)}
                    alt="Vedere reală Google Street View cu fostul autoservice de pe Calea Moților nr. 108"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-[var(--text-muted)] mt-2">
                  Foto reală (înainte) — vedere Street View, Calea Moților nr. 108.
                </figcaption>
              </figure>

              <figure>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={REAL_HOME_PHOTOS.renovationKidsRoom}
                    webpSrc={toWebpSrc(REAL_HOME_PHOTOS.renovationKidsRoom)}
                    alt="Lucrări reale de renovare în spațiul destinat copiilor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-[var(--text-muted)] mt-2">
                  Foto reală — renovare în spațiul dedicat copiilor.
                </figcaption>
              </figure>

              <figure>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={REAL_HOME_PHOTOS.heroGathering}
                    webpSrc={toWebpSrc(REAL_HOME_PHOTOS.heroGathering)}
                    alt="Întâlnire duminicală reală în sala principală a Centrului Creștin Hălmagiu"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="text-xs text-[var(--text-muted)] mt-2">
                  Foto reală (după amenajare) — întâlnire duminicală în sala principală.
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={() => onNavigate('/galerie-foto')}
                className="text-xs font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
              >
                Vezi toate fotografiile reale în galeria foto
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
