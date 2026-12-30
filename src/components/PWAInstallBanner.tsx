import { useEffect, useState } from 'react';
import { Download, Share2, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

const DISMISS_KEY = 'cc_halmagiu_pwa_dismiss_v1';

export function PWAInstallBanner() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DISMISS_KEY);
      if (!saved) {
        // Delay slightly so it does not fire harshly on initial paint
        const t = window.setTimeout(() => setDismissed(false), 12_000);
        return () => window.clearTimeout(t);
      }
    } catch {
      setDismissed(true);
    }
  }, []);

  if (isInstalled || dismissed || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      <div
        role="region"
        aria-label="Instalează aplicația pe telefon"
        className="fixed bottom-16 right-4 z-30 max-w-xs bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-[0_12px_32px_rgba(20,36,61,0.12)] rounded-md p-4 space-y-3 animate-fade-in"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              Salvează site-ul pe telefon
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-snug">
              Acces rapid și alerte când emitem LIVE pe TikTok.
            </p>
          </div>
          <button
            type="button"
            aria-label="Ascunde"
            onClick={handleDismiss}
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={async () => {
            if (isInstallable) {
              const ok = await install();
              if (ok) handleDismiss();
            } else {
              setShowGuide(true);
            }
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-md transition-colors cursor-pointer"
        >
          {isIOS ? (
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{isIOS ? 'Cum salvezi pe iPhone' : 'Adaugă pe ecran'}</span>
        </button>
      </div>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ghid instalare iPhone"
          className="fixed inset-0 z-50 bg-[#091310]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="bg-[var(--surface-card-solid)] border border-[var(--border-subtle)] rounded-md max-w-sm w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              Instalează pe iPhone / iPad
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              1. Apasă butonul <strong className="text-[var(--text-primary)]">Share</strong> din
              bara Safari.
              <br />
              2. Alege{' '}
              <strong className="text-[var(--text-primary)]">Add to Home Screen</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowGuide(false);
                handleDismiss();
              }}
              className="w-full py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] rounded-md cursor-pointer"
            >
              Am înțeles
            </button>
          </div>
        </div>
      )}
    </>
  );
}
