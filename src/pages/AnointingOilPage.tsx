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
      'Am efectuat o donație de minim 250 Lei pentru susținerea Centrului Creștin Hălmagiu și doresc să primesc gratuit sticluța de Undelemn Sfânt (10 ml).',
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
    `Date livrare Undelemn Sfânt - ${fullName.trim() || 'Donator'}`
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

      <section className="py-16 lg:py-22 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Main Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px] rounded-md overflow-hidden bg-[#EFEAE0] border border-[#E7E0D2]">
                  <SafeImage
                    src={UNDELEMN_INFO.image}
                    alt="Undelemn Sfânt 10 ml sticluță cu bilă metalică și cele 5 ingrediente biblice"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-[#4A5A70] mt-2.5">
                  {UNDELEMN_INFO.volume} — preparat din cele 5 componente
                  biblice în cantități proporționate conform Scripturii.
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-[#A68443]">
                  Atenție: acest produs nu se vinde
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#14243D] leading-tight">
                  Oferit gratuit ca formă de recunoștință
                </h2>
                <p className="text-[#4A5A70] leading-relaxed">
                  Acest undelemn special <strong className="text-[#14243D]">nu este de vânzare</strong>.
                  Este darul nostru de suflet pentru primii donatori care ne
                  sprijină lucrarea printr-o donație de minim{' '}
                  <strong className="text-[#14243D] tabular-nums">250 Lei</strong>.
                  Simte-te liber să donezi cât îți pune Dumnezeu pe inimă!
                </p>
              </div>

              {/* Clean key details table */}
              <dl className="divide-y divide-[#E7E0D2] border-y border-[#E7E0D2] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4A5A70]">Volum și recipient</dt>
                  <dd className="font-medium text-[#14243D] text-right">
                    10 ml, sticluță cu bilă metalică
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4A5A70]">Donație minimă pentru dar</dt>
                  <dd className="font-semibold text-[#1E4335] text-right tabular-nums">
                    250 Lei (gratuit ca recunoștință)
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4A5A70]">Transport în România</dt>
                  <dd className="font-medium text-[#14243D] text-right">
                    Gratuit (achitat de noi)
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4A5A70]">Transport în străinătate</dt>
                  <dd className="font-medium text-[#14243D] text-right">
                    Trimitem cu drag; transportul se achită de donator
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/donatii')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors cursor-pointer"
                >
                  <span>Mergi la pagina de donații</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#trimite-date-livrare"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#14243D] border border-[#14243D]/25 hover:bg-white rounded-md transition-colors"
                >
                  <span>Trimite datele de livrare</span>
                </a>
              </div>
            </div>
          </div>

          {/* 5 Biblical Components */}
          <div className="space-y-8 border-t border-[#E7E0D2] pt-14">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold tracking-wider text-[#A68443]">
                Rețetă conform Bibliei · {UNDELEMN_INFO.scriptureRef}
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#14243D]">
                Cele 5 componente în cantități proporționate biblic
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {UNDELEMN_INFO.ingredients.map((item, idx) => (
                <div
                  key={item.name}
                  className="bg-white border border-[#E7E0D2] rounded-md p-5 space-y-2"
                >
                  <div className="text-xs font-medium text-[#A68443] tabular-nums">
                    0{idx + 1}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#14243D] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How to receive + Email Delivery Form */}
          <div
            id="trimite-date-livrare"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-t border-[#E7E0D2] pt-14"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-semibold tracking-wider text-[#A68443]">
                Cum primești coletul
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#14243D] leading-tight">
                După efectuarea donației, trimite-ne datele pentru curier
              </h2>

              <ol className="space-y-4 text-sm text-[#4A5A70] leading-relaxed">
                <li className="flex gap-3">
                  <span className="font-serif text-lg font-semibold text-[#A68443] leading-none mt-0.5 tabular-nums">
                    1.
                  </span>
                  <span>
                    Efectuează o donație de minim <strong className="text-[#14243D]">250 Lei</strong>{' '}
                    (prin transfer bancar cu mențiunea „Donatie” sau cu cardul
                    prin Stripe pe{' '}
                    <a
                      href={SITE_INFO.stripeDonateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 text-[#14243D]"
                    >
                      luminavietv.ro
                    </a>
                    ).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-lg font-semibold text-[#A68443] leading-none mt-0.5 tabular-nums">
                    2.
                  </span>
                  <span>
                    Trimite-ne pe email la{' '}
                    <strong className="text-[#14243D]">{SITE_INFO.email}</strong>{' '}
                    sau prin formularul alăturat: <strong className="text-[#14243D]">Numele și Prenumele, Adresa completă și Numărul de telefon</strong>.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-lg font-semibold text-[#A68443] leading-none mt-0.5 tabular-nums">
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

              <div className="pt-4 border-t border-[#E7E0D2] font-serif italic text-xl text-[#14243D] leading-relaxed">
                „Îți mulțumim din inimă pentru susținerea ta și ne rugăm ca
                Dumnezeu să ne trimită cât mai mulți oameni cu inimă bună. Ne
                rugăm pentru tine!”
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E7E0D2] rounded-md p-6 sm:p-8 lg:p-10">
              {!prepared ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#14243D]">
                    <PackageCheck className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
                    <span>Trimite datele de expediere către {SITE_INFO.email}</span>
                  </div>

                  <div>
                    <label
                      htmlFor="oil-name"
                      className="block text-sm font-medium text-[#14243D] mb-1.5"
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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="oil-address"
                      className="block text-sm font-medium text-[#14243D] mb-1.5"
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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="oil-phone"
                        className="block text-sm font-medium text-[#14243D] mb-1.5"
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
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="oil-dest"
                        className="block text-sm font-medium text-[#14243D] mb-1.5"
                      >
                        Livrare
                      </label>
                      <select
                        id="oil-dest"
                        value={destination}
                        onChange={(e) =>
                          setDestination(e.target.value as 'romania' | 'abroad')
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#E7E0D2] rounded-md text-[#14243D] focus:border-[#1E4335] focus:outline-none"
                      >
                        <option value="romania">România (transport gratuit)</option>
                        <option value="abroad">Străinătate (transport achitat de donator)</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 text-xs text-[#4A5A70] leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#1E4335] rounded cursor-pointer shrink-0"
                    />
                    <span>
                      Sunt de acord ca datele mele (nume, adresă, telefon) să fie
                      folosite exclusiv pentru expedierea coletului, conform{' '}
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

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Pregătește emailul de livrare</span>
                    </button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#14243D] border border-[#E7E0D2] hover:bg-[#FAF8F3] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
                      <span>Trimite pe WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-serif text-2xl font-semibold text-[#14243D]">
                    Datele sunt pregătite pentru trimitere!
                  </h3>
                  <p className="text-sm text-[#4A5A70] leading-relaxed">
                    Mesajul cu adresa ta a fost pregătit către{' '}
                    <strong className="text-[#14243D]">{SITE_INFO.email}</strong>.
                    Îți mulțumim din inimă și ne rugăm pentru tine!
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Deschide aplicația de email</span>
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#14243D] border border-[#E7E0D2] hover:bg-[#FAF8F3] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#1E4335]" aria-hidden="true" />
                      <span>Trimite pe WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="text-xs text-[#4A5A70] underline underline-offset-2 cursor-pointer"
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
