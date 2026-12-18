'use client';

import { useEffect, useRef } from 'react';

/**
 * Marks its block `data-shown` once a fifth of it is on screen, for CSS to
 * bring its children in. Children stagger by their own `--i`. It only ever
 * turns on, so scrolling back up doesn't replay it.
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  children,
}: {
  as?: 'div' | 'ul' | 'dl';
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = '';
          seen.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <Tag ref={ref as React.RefObject<never>} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
