import type { CSSProperties } from 'react';
import KeyGrid from '../KeyGrid';
import ScrollStage from '../ScrollStage';
import type { LayersSection, Part } from '@/lib/types';

/** What each layer looks like, drawn in CSS from the same key grid. */
function Drawing({ part }: { part: Part }) {
  switch (part) {
    case 'keycaps':
      return <KeyGrid variant="caps" />;
    case 'switches':
      return <KeyGrid variant="switches" />;
    case 'plate':
      return <KeyGrid variant="holes" />;
    default:
      return null;
  }
}

/**
 * The exploded view. The board lies flat, tips back as you arrive, then comes
 * apart layer by layer while the list beside it walks through what each layer
 * does. The stage's step is the layer being talked about, and that layer is
 * the one outlined in the drawing.
 */
export default function Layers({ section }: { section: LayersSection }) {
  const { layers } = section;

  return (
    <section id={section.anchorId || undefined} className="layers">
      <ScrollStage screens={layers.length * 0.8 + 1.4} steps={layers.length}>
        <div className="camera layers__camera">
          <div className="layers__text">
            <h2 className="section-heading">{section.heading}</h2>
            {section.intro ? <p className="layers__intro">{section.intro}</p> : null}
            <ol className="layers__list">
              {layers.map((layer, i) => (
                <li key={layer.id ?? i} className="layers__item">
                  <span className="layers__num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="layers__name">{layer.name}</h3>
                    <p className="layers__note">{layer.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="stack" aria-hidden="true">
            <div className="stack__rig" style={{ ['--count' as string]: layers.length } as CSSProperties}>
              {layers.map((layer, i) => (
                <div
                  key={layer.id ?? i}
                  className={`stack__layer stack__layer--${layer.part}`}
                  style={{ ['--n' as string]: i } as CSSProperties}
                >
                  <Drawing part={layer.part} />
                  <span className="stack__tag">{layer.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
