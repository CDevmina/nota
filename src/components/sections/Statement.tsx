import type { StatementSection } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import ScrubChars from '../ScrubChars';

/** One paragraph that fills in, letter by letter, as it scrolls past. */
export default function Statement({ section }: { section: StatementSection }) {
  return (
    <section id={section.anchorId ?? undefined} data-surface="dark" className="statement">
      <ScrollStage screens={2}>
        <div className="camera statement__camera">
          <ScrubChars text={section.text} className="statement__text" />
        </div>
      </ScrollStage>
    </section>
  );
}
