import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Hammer, HandHeart, Radio, Send, Users } from 'lucide-react';
import type { PageRoute } from '../types';
import { ACTIVITY_CALENDAR, SITE_INFO } from '../data/siteConfig';
import { MESSAGE_LIMITS, submitVisitorMessage } from '../lib/firebase';

interface VolunteerSectionProps {
  onNavigate: (route: PageRoute) => void;
  showHeader?: boolean;
}

const VOLUNTEER_AREAS = [
  {
    id: 'comunitate',
    title: 'Voluntariat comunitar',
    description:
      'Sprijin pentru oameni aflați în nevoie, vizite, ascultare și ajutor concret în zona Hălmagiu.',
    icon: HandHeart,
  },
  {
    id: 'copii',
    title: 'Activități pentru copii',
    description:
      'Implicare la întâlnirile cu cei mici, povești biblice, cântări și activități creative alături de AMEC.',
    icon: Users,
  },
  {
    id: 'renovare',
    title: 'Renovare și amenajare',
    description:
      'Mână de ajutor la transformarea fostului autoservice: zugrăvire, finisaje, curățenie și organizare.',
    icon: Hammer,
  },
  {
    id: 'media',
    title: 'Proiectul media (Lumina Vie TV)',
    description:
      'Reporteri, prezentatori, cameramani, editori, tehnicieni și persoane dispuse să participe la interviuri.',
    icon: Radio,
  },
] as const;

