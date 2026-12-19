import { useState } from 'react';
import { BUSINESS } from '../data/business';

interface HouseMarkProps {
  className?: string;
}

/**
 * Faithful vector mark echoing the real Ashapura logo icon:
 * house outline with a four-pane window in brushed silver.
 */
export function AshapuraHouseMark({ className = 'w-7 h-7' }: HouseMarkProps) {
  return (
    <svg
      viewBox="0 0 64 60"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 6L7 27v27h50V27L32 6z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="miter"
      />
      <rect x="23" y="29" width="7" height="7" fill="currentColor" />
      <rect x="34" y="29" width="7" height="7" fill="currentColor" />
      <rect x="23" y="40" width="7" height="7" fill="currentColor" />
      <rect x="34" y="40" width="7" height="7" fill="currentColor" />
    </svg>
  );
}

interface RealLogoImageProps {
  className?: string;
  priority?: boolean;
}

/**
 * Displays the user's real supplied logo (trimmed only of outer black letterbox bars).
 * Falls back gracefully to a faithful SVG/serif lockup if the image file is unavailable.
 */
export function RealLogoImage({ className = 'w-full max-w-md', priority = false }: RealLogoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center text-center text-[#D7DCE4] ${className}`}
        role="img"
        aria-label={`${BUSINESS.name} — ${BUSINESS.tagline}, ${BUSINESS.owner}, ${BUSINESS.ownerRole}`}
      >
        <AshapuraHouseMark className="w-16 h-16 mb-3 text-[#D7DCE4]" />
        <span className="font-editorial text-4xl sm:text-5xl tracking-[0.14em] leading-none text-[#E8ECF2]">
          {BUSINESS.shortName}
        </span>
        <span className="mt-2 text-[11px] sm:text-xs tracking-[0.26em] text-[#D7DCE4]">
          {BUSINESS.subtitle}
        </span>
        <div className="divider-silver w-48 my-3" />
        <span className="font-editorial italic text-lg text-[#D7DCE4]">
          {BUSINESS.tagline}
        </span>
        <div className="divider-silver w-32 my-2" />
        <span className="font-editorial text-base tracking-[0.06em] text-[#D7DCE4]">
          {BUSINESS.owner}
        </span>
        <span className="font-editorial text-xs tracking-[0.12em] text-[#BFC7D3]">
          {BUSINESS.ownerRole}
        </span>
      </div>
    );
  }

  return (
    <img
      src={BUSINESS.logoTrimmedPath}
      alt={`${BUSINESS.name} — ${BUSINESS.tagline}, ${BUSINESS.owner}, ${BUSINESS.ownerRole}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`block h-auto select-none object-contain ${className}`}
    />
  );
}
