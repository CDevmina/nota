'use client';

import { useEffect, useRef } from 'react';

const format = (n: number, decimals: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * A number that counts up from zero the first time it's mostly on screen.
 * The server renders the final value, so without JavaScript, or with reduced
 * motion, you just see the number. Only the text node changes while it runs.
 */
export default function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const decimals = (String(value).split('.')[1] ?? '').length;
    let frame = 0;

    el.textContent = format(0, decimals);
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          // Ease out: fast at first, settling onto the number.
          el.textContent = format(value * (1 - Math.pow(1 - t, 4)), decimals);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(value, decimals);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {format(value, (String(value).split('.')[1] ?? '').length)}
    </span>
  );
}
