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
      {/* Hero Section: Warm Editorial Split */}
      <section className="relative bg-[var(--surface-band)] border-b border-[var(--border-subtle)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 2xl:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold)]">
                <span aria-hidden="true" className="w-8 h-[1.5px] bg-[var(--accent-gold)]" />
                <span>{SITE_INFO.associationName}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] min-[1920px]:text-[3.85rem] font-semibold text-[var(--text-primary)] leading-[1.12] tracking-tight">
                O comunitate în formare. O Evanghelie simplă. O speranță vie în
                Isus Hristos.
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-[var(--text-body)] leading-relaxed max-w-xl">
                Centrul Creștin – Asociația Centru Creștin Hălmagiu este o casă
                creștină în dezvoltare, creată pentru a sluji oamenii și
                comunitatea din zona Hălmagiu. Dorim să facem cunoscută
                Evanghelia simplă prin care oamenii primesc salvarea prin Isus
                Hristos, Fiul lui Dumnezeu.
              </p>

              <blockquote className="pl-5 border-l-2 border-[var(--accent-gold)] max-w-xl py-1">
                <p className="font-serif italic text-lg sm:text-2xl text-[var(--text-primary)] leading-snug">
                  „Eu sunt Calea, Adevărul și Viața. Nimeni nu vine la Tatăl
                  decât prin Mine.”
                </p>
                <footer className="text-xs font-semibold tracking-wide text-[var(--accent-gold)] mt-2">
                  Ioan 14:6
                </footer>
              </blockquote>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/cine-suntem')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-semibold text-[var(--btn-navy-text)] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-lg transition-colors cursor-pointer"
                >
                  Vino să ne cunoști
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/ce-credem')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors cursor-pointer"
                >
                  Află ce credem
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/sustine-ne')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF7F1] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors cursor-pointer"
                >
                  Susține-ne
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/10] lg:aspect-[4/3] xl:aspect-[16/11] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                <SafeImage
                  src={EDITORIAL_IMAGES.heroHall}
                  alt="Întâlnire duminicală caldă și primitoare într-o sală luminoasă a unei comunități creștine"
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Program Utility Bar */}
        <div className="bg-[var(--bar-bg)] text-[#FAF7F1] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-center">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#D6B472] shrink-0" aria-hidden="true" />
              <div className="text-sm">
                <span className="text-[#FAF7F1]/75">Program: </span>
                <span className="font-medium text-white">
                  {SITE_INFO.scheduleTitle}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-center">
              <Clock className="w-4 h-4 text-[#D6B472] shrink-0" aria-hidden="true" />
              <div className="text-sm font-semibold text-[#D6B472] tabular-nums">
                {SITE_INFO.scheduleTime}
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <MapPin className="w-4 h-4 text-[#D6B472] shrink-0" aria-hidden="true" />
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#FAF7F1]/90 hover:text-[#D6B472] underline underline-offset-4 transition-colors"
              >
                Calea Moților nr. 108, Hălmagiu (Google Maps)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TikTok Channel Link, Notifications & Conditional LIVE Player */}
      <TikTokLiveSection />

      {/* Auto-service transformation story */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-band)] border-y border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                <SafeImage
                  src={EDITORIAL_IMAGES.building}
                  alt="Clădire luminoasă renovată într-un sat de munte din zona Apusenilor, transformată într-un centru creștin primitor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-5">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold)]">
                <span aria-hidden="true" className="w-7 h-[1.5px] bg-[var(--accent-gold)]" />
                <span>Povestea clădirii noastre</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                Dintr-un fost autoservice, într-o casă a speranței și a
                Cuvântului lui Dumnezeu.
              </h2>
              <p className="text-[var(--text-body)] leading-relaxed">
                Clădirea în care ne desfășurăm astăzi activitatea a fost cândva
                un autoservice, situat pe Calea Moților nr. 108, în Hălmagiu.
                Pas cu pas, prin muncă, rugăciune și sprijinul oamenilor cu
                inimă bună, o transformăm într-un centru creștin cald, sigur și
                deschis pentru întreaga comunitate.
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Fotografiile reale ale renovării și ale întâlnirilor noastre
                sunt păstrate separat, în secțiunea{' '}
                <strong className="text-[var(--text-primary)]">Galerie foto</strong>{' '}
                și în biblioteca video.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/cine-suntem')}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
                >
                  <span>Citește povestea noastră</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/galerie-foto')}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--accent-forest)] dark:text-[#98D2B8] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <span>Vezi galeria foto reală</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Key Areas */}
      <section className="py-16 sm:py-20 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold)]">
                <span aria-hidden="true" className="w-7 h-[1.5px] bg-[var(--accent-gold)]" />
                <span>Slujiri și direcții</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                Cum dorim să fim alături de oamenii din Hălmagiu
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/slujiri-si-proiecte')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#98D2B8] hover:text-[var(--text-primary)] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Toate slujirile și proiectele</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {/* Kids */}
            <article className="group flex flex-col bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors editorial-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.kidsRoom}
                  alt="Sală luminoasă cu măsuțe de lemn și cărți ilustrate pentru programele copiilor"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 space-y-3.5">
                <div className="text-xs text-[var(--accent-gold)] font-semibold tracking-wider uppercase">
                  01 · Generația următoare
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Programe pentru copii
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                  Învățătură biblică pe înțelesul copiilor, jocuri, cântare și
                  colaborare cu Vestea Bună România – AMEC, într-un spațiu pe
                  care îl construim special pentru ei.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/programe-pentru-copii')}
                  className="pt-2 inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[var(--accent-forest)] dark:text-[#98D2B8] hover:text-[var(--text-primary)] transition-colors cursor-pointer self-start"
                >
                  <span>Află mai multe</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Community Help */}
            <article className="group flex flex-col bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors editorial-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.careHands}
                  alt="Părtășie caldă, ascultare și sprijin oferit cu dragoste în comunitate"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 space-y-3.5">
                <div className="text-xs text-[var(--accent-gold)] font-semibold tracking-wider uppercase">
                  02 · Aproape de oameni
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
                  className="pt-2 inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[var(--accent-forest)] dark:text-[#98D2B8] hover:text-[var(--text-primary)] transition-colors cursor-pointer self-start"
                >
                  <span>Află mai multe</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Christian TV */}
            <article className="group flex flex-col md:col-span-2 lg:col-span-1 bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors editorial-shadow">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.tvStudio}
                  alt="Studio modern și primitor de dialog și televiziune creștină cu lambriuri de stejar și accente verde-brad"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 space-y-3.5">
                <div className="text-xs text-[var(--accent-gold)] font-semibold tracking-wider uppercase">
                  03 · Evanghelie fără etichete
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
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/televiziunea-crestina')}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[var(--accent-forest)] dark:text-[#98D2B8] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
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
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Clickable Banner: Undelemn Special Biblic — chiar înainte de secțiunea de rugăciune */}
      <section className="py-12 sm:py-16 lg:py-20 bg-transparent border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/undelemn-sfant')}
            className="group w-full text-left bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors cursor-pointer editorial-shadow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[260px] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={UNDELEMN_INFO.image}
                  alt="Sticluță de 10 ml cu Undelemn Special Biblic așezată pe pânză de in alături de scorțișoară, smirnă, trestie aromată și ramură de măslin"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold)]">
                  <span aria-hidden="true" className="w-6 h-[1.5px] bg-[var(--accent-gold)]" />
                  <span>Dar de recunoștință · {UNDELEMN_INFO.scriptureRef}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                  Undelemn Special Biblic (10 ml) — un dar de suflet din partea noastră
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed max-w-2xl">
                  Nu punem preț pe ceea ce este sfânt și nu vindem un astfel de
                  dar. Când cineva sprijină lucrarea noastră cu o donație de la
                  250 Lei, oferim acest flacon — pregătit după rânduiala
                  Scripturii — ca un semn simplu de mulțumire, rugăciune și
                  părtășie. Livrarea în România este oferită tot din partea
                  noastră.
                </p>
                <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-forest)] dark:text-[#98D2B8] group-hover:text-[var(--text-primary)] transition-colors">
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
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-band)] border-t border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold)]">
            Împreună pentru comunitate
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            Dorești să ne cunoști sau să ne fii alături în această lucrare?
          </h2>
          <p className="text-[var(--text-body)] leading-relaxed max-w-2xl mx-auto">
            Te așteptăm cu brațele deschise în fiecare duminică de la ora 15:00
            la Calea Moților nr. 108, Hălmagiu. Poți vizita galeria foto și
            secțiunea video cu imaginile reale ale centrului sau ne poți
            sprijini printr-o donație.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => onNavigate('/donatii')}
              className="min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF7F1] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors cursor-pointer"
            >
              Susține lucrarea
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/galerie-foto')}
              className="min-h-[46px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors cursor-pointer"
            >
              Galerie foto
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/videoclipuri')}
              className="min-h-[46px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors cursor-pointer"
            >
              Videoclipuri
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="min-h-[46px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors cursor-pointer"
            >
              Contact și hartă
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
