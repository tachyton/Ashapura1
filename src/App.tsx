import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import {
  normalizeHashRoute,
  routeToHash,
  type AppRoute,
} from './utils/router';
import { applyRouteSeo } from './utils/seo';
import { AshapuraHouseMark } from './components/LogoLockup';
import { LoadingIntro } from './components/LoadingIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes so initial landing bundle on Vercel stays lean
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center surface-navy text-[#D7DCE4]"
      aria-label="Loading page"
    >
      <AshapuraHouseMark className="h-10 w-10 text-[#D7DCE4]/70" />
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeHashRoute(window.location.hash)
  );
  const [showIntro, setShowIntro] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const navigate = useCallback(
    (nextRoute: AppRoute) => {
      if (nextRoute === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        window.location.hash = routeToHash(nextRoute);
        setRoute(nextRoute);
        window.scrollTo(0, 0);
        return;
      }

      setTransitioning(true);
      window.setTimeout(() => {
        window.location.hash = routeToHash(nextRoute);
        setRoute(nextRoute);
        window.scrollTo(0, 0);
        window.setTimeout(() => {
          setTransitioning(false);
        }, 260);
      }, 240);
    },
    [route]
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = normalizeHashRoute(window.location.hash);
      setRoute(next);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EE] text-[#111827]">
      {showIntro ? <LoadingIntro onComplete={handleIntroComplete} /> : null}
      <CustomCursor />

      {/* Cinematic navy page transition wipe carrying the silver house emblem */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[80] flex items-center justify-center surface-navy pointer-events-none transition-opacity duration-300 ${
          transitioning ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <AshapuraHouseMark
          className={`h-14 w-14 text-[#D7DCE4] transition-transform duration-300 ${
            transitioning ? 'scale-100' : 'scale-90'
          }`}
        />
      </div>

      <Navbar activeRoute={route} onNavigate={navigate} />

      <main className="flex-1 w-full">
        <Suspense fallback={<RouteLoadingFallback />}>
          {route === '/' && <HomePage onNavigate={navigate} />}
          {route === '/services' && <ServicesPage onNavigate={navigate} />}
          {route === '/portfolio' && <PortfolioPage />}
          {route === '/about' && <AboutPage onNavigate={navigate} />}
          {route === '/contact' && <ContactPage />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />
      <FloatingActions />
    </div>
  );
}
