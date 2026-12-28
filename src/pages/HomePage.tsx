import { ArrowRight, Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO, UNDELEMN_INFO } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { PrayerSection } from '../components/PrayerSection';
import { TikTokLiveSection } from '../components/TikTokLiveSection';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="animate-fade-in">
      {/* Hero Section with cohesive generic editorial image */}
      <section className="bg-[var(--surface-band)] border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Hero Text */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
                {SITE_INFO.associationName}
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[var(--text-primary)] leading-[1.1] tracking-tight">
                O comunitate în formare. O Evanghelie simplă. O speranță vie în
                Isus Hristos.
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-[var(--text-muted)] leading-relaxed max-w-xl">
                „Centrul Creștin – Asociația Centru Creștin Hălmagiu este o bază
                creștină în dezvoltare, creată pentru a sluji oamenii și
                comunitatea din zona Hălmagiu. Dorim să facem cunoscută
                Evanghelia simplă prin care oamenii primesc salvarea prin Isus
                Hristos, Fiul lui Dumnezeu.”
              </p>

              <blockquote className="pt-4 border-t border-[var(--border-subtle)] max-w-xl">
                <p className="font-serif italic text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
                  „Eu sunt Calea, Adevărul și Viața. Nimeni nu vine la Tatăl
                  decât prin Mine.”
                </p>
                <footer className="text-xs font-medium text-[var(--accent-gold)] mt-2">
                  Ioan 14:6
                </footer>
              </blockquote>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/cine-suntem')}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
                >
                  Vino să ne cunoști
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/ce-credem')}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors cursor-pointer"
                >
                  Află ce credem
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/sustine-ne')}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors cursor-pointer"
                >
                  Susține-ne
                </button>
              </div>
            </div>

            {/* Generic Editorial Hero Image */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[320px] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.heroHall}
                  alt="Întâlnire comunitară duminicală într-o sală primitoare, cu oameni ascultând predicarea din Biblie"
                  loading="eager"
                  className="w-full h-full object-cover object-[50%_25%]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Program Utility Bar */}
        <div className="bg-[var(--btn-navy-bg)] text-[#FAF8F3]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-center">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#C6A96E] shrink-0" aria-hidden="true" />
              <div className="text-sm">
                <span className="text-[#FAF8F3]/70">Program: </span>
                <span className="font-medium text-white">
                  {SITE_INFO.scheduleTitle}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-center">
              <Clock className="w-4 h-4 text-[#C6A96E] shrink-0" aria-hidden="true" />
              <div className="text-sm font-semibold text-[#C6A96E] tabular-nums">
                {SITE_INFO.scheduleTime}
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <MapPin className="w-4 h-4 text-[#C6A96E] shrink-0" aria-hidden="true" />
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#FAF8F3]/90 hover:text-[#C6A96E] underline underline-offset-4 transition-colors"
              >
                Calea Moților nr. 108, Hălmagiu (Google Maps)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TikTok Channel Link, Notifications & Conditional LIVE Player */}
      <TikTokLiveSection />

      {/* Auto-service transformation story with cohesive generic building image */}
      <section className="py-16 lg:py-24 bg-[var(--surface-band)] border-y border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.building}
                  alt="Imagine ilustrativă a unui centru comunitar renovat într-o zonă de dealuri verzi"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-5">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
                Povestea clădirii noastre
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                Dintr-un fost autoservice, într-o casă a speranței și a
                Cuvântului lui Dumnezeu.
              </h2>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Clădirea în care ne desfășurăm astăzi activitatea a fost cândva
                un autoservice, situat pe Calea Moților nr. 108, în Hălmagiu.
                Pas cu pas, prin muncă, rugăciune și sprijinul oamenilor cu
                inimă bună, o transformăm într-un centru creștin cald, sigur și
                deschis pentru întreaga comunitate.
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Fotografiile reale ale renovării și ale întâlnirilor noastre
                sunt păstrate separat în galeria foto și în secțiunea video.
              </p>
              <div className="flex flex-wrap gap-x-7 gap-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/cine-suntem')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-forest)] dark:text-[#7FD1B2] transition-colors cursor-pointer"
                >
                  <span>Citește povestea noastră</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/galerie-foto')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <span>Vezi fotografiile reale</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Key Areas with cohesive generic editorial images */}
      <section className="py-16 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
              Slujiri și direcții
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
              Cum dorim să fim alături de oamenii din Hălmagiu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kids */}
            <article className="flex flex-col border-t border-[var(--border-subtle)] pt-6 space-y-4">
              <div className="aspect-[4/3] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.kidsRoom}
                  alt="Spațiu luminos pentru activități și povești biblice pentru copii"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-xs text-[var(--accent-gold)] font-medium">
                01. Generația următoare
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Programe pentru copii
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                Învățătură biblică pe înțelesul copiilor, jocuri, cântare și
                colaborare cu Vestea Bună România – AMEC, într-un spațiu pe care
                îl construim special pentru ei.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/programe-pentru-copii')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] transition-colors cursor-pointer self-start"
              >
                <span>Află mai multe</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>

            {/* Community Help */}
            <article className="flex flex-col border-t border-[var(--border-subtle)] pt-6 space-y-4">
              <div className="aspect-[4/3] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.careHands}
                  alt="Sprijin, apropiere de oameni și rugăciune în comunitate"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-xs text-[var(--accent-gold)] font-medium">
                02. Aproape de oameni
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Ajutor pentru comunitate
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                Sprijinim persoanele aflate în dificultate și persoanele cu
                dizabilități, oferind rugăciune, ascultare și ajutor concret,
                după posibilitățile noastre.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/ajutor-pentru-comunitate')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] transition-colors cursor-pointer self-start"
              >
                <span>Află mai multe</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>

            {/* Christian TV */}
            <article className="flex flex-col border-t border-[var(--border-subtle)] pt-6 space-y-4">
              <div className="aspect-[4/3] rounded-md overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.tvStudio}
                  alt="Studio calm de dialog și televiziune creștină"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-xs text-[var(--accent-gold)] font-medium">
                03. Evanghelie fără etichete
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Televiziunea creștină
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                Împreună cu proiectul nostru partener Lumina Vie TV (
                {SITE_INFO.sisterSiteDisplay}), construim o platformă deschisă
                unde invitați din diferite confesiuni vorbesc cu respect despre
                Dumnezeu și Biblie.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/televiziunea-crestina')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <span>Despre proiect</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={SITE_INFO.sisterSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>luminavietv.ro</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Clickable Banner: Undelemn Special Biblic — chiar înainte de secțiunea de rugăciune */}
      <section className="py-16 lg:py-20 bg-transparent border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/undelemn-sfant')}
            className="group w-full text-left bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-md overflow-hidden transition-colors cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[260px] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={UNDELEMN_INFO.image}
                  alt="Undelemn Special Biblic 10 ml — sticluță cu bilă metalică și cele 5 componente biblice"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
                <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
                  Dar de recunoștință pentru primii donatori · {UNDELEMN_INFO.scriptureRef}
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                  Donează minim 250 Lei și primești gratuit Undelemn Special Biblic (10 ml)
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
                  Pregătit conform Scripturii din cele 5 componente în cantități
                  proporționate biblic. Nu se vinde — este oferit gratuit ca
                  semn de recunoștință pentru susținerea Centrului Creștin
                  Hălmagiu. Transportul este gratuit pe teritoriul României.
                </p>
                <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2] group-hover:text-[var(--text-primary)] transition-colors">
                  <span>Vezi toate detaliile și modul de primire</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Prayer Request Section */}
      <PrayerSection onNavigate={onNavigate} />

      {/* Warm Closing CTA */}
      <section className="py-16 lg:py-20 bg-[var(--surface-band)]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
            Împreună pentru comunitate
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            Dorești să ne cunoști sau să ne fii alături în această lucrare?
          </h2>
          <p className="text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
            Te așteptăm cu brațele deschise în fiecare duminică de la ora 15:00
            la Calea Moților nr. 108, Hălmagiu. Poți vizita galeria foto și
            secțiunea video cu imaginile reale ale centrului sau ne poți
            sprijini printr-o donație.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/donatii')}
              className="px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors cursor-pointer"
            >
              Susține lucrarea
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/galerie-foto')}
              className="px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors cursor-pointer"
            >
              Galerie foto
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/videoclipuri')}
              className="px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors cursor-pointer"
            >
              Videoclipuri
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors cursor-pointer"
            >
              Contact și hartă
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
