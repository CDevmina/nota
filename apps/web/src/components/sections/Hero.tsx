import type { Finish, HeroSection } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import StintCanvas from '../stint/StintCanvas';

/**
 * The opening screen. Scrolling turns the dial from 0 to `dialMinutes`, one
 * click per minute, and the big number behind the object counts along with it.
 */
export default function Hero({ section, finish }: { section: HeroSection; finish: Finish | null }) {
  const lines = section.heading.split('\n');

  return (
    <section id={section.anchorId ?? undefined} data-surface="light" className="hero">
      <ScrollStage screens={2.4}>
        <div className="camera hero__camera">
          <p className="hero__count" aria-hidden="true">
            <span data-dial-count>00</span>
            <span className="hero__unit">{section.dialUnit}</span>
          </p>
          <div className="hero__object">
            <StintCanvas
              mode={{ kind: 'hero', dialMinutes: section.dialMinutes }}
              finish={finish}
              label={`${lines.join(' ')} The timer's dial turning to ${section.dialMinutes} ${section.dialUnit}.`}
            />
          </div>
          <div className="hero__copy">
            <h1 className="hero__heading">
              {lines.map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </h1>
            <p className="hero__intro">{section.intro}</p>
          </div>
          {section.scrollHint ? <p className="hero__hint">{section.scrollHint}</p> : null}
        </div>
      </ScrollStage>
    </section>
  );
}
