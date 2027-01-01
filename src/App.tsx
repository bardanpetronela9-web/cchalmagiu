import { useState, useEffect, useCallback } from 'react';
import type { PageRoute } from './types';
import { ROUTE_SEO, SITE_ORIGIN } from './data/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieNotice } from './components/CookieNotice';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BeliefsPage } from './pages/BeliefsPage';
import { MinistriesPage } from './pages/MinistriesPage';
import { KidsProgramPage } from './pages/KidsProgramPage';
import { CommunityHelpPage } from './pages/CommunityHelpPage';
import { VolunteerPage } from './pages/VolunteerPage';
import { ChristianTvPage } from './pages/ChristianTvPage';
import { PhotoGalleryPage } from './pages/PhotoGalleryPage';
import { VideoGalleryPage } from './pages/VideoGalleryPage';
import { SupportPage } from './pages/SupportPage';
import { DonationsPage } from './pages/DonationsPage';
import { AnointingOilPage } from './pages/AnointingOilPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';
import { ErrorBoundary } from './components/ErrorBoundary';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/cine-suntem',
  '/ce-credem',
  '/slujiri-si-proiecte',
  '/programe-pentru-copii',
  '/ajutor-pentru-comunitate',
  '/implica-te',
  '/televiziunea-crestina',
  '/galerie-foto',
  '/videoclipuri',
  '/sustine-ne',
  '/donatii',
  '/undelemn-sfant',
  '/contact',
  '/politica-de-confidentialitate',
  '/politica-cookies',
  '/termeni-si-conditii',
  '/disclaimer-si-acord-media',
  '/admin',
];

function normalizePath(raw: string): PageRoute | null {
  const withoutTrailing = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  if (VALID_ROUTES.includes(withoutTrailing as PageRoute)) {
    return withoutTrailing as PageRoute;
  }
  return null;
}

function getInitialRoute(): PageRoute {
  // 1. Backward compatibility for legacy hash routes (e.g. /#/donatii, /#/contact)
  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash) {
    const [hashPath] = rawHash.split('?');
    const fromHash = normalizePath(hashPath);
    if (fromHash) {
      return fromHash;
    }
  }

  // 2. Clean public pathname (e.g. /contact, /donatii, /implica-te)
  const fromPath = normalizePath(window.location.pathname);
  if (fromPath) {
    return fromPath;
  }

  return '/';
}

function updateMetaTag(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => getInitialRoute());
  const { isDark, toggleTheme } = useTheme();

  // Normalize legacy #/route links or trailing slashes cleanly into real URLs while keeping query params
  useEffect(() => {
    const syncFromUrl = () => {
      const rawHash = window.location.hash.replace(/^#/, '');
      if (rawHash) {
        const [hashPath, hashQuery] = rawHash.split('?');
        const legacyRoute = normalizePath(hashPath);
        if (legacyRoute) {
          const search = window.location.search || (hashQuery ? `?${hashQuery}` : '');
          window.history.replaceState({}, '', `${legacyRoute}${search}`);
          setRoute(legacyRoute);
          return;
        }
      }

      const rawPath = window.location.pathname;
      const cleanRoute = normalizePath(rawPath);
      if (cleanRoute) {
        if (rawPath !== cleanRoute) {
          window.history.replaceState({}, '', `${cleanRoute}${window.location.search}`);
        }
        setRoute(cleanRoute);
      } else {
        setRoute('/');
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Per-route SEO metadata, canonical URL, Open Graph & robots
  useEffect(() => {
    const seo = ROUTE_SEO[route] || ROUTE_SEO['/'];
    const canonicalUrl = `${SITE_ORIGIN}${route === '/' ? '/' : route}`;

    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    updateMetaTag('meta[name="robots"]', 'name', 'robots', seo.robots || 'index, follow');
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [route]);

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    const targetUrl = nextRoute === '/' ? '/' : nextRoute;
    if (window.location.pathname !== targetUrl || window.location.hash) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={handleNavigate} />;
      case '/cine-suntem':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/ce-credem':
        return <BeliefsPage onNavigate={handleNavigate} />;
      case '/slujiri-si-proiecte':
        return <MinistriesPage onNavigate={handleNavigate} />;
      case '/programe-pentru-copii':
        return <KidsProgramPage onNavigate={handleNavigate} />;
      case '/ajutor-pentru-comunitate':
        return <CommunityHelpPage onNavigate={handleNavigate} />;
      case '/implica-te':
        return <VolunteerPage onNavigate={handleNavigate} />;
      case '/televiziunea-crestina':
        return <ChristianTvPage onNavigate={handleNavigate} />;
      case '/galerie-foto':
        return <PhotoGalleryPage onNavigate={handleNavigate} />;
      case '/videoclipuri':
        return <VideoGalleryPage onNavigate={handleNavigate} />;
      case '/sustine-ne':
        return <SupportPage onNavigate={handleNavigate} />;
      case '/donatii':
        return <DonationsPage onNavigate={handleNavigate} />;
      case '/undelemn-sfant':
        return <AnointingOilPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case '/politica-de-confidentialitate':
        return <LegalPage type="privacy" onNavigate={handleNavigate} />;
      case '/politica-cookies':
        return <LegalPage type="cookies" onNavigate={handleNavigate} />;
      case '/termeni-si-conditii':
        return <LegalPage type="terms" onNavigate={handleNavigate} />;
      case '/disclaimer-si-acord-media':
        return <LegalPage type="media-disclaimer" onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  if (route === '/admin') {
    return (
      <ErrorBoundary>
        <AdminPage
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col text-[var(--text-primary)]">
        <Header
          currentRoute={route}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
        <main className="flex-1">{renderPage()}</main>
        <Footer onNavigate={handleNavigate} />
        <CookieNotice onNavigate={handleNavigate} />
        <PWAInstallBanner />
        <OfflineIndicator />
      </div>
    </ErrorBoundary>
  );
}
