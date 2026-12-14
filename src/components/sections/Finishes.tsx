'use client';

import { useState } from 'react';
import type { FinishesSection } from '@/lib/types';
import StintCanvas from '../stint/StintCanvas';

/** Pick a finish and the object recolours in place. */
export default function Finishes({ section }: { section: FinishesSection }) {
  const [active, setActive] = useState(0);
  const finish = section.finishes[active] ?? null;

  return (
    <section id={section.anchorId ?? undefined} data-surface="dark" className="finishes">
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
      <div className="finishes__object">
        <StintCanvas
          mode={{ kind: 'finishes' }}
          finish={finish}
          label={finish ? `The timer in ${finish.name}` : 'The timer'}
        />
      </div>
    </section>
  );
}
