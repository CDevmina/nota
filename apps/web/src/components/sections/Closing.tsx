import type { ClosingSection } from '@/lib/types';
import { WaitlistButton } from '../Waitlist';

export default function Closing({ section }: { section: ClosingSection }) {
  return (
    <section id={section.anchorId ?? undefined} data-surface="light" className="closing">
      <h2 className="closing__heading">{section.heading}</h2>
      {section.body ? <p className="closing__body">{section.body}</p> : null}
      <WaitlistButton label={section.buttonLabel} />
    </section>
  );
}
