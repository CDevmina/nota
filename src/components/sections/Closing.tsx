import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';
import { WaitlistButton } from '../Waitlist';
import { closingClip } from '@/lib/shots';
import type { ClosingSection } from '@/lib/types';

/**
 * The close. A line runs across the top on a loop, and the footage opens out
 * from a small circle behind the heading as you reach the bottom.
 */
export default function Closing({ section }: { section: ClosingSection }) {
  const ticker = section.ticker?.trim();

  return (
    <section id={section.anchorId || undefined} className="closing">
      <ScrollStage screens={2}>
        <div className="camera closing__camera">
          <div className="closing__clip">
            <ScrubClip clips={[closingClip]} label="" hold={0.1} />
          </div>
          {ticker ? (
            <div className="ticker" aria-hidden="true">
              <div className="ticker__run">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i}>{ticker}</span>
                ))}
              </div>
            </div>
          ) : null}
          <div className="closing__text">
            <h2 className="closing__heading">{section.heading}</h2>
            {section.body ? <p className="closing__body">{section.body}</p> : null}
            <WaitlistButton label={section.buttonLabel} />
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
