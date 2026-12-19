import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioItem } from '../data/gallery';
import { LuxuryImage } from './LuxuryImage';

interface LightboxProps {
  items: readonly PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Full-screen keyboard-accessible lightbox with touch swipe support on mobile.
 */
export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) onPrev();
      else onNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.title} — ${current.category}`}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#031531]/96 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between text-[#D7DCE4]"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs tracking-[0.14em] tabular-nums text-[#BFC7D3]">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          <span className="mx-2 text-[#D7DCE4]/40">·</span>
          <span>{current.category}</span>
        </p>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#D7DCE4]/35 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#051F47] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image frame */}
      <div
        className="relative my-4 flex flex-1 items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous image"
          className="hidden sm:inline-flex mr-4 h-12 w-12 shrink-0 items-center justify-center border border-[#D7DCE4]/30 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#051F47] transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative flex h-full max-h-[72vh] w-full max-w-5xl items-center justify-center">
          <LuxuryImage
            src={current.src}
            alt={current.alt}
            priority
            className="w-full h-full max-h-[72vh] bg-[#051F47]"
            imgClassName="object-contain bg-[#031531]"
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="hidden sm:inline-flex ml-4 h-12 w-12 shrink-0 items-center justify-center border border-[#D7DCE4]/30 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#051F47] transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption & mobile controls */}
      <div
        className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-t border-[#D7DCE4]/15 pt-4 text-[#FAF8F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-editorial text-2xl sm:text-3xl tracking-[0.01em]">
            {current.title}
          </h3>
          <p className="mt-1 text-sm text-[#D7DCE4]/80">
            {current.detail} · Illustrative photograph for design direction
          </p>
        </div>
        <div className="flex sm:hidden items-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="inline-flex flex-1 h-11 items-center justify-center gap-1 border border-[#D7DCE4]/35 text-xs tracking-[0.08em]"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="inline-flex flex-1 h-11 items-center justify-center gap-1 border border-[#D7DCE4]/35 text-xs tracking-[0.08em]"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