export function VolunteerSection({ onNavigate, showHeader = true }: VolunteerSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [area, setArea] = useState<string>(VOLUNTEER_AREAS[0].title);
  const [details, setDetails] = useState('');
  const [gdprConsent, setGdprConsent] = useState(false);
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Te rugăm să completezi numele și datele de contact (email sau telefon).');
      return;
    }
    if (!gdprConsent) {
      setError(
        'Te rugăm să bifezi acordul GDPR necesar pentru prelucrarea cererii de voluntariat.'
      );
      return;
    }

    setError('');
    setSubmitting(true);

    const formattedMessage = [
      `Domeniu ales: ${area}`,
      `Consimțământ noutăți pe e-mail (opțional): ${newsletterConsent ? 'DA' : 'NU'}`,
      '',
      details.trim() || 'Doresc să mă implic ca voluntar în această lucrare.',
    ].join('\n');

    try {
      await submitVisitorMessage({
        type: 'contact',
        name,
        contact,
        subject: `Voluntariat — ${area}`,
        message: formattedMessage,
        consent: true,
      });
      setSubmitted(true);
    } catch {
      setError(
        `Nu am putut înregistra formularul în acest moment. Încearcă din nou sau scrie-ne direct la ${SITE_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-14">
      {showHeader && (
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-gold-text)]">
            <span aria-hidden="true" className="w-7 h-[1.5px] bg-[var(--accent-gold)]" />
            <span>Implică-te</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
            Fiecare dar și fiecare mână de ajutor contează
          </h2>
          <p className="text-[var(--text-body)] leading-relaxed">
            Centrul Creștin Hălmagiu crește prin implicarea oamenilor simpli și
            sinceri. Alege domeniul în care dorești să te implici și lasă-ne un
            mesaj.
          </p>
        </div>
      )}

      {/* 4 Volunteering Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {VOLUNTEER_AREAS.map((item) => {
          const Icon = item.icon;
          const isSelected = area === item.title;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setArea(item.title);
                const el = document.getElementById('formular-voluntariat');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`text-left rounded-xl p-6 border transition-colors cursor-pointer flex flex-col gap-3 ${
                isSelected
                  ? 'bg-[var(--surface-card-solid)] border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]/20 editorial-shadow'
                  : 'bg-[var(--surface-card)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] dark:text-[#8EC5D6] flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Calendar + Volunteer Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Updatable Activity Calendar */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
              <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold-text)]" aria-hidden="true" />
              <span>Calendar activități</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Întâlniri și etape anunțate
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Calendarul se actualizează pe măsură ce confirmăm date noi.
              Afișăm aici doar întâlnirile și activitățile confirmate.
            </p>
          </div>

          <ul className="space-y-4">
            {ACTIVITY_CALENDAR.map((event) => (
              <li
                key={event.id}
                className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-[var(--accent-gold-text)] tabular-nums">
                    {event.frequency}
                  </span>
                  <span className="text-[var(--text-muted)] font-medium">
                    {event.status === 'confirmat' ? 'Săptămânal' : 'Se anunță'}
                  </span>
                </div>
                <div className="font-serif text-lg font-semibold text-[var(--text-primary)] leading-snug">
                  {event.title}
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {event.details}
                </p>
                <div className="text-xs text-[var(--text-muted)] pt-1">
                  Loc: <span className="text-[var(--text-primary)] font-medium">{event.location}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Simple Volunteer Form */}
        <div
          id="formular-voluntariat"
          className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 lg:p-10 editorial-shadow scroll-mt-24"
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Formular pentru voluntari
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Datele sunt salvate confidențial pentru echipa asociației
                  (formularul nu trimite automat un e-mail și nu este afișat
                  public). Îți răspundem folosind datele lăsate mai jos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="vol-name"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Nume și prenume *
                  </label>
                  <input
                    id="vol-name"
                    type="text"
                    required
                    maxLength={MESSAGE_LIMITS.nameMax}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Numele tău"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vol-contact"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Telefon sau e-mail *
                  </label>
                  <input
                    id="vol-contact"
                    type="text"
                    required
                    maxLength={MESSAGE_LIMITS.contactMax}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Ex: 07xx xxx xxx sau email"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="vol-area"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Unde dorești să te implici?
                </label>
                <select
                  id="vol-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                >
                  {VOLUNTEER_AREAS.map((opt) => (
                    <option key={opt.id} value={opt.title}>
                      {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vol-details"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Cu ce poți ajuta / disponibilitate (opțional)
                </label>
                <textarea
                  id="vol-details"
                  rows={4}
                  maxLength={MESSAGE_LIMITS.messageMax - 140}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Spune-ne pe scurt cum dorești să ajuți sau când ai disponibilitate..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none resize-y"
                />
              </div>

              {/* Required GDPR consent */}
              <div className="space-y-3 pt-1">
                <label className="flex items-start gap-3 text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gdprConsent}
                    onChange={(e) => setGdprConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[var(--accent-primary)] rounded cursor-pointer shrink-0"
                  />
                  <span>
                    <strong className="text-[var(--text-primary)]">(Obligatoriu)</strong>{' '}
                    Sunt de acord cu prelucrarea datelor de contact exclusiv pentru
                    coordonarea activității de voluntariat, conform{' '}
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

                {/* Separate optional consent for email updates */}
                <label className="flex items-start gap-3 text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[var(--accent-primary)] rounded cursor-pointer shrink-0"
                  />
                  <span>
                    <strong className="text-[var(--text-primary)]">(Opțional)</strong>{' '}
                    Doresc să primesc ocazional pe e-mail noutăți despre
                    activitățile centrului și etapele proiectului. Mă pot
                    dezabona oricând.
                  </span>
                </label>
              </div>

              {error && (
                <p className="text-sm text-[#8B2E2E] dark:text-[#F5A3A3] font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Se înregistrează...' : 'Trimite înscrierea ca voluntar'}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[var(--accent-link)]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Înscriere salvată</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Mulțumim pentru dorința ta de a te implica!
              </h3>
              <p className="text-sm text-[var(--text-body)] leading-relaxed">
                Mesajul tău pentru <strong>{area}</strong> a fost salvat cu
                succes în secțiunea confidențială a echipei Centrului Creștin
                Hălmagiu. Te vom contacta folosind datele oferite.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setDetails('');
                  setGdprConsent(false);
                  setNewsletterConsent(false);
                }}
                className="text-xs font-medium text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text-primary)] cursor-pointer"
              >
                Trimite o altă înscriere
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
