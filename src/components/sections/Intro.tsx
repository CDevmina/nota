import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';
import { introClip } from '@/lib/shots';
import type { IntroSection } from '@/lib/types';

/**
 * The opening. The video starts as a small window between the two lines of
 * the heading; scrolling opens it out to the edges of the screen while the
 * lines slide apart, then the intro comes up over the footage.
 */
export default function Intro({ section }: { section: IntroSection }) {
  const [first, ...rest] = section.heading.split('\n');

  return (
    <section id={section.anchorId || undefined} className="intro">
      <ScrollStage screens={3}>
        <div className="camera intro__camera">
          <div className="intro__frame">
            <ScrubClip
              clips={[introClip]}
              label="Hands typing on a dark keyboard, lit from below"
              priority
              hold={0.1}
            />
          </div>
          {section.eyebrow ? <p className="intro__eyebrow">{section.eyebrow}</p> : null}
          <h1 className="intro__heading">
            <span className="intro__line intro__line--a">
              <span>{first}</span>
            </span>{' '}
            <span className="intro__line intro__line--b">
              <span>{rest.join(' ')}</span>
            </span>
          </h1>
          <p className="intro__copy">{section.intro}</p>
          {section.scrollHint ? (
            <p className="intro__hint" aria-hidden="true">
              {section.scrollHint}
            </p>
          ) : null}
        </div>
      </ScrollStage>
    </section>
  );
}
