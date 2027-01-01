import { useState, useRef, useEffect, type MouseEvent as ReactMouseEvent } from 'react';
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

  const handleLink = (route: PageRoute, e?: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
      return;
    }
    if (e) e.preventDefault();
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
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3 lg:gap-6"
      >
        {/* Zone 1: Semantic Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink('/', e)}
          className="font-serif text-[0.95rem] sm:text-xl lg:text-2xl font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] transition-colors whitespace-nowrap min-w-0 truncate"
        >
          {SITE_INFO.brandShort}
        </a>

        {/* Zone 2: Concise single-line semantic desktop nav */}
        <nav
          aria-label="Navigare principală"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[var(--text-body)]"
        >
          {PRIMARY_NAV.map((item) => {
            if (!item.children && item.route) {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.label}
                  href={item.route}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLink(item.route!, e)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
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
                </a>
              );
            }

            const isOpen = openDropdown === item.label;
            const active = isGroupActive(item.children);

            return (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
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
                        ? 'rotate-180 text-[var(--accent-gold-text)]'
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
                  <div className="absolute left-0 top-full mt-2 w-76 bg-[var(--surface-card-solid)] border border-[var(--border-subtle)] shadow-[0_16px_38px_rgba(21,43,54,0.16)] rounded-xl py-2 animate-fade-in">
                    {item.children.map((child) => {
                      const childActive = currentRoute === child.route;
                      return (
                        <a
                          key={child.route}
                          href={child.route}
                          aria-current={childActive ? 'page' : undefined}
                          onClick={(e) => handleLink(child.route, e)}
                          className={`block w-full text-left px-4 py-2.5 transition-colors ${
                            childActive
                              ? 'bg-[var(--surface-input)] text-[var(--accent-gold-text)]'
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
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Comută la modul Zi' : 'Comută la modul Noapte'}
            title={isDark ? 'Mod Zi (luminos)' : 'Mod Noapte (întunecat)'}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--accent-gold)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-[var(--accent-gold-text)]" aria-hidden="true" />
                <span className="hidden sm:inline">Zi</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[var(--text-primary)]" aria-hidden="true" />
                <span className="hidden sm:inline">Noapte</span>
              </>
            )}
          </button>

          <a
            href="/donatii"
            onClick={(e) => handleLink('/donatii', e)}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Susține lucrarea
          </a>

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
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--surface-card-solid)] max-h-[82vh] overflow-y-auto animate-fade-in">
          <nav aria-label="Navigare mobilă" className="px-5 py-6 space-y-5">
            {PRIMARY_NAV.map((item) => (
              <div key={item.label} className="space-y-1.5">
                {item.route && !item.children ? (
                  <a
                    href={item.route}
                    aria-current={currentRoute === item.route ? 'page' : undefined}
                    onClick={(e) => handleLink(item.route!, e)}
                    className={`flex items-center min-h-[44px] w-full text-left py-2 text-base font-medium border-b border-[var(--border-soft)] ${
                      currentRoute === item.route
                        ? 'text-[var(--accent-gold-text)] font-semibold'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                ) : (
                  <>
                    <div className="text-xs font-semibold tracking-wider uppercase text-[var(--accent-gold-text)] pb-1">
                      {item.label}
                    </div>
                    <div className="space-y-0.5 pl-2 border-b border-[var(--border-soft)] pb-3">
                      {item.children?.map((child) => (
                        <a
                          key={child.route}
                          href={child.route}
                          aria-current={currentRoute === child.route ? 'page' : undefined}
                          onClick={(e) => handleLink(child.route, e)}
                          className={`flex items-center min-h-[44px] w-full text-left py-2 text-sm ${
                            currentRoute === child.route
                              ? 'text-[var(--accent-gold-text)] font-semibold'
                              : 'text-[var(--text-body)]'
                          }`}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <a
                href="/donatii"
                onClick={(e) => handleLink('/donatii', e)}
                className="flex items-center justify-center w-full min-h-[48px] py-3 px-4 text-sm font-semibold text-[#FAF8F3] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] rounded-lg transition-colors"
              >
                Susține lucrarea (IBAN și card)
              </a>
              <a
                href="/implica-te"
                onClick={(e) => handleLink('/implica-te', e)}
                className="flex items-center justify-center w-full min-h-[48px] py-3 px-4 text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-lg transition-colors"
              >
                Implică-te ca voluntar
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
