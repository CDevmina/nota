import type { Section } from '@/lib/types';
import Hero from './sections/Hero';
import Statement from './sections/Statement';
import Steps from './sections/Steps';
import Details from './sections/Details';
import Specs from './sections/Specs';
import Finishes from './sections/Finishes';
import Closing from './sections/Closing';

/** Turns the CMS's list of sections into the page, in the order the editor set. */
export default function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section, i) => {
        const key = section.id ?? `${section.blockType}-${i}`;
        switch (section.blockType) {
          case 'hero':
            return <Hero key={key} section={section} />;
          case 'statement':
            return <Statement key={key} section={section} />;
          case 'steps':
            return <Steps key={key} section={section} />;
          case 'details':
            return <Details key={key} section={section} />;
          case 'specs':
            return <Specs key={key} section={section} />;
          case 'finishes':
            return <Finishes key={key} section={section} />;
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
