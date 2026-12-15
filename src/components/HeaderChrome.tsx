'use client';

import { useEffect } from 'react';

/**
 * Hides the header on scroll down and brings it back on scroll up. It writes a
 * class on <html>, so the header itself stays a Server Component and nothing
 * re-renders while scrolling.
 */
export default function HeaderChrome() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let lastY = window.scrollY;

    const update = () => {
      frame = 0;
      const y = window.scrollY;

      // The 6px dead zone stops trackpad jitter flapping the header at rest.
      if (Math.abs(y - lastY) > 6) {
        root.classList.toggle('header-hidden', y > lastY && y > 160);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root.classList.remove('header-hidden');
    };
  }, []);

  return null;
}
