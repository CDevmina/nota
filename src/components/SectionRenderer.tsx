import type { Finish, Section } from '@/lib/types';
import Hero from './sections/Hero';
import Statement from './sections/Statement';
import Steps from './sections/Steps';
import Details from './sections/Details';
import Specs from './sections/Specs';
import Finishes from './sections/Finishes';
import Closing from './sections/Closing';

/**
 * Turns the CMS's dynamic zone into the page, in the order the editor set.
 *
 * Two things cross sections. The 3D object everywhere wears the first finish
 * listed under Finishes, so reordering finishes in the CMS changes the default
 * colour across the page. And Steps turns the dial to the same minutes the
 * Hero does, so the two never disagree.
 */
export default function SectionRenderer({ sections }: { sections: Section[] }) {
  const finishes = sections.find((s) => s.blockType === 'finishes');
  const finish: Finish | null = finishes?.finishes[0] ?? null;
  const hero = sections.find((s) => s.blockType === 'hero');
  const dialMinutes = hero?.dialMinutes ?? 25;

  return (
    <>
      {sections.map((section, i) => {
        const key = section.id ?? `${section.blockType}-${i}`;
        switch (section.blockType) {
          case 'hero':
            return <Hero key={key} section={section} finish={finish} />;
          case 'statement':
            return <Statement key={key} section={section} />;
          case 'steps':
            return <Steps key={key} section={section} finish={finish} dialMinutes={dialMinutes} />;
          case 'details':
            return <Details key={key} section={section} finish={finish} />;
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
