import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Mail,
  MessageCircle,
} from 'lucide-react';
import type { PageRoute } from '../types';
import { BANK_ACCOUNTS, SITE_INFO, UNDELEMN_INFO } from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { SafeImage } from '../components/SafeImage';

interface DonationsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function DonationsPage({ onNavigate }: DonationsPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const hasPlaceholders = BANK_ACCOUNTS.some((acc) => acc.isPlaceholder);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="animate-fade-in">
      <PageIntro
        kicker="Donații"
        title="Susține lucrarea Centrului Creștin Hălmagiu"
        subtitle="Poți contribui prin plata securizată cu cardul (Stripe) prin site-ul nostru partener luminavietv.ro sau prin transfer bancar în conturile asociației."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-22 bg-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          {/* Card Donation via Stripe on luminavietv.ro */}
          <div className="bg-[var(--btn-navy-bg)] text-[#FAF7F1] rounded-xl p-7 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8 editorial-shadow">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D6B472]">
                Plată online cu cardul · Procesator securizat Stripe
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Donează rapid cu cardul prin luminavietv.ro/doneaza
              </h2>
              <p className="text-sm sm:text-base text-[#FAF7F1]/80 leading-relaxed">
                Pentru donațiile cu cardul bancar vă direcționăm direct către
                pagina securizată de plată prin Stripe la{' '}
                <strong className="text-white">luminavietv.ro/doneaza</strong>,
                administrată de aceeași asociație ({SITE_INFO.associationName},
                CUI {SITE_INFO.cui}). Datele cardului nu sunt stocate de site-ul
                nostru.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href={SITE_INFO.stripeDonateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-4 text-sm font-semibold text-[#11231D] bg-[#D6B472] hover:bg-[#E7CA8E] rounded-lg transition-colors whitespace-nowrap"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Donează cu cardul (Stripe)</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bank Transfer Accounts */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
                  Transfer bancar · Toate monedele
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                  Conturi bancare ale asociației
                </h2>
                <p className="text-sm text-[var(--text-muted)]">
                  La fiecare transfer bancar, vă rugăm să scrieți la{' '}
                  <strong className="text-[var(--text-primary)]">
                    mențiunea plății: „Donatie”
                  </strong>
                  .
                </p>
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                CUI: <span className="font-medium text-[var(--text-primary)] tabular-nums">{SITE_INFO.cui}</span>
              </div>
            </div>

            {hasPlaceholders && (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-5 text-sm text-[var(--text-muted)] leading-relaxed">
                <strong className="text-[var(--text-primary)]">Notă înainte de lansare:</strong>{' '}
                Codurile IBAN exacte de pe luminavietv.ro nu au putut fi
                preluate automat din sursele publice. Completați-le cu
                ușurință în fișierul de configurare{' '}
                <code className="text-xs bg-[var(--surface-input)] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-primary)]">
                  src/data/siteConfig.ts
                </code>
                . Până atunci, donatorii pot cere contul IBAN direct pe email
                sau WhatsApp.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BANK_ACCOUNTS.map((account) => (
                <article
                  key={account.id}
                  className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-6 sm:p-7 space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-soft)] pb-3">
                      <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                        Cont {account.currency}
                      </h3>
                      <span className="text-xs font-medium text-[var(--accent-gold)]">
                        {account.currencyLabel}
                      </span>
                    </div>

                    <dl className="space-y-3 text-sm">
                      <div>
                        <dt className="text-xs text-[var(--text-muted)]">
                          Beneficiar / Numele asociației
                        </dt>
                        <dd className="font-semibold text-[var(--text-primary)] mt-0.5">
                          {account.holderName}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs text-[var(--text-muted)]">Banca</dt>
                        <dd className="text-[var(--text-primary)] mt-0.5">
                          {account.bankName}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs text-[var(--text-muted)]">IBAN ({account.currency})</dt>
                        <dd className="mt-1 flex items-center justify-between gap-3 bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded px-3 py-2">
                          <span className="font-mono text-xs sm:text-sm text-[var(--text-primary)] break-all tabular-nums">
                            {account.iban}
                          </span>
                          {!account.isPlaceholder && (
                            <button
                              type="button"
                              onClick={() => handleCopy(account.id, account.iban)}
                              aria-label={`Copiază IBAN ${account.currency}`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
                            >
                              {copiedId === account.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Copiat</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copiază</span>
                                </>
                              )}
                            </button>
                          )}
                        </dd>
                      </div>

                      {account.swift && (
                        <div>
                          <dt className="text-xs text-[var(--text-muted)]">Cod SWIFT / BIC</dt>
                          <dd className="font-mono text-xs text-[var(--text-primary)] mt-0.5">
                            {account.swift}
                          </dd>
                        </div>
                      )}

                      <div className="pt-2 border-t border-[var(--border-soft)] flex items-center justify-between gap-2">
                        <span className="text-xs text-[var(--text-muted)]">
                          Mențiune plată obligatorie:
                        </span>
                        <span className="text-sm font-semibold text-[var(--accent-forest)] dark:text-[#7FD1B2]">
                          {account.reference}
                        </span>
                      </div>
                    </dl>
                  </div>

                  {account.isPlaceholder && (
                    <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--border-soft)]">
                      <a
                        href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                          `Solicitare IBAN ${account.currency} pentru donație`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-forest)] dark:text-[#7FD1B2] underline underline-offset-2"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Solicită IBAN {account.currency} pe email</span>
                      </a>
                      <a
                        href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
                          `Bună ziua! Doresc să primesc contul IBAN în ${account.currency} pentru a face o donație către Asociația Centru Creștin Hălmagiu.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-forest)] dark:text-[#7FD1B2] hover:text-[var(--text-primary)] underline underline-offset-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Solicită pe WhatsApp</span>
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Gratitude Gift Section */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl overflow-hidden editorial-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-[var(--surface-image-bg)]">
                <SafeImage
                  src={UNDELEMN_INFO.image}
                  alt="Undelemn Special Biblic 10 ml pe pânză de in cu ingrediente biblice"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold)]">
                  Dar gratuit pentru primii donatori
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Undelemn Special Biblic (10 ml) — un semn simplu de mulțumire
                </h3>
                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                  Nu punem preț pe ceea ce este sfânt și nu vindem un astfel de
                  dar. Când alegi să sprijini lucrarea noastră cu o donație de
                  la 250 Lei, îți dăruim acest flacon ca semn de recunoștință,
                  rugăciune și părtășie. După donație, trimite-ne pe email (
                  {SITE_INFO.email}) numele, adresa completă și numărul de
                  telefon — livrarea în România este oferită tot din partea
                  noastră.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('/undelemn-sfant')}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FAF7F1] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Vezi detalii și trimite adresa</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center font-serif italic text-xl sm:text-2xl text-[var(--text-primary)] max-w-2xl mx-auto leading-relaxed">
            „Îți mulțumim din inimă pentru susținerea ta și ne rugăm ca Dumnezeu
            să ne trimită cât mai mulți oameni cu inimă bună. Ne rugăm pentru
            tine!”
          </p>
        </div>
      </section>
    </div>
  );
}
