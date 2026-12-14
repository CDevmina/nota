'use client';

import { useEffect } from 'react';

/**
 * Two header behaviours, written as classes on <html> so the header itself
 * stays a Server Component and nothing re-renders while scrolling.
 *
 * It hides on scroll down and comes back on scroll up. And it switches between
 * dark and light text by reading the `data-surface` of whatever section is
 * under it, so the links stay readable on both grounds.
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

      // elementsFromPoint, not elementFromPoint: the fixed header would be the
      // first hit and it carries no `data-surface`. Take the first hit below it.
      const header = root.querySelector('.site-header');
      const behind = document
        .elementsFromPoint(24, 32)
        .find((node) => !header?.contains(node));
      const surface = behind?.closest<HTMLElement>('[data-surface]')?.dataset.surface;
      root.classList.toggle('header-on-dark', surface === 'dark');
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
      root.classList.remove('header-hidden', 'header-on-dark');
    };
  }, []);

  return null;
}
