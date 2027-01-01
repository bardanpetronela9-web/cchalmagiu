import { useState, useEffect } from 'react';
import type { PageRoute } from '../types';

const STORAGE_KEY = 'cc_halmagiu_cookie_consent_v1';

interface CookieNoticeProps {
  onNavigate: (route: PageRoute) => void;
}

export function CookieNotice({ onNavigate }: CookieNoticeProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice: 'essential' | 'accepted') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors in restricted environments
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Informare privind cookie-urile"
      className="fixed bottom-0 inset-x-0 z-30 bg-[var(--footer-bg)] text-[#FAF8F3] border-t border-white/15 px-4 py-3 sm:px-8"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#FAF8F3]/85 leading-snug">
          Acest site folosește doar cookie-uri necesare bunei funcționări și conținut
          incorporat YouTube.{' '}
          <button
            type="button"
            onClick={() => onNavigate('/politica-cookies')}
            className="underline underline-offset-2 text-[#DFBA73] hover:text-white cursor-pointer"
          >
            Politica cookies
          </button>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="px-3.5 py-2 text-xs font-medium text-[#FAF8F3]/85 border border-white/25 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Doar necesare
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-3.5 py-2 text-xs font-semibold text-[#152B36] bg-[#DFBA73] hover:bg-[#FAF8F3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Înțeles
          </button>
        </div>
      </div>
    </div>
  );
}
