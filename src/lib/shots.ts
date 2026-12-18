import media from './media.json';
import type { Pose } from './types';

/**
 * Where the pictures live. Every clip is cut from free stock footage listed in
 * media.json: scripts/media.sh turns each one into numbered WebP frames under
 * /public/shots, with a 1080-wide copy of each in sm/ for phones, and the page
 * picks the frame by how far you've scrolled. The CMS chooses a clip by a
 * step's pose, so editors never handle files.
 */

/** `width` is the full-size frames' width; the sm/ copies are 1080 wide. */
export type Clip = { path: string; frames: number; width: number };

function clip(name: string): Clip {
  const entry = media.clips.find((c) => c.name === name);
  if (!entry) throw new Error(`No clip called "${name}" in media.json`);
  return { path: `/shots/${name}`, frames: entry.frames, width: entry.width };
}

export const heroClip = clip('hero');
export const statementClip = clip('statement');
export const closingClip = clip('closing');
export const stepClip = (pose: Pose) => clip(`step/${pose}`);

export const listenShot = '/shots/listen.webp';

export function clipFrame(clip: Clip, index: number, small: boolean) {
  return `${clip.path}/${small ? 'sm/' : ''}${String(index).padStart(2, '0')}.webp`;
}
