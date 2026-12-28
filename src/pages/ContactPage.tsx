import { useState, type FormEvent } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { PrayerSection } from '../components/PrayerSection';
import { SafeImage } from '../components/SafeImage';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const buildBody = () =>
    [
      `Nume: ${name.trim()}`,
      `Contact: ${emailOrPhone.trim()}`,
      '',
      message.trim(),
    ].join('\n');

  const mailtoUrl = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    subject.trim() || `Mesaj de contact - ${name.trim()}`
  )}&body=${encodeURIComponent(buildBody())}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Te rugăm să completezi numele și mesajul.');
      return;
    }
    if (!consent) {
      setError('Te rugăm să bifezi acordul GDPR pentru prelucrarea mesajului.');
      return;
    }
    setError('');
    setSent(true);

    const a = document.createElement('a');
    a.href = mailtoUrl;
    a.click();
  };

  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Contact"
        title="Suntem aici să te ascultăm și să răspundem cu drag"
        subtitle="Ne poți scrie pe email, ne poți suna, ne poți contacta pe WhatsApp sau ne poți trimite mai jos o cerere de rugăciune."
        onNavigate={onNavigate}
      />

      {/* Contact Details + General Form */}
      <section className="py-16 lg:py-22 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-wider text-[#A68443]">
                  Date oficiale
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#14243D]">
                  {SITE_INFO.associationName}
                </h2>
                <p className="text-xs text-[#4A5A70]">
                  CUI: <span className="tabular-nums">{SITE_INFO.cui}</span>
                </p>
              </div>

              <div className="space-y-5 border-t border-[#E7E0D2] pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#1E4335] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#4A5A70]">Email</div>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-medium text-[#14243D] hover:text-[#1E4335] break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#1E4335] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#4A5A70]">Telefon și WhatsApp</div>
                    <div className="flex flex-wrap items-center gap-3 mt-0.5">
                      <a
                        href={SITE_INFO.phoneHref}
                        className="font-medium text-[#14243D] hover:text-[#1E4335] tabular-nums"
                      >
                        {SITE_INFO.phoneDisplay}
                      </a>
                      <a
                        href={SITE_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E4335] underline underline-offset-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Deschide WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#1E4335] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#4A5A70]">Program duminical</div>
                    <div className="font-medium text-[#14243D]">
                      {SITE_INFO.scheduleTitle}
                    </div>
                    <div className="text-[#4A5A70] tabular-nums">
                      {SITE_INFO.scheduleTime}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#1E4335] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-xs text-[#4A5A70]">Sediu / Adresă</div>
                    <div className="text-[#14243D] leading-relaxed">
                      {SITE_INFO.address}
                    </div>
                    <div className="text-xs text-[#4A5A70]">
                      Cod Plus: {SITE_INFO.plusCode}
                    </div>
                    <a
                      href={SITE_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4335] hover:text-[#14243D] underline underline-offset-2 pt-0.5"
                    >
                      <span>Deschide locația în Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E7E0D2] text-xs text-[#4A5A70] space-y-1">
                  <div>Site partener al asociației:</div>
                  <a
                    href={SITE_INFO.sisterSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#14243D] hover:text-[#1E4335]"
                  >
                    <span>{SITE_INFO.sisterSiteName} ({SITE_INFO.sisterSiteDisplay})</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* General Contact Form */}
            <div className="lg:col-span-7 bg-white border border-[#E7E0D2] rounded-md p-6 sm:p-8 lg:p-10">
              {!sent ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-semibold text-[#14243D]">
                      Trimite-ne un mesaj
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Mesajul se va pregăti direct către {SITE_INFO.email}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#14243D] mb-1.5"
                      >
                        Nume *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-sm font-medium text-[#14243D] mb-1.5"
                      >
                        Email sau telefon
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={emailOrPhone}
                        onChange={(e) => setEmailOrPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#14243D] mb-1.5"
                    >
                      Subiect
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex: Întrebare despre întâlniri, donații, voluntariat"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#14243D] mb-1.5"
                    >
                      Mesajul tău *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none resize-y"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs text-[#4A5A70] leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#1E4335] rounded cursor-pointer shrink-0"
                    />
                    <span>
                      Sunt de acord cu prelucrarea datelor completate exclusiv
                      pentru a primi un răspuns, conform{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('/politica-de-confidentialitate')}
                        className="underline underline-offset-2 text-[#14243D] cursor-pointer"
                      >
                        Politicii de confidențialitate
                      </button>
                      .
                    </span>
                  </label>

                  {error && (
                    <p className="text-sm text-[#8B2E2E] font-medium" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[#14243D] hover:bg-[#203657] rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Trimite mesajul</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl font-semibold text-[#14243D]">
                    Mesajul a fost pregătit pentru {SITE_INFO.email}
                  </h3>
                  <p className="text-sm text-[#4A5A70] leading-relaxed">
                    Dacă aplicația de email nu s-a deschis automat, folosește
                    linkul de mai jos sau scrie-ne pe WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[#14243D] rounded-md"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Deschide emailul</span>
                    </a>
                    <a
                      href={SITE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#14243D] border border-[#E7E0D2] rounded-md"
                    >
                      <MessageCircle className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-xs text-[#4A5A70] underline underline-offset-2 cursor-pointer"
                  >
                    Scrie un alt mesaj
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps & Street View Location Section */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#E7E0D2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold tracking-wider text-[#A68443]">
                Cum ajungi la noi
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#14243D]">
                Locația pe Google Maps și Street View
              </h2>
              <p className="text-sm text-[#4A5A70]">
                {SITE_INFO.address} · {SITE_INFO.plusCode}
              </p>
            </div>
            <a
              href={SITE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[#14243D] hover:bg-[#203657] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Indicații rutiere Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Embedded Google Maps */}
            <div className="lg:col-span-6 rounded-md overflow-hidden border border-[#E7E0D2] bg-[#EFEAE0] min-h-[340px]">
              <iframe
                title="Harta Google Maps — Centru Creștin Hălmagiu"
                src={SITE_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] border-0"
              />
            </div>

            {/* Generic illustrative exterior image alongside live Google Maps */}
            <figure className="lg:col-span-6 flex flex-col">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md overflow-hidden border border-[#E7E0D2] bg-[#EFEAE0] h-full min-h-[340px]"
              >
                <SafeImage
                  src={EDITORIAL_IMAGES.building}
                  alt="Imagine ilustrativă a unui centru creștin comunitar în zona de dealuri verzi"
                  className="w-full h-full object-cover object-center"
                />
              </a>
              <figcaption className="text-xs font-serif italic text-[#4A5A70] mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Imagine ilustrativă · Locația exactă este afișată pe harta
                  Google Maps.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/galerie-foto')}
                  className="not-italic font-sans font-semibold text-[#1E4335] hover:text-[#14243D] underline underline-offset-2 cursor-pointer"
                >
                  Vezi captura Street View în galerie
                </button>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Dedicated Prayer Request Section */}
      <PrayerSection onNavigate={onNavigate} />
    </div>
  );
}
