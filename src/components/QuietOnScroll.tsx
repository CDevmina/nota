'use client';

import { useEffect, useRef } from 'react';
import { getSound } from '@/lib/sound';

/**
 * Ties the noise cancelling to the scroll stage it sits in: the room is loud
 * at the top and gone by the end, in step with the number counting up beside
 * it. Renders nothing. Only talks to the sound while the stage is on screen,
 * so a listening mode picked further down isn't overruled.
 */
export default function QuietOnScroll() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.closest<HTMLElement>('.scroll-stage');
    if (!host) return;
    const sound = getSound();
    let frame = 0;
    let last = -1;

    const update = () => {
      frame = 0;
      const rect = host.getBoundingClientRect();
      if (!sound.enabled || rect.bottom < 0 || rect.top > window.innerHeight) return;
      const travel = rect.height - window.innerHeight;
      const p = travel <= 0 ? 1 : Math.min(Math.max(-rect.top / travel, 0), 1);
      if (Math.abs(p - last) < 0.005) return;
      last = p;
      sound.setQuiet(p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Turning the sound on picks up wherever the page already is.
    const unsubscribe = sound.subscribe((on) => {
      last = -1;
      if (on) update();
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      unsubscribe();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <span ref={ref} hidden />;
}
