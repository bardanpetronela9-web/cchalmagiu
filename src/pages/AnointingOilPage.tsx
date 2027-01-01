import { useState, type FormEvent } from 'react';
import { ArrowRight, Mail, MessageCircle, PackageCheck, Send } from 'lucide-react';
import type { PageRoute } from '../types';
import { SITE_INFO, UNDELEMN_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface AnointingOilPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AnointingOilPage({ onNavigate }: AnointingOilPageProps) {
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState<'romania' | 'abroad'>('romania');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);

  const buildEmailBody = () =>
    [
      'Bună ziua, Asociația Centru Creștin Hălmagiu,',
      '',
      'Am efectuat o donație de minim 250 Lei pentru susținerea Centrului Creștin Hălmagiu și doresc să primesc gratuit sticluța de Undelemn Special Biblic (10 ml).',
      '',
      `Nume și prenume: ${fullName.trim()}`,
      `Adresă completă de livrare: ${address.trim()}`,
      `Număr de telefon: ${phone.trim()}`,
      `Destinație colet: ${
        destination === 'romania'
          ? 'România (transport achitat de asociație)'
          : 'Străinătate (transportul va fi achitat de mine)'
      }`,
      '',
      'Vă mulțumesc și Dumnezeu să binecuvânteze lucrarea!',
    ].join('\n');

  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    `Date livrare Undelemn Special Biblic - ${fullName.trim() || 'Donator'}`
  )}&body=${encodeURIComponent(buildEmailBody())}`;

  const whatsappHref = `${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
    buildEmailBody()
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !address.trim() || !phone.trim()) {
      setError('Te rugăm să completezi numele, adresa completă și numărul de telefon.');
      return;
    }
    if (!consent) {
      setError('Te rugăm să confirmi acordul GDPR pentru expedierea coletului.');
      return;
    }
    setError('');
    setPrepared(true);

    const a = document.createElement('a');
    a.href = mailtoHref;
    a.click();
  };

  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker={`Dar de recunoștință · ${UNDELEMN_INFO.scriptureRef}`}
        title={UNDELEMN_INFO.title}
        subtitle="O sticluță specială de 10 ml oferită gratuit primilor donatori care aleg să susțină Centrul Creștin Hălmagiu."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-22 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Main Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px] rounded-xl overflow-hidden bg-[var(--surface-image-bg)] border border-[var(--border-subtle)] editorial-shadow">
                  <SafeImage
                    src={UNDELEMN_INFO.image}
                    alt="Sticluță de 10 ml cu Undelemn Special Biblic așezată pe pânză de in alături de scorțișoară, smirnă, trestie aromată și ramură de măslin"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-[var(--text-muted)] mt-3">
                  Imagine ilustrativă — {UNDELEMN_INFO.volume}. Fotografia reală
                  a sticluței se află în{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('/galerie-foto')}
                    className="not-italic underline underline-offset-2 text-[var(--accent-link)] cursor-pointer"
                  >
                    Galeria foto
                  </button>
                  .
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
                  Fără preț · Nu se vinde · În limita stocului disponibil
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                  Oferit gratuit ca semn de prețuire și recunoștință
                </h2>
                <p className="text-[var(--text-body)] leading-relaxed">
                  Din prețuire pentru cei care stau alături de Centrul Creștin
                  Hălmagiu, dorim să întoarcem un gest cu încărcătură de suflet:
                  le dăruim, fără niciun preț și fără nicio condiție de
                  cumpărare, Undelemn Special Biblic (10 ml), pregătit după
                  rânduiala Scripturii din cele cinci componente în proporții
                  biblice.
                </p>
                <p className="text-[var(--text-body)] leading-relaxed">
                  Nu punem preț pe ceea ce este sfânt și nu vindem un astfel de
                  dar. Când cineva alege să sprijine lucrarea noastră cu o
                  donație de la{' '}
                  <strong className="text-[var(--text-primary)] tabular-nums">
                    250 Lei
                  </strong>
                  , acest flacon este felul nostru simplu de a spune mulțumesc —
                  un semn de recunoștință, de rugăciune și de părtășie. Oferirea
                  darului nu condiționează beneficii spirituale și se face în
                  limita stocului disponibil. Livrarea pe teritoriul României
                  este oferită tot din partea noastră.
                </p>
              </div>

              {/* Clean key details table */}
              <dl className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Volum și recipient</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    10 ml, sticluță cu bilă metalică
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Condiții dar</dt>
                  <dd className="font-semibold text-[var(--accent-link)] text-right tabular-nums">
                    Gratuit la donații de la 250 Lei (în limita stocului)
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Disponibilitate</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    În limita stocului disponibil
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Transport în România</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    Gratuit (achitat de asociație)
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Transport în străinătate</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    Trimitem cu drag; transportul se achită de donator
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/donatii')}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Mergi la pagina de donații</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#trimite-date-livrare"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
                >
                  <span>Trimite datele de livrare</span>
                </a>
              </div>
            </div>
          </div>

          {/* 5 Biblical Components */}
          <div className="space-y-8 border-t border-[var(--border-subtle)] pt-14">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Rețetă conform Bibliei · {UNDELEMN_INFO.scriptureRef}
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Cele 5 componente în cantități proporționate biblic
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {UNDELEMN_INFO.ingredients.map((item, idx) => (
                <div
                  key={item.name}
                  className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-5 space-y-2"
                >
                  <div className="text-xs font-medium text-[var(--accent-gold-text)] tabular-nums">
                    0{idx + 1}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How to receive + Email Delivery Form */}
          <div
            id="trimite-date-livrare"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-t border-[var(--border-subtle)] pt-14"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                Cum primești coletul
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] leading-tight">
                După efectuarea donației, trimite-ne datele pentru curier
              </h2>

              <ol className="space-y-4 text-sm text-[var(--text-muted)] leading-relaxed">
                <li className="flex gap-3">
                  <span className="font-serif text-lg font-semibold text-[var(--accent-gold-text)] leading-none mt-0.5 tabular-nums">
                    1.
                  </span>
                  <span>
                    Efectuează o donație de minim <strong className="text-[var(--text-primary)]">250 Lei</strong>{' '}
                    (prin transfer bancar cu mențiunea „Donatie” sau cu cardul
                    prin Stripe pe{' '}
                    <a
                      href={SITE_INFO.aiStudioDonateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 text-[var(--text-primary)]"
                    >
                      cchalmagi.ai.studio
                    </a>
                    ).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-lg font-semibold text-[var(--accent-gold-text)] leading-none mt-0.5 tabular-nums">
                    2.
                  </span>
                  <span>
                    Trimite-ne pe email la{' '}
                    <strong className="text-[var(--text-primary)]">{SITE_INFO.email}</strong>{' '}
                    sau prin formularul alăturat: <strong className="text-[var(--text-primary)]">Numele și Prenumele, Adresa completă și Numărul de telefon</strong>.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-lg font-semibold text-[var(--accent-gold-text)] leading-none mt-0.5 tabular-nums">
                    3.
                  </span>
                  <span>
                    Îți vom expedia sticluța printr-un serviciu de curierat.
                    Pentru adresele din România achităm noi transportul; pentru
                    străinătate, trimitem cu mare drag, urmând ca transportul să
                    fie achitat de dumneavoastră.
                  </span>
                </li>
              </ol>

              <div className="pt-4 border-t border-[var(--border-subtle)] font-serif italic text-xl text-[var(--text-primary)] leading-relaxed">
                „Îți mulțumim din inimă pentru susținerea ta și ne rugăm ca
                Dumnezeu să ne trimită cât mai mulți oameni cu inimă bună. Ne
                rugăm pentru tine!”
              </div>
            </div>

            <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-6 sm:p-8 lg:p-10">
              {!prepared ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                      <PackageCheck className="w-4 h-4 text-[var(--accent-link)]" aria-hidden="true" />
                      <span>Pregătește mesajul de expediere către {SITE_INFO.email}</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Acest formular nu trimite automat datele pe server; la
                      apăsarea butonului se va deschide aplicația ta de e-mail
                      (sau poți folosi WhatsApp) pentru a expedia mesajul.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="oil-name"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Nume și prenume *
                    </label>
                    <input
                      id="oil-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex: Popescu Ioan"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="oil-address"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Adresa completă (stradă, număr, localitate, județ, cod poștal) *
                    </label>
                    <textarea
                      id="oil-address"
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Scrie adresa completă pentru curier"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="oil-phone"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Număr de telefon *
                      </label>
                      <input
                        id="oil-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="07xx xxx xxx"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="oil-dest"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Livrare
                      </label>
                      <select
                        id="oil-dest"
                        value={destination}
                        onChange={(e) =>
                          setDestination(e.target.value as 'romania' | 'abroad')
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                      >
                        <option value="romania">România (transport gratuit)</option>
                        <option value="abroad">Străinătate (transport achitat de donator)</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[var(--accent-forest)] rounded cursor-pointer shrink-0"
                    />
                    <span>
                      Sunt de acord ca datele mele (nume, adresă, telefon) să fie
                      folosite exclusiv pentru expedierea coletului, conform{' '}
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

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Pregătește emailul de livrare</span>
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[var(--accent-forest)] dark:text-[#8EC5D6]" aria-hidden="true" />
                      <span>Trimite pe WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    Datele sunt pregătite pentru trimitere!
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Mesajul cu adresa ta a fost pregătit către{' '}
                    <strong className="text-[var(--text-primary)]">{SITE_INFO.email}</strong>.
                    Îți mulțumim din inimă și ne rugăm pentru tine!
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Deschide aplicația de email</span>
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-transparent rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[var(--accent-forest)] dark:text-[#8EC5D6]" aria-hidden="true" />
                      <span>Trimite pe WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="text-xs text-[var(--text-muted)] underline underline-offset-2 cursor-pointer"
                  >
                    Modifică datele introduse
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
