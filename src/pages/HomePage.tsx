import type { MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Hammer,
  HandHeart,
  MapPin,
  Radio,
  Users,
} from 'lucide-react';
import type { PageRoute } from '../types';
import {
  EDITORIAL_IMAGES,
  REAL_HOME_PHOTOS,
  SITE_INFO,
} from '../data/siteConfig';
import { toWebpSrc } from '../data/media';
import { SafeImage } from '../components/SafeImage';
import { PrayerSection } from '../components/PrayerSection';
import { TikTokLiveSection } from '../components/TikTokLiveSection';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleLink = (route: PageRoute, e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section: Modern Editorial Split with Real Gallery Photo */}
      <section className="relative bg-[var(--surface-band)] border-b border-[var(--border-subtle)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-22 2xl:py-26">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
                <span aria-hidden="true" className="w-8 h-[1.5px] bg-[var(--accent-gold)]" />
                <span>{SITE_INFO.associationName}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] min-[1920px]:text-[3.85rem] font-semibold text-[var(--text-primary)] leading-[1.12] tracking-tight">
                O Evanghelie simplă. O speranță vie în Isus Hristos.
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-[var(--text-body)] leading-relaxed max-w-xl">
                Construim în Hălmagiu o comunitate creștină deschisă tuturor,
                dedicată Cuvântului lui Dumnezeu, rugăciunii și slujirii
                oamenilor.
              </p>

              {/* Prominent schedule & location visible on all viewports including mobile */}
              <div className="flex items-start sm:items-center gap-2.5 px-4 py-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-sm font-medium text-[var(--text-primary)] max-w-xl">
                <MapPin className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <a
                  href={SITE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-gold-text)] transition-colors leading-snug"
                >
                  În fiecare duminică, ora 15:00 • Calea Moților nr. 108, Hălmagiu.
                </a>
              </div>

              {/* Primary Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="/cine-suntem"
                  onClick={(e) => handleLink('/cine-suntem', e)}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-lg transition-colors"
                >
                  Vino să ne cunoști
                </a>
                <a
                  href="/donatii"
                  onClick={(e) => handleLink('/donatii', e)}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors"
                >
                  Susține lucrarea
                </a>
              </div>
            </div>

            {/* Hero Real Gallery Photo */}
            <div className="lg:col-span-6">
              <figure className="flex flex-col">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={REAL_HOME_PHOTOS.heroGathering}
                    webpSrc={toWebpSrc(REAL_HOME_PHOTOS.heroGathering)}
                    alt="Întâlnire duminicală reală în sala principală a Centrului Creștin Hălmagiu"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="text-xs text-[var(--text-muted)] mt-2.5">
                  Fotografie reală — întâlnire duminicală la Centrul Creștin Hălmagiu.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Airy standalone verse hierarchy (Ioan 14:6) */}
          <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-[var(--border-subtle)] max-w-3xl mx-auto text-center">
            <blockquote className="space-y-3">
              <p className="font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] text-[var(--text-primary)] leading-relaxed">
                „Eu sunt Calea, Adevărul și Viața. Nimeni nu vine la Tatăl decât
                prin Mine.”
              </p>
              <footer className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
                Ioan 14:6
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Full-width Program Utility Bar */}
        <div className="bg-[var(--bar-bg)] text-[#FAF8F3] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-8 items-center">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#DFBA73] shrink-0" aria-hidden="true" />
              <div className="text-sm">
                <span className="text-[#FAF8F3]/75">Program: </span>
                <span className="font-medium text-white">
                  {SITE_INFO.scheduleTitle}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-center">
              <Clock className="w-4 h-4 text-[#DFBA73] shrink-0" aria-hidden="true" />
              <div className="text-sm font-semibold text-[#DFBA73] tabular-nums">
                {SITE_INFO.scheduleTime}
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <MapPin className="w-4 h-4 text-[#DFBA73] shrink-0" aria-hidden="true" />
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#FAF8F3]/90 hover:text-[#DFBA73] underline underline-offset-4 transition-colors"
              >
                Calea Moților nr. 108, Hălmagiu (Google Maps)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TikTok Channel Link, Notifications & Conditional LIVE Player */}
      <TikTokLiveSection />

      {/* Authentic Before/After Transformation Story using Real Gallery Photos */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-band)] border-y border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
              <span aria-hidden="true" className="w-7 h-[1.5px] bg-[var(--accent-gold)]" />
              <span>Povestea transformării • Fotografii reale</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
              Dintr-un fost autoservice, într-un Centru Creștin deschis comunității
            </h2>
            <p className="text-[var(--text-body)] leading-relaxed">
              Clădirea de pe Calea Moților nr. 108 din Hălmagiu a fost un
              autoservice. Pas cu pas, prin muncă voluntară, rugăciune și
              sprijinul oamenilor cu inimă bună, o transformăm într-un spațiu
              pentru Cuvântul lui Dumnezeu, copii și comunitate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <figure className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl overflow-hidden flex flex-col editorial-shadow">
              <div className="aspect-[4/3] bg-[var(--surface-image-bg)] overflow-hidden">
                <SafeImage
                  src={REAL_HOME_PHOTOS.beforeExterior}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.beforeExterior)}
                  alt="Exteriorul fostului autoservice de pe Calea Moților nr. 108, Hălmagiu — vedere Google Street View"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-5 space-y-1.5 flex-1">
                <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold-text)]">
                  Etapa 1 · Punctul de pornire
                </div>
                <div className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                  Fostul autoservice din stradă
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Vedere reală Google Street View cu clădirea de pe Calea Moților nr. 108 (DN76), Hălmagiu.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl overflow-hidden flex flex-col editorial-shadow">
              <div className="aspect-[4/3] bg-[var(--surface-image-bg)] overflow-hidden">
                <SafeImage
                  src={REAL_HOME_PHOTOS.renovationKidsRoom}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.renovationKidsRoom)}
                  alt="Lucrări reale de renovare și vopsire în spațiul dedicat copiilor"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-5 space-y-1.5 flex-1">
                <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold-text)]">
                  Etapa 2 · În renovare
                </div>
                <div className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                  Amenajarea spațiului interior
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Lucrări reale de vopsire și pregătire a încăperii destinate activităților pentru copii.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl overflow-hidden flex flex-col editorial-shadow">
              <div className="aspect-[4/3] bg-[var(--surface-image-bg)] overflow-hidden">
                <SafeImage
                  src={REAL_HOME_PHOTOS.renovationHall}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.renovationHall)}
                  alt="Sala principală pregătită cu scaune pentru întâlnirile comunității"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-5 space-y-1.5 flex-1">
                <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold-text)]">
                  Etapa 3 · Sala în funcțiune
                </div>
                <div className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                  Spațiul pentru întâlnirile duminicale
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Pregătirea sălii principale unde ne întâlnim în fiecare duminică, de la ora 15:00.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 pt-1">
            <a
              href="/cine-suntem"
              onClick={(e) => handleLink('/cine-suntem', e)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] transition-colors"
            >
              <span>Citește povestea completă</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/galerie-foto"
              onClick={(e) => handleLink('/galerie-foto', e)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>Vezi toate fotografiile reale</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Three Key Areas */}
      <section className="py-16 sm:py-20 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
                <span aria-hidden="true" className="w-7 h-[1.5px] bg-[var(--accent-gold)]" />
                <span>Slujiri și direcții</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                Cum dorim să fim alături de oamenii din Hălmagiu
              </h2>
            </div>
            <a
              href="/slujiri-si-proiecte"
              onClick={(e) => handleLink('/slujiri-si-proiecte', e)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] transition-colors self-start md:self-auto"
            >
              <span>Toate slujirile și proiectele</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {/* Kids — REAL gallery photo */}
            <article className="group flex flex-col bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors editorial-shadow">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={REAL_HOME_PHOTOS.kidsActivity}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.kidsActivity)}
                  alt="Copii participând la un program real la Centrul Creștin Hălmagiu"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 space-y-3.5">
                <div className="text-xs text-[var(--accent-gold-text)] font-semibold tracking-wider uppercase">
                  01 · Generația următoare · Foto reală
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Programe pentru copii
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                  Învățătură biblică pe înțelesul copiilor, cântare și
                  colaborare cu Vestea Bună România – AMEC, într-un spațiu pe
                  care îl amenajăm special pentru ei.
                </p>
                <a
                  href="/programe-pentru-copii"
                  onClick={(e) => handleLink('/programe-pentru-copii', e)}
                  className="pt-2 inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] transition-colors self-start"
                >
                  <span>Află mai multe</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Community Help — REAL gallery photo */}
            <article className="group flex flex-col bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors editorial-shadow">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={REAL_HOME_PHOTOS.prayerCommunity}
                  webpSrc={toWebpSrc(REAL_HOME_PHOTOS.prayerCommunity)}
                  alt="Moment real de rugăciune și apropiere de oameni la Centrul Creștin Hălmagiu"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 space-y-3.5">
                <div className="text-xs text-[var(--accent-gold-text)] font-semibold tracking-wider uppercase">
                  02 · Aproape de oameni · Foto reală
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Ajutor pentru comunitate
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                  Sprijinim persoanele aflate în dificultate și persoanele cu
                  dizabilități, oferind rugăciune, ascultare și ajutor concret,
                  după posibilitățile noastre.
                </p>
                <a
                  href="/ajutor-pentru-comunitate"
                  onClick={(e) => handleLink('/ajutor-pentru-comunitate', e)}
                  className="pt-2 inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] transition-colors self-start"
                >
                  <span>Află mai multe</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Christian TV — explicitly labeled ILLUSTRATIVE image */}
            <article className="group flex flex-col md:col-span-2 lg:col-span-1 bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl overflow-hidden transition-colors editorial-shadow">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={EDITORIAL_IMAGES.tvStudio}
                  webpSrc={toWebpSrc(EDITORIAL_IMAGES.tvStudio)}
                  alt="Imagine ilustrativă pentru conceptul studioului Lumina Vie TV — televiziunea nu emite încă"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-medium text-[#FAF8F3] bg-[#152B36]/88 backdrop-blur-xs px-2.5 py-1 rounded">
                  Imagine ilustrativă — televiziunea nu emite încă
                </span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 space-y-3.5">
                <div className="text-xs text-[var(--accent-gold-text)] font-semibold tracking-wider uppercase">
                  03 · Proiect media în dezvoltare
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Lumina Vie TV
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                  Proiect creștin nondenominațional în dezvoltare ({SITE_INFO.sisterSiteDisplay}),
                  pentru dialog respectuos, emisiuni biblice, mărturii și
                  rugăciune. Televiziunea proprie nu emite încă — căutăm voluntari!
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="/televiziunea-crestina"
                    onClick={(e) => handleLink('/televiziunea-crestina', e)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <span>Despre proiect</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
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

      {/* Implică-te / Voluntariat Section Preview */}
      <section className="py-16 sm:py-20 bg-[var(--surface-band)] border-y border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
                <span aria-hidden="true" className="w-7 h-[1.5px] bg-[var(--accent-gold)]" />
                <span>Implică-te</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                Poți contribui cu timpul și darurile tale
              </h2>
              <p className="text-[var(--text-body)] leading-relaxed">
                Invităm oameni cu inimă deschisă să se implice în comunitate,
                la activitățile pentru copii, la renovare sau în proiectul media
                Lumina Vie TV.
              </p>
            </div>
            <a
              href="/implica-te"
              onClick={(e) => handleLink('/implica-te', e)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Calendar și formular voluntari</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: HandHeart, title: 'Voluntariat comunitar', text: 'Ascultare, vizite și sprijin pentru oamenii aflați în dificultate.' },
              { icon: Users, title: 'Activități pentru copii', text: 'Întâlniri biblice, cântări și activități creative alături de AMEC.' },
              { icon: Hammer, title: 'Renovare', text: 'Mână de ajutor la transformarea și amenajarea centrului.' },
              { icon: Radio, title: 'Proiectul media', text: 'Reporteri, prezentatori, cameramani, editori, tehnicieni și interviuri.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href="/implica-te"
                  onClick={(e) => handleLink('/implica-te', e)}
                  className="bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-xl p-6 space-y-2.5 transition-colors editorial-shadow"
                >
                  <Icon className="w-5 h-5 text-[var(--accent-gold-text)]" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.text}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prayer Request Section */}
      <PrayerSection onNavigate={onNavigate} />

      {/* Warm Closing CTA + discreet separate note about Undelemn Special Biblic */}
      <section className="py-16 sm:py-20 bg-[var(--surface-band)] border-t border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
            Împreună pentru comunitate
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            Dorești să ne cunoști sau să ne fii alături?
          </h2>
          <p className="text-[var(--text-body)] leading-relaxed max-w-2xl mx-auto">
            Te așteptăm cu drag în fiecare duminică, ora 15:00, la Calea Moților
            nr. 108, Hălmagiu. Poți explora galeria foto reală, înregistrările
            video sau modalitățile transparente de susținere a lucrării.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="/donatii"
              onClick={(e) => handleLink('/donatii', e)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors"
            >
              Susține lucrarea
            </a>
            <a
              href="/galerie-foto"
              onClick={(e) => handleLink('/galerie-foto', e)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
            >
              Galerie foto
            </a>
            <a
              href="/videoclipuri"
              onClick={(e) => handleLink('/videoclipuri', e)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
            >
              Videoclipuri
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink('/contact', e)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
            >
              Contact și hartă
            </a>
          </div>
          <p className="pt-4 text-xs text-[var(--text-muted)]">
            Informații separate despre darul de recunoștință:{' '}
            <a
              href="/undelemn-sfant"
              onClick={(e) => handleLink('/undelemn-sfant', e)}
              className="underline underline-offset-2 text-[var(--accent-link)] hover:text-[var(--text-primary)]"
            >
              Undelemn Special Biblic (10 ml)
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
