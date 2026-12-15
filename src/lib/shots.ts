import type { Finish, Focus, Pose } from './types';

/**
 * Where the product photos live. They are studio renders made once, offline,
 * and served as plain images from /public/shots, so the page draws nothing in
 * 3D. The CMS picks a photo by the same choices it always offered (a step's
 * pose, a detail's focus, a finish's name), so editors never handle files.
 */

export const HERO_FRAMES = 40;

/** One frame of the hero sequence: the dial turning from 0 to 25 minutes. */
export function heroFrame(index: number, small: boolean) {
  const n = String(index).padStart(2, '0');
  return `/shots/hero/${small ? 'sm/' : ''}${n}.webp`;
}

export const stepShot = (pose: Pose) => `/shots/step-${pose}.webp`;
export const detailShot = (focus: Focus) => `/shots/detail-${focus}.webp`;
export const closingShot = '/shots/closing.webp';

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
