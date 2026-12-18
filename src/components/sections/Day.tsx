import type { CSSProperties } from 'react';
import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';
import { dayClip } from '@/lib/shots';
import type { DaySection } from '@/lib/types';

/**
 * A working day in two or three moments. The footage fills the screen and
 * changes with each moment; the time, the line and the progress marks along
 * the top follow the same scroll, so picture and words never drift apart.
 */
export default function Day({ section }: { section: DaySection }) {
  const { moments } = section;
  const clips = moments.map((m) => dayClip(m.shot));

  return (
    <section id={section.anchorId || undefined} className="day">
      <ScrollStage screens={moments.length * 1.2 + 0.6} steps={moments.length}>
        <div
          className="camera day__camera"
          style={{ ['--count' as string]: moments.length } as CSSProperties}
        >
          <div className="day__clip">
            <ScrubClip clips={clips} label="Someone at the keyboard through the day" hold={0.2} />
          </div>
          <div className="day__top">
            <h2 className="day__heading">{section.heading}</h2>
            <ol className="day__marks" aria-hidden="true">
              {moments.map((m, i) => (
                <li key={m.id ?? i} style={{ ['--i' as string]: i } as CSSProperties}>
                  <span>{m.time}</span>
                </li>
              ))}
            </ol>
          </div>
          <ol className="day__moments">
            {moments.map((m, i) => (
              <li key={m.id ?? i} className="moment">
                <p className="moment__time">
                  {m.time.split(':').map((part, j) =>
                    j === 0 ? part : <span key={j}><span className="moment__colon">:</span>{part}</span>,
                  )}
                </p>
                <h3 className="moment__title">{m.title}</h3>
                <p className="moment__body">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </ScrollStage>
    </section>
  );
}
