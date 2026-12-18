import type { HeroSection } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';
import { heroClip } from '@/lib/shots';
import QuietOnScroll from '../QuietOnScroll';

/**
 * The opening screen. The headline's two lines sit at opposite corners with
 * the footage between them. Scrolling plays the clip and counts up to
 * `countTo`, and with sound on the room fades out at the same pace.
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
              hold={0.2}
              priority
              count={{ to: section.countTo }}
              label="A man in a dark room puts on over-ear headphones and settles into his work."
            />
          </div>
          <h1 className="hero__heading">
            <span className="hero__line hero__line--top">{first}</span>
            {rest.length ? <span className="hero__line hero__line--bottom">{rest.join(' ')}</span> : null}
          </h1>
          <p className="hero__count" aria-hidden="true">
            <span data-count>00</span>
            <span className="hero__unit">{section.countUnit}</span>
          </p>
          <p className="hero__intro">{section.intro}</p>
          {section.scrollHint ? <p className="hero__hint">{section.scrollHint}</p> : null}
          <QuietOnScroll />
        </div>
      </ScrollStage>
    </section>
  );
}
