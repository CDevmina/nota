import type { Section } from '@/lib/types';
import Intro from './sections/Intro';
import Statement from './sections/Statement';
import Layers from './sections/Layers';
import TypeTest from './sections/TypeTest';
import Numbers from './sections/Numbers';
import Day from './sections/Day';
import Specs from './sections/Specs';
import Closing from './sections/Closing';

/** Turns the CMS's list of sections into the page, in the order the editor set. */
export default function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section, i) => {
        const key = section.id ?? `${section.blockType}-${i}`;
        switch (section.blockType) {
          case 'intro':
            return <Intro key={key} section={section} />;
          case 'statement':
            return <Statement key={key} section={section} />;
          case 'layers':
            return <Layers key={key} section={section} />;
          case 'typetest':
            return <TypeTest key={key} section={section} />;
          case 'numbers':
            return <Numbers key={key} section={section} />;
          case 'day':
            return <Day key={key} section={section} />;
          case 'specs':
            return <Specs key={key} section={section} />;
          case 'closing':
            return <Closing key={key} section={section} />;
          default: {
            // A section published in the CMS before its component exists here
            // renders nothing rather than taking the page down.
            const unknown: { blockType?: string } = section;
            console.warn(`No component for "${unknown.blockType}"`);
            return null;
          }
        }
      })}
    </>
  );
}
