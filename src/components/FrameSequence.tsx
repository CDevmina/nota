'use client';

import { useEffect, useRef } from 'react';
import { HERO_FRAMES, heroFrame } from '@/lib/shots';

/**
 * The hero's image sequence. Scrolling through the surrounding ScrollStage
 * picks a frame, so the dial turns and the ring fills as the page moves.
 *
 * Frames are drawn to a canvas, because swapping <img> sources on every scroll
 * tick flickers in some browsers. The first frame is a normal <img> underneath,
 * so there is a picture before any script runs. With reduced motion the last
 * frame is shown and nothing listens to scroll.
 */
export default function FrameSequence({ alt, minutes }: { alt: string; minutes: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.closest<HTMLElement>('.scroll-stage');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !stage || !ctx) return;

    const small = window.matchMedia('(max-width: 899px)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = stage.querySelector<HTMLElement>('[data-dial-count]');
    const frames: HTMLImageElement[] = [];
    let current = -1;
    let frame = 0;

    const draw = (index: number) => {
      const img = frames[index];
      if (!img?.complete || !img.naturalWidth) return;
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.drawImage(img, 0, 0);
      current = index;
      if (count) count.textContent = String(Math.round((index / (HERO_FRAMES - 1)) * minutes)).padStart(2, '0');
    };

    const progress = () => {
      const rect = stage.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      return travel <= 0 ? 1 : Math.min(Math.max(-rect.top / travel, 0), 1);
    };

    const update = () => {
      frame = 0;
      // The dial finishes turning at 80% so the last stretch holds still.
      const index = Math.min(HERO_FRAMES - 1, Math.round(Math.min(progress() / 0.8, 1) * (HERO_FRAMES - 1)));
      if (index !== current) draw(index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    for (let i = 0; i < HERO_FRAMES; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = heroFrame(i, small);
      img.onload = () => {
        if (still ? i === HERO_FRAMES - 1 : i === 0 || current < 0) update();
      };
      frames.push(img);
    }

    if (still) {
      draw(HERO_FRAMES - 1);
      return;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [minutes]);

  return (
    <div className="sequence">
      {/* eslint-disable-next-line @next/next/no-img-element -- a poster under the canvas, sized by CSS like it */}
      <img
        className="sequence__poster"
        src={heroFrame(0, false)}
        srcSet={`${heroFrame(0, true)} 960w, ${heroFrame(0, false)} 1600w`}
        sizes="100vw"
        alt=""
        fetchPriority="high"
      />
      <canvas ref={canvasRef} className="sequence__canvas" role="img" aria-label={alt} />
    </div>
  );
}
