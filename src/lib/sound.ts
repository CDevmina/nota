import type { Feel } from './types';

/**
 * Key sounds, made in the browser with the Web Audio API: no audio files to
 * download or license. Nothing plays until the visitor turns sound on.
 *
 * A key press is three things layered, and the switch decides the mix:
 *
 *  - the body: a few milliseconds of noise through a band-pass filter. Lower
 *    and wider for a linear switch, which is the "thock"; brighter for the
 *    others.
 *  - the bottom-out: a short sine that drops in pitch, the cap hitting the
 *    plate. Heavier for the space bar.
 *  - the extra: a faint bump before the bottom for tactile, a sharp click
 *    before it for clicky.
 *
 * Letting go makes a smaller, higher version of the body. Every hit is nudged
 * a few percent in pitch and level so fast typing never sounds like a loop.
 */

type Voice = { ctx: AudioContext; out: GainNode; noise: AudioBuffer };

const MIX: Record<Feel, { body: number; q: number; level: number; thump: number }> = {
  linear: { body: 850, q: 1.1, level: 0.55, thump: 0.32 },
  tactile: { body: 1250, q: 1.4, level: 0.5, thump: 0.24 },
  clicky: { body: 1700, q: 1.6, level: 0.4, thump: 0.2 },
};

function build(): Voice {
  const ctx = new AudioContext();

  // Takes the fizz off the top so the noise reads as plastic, not static.
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 7000;
  const out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(tone).connect(ctx.destination);

  // One short buffer of white noise, reused by every hit.
  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.12), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  return { ctx, out, noise };
}

const wobble = (amount: number) => 1 + (Math.random() * 2 - 1) * amount;

type Burst = { type: BiquadFilterType; freq: number; q: number; level: number; decay: number };

/** A burst of filtered noise that starts at `at` and dies away over `decay`. */
function burst(v: Voice, dest: AudioNode, at: number, { type, freq, q, level, decay }: Burst) {
  const src = v.ctx.createBufferSource();
  src.buffer = v.noise;
  src.playbackRate.value = wobble(0.1);
  const filter = v.ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const env = v.ctx.createGain();
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(level, at + 0.0015);
  env.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  src.connect(filter).connect(env).connect(dest);
  src.start(at);
  src.stop(at + decay + 0.02);
}

/** The cap hitting the plate: a sine that falls in pitch, gone in a blink. */
function thump(v: Voice, dest: AudioNode, at: number, freq: number, level: number, decay: number) {
  const osc = v.ctx.createOscillator();
  const env = v.ctx.createGain();
  osc.frequency.setValueAtTime(freq, at);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.5, at + decay);
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(level, at + 0.002);
  env.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  osc.connect(env).connect(dest);
  osc.start(at);
  osc.stop(at + decay + 0.02);
}

class KeySound {
  private voice?: Voice;
  private on = false;
  private feel: Feel = 'linear';
  private listeners = new Set<(on: boolean) => void>();

  get enabled() {
    return this.on;
  }

  subscribe(fn: (on: boolean) => void) {
    this.listeners.add(fn);
    fn(this.on);
    return () => {
      this.listeners.delete(fn);
    };
  }

  async toggle() {
    if (this.on) {
      this.on = false;
      const voice = this.voice;
      window.setTimeout(() => {
        if (!this.on) void voice?.ctx.suspend();
      }, 300);
    } else {
      this.voice ??= build();
      await this.voice.ctx.resume();
      this.on = true;
      // Turning it on is itself a key press, so you hear what you've switched on.
      this.press();
    }
    this.listeners.forEach((fn) => fn(this.on));
  }

  setFeel(feel: Feel) {
    this.feel = feel;
  }

  /**
   * One key going down. `pan` places it left to right (-1 to 1), by where the
   * key sits on the board; `heavy` is for the space bar and other long keys.
   */
  press(pan = 0, heavy = false) {
    const v = this.voice;
    if (!this.on || !v) return;
    const mix = MIX[this.feel];
    const t = v.ctx.currentTime + 0.005;
    const dest = this.panner(v, pan);

    if (this.feel === 'clicky') {
      // The click jacket snaps before the key reaches the bottom.
      burst(v, dest, t, { type: 'highpass', freq: 4200, q: 0.8, level: 0.38 * wobble(0.15), decay: 0.012 });
    } else if (this.feel === 'tactile') {
      burst(v, dest, t, { type: 'bandpass', freq: 2600, q: 2, level: 0.08 * wobble(0.2), decay: 0.01 });
    }
    const bottom = this.feel === 'linear' ? t : t + 0.014;
    burst(v, dest, bottom, {
      type: 'bandpass',
      freq: mix.body * wobble(0.08) * (heavy ? 0.7 : 1),
      q: mix.q,
      level: mix.level * wobble(0.15),
      decay: heavy ? 0.09 : 0.05,
    });
    thump(
      v,
      dest,
      bottom,
      (heavy ? 120 : 190) * wobble(0.06),
      mix.thump * (heavy ? 1.4 : 1),
      heavy ? 0.1 : 0.06,
    );
  }

  /** The key coming back up: smaller and a little higher than going down. */
  release(pan = 0, heavy = false) {
    const v = this.voice;
    if (!this.on || !v) return;
    const mix = MIX[this.feel];
    const t = v.ctx.currentTime + 0.005;
    const dest = this.panner(v, pan);
    burst(v, dest, t, {
      type: 'bandpass',
      freq: mix.body * 1.6 * wobble(0.08) * (heavy ? 0.8 : 1),
      q: mix.q,
      level: mix.level * 0.28 * wobble(0.2),
      decay: heavy ? 0.05 : 0.03,
    });
    if (this.feel === 'clicky') {
      burst(v, dest, t, { type: 'highpass', freq: 3800, q: 0.8, level: 0.12, decay: 0.008 });
    }
  }

  private panner(v: Voice, pan: number) {
    const node = v.ctx.createStereoPanner();
    node.pan.value = Math.max(-1, Math.min(1, pan * 0.6));
    node.connect(v.out);
    return node;
  }
}

let sound: KeySound | undefined;

/** One sound for the whole page, made the first time something asks for it. */
export function getSound() {
  sound ??= new KeySound();
  return sound;
}
