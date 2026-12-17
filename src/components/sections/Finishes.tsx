'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { FinishesSection } from '@/lib/types';
import { finishShot } from '@/lib/shots';

/**
 * Pick a finish and its photo fades in. The section's glow takes the finish's
 * body colour, so the whole screen shifts with it.
 */
export default function Finishes({ section }: { section: FinishesSection }) {
  const [active, setActive] = useState(0);
  const finish = section.finishes[active] ?? null;

  return (
    <section
      id={section.anchorId ?? undefined}
      className="finishes"
      style={{ ['--tint' as string]: finish?.bodyColor ?? '#3a3e44' } as CSSProperties}
    >
      <div className="finishes__text">
        <h2 className="section-heading">{section.heading}</h2>
        {section.intro ? <p className="finishes__intro">{section.intro}</p> : null}
        <div className="finishes__picker" role="radiogroup" aria-label={section.heading}>
          {section.finishes.map((f, i) => (
            <button
              key={f.id ?? i}
              type="button"
              role="radio"
              aria-checked={i === active}
              onClick={() => setActive(i)}
              className="swatch"
            >
              <span
                className="swatch__chip"
                style={{ background: `linear-gradient(135deg, ${f.bodyColor} 55%, ${f.dialColor} 55%)` }}
                aria-hidden="true"
              />
              {f.name}
            </button>
          ))}
        </div>
        {finish?.note ? (
          <p className="finishes__note" aria-live="polite">
            {finish.name}: {finish.note}
          </p>
        ) : null}
      </div>
      <div className="photo-stack finishes__photos" data-index={active}>
        {section.finishes.map((f, i) => (
          <Image
            key={f.id ?? i}
            src={finishShot(f)}
            alt={`Stint in ${f.name}`}
            fill
            sizes="(max-width: 899px) 100vw, 60vw"
            quality={90}
            className="photo-stack__item"
          />
        ))}
      </div>
    </section>
  );
}
