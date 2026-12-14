import type { Focus, Pose as StepPose } from '@/lib/types';
import type { Pose } from './stage';

/**
 * What the object does at each point of each section, as plain functions of
 * scroll progress. No three.js in here, so the timing can be read and changed
 * without touching the rendering.
 */

const LIGHTS = 60;
const MAX_MINUTES = 90;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: number[], b: number[], t: number) =>
  [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)] as [number, number, number];

/** Lights that match a dial setting: 90 minutes fills all 60. */
export const lightsFor = (minutes: number) => (minutes / MAX_MINUTES) * LIGHTS;

/**
 * The lights fill clockwise from twelve o'clock, which is the far side of the
 * object as modelled. Turning it by FRONT brings the middle of a 25 minute arc
 * round to face the camera, so the lit side is the side you see.
 */
const FRONT = -2.3;

const THREE_QUARTER: Pick<Pose, 'camera' | 'target'> = {
  camera: [0, 12.5, 19],
  target: [0, -0.4, 0],
};

/**
 * Hero: the dial turns from 0 to the CMS's minutes over the first 80% of the
 * scroll, in whole-minute clicks like the real thing, and the ring fills with it.
 */
export function heroPose(p: number, dialMinutes: number): Pose & { shown: number } {
  const minutes = Math.round(ease(clamp(p / 0.8)) * dialMinutes);
  return {
    minutes,
    lit: lightsFor(minutes),
    flip: 0,
    yaw: FRONT + mix(0.35, -0.1, p),
    shadow: true,
    ...THREE_QUARTER,
    shown: minutes,
  };
}

/**
 * Steps: each pose acts on whatever state the previous one left, so an editor
 * can reorder or drop steps and the object still makes sense.
 */
export function stepsPose(p: number, poses: StepPose[], dialMinutes = 25): Pose {
  const n = Math.max(poses.length, 1);
  const at = clamp(p) * n;
  const state = { minutes: 0, lit: 0, flip: 0 };

  poses.forEach((pose, i) => {
    // Leave the first 15% of each step still, so the text lands before the
    // object starts moving.
    const t = ease(clamp((at - i - 0.15) / 0.75));
    if (pose === 'twist') {
      state.minutes = Math.round(mix(state.minutes, dialMinutes, t));
      state.lit = lightsFor(state.minutes);
    } else if (pose === 'run') {
      if (state.minutes === 0 && i === 0) state.minutes = dialMinutes;
      const from = lightsFor(state.minutes);
      state.lit = mix(from, from * 0.35, t);
    } else if (pose === 'flip') {
      state.flip = t;
    }
  });

  return {
    minutes: state.minutes,
    lit: Math.round(state.lit * 4) / 4,
    flip: state.flip,
    yaw: FRONT + mix(0.45, -0.35, clamp(p)),
    shadow: true,
    ...THREE_QUARTER,
  };
}

const FOCUS: Record<Focus, { camera: [number, number, number]; target: [number, number, number]; yaw: number }> = {
  dial: { camera: [3.4, 14, 10], target: [0, 0.6, 0], yaw: FRONT + 0.2 },
  ring: { camera: [9.5, 3.2, 10.5], target: [0.6, 0.4, 0], yaw: FRONT - 0.4 },
  base: { camera: [8.5, -6.5, 10], target: [0, -0.6, 0], yaw: FRONT },
  // The port faces the camera when the object is turned 48 degrees (0.84 rad)
  // the other way, since it sits opposite the lit arc.
  port: { camera: [3.4, 2.4, 13], target: [0, -0.3, 1.2], yaw: 0.84 },
};

/** Details: the camera holds on each part, then glides to the next. */
export function detailsPose(p: number, foci: Focus[]): Pose & { index: number } {
  const n = Math.max(foci.length, 1);
  const at = clamp(p) * n;
  const index = Math.min(n - 1, Math.floor(at));
  const from = FOCUS[foci[Math.max(index - 1, 0)] ?? 'dial'];
  const to = FOCUS[foci[index] ?? 'dial'];
  // The move happens in the first 40% of each segment; the rest is a hold.
  const t = index === 0 ? 1 : ease(clamp((at - index) / 0.4));

  return {
    minutes: 25,
    lit: lightsFor(25),
    flip: 0,
    yaw: mix(from.yaw, to.yaw, t),
    camera: mix3(from.camera, to.camera, t),
    target: mix3(from.target, to.target, t),
    shadow: false,
    index,
  };
}

/** Finishes: still, at the three-quarter view, with the ring half full. */
export function finishesPose(): Pose {
  return {
    minutes: 45,
    lit: 30,
    flip: 0,
    yaw: FRONT - 0.5,
    shadow: true,
    camera: [0, 9.5, 14],
    target: [0, -0.5, 0],
  };
}
