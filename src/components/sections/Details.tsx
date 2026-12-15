import Image from 'next/image';
import type { DetailsSection } from '@/lib/types';
import { detailShot } from '@/lib/shots';
import ScrollStage from '../ScrollStage';

/** Close-ups. Each part gets its own photo, and the text follows along. */
export default function Details({ section }: { section: DetailsSection }) {
  const details = section.details;

  return (
    <section id={section.anchorId ?? undefined} className="details">
      <ScrollStage screens={0.8 + details.length * 0.85} steps={details.length}>
        <div className="camera details__camera">
          <div className="photo-stack details__photos">
            {details.map((detail, i) => (
              <Image
                key={detail.id ?? i}
                src={detailShot(detail.focus)}
                alt={detail.title}
                fill
                sizes="(max-width: 899px) 100vw, 60vw"
                className="photo-stack__item"
              />
            ))}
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
