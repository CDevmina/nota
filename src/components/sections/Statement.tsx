import type { StatementSection } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import ScrubChars from '../ScrubChars';
import ScrubClip from '../ScrubClip';
import { statementClip } from '@/lib/shots';

/**
 * One paragraph that fills in, letter by letter, as it scrolls past, over a
 * dim close-up of the ring going out.
 */
export default function Statement({ section }: { section: StatementSection }) {
  return (
    <section id={section.anchorId ?? undefined} className="statement">
      <ScrollStage screens={2}>
        <div className="camera statement__camera">
          <div className="statement__photo" aria-hidden="true">
            <ScrubClip clips={[statementClip]} hold={0.1} label="" />
          </div>
          <ScrubChars text={section.text} className="statement__text" />
        </div>
      </ScrollStage>
    </section>
  );
}
