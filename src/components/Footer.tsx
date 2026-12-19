import { ArrowUpRight, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { BUSINESS } from '../data/business';
import {
  APP_ROUTES,
  routeToHash,
  buildWhatsAppConsultationUrl,
  type AppRoute,
} from '../utils/router';
import { RealLogoImage } from './LogoLockup';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="surface-navy text-[#D7DCE4] border-t border-[#D7DCE4]/15">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Exact supplied brand logo */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a
              href="#/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block max-w-[300px] focus-visible:outline-offset-4"
              aria-label={BUSINESS.name}
            >
              <RealLogoImage className="w-full" />
            </a>
            <p className="mt-5 text-xs tracking-[0.18em] text-[#BFC7D3]">
              {BUSINESS.factoryOutletLabel} · Pune, Maharashtra
            </p>
          </div>

          {/* Column 2: Navigation mirror */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.18em] text-[#B68A5C] mb-5">
              Navigation
            </h2>
            <ul className="space-y-3">
              {APP_ROUTES.map((item) => (
                <li key={item.path}>
                  <a
                    href={routeToHash(item.path)}
                    onClick={(e) => handleNav(e, item.path)}
                    className="inline-flex items-center gap-1.5 text-[15px] text-[#E8ECF2]/85 hover:text-[#FAF8F5] transition-colors"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Verified contact info (no PIN code) */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xs font-medium tracking-[0.18em] text-[#B68A5C] mb-5">
              Visit &amp; Reach Us
            </h2>
            <div className="flex items-start gap-3 text-[15px] leading-relaxed text-[#E8ECF2]/85">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#B68A5C]" aria-hidden="true" />
              <p>
                {BUSINESS.addressLine1}
                <br />
                {BUSINESS.addressLine2}
              </p>
            </div>
            <div className="flex items-start gap-3 text-[15px] text-[#E8ECF2]/85 tabular-nums">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-[#B68A5C]" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <a href={BUSINESS.phonePrimaryHref} className="hover:text-white transition-colors">
                  {BUSINESS.phonePrimaryDisplay}
                </a>
                <a href={BUSINESS.phoneSecondaryHref} className="hover:text-white transition-colors">
                  {BUSINESS.phoneSecondaryDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[15px] text-[#E8ECF2]/85">
              <Mail className="h-4 w-4 shrink-0 text-[#B68A5C]" aria-hidden="true" />
              <a
                href={BUSINESS.emailHref}
                className="break-all hover:text-white transition-colors"
              >
                {BUSINESS.email}
              </a>
            </div>
            <div className="flex items-start gap-3 text-[14px] text-[#D7DCE4]/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A5C]" aria-hidden="true" />
              <p>
                {BUSINESS.hoursDisplay} · {BUSINESS.hoursDays}
              </p>
            </div>
            <div className="pt-2">
              <a
                href={buildWhatsAppConsultationUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#D7DCE4]/50 pb-1 text-sm text-[#FAF8F5] hover:border-[#FAF8F5] transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom silver divider & GSTIN */}
        <div className="mt-14 pt-6 border-t border-[#D7DCE4]/15 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#BFC7D3]">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p className="tabular-nums tracking-[0.06em] text-[#BFC7D3]/85">
            GSTIN: {BUSINESS.gstin}
          </p>
        </div>
      </div>
    </footer>
  );
}
