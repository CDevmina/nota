import type { HeroSection } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';
import { heroClip } from '@/lib/shots';

/**
 * The opening screen. The headline's two lines sit at opposite corners with
 * the product between them, and scrolling turns the dial from 0 to
 * `dialMinutes` while the ring fills.
 */
export default function Hero({ section }: { section: HeroSection }) {
  const [first, ...rest] = section.heading.split('\n');

  return (
    <section id={section.anchorId ?? undefined} className="hero">
      <ScrollStage screens={2.4}>
        <div className="camera hero__camera">
          <div className="hero__photo">
            <ScrubClip
              clips={[heroClip]}
              fit="contain"
              hold={0.2}
              priority
              count={{ to: section.dialMinutes }}
              label={`The Stint timer in graphite. Its dial turns to ${section.dialMinutes} ${section.dialUnit} and the ring of light fills.`}
            />
          </div>
          <h1 className="hero__heading">
            <span className="hero__line hero__line--top">{first}</span>
            {rest.length ? <span className="hero__line hero__line--bottom">{rest.join(' ')}</span> : null}
          </h1>
          <p className="hero__count" aria-hidden="true">
            <span data-dial-count>00</span>
            <span className="hero__unit">{section.dialUnit}</span>
          </p>
          <p className="hero__intro">{section.intro}</p>
          {section.scrollHint ? <p className="hero__hint">{section.scrollHint}</p> : null}
        </div>
      </ScrollStage>
    </section>
  );
}
