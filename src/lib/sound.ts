import type { Level } from './types';

/**
 * The page's sound. It is made in the browser with the Web Audio API, so there
 * are no audio files to download or license, and nothing plays until the
 * visitor turns it on (browsers wouldn't allow it anyway).
 *
 * Two layers go into one output:
 *
 *  - The room: a low rumble (brown noise under 200 Hz), the murmur of a café
 *    (noise in the voice band that swells and falls) and now and then a cup
 *    set down on a saucer somewhere to the left or right.
 *  - The music: a soft, slow chord. It's what you put the headphones on for.
 *
 * `quiet` is the noise cancelling. At 0 you hear the room as it is; as it goes
 * to 1 the room is muffled and turned down until only the music is left. Aware
 * mode takes the rumble out but lets the voice band through.
 */

type Room = {
  ctx: AudioContext;
  out: GainNode;
  roomFilter: BiquadFilterNode;
  rumble: GainNode;
  murmur: GainNode;
  cups: GainNode;
  music: GainNode;
};

const FADE = 0.12;

function noise(ctx: AudioContext, brown: boolean) {
  const length = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      if (brown) {
        // Integrating white noise gives brown noise: all weight, no hiss.
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.5;
      } else {
        data[i] = white;
      }
    }
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.start();
  return source;
}

function build(): Room {
  const ctx = new AudioContext();

  const out = ctx.createGain();
  out.gain.value = 0;
  out.connect(ctx.destination);

  // Everything from the room passes one filter, which closes as cancelling
  // comes on, like a cup sealing over the ear.
  const roomFilter = ctx.createBiquadFilter();
  roomFilter.type = 'lowpass';
  roomFilter.frequency.value = 12000;
  roomFilter.connect(out);

  const rumble = ctx.createGain();
  const rumbleTone = ctx.createBiquadFilter();
  rumbleTone.type = 'lowpass';
  rumbleTone.frequency.value = 200;
  noise(ctx, true).connect(rumbleTone).connect(rumble).connect(roomFilter);

  const murmur = ctx.createGain();
  const voiceBand = ctx.createBiquadFilter();
  voiceBand.type = 'bandpass';
  voiceBand.frequency.value = 700;
  voiceBand.Q.value = 0.7;
  const swell = ctx.createGain();
  swell.gain.value = 0.7;
  // Two slow, out-of-step swells so the chatter never settles into a loop.
  for (const [rate, depth] of [
    [0.13, 0.2],
    [0.31, 0.12],
  ]) {
    const lfo = ctx.createOscillator();
    const amount = ctx.createGain();
    lfo.frequency.value = rate;
    amount.gain.value = depth;
    lfo.connect(amount).connect(swell.gain);
    lfo.start();
  }
  noise(ctx, false).connect(voiceBand).connect(swell).connect(murmur).connect(roomFilter);

  const cups = ctx.createGain();
  cups.connect(roomFilter);

  const music = ctx.createGain();
  const warmth = ctx.createBiquadFilter();
  warmth.type = 'lowpass';
  warmth.frequency.value = 1400;
  warmth.connect(music).connect(out);
  // A minor nine, spread out and slowly breathing.
  [110, 164.81, 246.94, 261.63, 329.63].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const level = ctx.createGain();
    const breathe = ctx.createOscillator();
    const breatheDepth = ctx.createGain();
    osc.type = i === 0 ? 'sine' : 'triangle';
    osc.frequency.value = freq;
    osc.detune.value = (i % 2 ? 1 : -1) * 4;
    level.gain.value = i === 0 ? 0.09 : 0.035;
    breathe.frequency.value = 0.07 + i * 0.023;
    breatheDepth.gain.value = level.gain.value * 0.6;
    breathe.connect(breatheDepth).connect(level.gain);
    osc.connect(level).connect(warmth);
    osc.start();
    breathe.start();
  });

  return { ctx, out, roomFilter, rumble, murmur, cups, music };
}

