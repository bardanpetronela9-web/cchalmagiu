import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CircleDot,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import type { PageRoute } from '../types';
import {
  BANK_ACCOUNTS,
  RENOVATION_OBJECTIVES,
  SITE_INFO,
} from '../data/siteConfig';
import { PageIntro } from '../components/PageIntro';
import { StripeDonationCard } from '../components/StripeDonationCard';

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
        kicker="Donații și transparență"
        title="Susține lucrarea Centrului Creștin Hălmagiu"
        subtitle="Poți contribui rapid cu cardul (Stripe), de la 30 Lei, alegând o sumă prestabilită sau personalizată, ori prin transfer bancar în conturile asociației."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-22 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Interactive Card Donation via Stripe (preserved verbatim) */}
          <StripeDonationCard onNavigate={onNavigate} />

          {/* Confirmed-only Renovation & Equipment Objectives */}
          <div className="space-y-6">
            <div className="space-y-1.5 border-b border-[var(--border-subtle)] pb-4">
              <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
                Transparență · Obiective confirmate
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
                Obiective de renovare și echipare
              </h2>
              <p className="text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">
                Prezentăm mai jos exclusiv stadiile confirmate ale lucrărilor
                noastre — fără estimări financiare neconfirmate sau cifre
                inventate. Fotografiile reale se află în{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/galerie-foto')}
                  className="underline underline-offset-2 text-[var(--accent-link)] cursor-pointer"
                >
                  Galeria foto
                </button>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-4 editorial-shadow">
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)] flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] dark:text-[#8EC5D6] shrink-0" aria-hidden="true" />
                  <span>Ce s-a realizat</span>
                </h3>
                <ul className="space-y-3 text-sm text-[var(--text-body)] leading-relaxed">
                  {RENOVATION_OBJECTIVES.completed.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[var(--accent-primary)] dark:text-[#8EC5D6] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-4 editorial-shadow">
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)] flex items-center gap-2.5">
                  <CircleDot className="w-5 h-5 text-[var(--accent-gold-text)] shrink-0" aria-hidden="true" />
                  <span>Ce mai este necesar</span>
                </h3>
                <ul className="space-y-3 text-sm text-[var(--text-body)] leading-relaxed">
                  {RENOVATION_OBJECTIVES.needed.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] shrink-0 mt-2"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bank Transfer Accounts — unchanged beneficiary, IBANs, CUI */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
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
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-5 text-sm text-[var(--text-muted)] leading-relaxed">
                <strong className="text-[var(--text-primary)]">Notă:</strong>{' '}
                Completați codurile IBAN în <code className="text-xs">src/data/siteConfig.ts</code>.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BANK_ACCOUNTS.map((account) => (
                <article
                  key={account.id}
                  className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-7 space-y-5 flex flex-col justify-between editorial-shadow"
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-soft)] pb-3">
                      <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                        Cont {account.currency}
                      </h3>
                      <span className="text-xs font-medium text-[var(--accent-gold-text)]">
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
                        <dd className="mt-1 flex items-center justify-between gap-3 bg-[var(--surface-input)] border border-[var(--border-subtle)] rounded-lg px-3 py-2.5">
                          <span className="font-mono text-xs sm:text-sm text-[var(--text-primary)] break-all tabular-nums">
                            {account.iban}
                          </span>
                          {!account.isPlaceholder && (
                            <button
                              type="button"
                              onClick={() => handleCopy(account.id, account.iban)}
                              aria-label={`Copiază IBAN ${account.currency}`}
                              className="inline-flex items-center gap-1 min-h-[36px] px-2 text-xs font-semibold text-[var(--accent-link)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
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
                        <span className="text-sm font-semibold text-[var(--accent-link)]">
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
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-link)] underline underline-offset-2"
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
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-link)] underline underline-offset-2"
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

          {/* Discreet, clearly separated informational reference to Undelemn Special Biblic */}
          <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold-text)]">
                Pagină informativă separată
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Donațiile nu condiționează și nu cumpără beneficii spirituale.
                Detaliile, condițiile de disponibilitate și livrare pentru darul
                de recunoștință <strong className="text-[var(--text-primary)]">Undelemn Special Biblic (10 ml)</strong>{' '}
                sunt prezentate separat.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/undelemn-sfant')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>Pagina Undelemn Special Biblic</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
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
