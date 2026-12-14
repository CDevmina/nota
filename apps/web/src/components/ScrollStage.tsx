'use client';

import { useEffect, useRef } from 'react';

/**
 * The sticky-camera primitive the page is built from.
 *
 * A tall block holds a `position: sticky` child the height of the screen. The
 * child stays put while the block scrolls past, and the block's scroll progress
 * is written to `--p` (0 to 1) for CSS to animate from. With `steps`, the
 * current step is also written to `data-index`.
 *
 * Progress is read once per animation frame from one passive listener, and
 * only CSS custom properties are written, so scrolling never triggers React.
 * With reduced motion the stage collapses to normal height in CSS and `--p`
 * stays at 1, the finished state.
 */
export default function ScrollStage({
  screens,
  steps,
  className = '',
  children,
}: {
  /** Height of the block in screen heights. More screens, slower animation. */
  screens: number;
  steps?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const progress = travel <= 0 ? 0 : Math.min(Math.max(-rect.top / travel, 0), 1);
      el.style.setProperty('--p', progress.toFixed(4));

      if (steps && steps > 1) {
        const index = Math.min(steps - 1, Math.floor(progress * steps));
        if (el.dataset.index !== String(index)) el.dataset.index = String(index);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const apply = () => {
      window.removeEventListener('scroll', onScroll);
      if (still.matches) {
        el.style.setProperty('--p', '1');
        el.dataset.index = '0';
        return;
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      update();
    };

    apply();
    still.addEventListener('change', apply);
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      still.removeEventListener('change', apply);
    };
  }, [steps]);

  return (
    <div
      ref={ref}
      data-index="0"
      className={`scroll-stage ${className}`}
      style={{ ['--screens' as string]: screens }}
    >
      {children}
    </div>
  );
}
