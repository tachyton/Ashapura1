import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppConsultationUrl } from '../utils/router';

/**
 * Compact floating contact actions: WhatsApp on all viewports, Call Now on mobile only.
 * Sized cleanly to stay well beneath the 15% mobile sticky viewport cap.
 */
export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      <a
        href={BUSINESS.phonePrimaryHref}
        aria-label={`Call ${BUSINESS.phonePrimaryDisplay}`}
        className="inline-flex md:hidden h-12 items-center gap-2 rounded-full bg-[#051F47] border border-[#D7DCE4]/40 px-4 text-xs font-medium tracking-[0.04em] text-[#FAF8F5] shadow-lg shadow-[#031531]/30"
      >
        <Phone className="h-4 w-4 text-[#B68A5C]" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={buildWhatsAppConsultationUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-12 w-12 sm:h-13 sm:w-auto items-center justify-center gap-2 rounded-full bg-[#1C6B49] hover:bg-[#17593C] sm:px-5 text-xs font-medium tracking-[0.05em] text-white shadow-lg shadow-[#031531]/25 transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
