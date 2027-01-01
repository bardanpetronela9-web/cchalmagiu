import type { PageRoute } from '../types';

interface PageIntroProps {
  kicker: string;
  title: string;
  subtitle?: string;
  onNavigate?: (route: PageRoute) => void;
}

export function PageIntro({ kicker, title, subtitle, onNavigate }: PageIntroProps) {
  return (
    <section className="bg-[var(--surface-band)] border-b border-[var(--border-subtle)] py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--accent-gold-text)] tracking-[0.12em] uppercase">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  Acasă
                </button>
                <span aria-hidden="true" className="text-[var(--text-muted)]/60">
                  /
                </span>
              </>
            )}
            <span>{kicker}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl min-[1920px]:text-[3.4rem] font-semibold text-[var(--text-primary)] leading-[1.12] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-[var(--text-body)] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
