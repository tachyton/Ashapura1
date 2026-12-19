import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import {
  APP_ROUTES,
  routeToHash,
  buildWhatsAppConsultationUrl,
  type AppRoute,
} from '../utils/router';
import { AshapuraHouseMark } from './LogoLockup';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ activeRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeRoute]);

  useEffect(() => {
    setMobileOpen(false);
  }, [activeRoute]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || activeRoute !== '/'
            ? 'bg-[#051F47]/92 backdrop-blur-md border-b border-[#D7DCE4]/15 py-3'
            : 'bg-gradient-to-b from-[#031531]/80 via-[#031531]/40 to-transparent py-5'
        }`}
      >
        {/* Thin scroll progress bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#B68A5C] via-[#D7DCE4] to-[#D7DCE4]"
          style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        />

        {/* Strict 3-zone Top Bar Contract */}
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 text-[#F0F2F5] whitespace-nowrap shrink-0 group focus-visible:outline-offset-4"
            aria-label={BUSINESS.name}
          >
            <AshapuraHouseMark className="h-6 w-6 text-[#D7DCE4] transition-transform duration-300 group-hover:scale-105" />
            <span className="font-editorial text-[22px] sm:text-2xl font-medium tracking-[0.14em] leading-none">
              {BUSINESS.shortName}
            </span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {APP_ROUTES.map((item) => {
              const isActive = activeRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={routeToHash(item.path)}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#FAF8F5]'
                      : 'text-[#D7DCE4]/80 hover:text-[#FAF8F5]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1px] origin-left bg-[#D7DCE4] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + menu trigger (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppConsultationUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center border border-[#D7DCE4]/55 px-5 py-2 text-[12px] font-medium tracking-[0.08em] text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#051F47] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Consult Now
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-[#D7DCE4]/35 text-[#FAF8F5] hover:bg-[#D7DCE4]/10 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen animated mobile navigation drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 md:hidden surface-navy flex flex-col justify-between px-6 pt-28 pb-10 transition-all duration-500 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
          {APP_ROUTES.map((item, idx) => {
            const isActive = activeRoute === item.path;
            return (
              <a
                key={item.path}
                href={routeToHash(item.path)}
                onClick={(e) => handleLinkClick(e, item.path)}
                style={{ transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms' }}
                className={`font-editorial text-4xl tracking-[0.02em] transition-all duration-300 border-b border-[#D7DCE4]/15 pb-3 ${
                  isActive ? 'text-[#FAF8F5]' : 'text-[#D7DCE4]/75'
                } ${mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
              >
                <span className="mr-4 text-xs font-sans tracking-[0.16em] text-[#B68A5C] align-middle">
                  0{idx + 1}
                </span>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="space-y-4 border-t border-[#D7DCE4]/20 pt-6 text-[#D7DCE4]">
          <p className="font-editorial italic text-xl text-[#F0F2F5]">
            {BUSINESS.tagline}
          </p>
          <div className="flex flex-col gap-2 text-sm tabular-nums">
            <a href={BUSINESS.phonePrimaryHref} className="hover:text-white">
              {BUSINESS.phonePrimaryDisplay}
            </a>
            <a href={BUSINESS.phoneSecondaryHref} className="hover:text-white">
              {BUSINESS.phoneSecondaryDisplay}
            </a>
          </div>
          <a
            href={buildWhatsAppConsultationUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center bg-[#FAF8F5] px-6 py-3.5 text-sm font-medium tracking-[0.06em] text-[#051F47]"
          >
            Get a Free Consultation
          </a>
        </div>
      </div>
    </>
  );
}
