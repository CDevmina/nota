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
  const finishes = sections.find((s) => s.__component === 'sections.finishes');
  const finish: Finish | null = finishes?.finishes[0] ?? null;
  const hero = sections.find((s) => s.__component === 'sections.hero');
  const dialMinutes = hero?.dialMinutes ?? 25;

  return (
    <>
      {sections.map((section) => {
        const key = `${section.__component}-${section.id}`;
        switch (section.__component) {
          case 'sections.hero':
            return <Hero key={key} section={section} finish={finish} />;
          case 'sections.statement':
            return <Statement key={key} section={section} />;
          case 'sections.steps':
            return <Steps key={key} section={section} finish={finish} dialMinutes={dialMinutes} />;
          case 'sections.details':
            return <Details key={key} section={section} finish={finish} />;
          case 'sections.specs':
            return <Specs key={key} section={section} />;
          case 'sections.finishes':
            return <Finishes key={key} section={section} />;
          case 'sections.closing':
            return <Closing key={key} section={section} />;
          default: {
            // A section published in the CMS before its component exists here
            // renders nothing rather than taking the page down.
            const unknown: { __component?: string } = section;
            console.warn(`No component for "${unknown.__component}"`);
            return null;
          }
        }
      })}
    </>
  );
}
