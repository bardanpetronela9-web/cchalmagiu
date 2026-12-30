import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import type { PageRoute } from '../types';
import { PRIMARY_NAV, SITE_INFO } from '../data/siteConfig';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({
  currentRoute,
  onNavigate,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLink = (route: PageRoute) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isGroupActive = (children?: { route: PageRoute }[]) =>
    Boolean(children?.some((c) => c.route === currentRoute));

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md border-b border-[var(--border-subtle)] transition-colors"
      style={{ backgroundColor: 'var(--header-bg)' }}
    >
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4 lg:gap-8"
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          className="font-serif text-lg sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {SITE_INFO.brandShort}
        </button>

        {/* Zone 2: 5 concise single-line desktop nav items */}
        <nav
          aria-label="Navigare principală"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--text-body)]"
        >
          {PRIMARY_NAV.map((item) => {
            if (!item.children && item.route) {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLink(item.route!)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent-gold)]"
                    />
                  )}
                </button>
              );
            }

            const isOpen = openDropdown === item.label;
            const active = isGroupActive(item.children);

            return (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className={`relative py-2 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active || isOpen
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen
                        ? 'rotate-180 text-[var(--accent-gold)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent-gold)]"
                    />
                  )}
                </button>

                {isOpen && item.children && (
                  <div className="absolute left-0 top-full mt-2 w-76 bg-[var(--surface-card-solid)] border border-[var(--border-subtle)] shadow-[0_16px_38px_rgba(23,39,33,0.16)] rounded-xl py-2 animate-fade-in">
                    {item.children.map((child) => {
                      const childActive = currentRoute === child.route;
                      return (
                        <button
                          key={child.route}
                          type="button"
                          onClick={() => handleLink(child.route)}
                          className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                            childActive
                              ? 'bg-[var(--surface-input)] text-[var(--accent-gold)]'
                              : 'text-[var(--text-primary)] hover:bg-[var(--surface-input)]'
                          }`}
                        >
                          <div className="text-sm font-medium leading-snug">
                            {child.label}
                          </div>
                          {child.description && (
                            <div className="text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
                              {child.description}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Zi/Noapte toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Comută la modul Zi' : 'Comută la modul Noapte'}
            title={isDark ? 'Mod Zi (luminos)' : 'Mod Noapte (întunecat)'}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                <span className="hidden xs:inline sm:inline">Zi</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[var(--text-primary)]" aria-hidden="true" />
                <span className="hidden xs:inline sm:inline">Noapte</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLink('/sustine-ne')}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-sm font-semibold text-[#FAF7F1] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Susține-ne
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[var(--text-primary)] hover:bg-[var(--surface-card)] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--surface-card-solid)] max-h-[80vh] overflow-y-auto animate-fade-in">
          <nav aria-label="Navigare mobilă" className="px-5 py-6 space-y-6">
            {PRIMARY_NAV.map((item) => (
              <div key={item.label} className="space-y-2">
                {item.route && !item.children ? (
                  <button
                    type="button"
                    onClick={() => handleLink(item.route!)}
                    className={`w-full text-left py-2 text-base font-medium border-b border-[var(--border-soft)] cursor-pointer ${
                      currentRoute === item.route
                        ? 'text-[var(--accent-gold)] font-semibold'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <>
                    <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] pb-1">
                      {item.label}
                    </div>
                    <div className="space-y-1 pl-2 border-b border-[var(--border-soft)] pb-3">
                      {item.children?.map((child) => (
                        <button
                          key={child.route}
                          type="button"
                          onClick={() => handleLink(child.route)}
                          className={`w-full text-left py-2 text-sm cursor-pointer ${
                            currentRoute === child.route
                              ? 'text-[var(--accent-gold)] font-semibold'
                              : 'text-[var(--text-body)]'
                          }`}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => handleLink('/sustine-ne')}
                className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold text-[#FAF7F1] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] rounded-lg transition-colors cursor-pointer"
              >
                Susține-ne
              </button>
              <button
                type="button"
                onClick={() => handleLink('/donatii')}
                className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-lg transition-colors cursor-pointer"
              >
                Donează (IBAN și card)
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
