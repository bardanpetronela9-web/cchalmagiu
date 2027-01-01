import { ArrowRight, ExternalLink } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO, UNDELEMN_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface SupportPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function SupportPage({ onNavigate }: SupportPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Susține-ne"
        title="Împreună ridicăm un loc al speranței în Hălmagiu"
        subtitle="Centrul nostru este în dezvoltare. Fiecare rugăciune, mână de ajutor și donație contribuie direct la renovarea clădirii și la spațiul pentru copii."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Un mesaj sincer din inima noastră
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                Suntem la început și construim pas cu pas, prin harul lui
                Dumnezeu.
              </h2>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Clădirea fostului autoservice pe care o transformăm într-un
                centru creștin se află în plină renovare. Am făcut deja pași
                importanți în sala principală, însă mai avem nevoie de sprijin
                pentru finalizarea lucrărilor, amenajarea completă a spațiului
                pentru copii și organizarea activităților comunitare.
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Nu există donații prea mici. Fiecare gest sincer este folosit cu
                responsabilitate pentru lucrarea Evangheliei, pentru copii,
                pentru sprijinirea persoanelor cu dizabilități și pentru
                dezvoltarea proiectului media{' '}
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--accent-forest)] dark:text-[#8EC5D6] underline underline-offset-2 inline-flex items-center gap-1"
                >
                  <span>{SITE_INFO.sisterSiteName}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                .
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/donatii')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors cursor-pointer"
                >
                  <span>Susține lucrarea</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/undelemn-sfant')}
                  className="px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-card)] rounded-md transition-colors cursor-pointer"
                >
                  Darul Undelemn Special Biblic (10 ml)
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={EDITORIAL_IMAGES.building}
                    webpSrc={EDITORIAL_IMAGES.building.replace(/\.jpg$/i, '.webp')}
                    alt="Imagine ilustrativă a unui centru creștin renovat"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs italic text-[var(--text-muted)] mt-2">
                  Imagine ilustrativă — fotografiile reale ale clădirii se află în Galeria foto.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 3 transparent funding priorities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[var(--border-subtle)] pt-14">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--accent-gold-text)]">01</div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Renovarea clădirii
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Finisaje, izolație, încălzire și dotări de bază pentru ca
                întâlnirile să se desfășoare în condiții bune tot timpul
                anului.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--accent-gold-text)]">02</div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Spațiul pentru copii
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Mobilier adaptat vârstei copiilor, materiale biblice și
                amenajarea încăperilor pentru programe educative și creative.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--accent-gold-text)]">03</div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Comunitate și televiziune
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Activități de ajutorare pentru oameni în nevoie, sprijinirea
                persoanelor cu dizabilități și dezvoltarea emisiunilor Lumina
                Vie TV.
              </p>
            </div>
          </div>

          {/* Gratitude Gift Teaser */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl overflow-hidden editorial-shadow">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-4 aspect-[4/3] md:aspect-auto bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={UNDELEMN_INFO.image}
                  alt="Undelemn Special Biblic 10 ml pe pânză de in cu ingrediente biblice"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-8 p-7 sm:p-9 flex flex-col justify-center space-y-3">
                <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
                  Semn de recunoștință
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Undelemn Special Biblic (10 ml) — dăruit cu recunoștință
                </h3>
                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                  Nu punem preț pe ceea ce este sfânt și nu vindem un astfel de
                  dar. La o donație de la 250 Lei, acest flacon pregătit după
                  rânduiala Scripturii este felul nostru simplu de a spune
                  mulțumesc — cu livrare gratuită pe teritoriul României.
                </p>
                <div className="pt-1 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/donatii')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <span>Susține lucrarea</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/undelemn-sfant')}
                    className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] underline underline-offset-2 cursor-pointer"
                  >
                    Vezi detalii despre undelemn
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
