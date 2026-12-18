import ScrollStage from '../ScrollStage';
import ScrubChars from '../ScrubChars';
import ScrubClip from '../ScrubClip';
import { statementClip } from '@/lib/shots';
import type { StatementSection } from '@/lib/types';

/** One paragraph that fills in letter by letter over footage pushed far back. */
export default function Statement({ section }: { section: StatementSection }) {
  return (
    <section id={section.anchorId || undefined}>
      <ScrollStage screens={2.6}>
        <div className="camera statement__camera">
          <div className="statement__clip">
            <ScrubClip clips={[statementClip]} label="" />
          </div>
          <ScrubChars text={section.text} className="statement__text" />
        </div>
      </ScrollStage>
    </section>
  );
}
