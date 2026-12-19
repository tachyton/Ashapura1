import { useEffect, useState } from 'react';
import { RealLogoImage } from './LogoLockup';

interface LoadingIntroProps {
  onComplete: () => void;
}

/**
 * Refined under-1.2-second logo loading intro presenting the real embossed logo
 * on deep royal navy, followed by a smooth upward curtain reveal.
 */
export function LoadingIntro({ onComplete }: LoadingIntroProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.get('autostart') === '1' || reduced) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 640);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1140);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Ashapura Interior & Modular Kitchen"
      className={`fixed inset-0 z-[110] flex flex-col items-center justify-center surface-navy px-6 ${
        exiting ? 'intro-exit pointer-events-none' : ''
      }`}
      style={{ backgroundColor: '#041D45' }}
    >
      <div
        className={`flex flex-col items-center transition-all duration-500 ${
          exiting ? 'opacity-0 -translate-y-4 scale-[0.98]' : 'opacity-100 translate-y-0 scale-100'
        }`}
      >
        <RealLogoImage className="w-[min(420px,84vw)]" priority />
        <div className="mt-6 h-[1px] w-44 overflow-hidden bg-[#D7DCE4]/20">
          <div className="h-full w-full origin-left bg-[#D7DCE4] transition-transform duration-700 ease-out" />
        </div>
      </div>
    </div>
  );
}
