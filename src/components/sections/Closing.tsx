import Image from 'next/image';
import type { ClosingSection } from '@/lib/types';
import { closingShot } from '@/lib/shots';
import { WaitlistButton } from '../Waitlist';

/** The ring seen from above, fully lit, with the last word inside it. */
export default function Closing({ section }: { section: ClosingSection }) {
  return (
    <section id={section.anchorId ?? undefined} className="closing">
      <Image src={closingShot} alt="" fill sizes="100vw" className="closing__photo" />
      <div className="closing__text">
        <h2 className="closing__heading">{section.heading}</h2>
        {section.body ? <p className="closing__body">{section.body}</p> : null}
        <WaitlistButton label={section.buttonLabel} />
      </div>
    </section>
  );
}
