'use client';

import { useEffect } from 'react';

/**
 * Lenis smooth scroll, on screens 992px and wider only. Touch devices keep
 * native scrolling, which already has momentum. Loaded lazily so phones never
 * download it.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.innerWidth < 992) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let frame = 0;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;

      // Long enough to feel weighted, short enough not to lag behind the wheel.
      lenis = new Lenis({
        duration: 1.2,
        lerp: 0.08,
        wheelMultiplier: 1,
        smoothWheel: true,
        touchMultiplier: 1,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
