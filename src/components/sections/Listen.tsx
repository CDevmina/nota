'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Level, ListenSection } from '@/lib/types';
import { listenShot } from '@/lib/shots';
import { getSound } from '@/lib/sound';

/** What each mode does to the room, as a number beside the picture. */
const READOUT: Record<Level, string> = { quiet: '−35', aware: '−20', open: '0' };

/**
 * The listening modes. Pick one and the picture and the number change with
 * it; with sound on, so does what you hear.
 */
export default function Listen({ section }: { section: ListenSection }) {
  const [active, setActive] = useState(0);
  const mode = section.modes[active] ?? null;

  const choose = (i: number) => {
    setActive(i);
    const sound = getSound();
    sound.blip();
    sound.setLevel(section.modes[i].level);
  };

  return (
    <section id={section.anchorId ?? undefined} className="listen" data-level={mode?.level}>
      <div className="listen__text">
        <h2 className="section-heading">{section.heading}</h2>
        {section.intro ? <p className="listen__intro">{section.intro}</p> : null}
        <div className="listen__modes" role="radiogroup" aria-label={section.heading}>
          {section.modes.map((m, i) => (
            <button
              key={m.id ?? i}
              type="button"
              role="radio"
              aria-checked={i === active}
              onClick={() => choose(i)}
              className="mode"
            >
              {m.name}
            </button>
          ))}
        </div>
        {mode?.note ? (
          <p className="listen__note" aria-live="polite">
            {mode.note}
          </p>
        ) : null}
      </div>
      <div className="listen__photo">
        <Image
          src={listenShot}
          alt="A man wearing over-ear headphones in a dark room"
          fill
          sizes="(max-width: 899px) 100vw, 60vw"
          quality={90}
        />
        {mode ? (
          <p className="listen__readout" aria-hidden="true">
            {READOUT[mode.level]}
            <span>dB</span>
          </p>
        ) : null}
      </div>
    </section>
  );
}
