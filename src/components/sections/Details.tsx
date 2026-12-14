import type { DetailsSection, Finish } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import StintCanvas from '../stint/StintCanvas';

/**
 * Close-ups. The camera moves to each part in turn; the canvas writes which
 * one it is on to the section's `data-index`, and the matching text shows.
 */
export default function Details({ section, finish }: { section: DetailsSection; finish: Finish | null }) {
  const details = section.details;

  return (
    <section
      id={section.anchorId ?? undefined}
      data-surface="light"
      data-index="0"
      className="details"
    >
      <ScrollStage screens={0.8 + details.length * 0.85}>
        <div className="camera details__camera">
          <div className="details__object">
            <StintCanvas
              mode={{ kind: 'details', foci: details.map((d) => d.focus) }}
              finish={finish}
              label={`Close-ups of ${details.map((d) => d.title.toLowerCase()).join(', ')}`}
            />
          </div>
          <div className="details__text">
            <h2 className="section-heading">{section.heading}</h2>
            <ul className="details__list">
              {details.map((detail, i) => (
                <li key={detail.id ?? i} className="detail">
                  <h3 className="detail__title">{detail.title}</h3>
                  <p className="detail__body">{detail.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
