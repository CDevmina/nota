'use client';

import { useEffect, useRef } from 'react';
import { clipFrame, type Clip } from '@/lib/shots';

/**
 * Plays one or more clips by scrolling. Each clip is a run of still frames
 * drawn to a canvas, so the picture moves exactly as far as the page does and
 * stops when the page stops.
 *
 * With `track="stage"` (the default) progress comes from the surrounding
 * ScrollStage. Several clips split that stage evenly, in the same way the
 * stage splits its steps, so the clip on screen always matches the text that's
 * lit beside it. With `track="enter"` progress runs from the moment the
 * section's top enters the screen until it reaches the top.
 *
 * Frames start loading a screen before the section arrives. Until a frame has
 * loaded the previous one stays up, and a plain <img> of the first frame sits
 * under the canvas so there is always a picture. With reduced motion the first
 * clip's last frame shows and nothing listens to scroll.
 */
export default function ScrubClip({
  clips,
  label,
  track = 'stage',
  hold = 0.15,
  fit = 'cover',
  priority = false,
  count,
}: {
  clips: Clip[];
  /** What the clip shows, for screen readers. Empty for a background. */
  label: string;
  track?: 'stage' | 'enter';
  /** Share of each clip's stretch of scroll that holds on its last frame. */
  hold?: number;
  fit?: 'cover' | 'contain';
  /** Load the first frame straight away, for the clip at the top of the page. */
  priority?: boolean;
  /** Writes a 0 to `count.to` number into [data-dial-count] as the clip plays. */
  count?: { to: number };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const first = clips[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !clips.length) return;

    const host = canvas.closest<HTMLElement>(track === 'stage' ? '.scroll-stage' : 'section');
    if (!host) return;

    const small = window.matchMedia('(max-width: 899px)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counter = count ? host.querySelector<HTMLElement>('[data-dial-count]') : null;
    const images = clips.map((clip) => new Array<HTMLImageElement | undefined>(clip.frames));
    let wanted: [number, number] = [0, 0];
    let shown = '';
    let frame = 0;
    let loading = false;

    const draw = () => {
      const [c, f] = wanted;
      // Fall back to the nearest earlier frame that has arrived.
      for (let i = f; i >= 0; i--) {
        const img = images[c][i];
        if (!img?.complete || !img.naturalWidth) continue;
        const key = `${c}:${i}`;
        if (key === shown) return;
        if (canvas.width !== img.naturalWidth) {
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
        }
        ctx.drawImage(img, 0, 0);
        shown = key;
        return;
      }
    };

    const progress = () => {
      const rect = host.getBoundingClientRect();
      if (track === 'enter') return Math.min(Math.max(1 - rect.top / window.innerHeight, 0), 1);
      const travel = rect.height - window.innerHeight;
      return travel <= 0 ? 1 : Math.min(Math.max(-rect.top / travel, 0), 1);
    };

    const pick = (p: number): [number, number] => {
      const n = clips.length;
      const c = Math.min(n - 1, Math.floor(p * n));
      const local = Math.min(Math.max(p * n - c, 0), 1);
      const t = Math.min(local / (1 - hold), 1);
      return [c, Math.round(t * (clips[c].frames - 1))];
    };

    const update = () => {
      frame = 0;
      // Reduced motion: the stage sits on its first step, so show where the first clip ends.
      wanted = still ? [0, clips[0].frames - 1] : pick(progress());
      if (counter && count) {
        const [, f] = wanted;
        counter.textContent = String(Math.round((f / (clips[0].frames - 1)) * count.to)).padStart(2, '0');
      }
      draw();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const load = () => {
      if (loading) return;
      loading = true;
      (still ? clips.slice(0, 1) : clips).forEach((clip, c) => {
        // Reduced motion only ever shows one frame.
        const from = still ? clip.frames - 1 : 0;
        for (let i = from; i < clip.frames; i++) {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            if (c === wanted[0] && i <= wanted[1]) draw();
          };
          img.src = clipFrame(clip, i, small);
          images[c][i] = img;
        }
      });
    };

    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          load();
          near.disconnect();
        }
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(host);

    update();
    if (still) return () => near.disconnect();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      near.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [clips, track, hold, count]);

  return (
    <div className={`clip clip--${fit}`}>
      {first ? (
        // eslint-disable-next-line @next/next/no-img-element -- a poster under the canvas, sized by CSS like it
        <img
          className="clip__poster"
          src={clipFrame(first, 0, false)}
          srcSet={`${clipFrame(first, 0, true)} 1080w, ${clipFrame(first, 0, false)} ${first.width}w`}
          sizes="100vw"
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      ) : null}
      <canvas
        ref={canvasRef}
        className="clip__canvas"
        {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      />
    </div>
  );
}
