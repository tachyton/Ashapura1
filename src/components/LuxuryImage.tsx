import { useState } from 'react';
import { AshapuraHouseMark } from './LogoLockup';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
  overlayClassName?: string;
  fill?: boolean;
}

/**
 * Resilient architectural photography container with unified editorial grading
 * and a rich royal-navy-to-charcoal textured fallback if an asset fails to load.
 */
export function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  priority = false,
  overlayClassName = '',
  fill = false,
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`${
        fill ? 'absolute inset-0' : 'relative'
      } overflow-hidden bg-gradient-to-br from-[#0B2A59] via-[#051F47] to-[#111827] ${className}`}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#D7DCE4]/80"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(182,138,92,0.16), transparent 52%), linear-gradient(135deg, #051F47 0%, #091E3E 52%, #131B29 100%)',
          }}
        >
          <AshapuraHouseMark className="w-10 h-10 mb-3 text-[#D7DCE4]/50" />
          <span className="font-editorial text-lg tracking-wide text-[#E8ECF2]/80">
            Ashapura Studio
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : loading}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover grade-editorial transition-transform duration-700 ease-out ${imgClassName}`}
        />
      )}
      {overlayClassName ? (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
      ) : null}
    </div>
  );
}
