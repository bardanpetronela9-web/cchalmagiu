import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES } from '../data/siteConfig';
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

      <section className="py-16 lg:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-wider text-[#A68443]">
                Învățătură biblică pe înțelesul lor
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14243D] leading-tight">
                Colaborarea cu Vestea Bună România – AMEC
              </h2>
              <p className="text-[#4A5A70] leading-relaxed">
                În activitățile noastre cu cei mici colaborăm cu{' '}
                <span className="font-medium text-[#14243D]">
                  Vestea Bună România – AMEC
                </span>
                , punând la dispoziția copiilor povești biblice, cântări,
                versete ușor de înțeles și activități creative care le cultivă
                bunătatea, respectul și credința în Isus Hristos.
              </p>
              <p className="text-[#4A5A70] leading-relaxed">
                O parte importantă a clădirii fostului autoservice este acum în
                plină transformare pentru a deveni un spațiu dedicat special
                copiilor — cu pereți luminoși, scaune potrivite vârstei lor și
                condiții bune pentru orice anotimp.
              </p>
              <p className="text-xs text-[#4A5A70] pt-2 border-t border-[#E7E0D2]">
                Pentru informații despre următoarea întâlnire pentru copii, ne
                poți contacta direct prin telefon sau WhatsApp la 0772 211 762.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-md overflow-hidden bg-[#EFEAE0]">
                <SafeImage
                  src={EDITORIAL_IMAGES.kidsRoom}
                  alt="Imagine ilustrativă a unui spațiu luminos dedicat activităților pentru copii"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] rounded-md overflow-hidden bg-[#EFEAE0]">
              <SafeImage
                src={EDITORIAL_IMAGES.openBible}
                alt="Biblia deschisă în lumină caldă"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="aspect-[4/3] rounded-md overflow-hidden bg-[#EFEAE0]">
              <SafeImage
                src={EDITORIAL_IMAGES.heroHall}
                alt="Spațiu primitor și liniștit pentru întâlnirile comunității"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={() => onNavigate('/galerie-foto')}
              className="text-xs font-semibold text-[#1E4335] hover:text-[#14243D] underline underline-offset-4 cursor-pointer"
            >
              Vezi fotografiile reale ale programelor pentru copii în galeria foto
            </button>
          </div>

          <div className="bg-white border border-[#E7E0D2] rounded-md p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14243D]">
                Ajută-ne să finalizăm spațiul pentru copii
              </h3>
              <p className="text-sm text-[#4A5A70] leading-relaxed">
                Donațiile tale contribuie direct la renovarea, dotarea și
                pregătirea acestui loc primitor pentru cei mici.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/donatii')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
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
