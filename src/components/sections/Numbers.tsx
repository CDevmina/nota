import type { CSSProperties } from 'react';
import CountUp from '../CountUp';
import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';
import { macroClip } from '@/lib/shots';
import type { NumbersSection } from '@/lib/types';

/**
 * Scrolling down moves this section sideways: the numbers slide past right to
 * left over a close-up of the keys, which plays through as they go.
 */
export default function Numbers({ section }: { section: NumbersSection }) {
  const { stats } = section;

  return (
    <section id={section.anchorId || undefined} className="numbers">
      <ScrollStage screens={stats.length * 0.9 + 1}>
        <div className="camera numbers__camera">
          <div className="numbers__clip">
            <ScrubClip clips={[macroClip]} label="" hold={0} />
          </div>
          <h2 className="numbers__heading">{section.heading}</h2>
          <div className="numbers__track" style={{ ['--count' as string]: stats.length } as CSSProperties}>
            {stats.map((stat, i) => (
              <article key={stat.id ?? i} className="stat">
                <p className="stat__label">{stat.label}</p>
                <p className="stat__value">
                  <CountUp value={stat.value} />
                  {stat.unit ? <span className="stat__unit">{stat.unit}</span> : null}
                </p>
                {stat.note ? <p className="stat__note">{stat.note}</p> : null}
              </article>
            ))}
          </div>
          <div className="numbers__bar" aria-hidden="true" />
        </div>
      </ScrollStage>
    </section>
  );
}
