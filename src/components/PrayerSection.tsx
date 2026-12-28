import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import type { PageRoute } from '../types';
import { SITE_INFO } from '../data/siteConfig';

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

  const handleSubmit = (e: FormEvent) => {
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
    setSubmitted(true);

    // Trigger user's email client pre-addressed to cchalmagiu@yahoo.com
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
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
      className={compact ? '' : 'bg-[#F3EFE6] border-y border-[#E7E0D2] py-20 lg:py-24'}
    >
      <div className={compact ? '' : 'max-w-7xl mx-auto px-5 sm:px-8'}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Intro text */}
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-semibold tracking-wider text-[#A68443]">
              Ne rugăm împreună
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14243D] leading-tight">
              Ai nevoie de rugăciune? Scrie-ne cu încredere.
            </h2>
            <p className="text-[#4A5A70] leading-relaxed">
              Credem că Dumnezeu ascultă și răspunde rugăciunilor făcute cu
              inimă sinceră. Dacă treci printr-o încercare, boală sau ai o
              nevoie pe inimă, lasă-ne un mesaj și ne vom ruga pentru tine.
            </p>
            <blockquote className="pt-4 border-t border-[#E7E0D2] font-serif italic text-xl text-[#14243D] leading-relaxed">
              „Mare putere are rugăciunea fierbinte a celui neprihănit.”
              <footer className="not-italic font-sans text-xs text-[#4A5A70] mt-2">
                Iacov 5:16
              </footer>
            </blockquote>
            <p className="text-xs text-[#4A5A70] leading-relaxed">
              Mesajul tău este direcționat direct către adresa oficială{' '}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-medium text-[#14243D] underline underline-offset-2"
              >
                {SITE_INFO.email}
              </a>
              . Poți trimite cererea și anonim, fără să lași date de contact.
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white border border-[#E7E0D2] rounded-md p-6 sm:p-8 lg:p-10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="prayer-name"
                      className="block text-sm font-medium text-[#14243D] mb-1.5"
                    >
                      Nume (opțional)
                    </label>
                    <input
                      id="prayer-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Poți lăsa necompletat"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] placeholder:text-[#4A5A70]/60 focus:border-[#1E4335] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prayer-contact"
                      className="block text-sm font-medium text-[#14243D] mb-1.5"
                    >
                      Telefon sau email (opțional)
                    </label>
                    <input
                      id="prayer-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Dacă dorești un răspuns"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] placeholder:text-[#4A5A70]/60 focus:border-[#1E4335] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prayer-message"
                    className="block text-sm font-medium text-[#14243D] mb-1.5"
                  >
                    Cererea ta de rugăciune *
                  </label>
                  <textarea
                    id="prayer-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Scrie aici pentru ce dorești să ne rugăm..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] placeholder:text-[#4A5A70]/60 focus:border-[#1E4335] focus:outline-none resize-y"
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
                    Sunt de acord ca mesajul meu să fie redirecționat către{' '}
                    <span className="font-medium text-[#14243D]">
                      {SITE_INFO.email}
                    </span>{' '}
                    exclusiv în scop de rugăciune și sprijin spiritual, conform{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('/politica-de-confidentialitate')}
                      className="underline underline-offset-2 text-[#14243D] hover:text-[#1E4335] cursor-pointer"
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

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Trimite cererea de rugăciune</span>
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#14243D] border border-[#E7E0D2] hover:bg-[#FAF8F3] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
                    <span>Trimite pe WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="space-y-5 animate-fade-in">
                <div className="space-y-2">
                  <div className="text-xs font-semibold tracking-wider text-[#1E4335]">
                    Cerere pregătită pentru trimitere
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#14243D]">
                    Mulțumim că ne-ai scris. Ne rugăm pentru tine!
                  </h3>
                  <p className="text-sm text-[#4A5A70] leading-relaxed">
                    Aplicația ta de email a fost deschisă automat cu mesajul
                    pregătit către{' '}
                    <span className="font-medium text-[#14243D]">
                      {SITE_INFO.email}
                    </span>
                    . Dacă nu s-a deschis automat, folosește butoanele de mai
                    jos.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Deschide emailul din nou</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#14243D] border border-[#E7E0D2] hover:bg-[#FAF8F3] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
                    <span>Trimite pe WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#4A5A70] hover:text-[#14243D] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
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
                  className="text-xs text-[#4A5A70] underline underline-offset-2 hover:text-[#14243D] cursor-pointer"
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
