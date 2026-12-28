import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { PageRoute } from '../types';
import { PRIMARY_NAV, SITE_INFO } from '../data/siteConfig';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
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
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E7E0D2]">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8"
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#14243D] hover:text-[#1E4335] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {SITE_INFO.brandShort}
        </button>

        {/* Zone 2: 5 concise single-line desktop nav items */}
        <nav
          aria-label="Navigare principală"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#14243D]/80"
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
                      ? 'text-[#14243D] font-semibold'
                      : 'hover:text-[#14243D]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#A68443]"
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
                      ? 'text-[#14243D] font-semibold'
                      : 'hover:text-[#14243D]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#A68443]' : 'text-[#4A5A70]'
                    }`}
                    aria-hidden="true"
                  />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#A68443]"
                    />
                  )}
                </button>

                {isOpen && item.children && (
                  <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#E7E0D2] shadow-[0_12px_32px_rgba(20,36,61,0.08)] rounded-md py-2 animate-fade-in">
                    {item.children.map((child) => {
                      const childActive = currentRoute === child.route;
                      return (
                        <button
                          key={child.route}
                          type="button"
                          onClick={() => handleLink(child.route)}
                          className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                            childActive
                              ? 'bg-[#FAF8F3] text-[#1E4335]'
                              : 'text-[#14243D] hover:bg-[#FAF8F3]'
                          }`}
                        >
                          <div className="text-sm font-medium leading-snug">
                            {child.label}
                          </div>
                          {child.description && (
                            <div className="text-xs text-[#4A5A70] mt-0.5 leading-snug">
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

        {/* Zone 3: 1 primary CTA action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/sustine-ne')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Susține-ne
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#14243D] hover:bg-[#EFEAE0] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E7E0D2] bg-white max-h-[80vh] overflow-y-auto animate-fade-in">
          <nav aria-label="Navigare mobilă" className="px-5 py-6 space-y-6">
            {PRIMARY_NAV.map((item) => (
              <div key={item.label} className="space-y-2">
                {item.route && !item.children ? (
                  <button
                    type="button"
                    onClick={() => handleLink(item.route!)}
                    className={`w-full text-left py-2 text-base font-medium border-b border-[#F3EFE6] cursor-pointer ${
                      currentRoute === item.route
                        ? 'text-[#1E4335] font-semibold'
                        : 'text-[#14243D]'
                    }`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <>
                    <div className="text-xs font-semibold tracking-wider text-[#A68443] pb-1">
                      {item.label}
                    </div>
                    <div className="space-y-1 pl-2 border-b border-[#F3EFE6] pb-3">
                      {item.children?.map((child) => (
                        <button
                          key={child.route}
                          type="button"
                          onClick={() => handleLink(child.route)}
                          className={`w-full text-left py-2 text-sm cursor-pointer ${
                            currentRoute === child.route
                              ? 'text-[#1E4335] font-semibold'
                              : 'text-[#14243D]/90'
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
                className="w-full py-3 px-4 text-sm font-medium text-[#FAF8F3] bg-[#1E4335] hover:bg-[#163328] rounded-md transition-colors cursor-pointer"
              >
                Susține-ne
              </button>
              <button
                type="button"
                onClick={() => handleLink('/donatii')}
                className="w-full py-3 px-4 text-sm font-medium text-[#14243D] border border-[#14243D]/25 hover:bg-[#FAF8F3] rounded-md transition-colors cursor-pointer"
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
