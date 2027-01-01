import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface CommunityHelpPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function CommunityHelpPage({ onNavigate }: CommunityHelpPageProps) {
  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Ajutor pentru comunitate"
        title="Aproape de cei care au nevoie de sprijin, ascultare și nădejde"
        subtitle="Credem că dragostea lui Dumnezeu se arată nu doar prin vorbe, ci și prin grija concretă față de oamenii din jurul nostru."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-[var(--text-body)] leading-[1.78]">
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Sprijinirea persoanelor cu dizabilități
              </h2>
              <p>
                Una dintre preocupările inimii noastre este sprijinirea
                persoanelor cu dizabilități și a familiilor acestora. Fiecare
                om are demnitate și valoare înaintea lui Dumnezeu, iar dorința
                noastră este să amenajăm un spațiu accesibil, cald și primitor,
                unde nimeni nu se simte uitat sau marginalizat.
              </p>

              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] pt-2">
                Sprijin moral, spiritual și ajutor practic
              </h2>
              <p>
                Pe măsură ce comunitatea noastră crește și resursele o permit,
                dorim să fim alături de familii aflate în nevoie, persoane
                vârstnice, bolnavi și oricine trece printr-o perioadă grea.
                Oferim timp pentru ascultare, rugăciune sinceră și sprijin
                practic în limita posibilităților noastre.
              </p>

              <div className="pt-6 border-t border-[var(--border-subtle)] space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Cunoști pe cineva care are nevoie de ajutor sau rugăciune?
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Ne poți scrie cu încredere prin pagina de contact sau ne poți
                  apela direct. Nu promitem soluții miraculoase din puterea
                  noastră, dar promitem respect, discreție și implicare sinceră
                  acolo unde putem ajuta.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
                  >
                    <span>Ia legătura cu noi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/donatii')}
                    className="px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-card)] rounded-md transition-colors cursor-pointer"
                  >
                    Susține această lucrare
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <figure>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)]">
                  <SafeImage
                    src={EDITORIAL_IMAGES.careHands}
                    webpSrc={EDITORIAL_IMAGES.careHands.replace(/\.jpg$/i, '.webp')}
                    alt="Sprijin, ascultare și apropiere de oamenii aflați în nevoie"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs italic text-[var(--text-muted)] mt-2">
                  Imagine ilustrativă.
                </figcaption>
              </figure>

              <figure>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)]">
                  <SafeImage
                    src={EDITORIAL_IMAGES.openBible}
                    webpSrc={EDITORIAL_IMAGES.openBible.replace(/\.jpg$/i, '.webp')}
                    alt="Sfânta Scriptură deschisă — speranță și încurajare"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs italic text-[var(--text-muted)] mt-2">
                  Imagine ilustrativă.
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={() => onNavigate('/galerie-foto')}
                className="text-xs font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
              >
                Vezi fotografiile reale ale comunității în galeria foto
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