/** A cup set down on a saucer: two bright partials that ring and die fast. */
function cup(room: Room) {
  const { ctx } = room;
  const t = ctx.currentTime;
  const pan = ctx.createStereoPanner();
  pan.pan.value = Math.random() * 1.6 - 0.8;
  pan.connect(room.cups);
  const base = 2200 + Math.random() * 1400;
  for (const [ratio, level] of [
    [1, 0.05],
    [2.76, 0.02],
  ]) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.frequency.value = base * ratio;
    env.gain.setValueAtTime(level, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    osc.connect(env).connect(pan);
    osc.start(t);
    osc.stop(t + 0.4);
  }
}

class Sound {
  private room?: Room;
  private on = false;
  private quiet = 0;
  private level: Level | null = null;
  private cupTimer = 0;
  private listeners = new Set<(on: boolean) => void>();

  get enabled() {
    return this.on;
  }

  subscribe(fn: (on: boolean) => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  async toggle() {
    if (this.on) {
      this.blip(false);
      this.stop();
    } else {
      await this.start();
      this.blip(true);
    }
  }

  /** Noise cancelling from scrolling, 0 to 1. A chosen mode is dropped. */
  setQuiet(value: number) {
    this.level = null;
    this.quiet = Math.min(Math.max(value, 0), 1);
    this.apply(FADE);
  }

  /** A listening mode picked from the buttons. */
  setLevel(level: Level) {
    this.level = level;
    this.quiet = level === 'quiet' ? 1 : 0;
    this.apply(0.5);
  }

  /** A short tick for pressing a control. Higher going on, lower going off. */
  blip(up = true) {
    const room = this.room;
    if (!this.on || !room) return;
    const { ctx } = room;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(up ? 660 : 880, t);
    osc.frequency.exponentialRampToValueAtTime(up ? 990 : 520, t + 0.07);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.12, t + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(env).connect(room.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  private async start() {
    this.room ??= build();
    await this.room.ctx.resume();
    this.on = true;
    this.apply(0);
    this.room.out.gain.setTargetAtTime(0.9, this.room.ctx.currentTime, 0.4);
    this.scheduleCup();
    document.addEventListener('visibilitychange', this.onVisibility);
    this.emit();
  }

  private stop() {
    const room = this.room;
    this.on = false;
    window.clearTimeout(this.cupTimer);
    document.removeEventListener('visibilitychange', this.onVisibility);
    if (room) {
      room.out.gain.setTargetAtTime(0, room.ctx.currentTime, 0.08);
      window.setTimeout(() => {
        if (!this.on) void room.ctx.suspend();
      }, 400);
    }
    this.emit();
  }

  private onVisibility = () => {
    if (!this.room) return;
    if (document.hidden) void this.room.ctx.suspend();
    else if (this.on) void this.room.ctx.resume();
  };

  private scheduleCup() {
    this.cupTimer = window.setTimeout(
      () => {
        if (!this.on || !this.room) return;
        cup(this.room);
        this.scheduleCup();
      },
      1800 + Math.random() * 4200,
    );
  }

  private apply(seconds: number) {
    const room = this.room;
    if (!room) return;
    const t = room.ctx.currentTime;
    const ramp = (param: AudioParam, value: number) =>
      seconds ? param.setTargetAtTime(value, t, seconds / 3) : param.setValueAtTime(value, t);

    const open = 1 - this.quiet;
    const aware = this.level === 'aware';

    ramp(room.rumble.gain, aware ? 0 : 0.55 * open);
    ramp(room.murmur.gain, aware ? 0.3 : 0.32 * open);
    ramp(room.cups.gain, aware ? 0.7 : open);
    // 12 kHz with the room open, down to 250 Hz with cancelling at full.
    ramp(room.roomFilter.frequency, aware ? 6000 : 250 * Math.pow(48, open));
    // The music sits under the room until the room goes away.
    ramp(room.music.gain, 0.45 + 0.55 * this.quiet);
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.on));
  }
}

let sound: Sound | undefined;

/** One sound for the whole page, made the first time something asks for it. */
export function getSound() {
  sound ??= new Sound();
  return sound;
}
