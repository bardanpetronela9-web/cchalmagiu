import { useState, useEffect, useCallback } from 'react';
import type { PageRoute } from './types';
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

function getRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#/, '');
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromHash());
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.location.hash = nextRoute === '/' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
