import { useState, type FormEvent } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import type { PageRoute } from '../types';
import { EDITORIAL_IMAGES, SITE_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { PrayerSection } from '../components/PrayerSection';
import { SafeImage } from '../components/SafeImage';
import { MESSAGE_LIMITS, submitVisitorMessage } from '../lib/firebase';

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
  const [submitting, setSubmitting] = useState(false);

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

  const handleSubmit = async (e: FormEvent) => {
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
    setSubmitting(true);
    try {
      await submitVisitorMessage({
        type: 'contact',
        name,
        contact: emailOrPhone,
        subject: subject.trim() || `Mesaj de contact - ${name.trim()}`,
        message,
        consent: true,
      });
      setSent(true);
    } catch {
      setError(
        `Nu am putut salva mesajul în acest moment. Încearcă din nou sau scrie-ne direct la ${SITE_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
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
      <section className="py-16 lg:py-22 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                  Date oficiale
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                  {SITE_INFO.associationName}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  CUI: <span className="tabular-nums">{SITE_INFO.cui}</span>
                </p>
              </div>

              <div className="space-y-5 border-t border-[var(--border-subtle)] pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[var(--accent-forest)] dark:text-[#8EC5D6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">Email</div>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)] dark:text-[#8EC5D6] break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[var(--accent-forest)] dark:text-[#8EC5D6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">Telefon și WhatsApp</div>
                    <div className="flex flex-wrap items-center gap-3 mt-0.5">
                      <a
                        href={SITE_INFO.phoneHref}
                        className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)] dark:text-[#8EC5D6] tabular-nums"
                      >
                        {SITE_INFO.phoneDisplay}
                      </a>
                      <a
                        href={SITE_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] underline underline-offset-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Deschide WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[var(--accent-forest)] dark:text-[#8EC5D6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">Program duminical</div>
                    <div className="font-medium text-[var(--text-primary)]">
                      {SITE_INFO.scheduleTitle}
                    </div>
                    <div className="text-[var(--text-muted)] tabular-nums">
                      {SITE_INFO.scheduleTime}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[var(--accent-forest)] dark:text-[#8EC5D6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-xs text-[var(--text-muted)]">Sediu / Adresă</div>
                    <div className="text-[var(--text-primary)] leading-relaxed">
                      {SITE_INFO.address}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Cod Plus: {SITE_INFO.plusCode}
                    </div>
                    <a
                      href={SITE_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] underline underline-offset-2 pt-0.5"
                    >
                      <span>Deschide locația în Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] space-y-1">
                  <div>Site partener al asociației:</div>
                  <a
                    href={SITE_INFO.sisterSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)] dark:text-[#8EC5D6]"
                  >
                    <span>{SITE_INFO.sisterSiteName} ({SITE_INFO.sisterSiteDisplay})</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* General Contact Form */}
            <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-6 sm:p-8 lg:p-10">
              {!sent ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      Trimite-ne un mesaj
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Mesajul este salvat confidențial pentru echipa asociației
                      (nu trimite automat un e-mail și nu este public). Poți
                      folosi oricând și legătura directă către{' '}
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="underline underline-offset-2 text-[var(--accent-link)]"
                      >
                        {SITE_INFO.email}
                      </a>
                      .
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Nume *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={MESSAGE_LIMITS.nameMax}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Email sau telefon
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        maxLength={MESSAGE_LIMITS.contactMax}
                        value={emailOrPhone}
                        onChange={(e) => setEmailOrPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Subiect
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={MESSAGE_LIMITS.subjectMax}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex: Întrebare despre întâlniri, donații, voluntariat"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Mesajul tău *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={MESSAGE_LIMITS.messageMax}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none resize-y"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[var(--accent-forest)] rounded cursor-pointer shrink-0"
                    />
                    <span>
                      Sunt de acord cu prelucrarea datelor completate exclusiv
                      pentru a primi un răspuns, conform{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('/politica-de-confidentialitate')}
                        className="underline underline-offset-2 text-[var(--text-primary)] cursor-pointer"
                      >
                        Politicii de confidențialitate
                      </button>
                      .
                    </span>
                  </label>

                  {error && (
                    <p className="text-sm text-[#8B2E2E] dark:text-[#F5A3A3] font-medium" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Se trimite...' : 'Trimite mesajul'}</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    Mulțumim! Mesajul tău a fost salvat.
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Echipa Centrului Creștin Hălmagiu a primit mesajul tău în
                    siguranță. Dacă dorești, poți trimite o copie și pe email
                    la {SITE_INFO.email} sau scrie-ne pe WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] rounded-md"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Trimite și pe email</span>
                    </a>
                    <a
                      href={SITE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-md"
                    >
                      <MessageCircle className="w-4 h-4 text-[var(--accent-forest)] dark:text-[#8EC5D6]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-xs text-[var(--text-muted)] underline underline-offset-2 cursor-pointer"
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
      <section className="py-16 lg:py-20 bg-[var(--surface-band)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Cum ajungi la noi
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Locația pe Google Maps și Street View
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                {SITE_INFO.address} · {SITE_INFO.plusCode}
              </p>
            </div>
            <a
              href={SITE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Indicații rutiere Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Embedded Google Maps */}
            <div className="lg:col-span-6 rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-image-bg)] min-h-[340px]">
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
                className="block rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-image-bg)] h-full min-h-[340px]"
              >
                <SafeImage
                  src={EDITORIAL_IMAGES.building}
                  alt="Imagine ilustrativă a unui centru creștin comunitar în zona de dealuri verzi"
                  className="w-full h-full object-cover object-center"
                />
              </a>
              <figcaption className="text-xs font-serif italic text-[var(--text-muted)] mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Imagine ilustrativă · Locația exactă este afișată pe harta
                  Google Maps.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/galerie-foto')}
                  className="not-italic font-sans font-semibold text-[var(--accent-forest)] dark:text-[#8EC5D6] hover:text-[var(--text-primary)] underline underline-offset-2 cursor-pointer"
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
