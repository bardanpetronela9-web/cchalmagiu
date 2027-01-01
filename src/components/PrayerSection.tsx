import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import type { PageRoute } from '../types';
import { SITE_INFO } from '../data/siteConfig';
import { MESSAGE_LIMITS, submitVisitorMessage } from '../lib/firebase';

interface PrayerSectionProps {
  onNavigate: (route: PageRoute) => void;
  compact?: boolean;
}

export function PrayerSection({ onNavigate, compact = false }: PrayerSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const buildPrayerBody = () => {
    const lines = [
      'Bună ziua, Centru Creștin Hălmagiu,',
      '',
      'Doresc să vă rog să vă rugați pentru următoarea nevoie:',
      message.trim(),
      '',
      `Nume (opțional): ${name.trim() || 'Anonim'}`,
      `Date de contact (opțional): ${contact.trim() || 'Nespecificat'}`,
      '',
      'Trimis din formularul de rugăciune de pe site.',
    ];
    return lines.join('\n');
  };

  const mailtoUrl = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    `Cerere de rugăciune${name.trim() ? ` - ${name.trim()}` : ''}`
  )}&body=${encodeURIComponent(buildPrayerBody())}`;

  const whatsappUrl = `${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Cerere de rugăciune (${name.trim() || 'Anonim'}):\n${message.trim()}`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Te rugăm să scrii motivul pentru care dorești să ne rugăm.');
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
        type: 'prayer',
        name,
        contact,
        subject: `Cerere de rugăciune${name.trim() ? ` - ${name.trim()}` : ''}`,
        message,
        consent: true,
      });
      setSubmitted(true);
    } catch {
      setError(
        `Nu am putut salva cererea în acest moment. Încearcă din nou sau trimite-o direct pe ${SITE_INFO.email} ori pe WhatsApp.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPrayerBody());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="cerere-rugaciune"
      className={compact ? '' : 'bg-[var(--surface-band)] border-y border-[var(--border-subtle)] py-20 lg:py-24'}
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-5 sm:px-8'}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Intro text */}
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
              Ne rugăm împreună
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
              Ai nevoie de rugăciune? Scrie-ne cu încredere.
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Credem că Dumnezeu ascultă și răspunde rugăciunilor făcute cu
              inimă sinceră. Dacă treci printr-o încercare, boală sau ai o
              nevoie pe inimă, lasă-ne un mesaj și ne vom ruga pentru tine.
            </p>
            <blockquote className="pt-4 border-t border-[var(--border-subtle)] font-serif italic text-xl text-[var(--text-primary)] leading-relaxed">
              „Mare putere are rugăciunea fierbinte a celui neprihănit.”
              <footer className="not-italic font-sans text-xs text-[var(--text-muted)] mt-2">
                Iacov 5:16
              </footer>
            </blockquote>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Cererile trimise prin acest formular sunt salvate confidențial
              pentru echipa asociației (nu sunt afișate public și nu trimit
              automat un e-mail). Opțional, poți deschide propria aplicație de{' '}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-medium text-[var(--accent-link)] underline underline-offset-2"
              >
                e-mail ({SITE_INFO.email})
              </a>{' '}
              sau WhatsApp. Poți trimite cererea și anonim, fără date de contact.
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 lg:p-10 editorial-shadow">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="prayer-name"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Nume (opțional)
                    </label>
                    <input
                      id="prayer-name"
                      type="text"
                      maxLength={MESSAGE_LIMITS.nameMax}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Poți lăsa necompletat"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prayer-contact"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Telefon sau email (opțional)
                    </label>
                    <input
                      id="prayer-contact"
                      type="text"
                      maxLength={MESSAGE_LIMITS.contactMax}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Dacă dorești un răspuns"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prayer-message"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Cererea ta de rugăciune *
                  </label>
                  <textarea
                    id="prayer-message"
                    rows={5}
                    required
                    maxLength={MESSAGE_LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Scrie aici pentru ce dorești să ne rugăm..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-gold)] focus:outline-none resize-y"
                  />
                </div>

                <label className="flex items-start gap-3 text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[var(--accent-primary)] rounded cursor-pointer shrink-0"
                  />
                  <span>
                    Sunt de acord ca cererea mea de rugăciune să fie păstrată
                    confidențial de echipa {SITE_INFO.associationName}, exclusiv
                    în scop de rugăciune și sprijin spiritual, conform{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('/politica-de-confidentialitate')}
                      className="underline underline-offset-2 text-[var(--accent-link)] cursor-pointer"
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

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Se salvează...' : 'Trimite cererea de rugăciune'}</span>
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[var(--accent-link)]" aria-hidden="true" />
                    <span>Deschide WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="space-y-5 animate-fade-in">
                <div className="space-y-2">
                  <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-link)]">
                    Confirmare primire
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    Mulțumim că ne-ai scris. Ne rugăm pentru tine!
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Cererea ta a fost înregistrată confidențial în baza de date
                    a echipei Centrului Creștin Hălmagiu. Opțional, butoanele de
                    mai jos deschid aplicația ta de email sau WhatsApp pentru a
                    trimite și o copie directă către{' '}
                    <span className="font-medium text-[var(--text-primary)]">
                      {SITE_INFO.email}
                    </span>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Deschide aplicația de email</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[var(--accent-link)]" aria-hidden="true" />
                    <span>Deschide WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[var(--accent-link)]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{copied ? 'Mesaj copiat' : 'Copiază textul'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="text-xs text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Trimite o altă cerere de rugăciune
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
