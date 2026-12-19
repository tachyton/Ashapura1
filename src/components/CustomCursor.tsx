import { useEffect, useRef, useState } from 'react';

/**
 * Subtle desktop-only custom cursor (small dot expanding smoothly over links, buttons, and images).
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let scale = 1;
    let targetScale = 1;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest('a, button, [role="tab"], input, select, textarea, img, [data-cursor="expand"]');
      targetScale = interactive ? 2.6 : 1;
    };

    const onLeaveWindow = () => {
      targetX = -100;
      targetY = -100;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      scale += (targetScale - scale) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX - 6}px, ${currentY - 6}px, 0) scale(${scale.toFixed(2)})`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveWindow);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] h-3 w-3 rounded-full bg-[#D7DCE4] mix-blend-difference opacity-85 transition-opacity duration-200"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    />
  );
}
