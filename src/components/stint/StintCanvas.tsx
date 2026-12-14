'use client';

import { useEffect, useRef } from 'react';
import type { Finish, Focus, Pose as StepPose } from '@/lib/types';
import type { Pose } from './stage';

type Mode =
  | { kind: 'hero'; dialMinutes: number }
  | { kind: 'steps'; poses: StepPose[]; dialMinutes: number }
  | { kind: 'details'; foci: Focus[] }
  | { kind: 'finishes' };

/** Scroll progress through the closest `.scroll-stage`, 0 to 1. */
function stageProgress(el: Element | null) {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const travel = rect.height - window.innerHeight;
  return travel <= 0 ? 0 : Math.min(Math.max(-rect.top / travel, 0), 1);
}

/**
 * The 3D product, drawn into a canvas that fills its parent.
 *
 * three.js is imported on demand, so the page's first paint does not wait for
 * it. The canvas only draws while it is on screen, and only when the pose has
 * changed since the last frame, so a page left open idles at zero cost.
 *
 * With reduced motion the scroll choreography is skipped: each canvas shows its
 * section's end state, still.
 */
export default function StintCanvas({
  mode,
  finish,
  label,
  className = '',
}: {
  mode: Mode;
  finish: Finish | null;
  /** What the picture shows, for screen readers. */
  label: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<import('./stage').Stage | null>(null);
  const modeRef = useRef(mode);

  const colors = {
    body: finish?.bodyColor ?? '#3a3e44',
    dial: finish?.dialColor ?? '#1d1f23',
    ring: finish?.ringColor ?? '#ffb04a',
  };
  const colorKey = `${colors.body}${colors.dial}${colors.ring}`;
  const colorsRef = useRef(colors);

  // The frame loop reads these, so keep them current after every render.
  useEffect(() => {
    modeRef.current = mode;
    colorsRef.current = colors;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let frame = 0;
    let visible = false;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollStage = canvas.closest('.scroll-stage');
    const section = canvas.closest('section');
    let observer: IntersectionObserver | null = null;
    let resizer: ResizeObserver | null = null;

    Promise.all([import('./stage'), import('./choreography')]).then(([stageMod, choreo]) => {
      if (disposed) return;

      let stage: import('./stage').Stage;
      try {
        stage = stageMod.createStage(canvas, colorsRef.current);
      } catch (error) {
        // No WebGL (old device, blocked GPU). The section's text still reads
        // fine on its own, so drop the canvas rather than break the page.
        console.error('[stint] WebGL unavailable', error);
        canvas.hidden = true;
        return;
      }
      stageRef.current = stage;
      stage.resize();

      const poseAt = (): Pose => {
        const m = modeRef.current;
        const p = still ? (m.kind === 'details' ? 0 : 1) : stageProgress(scrollStage);

        if (m.kind === 'hero') {
          const pose = choreo.heroPose(p, m.dialMinutes);
          const counter = section?.querySelector<HTMLElement>('[data-dial-count]');
          const text = String(pose.shown).padStart(2, '0');
          if (counter && counter.textContent !== text) counter.textContent = text;
          return pose;
        }
        if (m.kind === 'steps') return choreo.stepsPose(p, m.poses, m.dialMinutes);
        if (m.kind === 'details') {
          const pose = choreo.detailsPose(p, m.foci);
          if (section && section.dataset.index !== String(pose.index)) {
            section.dataset.index = String(pose.index);
          }
          return pose;
        }
        return choreo.finishesPose();
      };

      const tick = () => {
        frame = 0;
        if (!visible || disposed) return;
        const pose = poseAt();
        // `draw` strips the extra fields; they only drive the DOM above.
        const { camera, target, minutes, lit, flip, yaw, shadow } = pose;
        stage.draw({ camera, target, minutes, lit, flip, yaw, shadow });
        if (!still) frame = requestAnimationFrame(tick);
      };

      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible && !frame) frame = requestAnimationFrame(tick);
        },
        { rootMargin: '200px 0px' },
      );
      observer.observe(canvas);

      resizer = new ResizeObserver(() => {
        stage.resize();
        if (visible && !frame) frame = requestAnimationFrame(tick);
      });
      resizer.observe(canvas);

      canvas.addEventListener('stint:redraw', () => {
        if (visible && !frame) frame = requestAnimationFrame(tick);
      });
    });

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      resizer?.disconnect();
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, []);

  // A finish change recolours the existing scene rather than rebuilding it.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.setColors(colorsRef.current);
    const canvas = canvasRef.current;
    // Nudge one frame for the still (reduced-motion) case, which has no loop.
    canvas?.dispatchEvent(new Event('stint:redraw'));
  }, [colorKey]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className={`block h-full w-full ${className}`}
    />
  );
}
