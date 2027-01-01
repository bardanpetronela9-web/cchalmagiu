import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Gift,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import type { PageRoute } from '../types';
import { SITE_INFO } from '../data/siteConfig';

export const MIN_DONATION_RON = 30;
export const MAX_DONATION_RON = 100000;
export const GIFT_THRESHOLD_RON = 250;
export const PRESET_AMOUNTS_RON = [30, 50, 100, 200, 250, 400, 500, 1000] as const;

interface StripeDonationCardProps {
  onNavigate: (route: PageRoute) => void;
}

interface VerifiedSession {
  paymentStatus: string;
  amountRon: number | null;
  currency: string;
  undelemnGiftEligible: boolean;
}

export function StripeDonationCard({ onNavigate }: StripeDonationCardProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [stripeConfigured, setStripeConfigured] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [returnBanner, setReturnBanner] = useState<{
    type: 'success' | 'cancelled';
    session?: VerifiedSession | null;
  } | null>(null);

  const apiBase = (
    (import.meta.env.VITE_DONATION_API_URL as string | undefined) || ''
  ).replace(/\/+$/, '');

  const effectiveAmount = (() => {
    if (customAmount.trim() !== '') {
      const normalized = customAmount.trim().replace(',', '.');
      const parsed = Number(normalized);
      return Number.isFinite(parsed) ? parsed : NaN;
    }
    return selectedPreset ?? NaN;
  })();

  const isAmountValid =
    Number.isFinite(effectiveAmount) &&
    effectiveAmount >= MIN_DONATION_RON &&
    effectiveAmount <= MAX_DONATION_RON;

  const isGiftEligible = isAmountValid && effectiveAmount >= GIFT_THRESHOLD_RON;

  useEffect(() => {
    let active = true;

    async function checkStatus() {
      try {
        const res = await fetch(`${apiBase}/api/stripe/status`, { cache: 'no-store' });
        if (!res.ok) {
          if (active) setStripeConfigured(false);
          return;
        }
        const ct = res.headers.get('content-type') || '';
        if (!ct.includes('application/json')) {
          if (active) setStripeConfigured(false);
          return;
        }
        const data = (await res.json()) as { configured?: boolean };
        if (active) setStripeConfigured(Boolean(data.configured));
      } catch {
        if (active) setStripeConfigured(false);
      }
    }

    checkStatus();

    // Check URL parameters for Stripe return or pre-filled donation redirect
    const params = new URLSearchParams(window.location.search);
    const plata = params.get('plata');
    const sessionId = params.get('session_id');
    const prefillSum = params.get('suma');
    const prefillNote = params.get('mentiune');

    if (prefillSum) {
      const parsed = Number(prefillSum.replace(',', '.'));
      if (Number.isFinite(parsed) && parsed >= MIN_DONATION_RON && parsed <= MAX_DONATION_RON) {
        if ((PRESET_AMOUNTS_RON as readonly number[]).includes(parsed)) {
          setSelectedPreset(parsed);
          setCustomAmount('');
        } else {
          setSelectedPreset(null);
          setCustomAmount(String(parsed));
        }
      }
    }

    if (prefillNote) {
      const cleanNote = prefillNote
        .trim()
        .replace(/^dona[tț]ie[\s:,-]*/i, '')
        .trim()
        .slice(0, 160);
      if (cleanNote) setNote(cleanNote);
    }

    if (plata === 'succes') {
      setReturnBanner({ type: 'success', session: null });
      if (sessionId && /^cs_(test|live)_[A-Za-z0-9_]+$/.test(sessionId)) {
        fetch(
          `${apiBase}/api/stripe/session-status?session_id=${encodeURIComponent(sessionId)}`,
          { cache: 'no-store' }
        )
          .then((r) => (r.ok ? r.json() : null))
          .then((session: VerifiedSession | null) => {
            if (active && session) {
              setReturnBanner({ type: 'success', session });
            }
          })
          .catch(() => {
            // Keep simple thank-you banner if verification request fails
          });
      }
      // Clean URL query params without reloading
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    } else if (plata === 'anulat') {
      setReturnBanner({ type: 'cancelled' });
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    }

    return () => {
      active = false;
    };
  }, [apiBase]);

  const handleSelectPreset = (amount: number) => {
    setSelectedPreset(amount);
    setCustomAmount('');
    setCheckoutUrl(null);
    setErrorMsg(null);
  };

  const handleCustomChange = (val: string) => {
    // Allow digits, dot, or comma only
    const cleaned = val.replace(/[^0-9.,]/g, '');
    setCustomAmount(cleaned);
    setCheckoutUrl(null);
    if (cleaned.trim() !== '') {
      setSelectedPreset(null);
    } else if (selectedPreset === null) {
      setSelectedPreset(MIN_DONATION_RON);
    }
    setErrorMsg(null);
  };

  const formatAmount = (amount: number) =>
    Number.isInteger(amount)
      ? `${amount}`
      : amount.toFixed(2).replace('.', ',');

  const isAlreadyOnDonateHost = () => {
    try {
      return window.location.hostname === 'cchalmagi.ai.studio';
    } catch {
      return false;
    }
  };

  const buildAiStudioDonateUrl = (amount?: number, noteSuffix?: string) => {
    const base = new URL(SITE_INFO.aiStudioDonateUrl);
    if (amount && Number.isFinite(amount) && amount >= MIN_DONATION_RON) {
      base.searchParams.set('suma', String(amount));
    }
    if (noteSuffix && noteSuffix.trim() !== '') {
      base.searchParams.set('mentiune', noteSuffix.trim().slice(0, 160));
    }
    return `${base.origin}${base.pathname}${base.search}${base.hash}`;
  };

  const redirectToExternalOrShowLink = (targetUrl: string) => {
    let inIframe = false;
    try {
      inIframe = window.self !== window.top;
    } catch {
      inIframe = true;
    }

    if (inIframe) {
      setCheckoutUrl(targetUrl);
    } else {
      window.location.assign(targetUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!Number.isFinite(effectiveAmount) || effectiveAmount < MIN_DONATION_RON) {
      setErrorMsg(`Suma minimă pentru plata cu cardul este ${MIN_DONATION_RON} Lei.`);
      return;
    }

    if (effectiveAmount > MAX_DONATION_RON) {
      setErrorMsg(
        `Pentru donații mai mari de ${MAX_DONATION_RON.toLocaleString('ro-RO')} Lei, vă rugăm să folosiți transferul bancar.`
      );
      return;
    }

    const trimmedEmail = donorEmail.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setErrorMsg('Vă rugăm să introduceți o adresă de email validă sau să lăsați câmpul liber.');
      return;
    }

    // If running on a static host without /api/stripe (e.g. cPanel), redirect directly to cchalmagi.ai.studio
    if (stripeConfigured === false && !isAlreadyOnDonateHost()) {
      redirectToExternalOrShowLink(buildAiStudioDonateUrl(effectiveAmount, note));
      return;
    }

    setSubmitting(true);
    setCheckoutUrl(null);

    try {
      const res = await fetch(`${apiBase}/api/stripe/create-checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountRon: effectiveAmount,
          donorEmail: trimmedEmail || undefined,
          note: note.trim() ? `Donatie ${note.trim()}` : 'Donatie',
        }),
      });

      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json') || res.status === 404 || res.status === 503) {
        setStripeConfigured(false);
        if (!isAlreadyOnDonateHost()) {
          redirectToExternalOrShowLink(buildAiStudioDonateUrl(effectiveAmount, note));
          return;
        }
        setErrorMsg(
          'Puteți finaliza donația direct cu cardul prin pagina luminavietv.ro/doneaza.'
        );
        return;
      }

      const data = (await res.json()) as {
        url?: string;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.url) {
        if (!isAlreadyOnDonateHost()) {
          redirectToExternalOrShowLink(buildAiStudioDonateUrl(effectiveAmount, note));
          return;
        }
        setErrorMsg(
          data.message || 'Nu am putut iniția sesiunea de plată. Încercați din nou sau folosiți pagina luminavietv.ro/doneaza.'
        );
        return;
      }

      // Strictly allow Stripe hosted checkout URLs only
      if (!data.url.startsWith('https://checkout.stripe.com/')) {
        setErrorMsg('Linkul de plată primit nu este valid. Vă rugăm să încercați din nou.');
        return;
      }

      redirectToExternalOrShowLink(data.url);
    } catch {
      if (!isAlreadyOnDonateHost()) {
        redirectToExternalOrShowLink(buildAiStudioDonateUrl(effectiveAmount, note));
        return;
      }
      setErrorMsg(
        'A apărut o eroare de conexiune. Puteți încerca din nou sau finaliza plata cu cardul pe luminavietv.ro/doneaza.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Return Banners from Stripe Checkout */}
      {returnBanner?.type === 'success' && (
        <div
          role="status"
          className="bg-[var(--surface-card)] border-2 border-[var(--accent-forest)] rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 editorial-shadow animate-fade-in"
        >
          <CheckCircle2
            className="w-6 h-6 text-[var(--accent-forest)] dark:text-[#8EC5D6] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5 flex-1">
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              Mulțumim din inimă pentru sprijinul tău!
            </h3>
            <p className="text-sm text-[var(--text-body)] leading-relaxed">
              {returnBanner.session?.paymentStatus === 'paid' &&
              returnBanner.session.amountRon !== null
                ? `Plata ta de ${formatAmount(returnBanner.session.amountRon)} ${returnBanner.session.currency} a fost confirmată de Stripe.`
                : 'Plata ta prin Stripe a fost înregistrată. Domnul să îți răsplătească dărnicia!'}
            </p>
            {returnBanner.session?.undelemnGiftEligible && (
              <p className="text-sm font-medium text-[var(--accent-forest)] dark:text-[#8EC5D6] pt-1">
                Ca semn de recunoștință pentru donația ta de la 250 Lei, ne
                poți trimite numele, adresa completă și telefonul pe{' '}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="underline underline-offset-2"
                >
                  {SITE_INFO.email}
                </a>{' '}
                pentru a-ți expedia gratuit flaconul de Undelemn Special Biblic
                (10 ml).
              </p>
            )}
          </div>
        </div>
      )}

      {returnBanner?.type === 'cancelled' && (
        <div
          role="status"
          className="bg-[var(--surface-card)] border border-[var(--accent-gold)] rounded-xl p-5 flex items-start gap-3 animate-fade-in"
        >
          <AlertCircle
            className="w-5 h-5 text-[var(--accent-gold-text)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm text-[var(--text-body)] leading-relaxed">
            Plata cu cardul a fost anulată și nu a fost retrasă nicio sumă. Poți
            alege o altă sumă oricând dorești.
          </p>
        </div>
      )}

      {/* Checking server availability */}
      {stripeConfigured === null && (
        <div className="bg-[var(--btn-navy-bg)] text-[#FAF8F3] rounded-xl p-8 sm:p-10 editorial-shadow border border-white/10 flex items-center justify-center gap-3 min-h-[180px]">
          <Loader2 className="w-5 h-5 animate-spin text-[#DFBA73]" aria-hidden="true" />
          <span className="text-sm text-[#FAF8F3]/80">
            Se pregătește opțiunea de plată cu cardul...
          </span>
        </div>
      )}

      {/* Static host (e.g. cPanel without Node.js): direct single-step button to AI Studio Stripe page */}
      {stripeConfigured === false && !isAlreadyOnDonateHost() && (
        <div className="bg-[var(--btn-navy-bg)] text-[#FAF8F3] rounded-xl p-7 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8 editorial-shadow border border-white/10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFBA73]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Plată securizată cu cardul · Stripe</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Donează direct cu cardul (de la 30 Lei)
            </h2>
            <p className="text-sm sm:text-base text-[#FAF8F3]/80 leading-relaxed">
              Apasă butonul pentru a deschide direct pagina securizată de plată
              Stripe, unde alegi suma (30, 50, 100, 200, 250, 400, 500, 1000 Lei
              sau sumă personalizată) și completezi mențiunea după{' '}
              <strong className="text-[#DFBA73]">Donatie</strong>.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#FAF8F3]/75 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#DFBA73]" aria-hidden="true" />
              <span>Visa · Mastercard · Apple Pay / Google Pay</span>
            </div>
          </div>
          <div className="shrink-0 flex flex-col gap-3">
            <a
              href={SITE_INFO.aiStudioDonateUrl}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 py-4 text-base font-semibold text-[#152B36] bg-[#DFBA73] hover:bg-[#ECCB89] rounded-lg transition-colors whitespace-nowrap"
            >
              <CreditCard className="w-5 h-5" aria-hidden="true" />
              <span>Plătește cu cardul (Stripe)</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_INFO.stripeDonateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-xs text-[#FAF8F3]/75 hover:text-[#DFBA73] underline underline-offset-4 transition-colors"
            >
              Sau prin luminavietv.ro/doneaza
            </a>
          </div>
        </div>
      )}

      {/* Main Interactive Stripe Donation Form (active on AI Studio / Node.js server) */}
      {(stripeConfigured === true || (stripeConfigured === false && isAlreadyOnDonateHost())) && (
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-[var(--btn-navy-bg)] text-[#FAF8F3] rounded-xl overflow-hidden editorial-shadow border border-white/10"
      >
        <div className="p-6 sm:p-10 lg:p-11 space-y-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFBA73]">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Plată securizată cu cardul · Stripe</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Alege suma donației tale
              </h2>
              <p className="text-sm sm:text-base text-[#FAF8F3]/80 leading-relaxed">
                Suma minimă pentru plata cu cardul este{' '}
                <strong className="text-white tabular-nums">30 Lei</strong>.
                Selectează una dintre sumele prestabilite sau introdu suma
                dorită. Datele cardului sunt procesate exclusiv de Stripe.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[#FAF8F3]/75 shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#DFBA73]" aria-hidden="true" />
              <span>Visa · Mastercard · Apple Pay / Google Pay</span>
            </div>
          </div>

          {/* Preset Amounts Grid */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F3]/75">
              Sume prestabilite (Lei)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRESET_AMOUNTS_RON.map((amount) => {
                const isActive = customAmount.trim() === '' && selectedPreset === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectPreset(amount)}
                    className={`min-h-[54px] px-4 py-3 rounded-lg text-base sm:text-lg font-semibold tabular-nums transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#DFBA73] text-[#152B36] border-[#DFBA73] shadow-[0_8px_20px_rgba(214,180,114,0.28)]'
                        : 'bg-white/6 text-white border-white/20 hover:bg-white/12 hover:border-[#DFBA73]/70'
                    }`}
                  >
                    {amount} Lei
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Amount & Optional Donor Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-4 space-y-2">
              <label
                htmlFor="custom-donation-amount"
                className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F3]/75"
              >
                Sau introdu altă sumă (minim 30 Lei)
              </label>
              <div className="relative">
                <input
                  id="custom-donation-amount"
                  type="text"
                  inputMode="decimal"
                  placeholder="Ex: 150"
                  value={customAmount}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  className="w-full min-h-[48px] pl-4 pr-14 py-3 rounded-lg bg-white/10 border border-white/25 text-white placeholder:text-[#FAF8F3]/45 text-base font-semibold tabular-nums focus:outline-none focus:border-[#DFBA73]"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#DFBA73]">
                  Lei
                </span>
              </div>
              {customAmount.trim() !== '' &&
                (!Number.isFinite(effectiveAmount) || effectiveAmount < MIN_DONATION_RON) && (
                  <p className="text-xs text-[#F2C98A]">
                    Suma minimă este {MIN_DONATION_RON} Lei.
                  </p>
                )}
            </div>

            <div className="lg:col-span-4 space-y-2">
              <label
                htmlFor="donor-email"
                className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F3]/75"
              >
                Email pentru chitanță (opțional)
              </label>
              <input
                id="donor-email"
                type="email"
                autoComplete="email"
                placeholder="exemplu@email.ro"
                value={donorEmail}
                onChange={(e) => {
                  setDonorEmail(e.target.value);
                  setErrorMsg(null);
                }}
                className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-white/10 border border-white/25 text-white placeholder:text-[#FAF8F3]/45 text-sm focus:outline-none focus:border-[#DFBA73]"
              />
            </div>

            <div className="lg:col-span-4 space-y-2">
              <label
                htmlFor="donor-note"
                className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F3]/75"
              >
                Mențiune plată (opțional)
              </label>
              <div className="flex items-stretch min-h-[48px] rounded-lg bg-white/10 border border-white/25 overflow-hidden focus-within:border-[#DFBA73] transition-colors">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center px-3.5 bg-white/12 border-r border-white/20 text-sm font-semibold text-[#DFBA73] select-none shrink-0"
                >
                  Donatie
                </span>
                <input
                  id="donor-note"
                  type="text"
                  maxLength={160}
                  placeholder="ex: Pentru copii"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full min-w-0 px-3 py-3 bg-transparent text-white placeholder:text-[#FAF8F3]/45 text-sm focus:outline-none"
                />
              </div>
              {note.trim() !== '' && (
                <p className="text-[11px] text-[#FAF8F3]/70 truncate">
                  Text pe plată:{' '}
                  <span className="text-[#DFBA73] font-medium">
                    Donatie {note.trim()}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Dynamic Undelemn Gratitude Message at >= 250 Lei */}
          {isGiftEligible && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#DFBA73]/15 border border-[#DFBA73]/40 animate-fade-in">
              <Gift className="w-5 h-5 text-[#DFBA73] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-[#FAF8F3]/90 leading-relaxed">
                <strong className="text-[#DFBA73]">Mulțumim pentru generozitate!</strong>{' '}
                La această donație îți oferim cu drag, fără niciun preț, un flacon
                de <strong>Undelemn Special Biblic (10 ml)</strong>, cu livrare
                gratuită în România.{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/undelemn-sfant')}
                  className="underline underline-offset-2 text-[#DFBA73] hover:text-white cursor-pointer"
                >
                  Vezi detalii
                </button>
              </div>
            </div>
          )}

          {/* Error Notice */}
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-4 rounded-lg bg-red-950/50 border border-red-300/35 text-sm text-red-100"
            >
              <AlertCircle className="w-4 h-4 text-red-200 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Iframe-safe Stripe Checkout launch button */}
          {checkoutUrl && (
            <div className="p-4 sm:p-5 rounded-lg bg-[#DFBA73]/18 border border-[#DFBA73]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
              <div className="text-sm text-[#FAF8F3] leading-relaxed">
                <strong className="text-[#DFBA73]">Pagina de plată este pregătită!</strong>{' '}
                Apasă butonul pentru a deschide plata securizată cu cardul.
              </div>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-[#152B36] bg-[#DFBA73] hover:bg-[#ECCB89] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Deschide plata</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Submit Row + Direct Fallback Link */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/12">
            <button
              type="submit"
              disabled={submitting || !isAmountValid}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 text-base font-semibold text-[#152B36] bg-[#DFBA73] hover:bg-[#ECCB89] disabled:opacity-55 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  <span>Se pregătește Stripe...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" aria-hidden="true" />
                  <span className="tabular-nums">
                    {isAmountValid
                      ? `Donează ${formatAmount(effectiveAmount)} Lei cu cardul (Stripe)`
                      : 'Introdu o sumă de minim 30 Lei'}
                  </span>
                </>
              )}
            </button>

            <a
              href={SITE_INFO.stripeDonateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#FAF8F3]/80 hover:text-[#DFBA73] underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              <span>Sau prin luminavietv.ro/doneaza</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </form>
      )}
    </div>
  );
}
