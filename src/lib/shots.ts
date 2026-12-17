import type { Finish, Focus, Pose } from './types';

/**
 * Where the product photos and clips live. They are studio renders made once,
 * offline, and served as plain WebP files from /public/shots, so the page
 * draws nothing in 3D. The CMS picks a clip by the same choices it always
 * offered (a step's pose, a detail's focus, a finish's name), so editors never
 * handle files.
 *
 * A clip is a folder of numbered frames, 00.webp upwards, with a smaller copy
 * of each in sm/ for phones. Scrolling picks the frame.
 */

/** `width` is the full-size frames' width; the sm/ copies are 1080 wide. */
export type Clip = { path: string; frames: number; width: number };

export const heroClip: Clip = { path: '/shots/hero', frames: 40, width: 1920 };
export const statementClip: Clip = { path: '/shots/statement', frames: 30, width: 1600 };
export const closingClip: Clip = { path: '/shots/closing', frames: 30, width: 1600 };
export const stepClip = (pose: Pose): Clip => ({ path: `/shots/step/${pose}`, frames: 20, width: 1600 });
export const detailClip = (focus: Focus): Clip => ({ path: `/shots/detail/${focus}`, frames: 20, width: 1600 });

export function clipFrame(clip: Clip, index: number, small: boolean) {
  return `${clip.path}/${small ? 'sm/' : ''}${String(index).padStart(2, '0')}.webp`;
}

const FINISH_SHOTS = new Set(['graphite', 'silver', 'sage']);

/**
 * A finish shows its own photo when one exists for its name. A finish an
 * editor adds later without a photo falls back to Graphite instead of a
 * broken image.
 */
export function finishShot(finish: Finish) {
  const slug = finish.name.trim().toLowerCase();
  return `/shots/finish-${FINISH_SHOTS.has(slug) ? slug : 'graphite'}.webp`;
}
