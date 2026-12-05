import { useEffect, useRef } from 'react';

export function useParallax<T extends HTMLElement = HTMLDivElement>(maxOffsetPx = 22) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;

      if (reducedMotion.matches || !desktopQuery.matches) {
        el.style.transform = '';
        return;
      }

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const clamped = Math.max(-1, Math.min(1, progress));
      const translateY = clamped * maxOffsetPx;
      el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [maxOffsetPx]);

  return ref;
}
