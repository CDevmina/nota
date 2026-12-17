import type { ClosingSection } from '@/lib/types';
import { closingClip } from '@/lib/shots';
import ScrubClip from '../ScrubClip';
import { WaitlistButton } from '../Waitlist';

/** The ring seen from above, lighting up as it arrives, with the last word inside it. */
export default function Closing({ section }: { section: ClosingSection }) {
  return (
    <section id={section.anchorId ?? undefined} className="closing">
      <div className="closing__photo" aria-hidden="true">
        <ScrubClip clips={[closingClip]} track="enter" hold={0} label="" />
      </div>
      <div className="closing__text">
        <h2 className="closing__heading">{section.heading}</h2>
        {section.body ? <p className="closing__body">{section.body}</p> : null}
        <WaitlistButton label={section.buttonLabel} />
      </div>
    </section>
  );
}
