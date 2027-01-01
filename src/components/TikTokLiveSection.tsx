import { useState } from 'react';
import {
  Bell,
  BellOff,
  Download,
  ExternalLink,
  Radio,
  Share2,
  X,
} from 'lucide-react';
import { SITE_INFO } from '../data/siteConfig';
import { useTikTokLiveNotifications } from '../hooks/useTikTokLiveNotifications';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function TikTokLiveSection() {
  const {
    liveState,
    alertsEnabled,
    notifStatus,
    feedback,
    enableAlerts,
    disableAlerts,
  } = useTikTokLiveNotifications();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    } else {
      setShowIOSGuide(true);
    }
  };

  return (
    <section className="bg-transparent border-b border-[var(--border-subtle)] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        {/* Always-visible clean TikTok & Alerts Bar */}
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 editorial-shadow">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold-text)]">
              Canal TikTok · {SITE_INFO.tiktokHandle}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] leading-snug">
              {liveState.isLive
                ? 'Suntem în direct acum pe TikTok!'
                : 'Urmărește transmisiunile noastre pe TikTok'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {liveState.isLive
                ? liveState.title ||
                  'Playerul live este deschis mai jos. Poți urmări transmisiunea direct aici sau în aplicația TikTok.'
                : 'Când contul @uncontsecund intră LIVE, playerul se deschide automat aici, pe prima pagină. Activează notificările și salvează pagina pe telefon.'}
            </p>
            {feedback && (
              <p className="text-xs font-medium text-[var(--accent-forest)] dark:text-[#8EC5D6] pt-1">
                {feedback}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={liveState.isLive ? SITE_INFO.tiktokLiveUrl : SITE_INFO.tiktokProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>
                {liveState.isLive ? 'Deschide LIVE pe TikTok' : 'Vezi canalul TikTok'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {alertsEnabled && notifStatus === 'granted' ? (
              <button
                type="button"
                onClick={disableAlerts}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[var(--accent-forest)] dark:text-[#8EC5D6] border border-[var(--accent-forest)]/45 hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <BellOff className="w-4 h-4" aria-hidden="true" />
                <span>Notificări active</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={enableAlerts}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Bell className="w-4 h-4" aria-hidden="true" />
                <span>Anunță-mă când e LIVE</span>
              </button>
            )}

            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4 text-[var(--accent-gold-text)]" aria-hidden="true" />
                <span>Salvează pe telefon</span>
              </button>
            )}
          </div>
        </div>

        {/* Conditional TikTok LIVE Player — mounts ONLY when @uncontsecund is LIVE */}
        {liveState.isLive && (
          <div className="bg-[var(--btn-navy-bg)] text-[#FAF8F3] rounded-md overflow-hidden border border-[var(--border-subtle)] animate-fade-in">
            <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/12">
              <div className="flex items-center gap-2.5">
                <Radio className="w-4 h-4 text-[#DFBA73]" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">
                  În direct acum · {SITE_INFO.tiktokHandle}
                </span>
                {liveState.viewerCount !== null && (
                  <span className="text-xs text-[#FAF8F3]/75 tabular-nums">
                    · {liveState.viewerCount} spectatori
                  </span>
                )}
              </div>
              <a
                href={SITE_INFO.tiktokLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFBA73] hover:text-white transition-colors"
              >
                <span>Deschide în aplicația TikTok</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-8 bg-[#0C1A21] min-h-[420px] sm:min-h-[500px] flex items-center justify-center">
                <iframe
                  title={`Transmisiune LIVE TikTok ${SITE_INFO.tiktokHandle}`}
                  src={SITE_INFO.tiktokEmbedUrl}
                  allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[420px] sm:min-h-[500px] border-0"
                />
              </div>
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {liveState.title || 'Transmisiune în direct'}
                </h3>
                <p className="text-sm text-[#FAF8F3]/80 leading-relaxed">
                  Dacă browserul sau aplicația TikTok restricționează redarea
                  direct în fereastră, poți deschide transmisiunea cu un singur
                  clic în TikTok.
                </p>
                <a
                  href={SITE_INFO.tiktokLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#152B36] bg-[#DFBA73] hover:bg-[#ECCB89] rounded-lg transition-colors self-start"
                >
                  <span>Urmărește pe TikTok</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save-to-phone guide modal (for iOS Safari & browsers without native prompt) */}
      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Salvează pagina pe telefon"
          className="fixed inset-0 z-50 bg-[#0C1A21]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="bg-[var(--surface-card-solid)] border border-[var(--border-subtle)] rounded-xl max-w-md w-full p-6 sm:p-8 space-y-5 animate-fade-in editorial-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[var(--accent-gold-text)]">
                  Acces rapid de pe telefon
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Salvează Centru Creștin Hălmagiu
                </h3>
              </div>
              <button
                type="button"
                aria-label="Închide fereastra"
                onClick={() => setShowIOSGuide(false)}
                className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-3 text-sm text-[var(--text-muted)] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Share2 className="w-4 h-4 text-[var(--accent-forest)] dark:text-[#8EC5D6] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Apasă butonul <strong className="text-[var(--text-primary)]">Share (Partajare)</strong>{' '}
                    din bara de jos a browserului Safari.
                  </span>
                </li>
                <li>
                  Derulează în jos și alege{' '}
                  <strong className="text-[var(--text-primary)]">Add to Home Screen</strong>{' '}
                  (Adaugă pe ecranul principal).
                </li>
                <li>
                  Apasă <strong className="text-[var(--text-primary)]">Add (Adaugă)</strong>{' '}
                  în colțul din dreapta sus.
                </li>
              </ol>
            ) : (
              <ol className="space-y-3 text-sm text-[var(--text-muted)] leading-relaxed">
                <li>
                  Deschide meniul browserului (cele trei puncte din colțul din
                  dreapta sus).
                </li>
                <li>
                  Alege{' '}
                  <strong className="text-[var(--text-primary)]">
                    Adaugă pe ecranul principal / Instalează aplicația
                  </strong>
                  .
                </li>
                <li>
                  Confirmă instalarea pentru a avea acces rapid la site și la
                  notificările LIVE.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 px-4 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
            >
              Am înțeles
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
