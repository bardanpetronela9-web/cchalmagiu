import type { PageRoute } from '../types';

interface PageIntroProps {
  kicker: string;
  title: string;
  subtitle?: string;
  onNavigate?: (route: PageRoute) => void;
}

export function PageIntro({ kicker, title, subtitle, onNavigate }: PageIntroProps) {
  return (
    <section className="bg-white border-b border-[#E7E0D2] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A68443] tracking-wide">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="text-[#4A5A70] hover:text-[#14243D] transition-colors cursor-pointer"
                >
                  Acasă
                </button>
                <span aria-hidden="true" className="text-[#4A5A70]/50">
                  /
                </span>
              </>
            )}
            <span>{kicker}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14243D] leading-[1.12] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-[#4A5A70] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
