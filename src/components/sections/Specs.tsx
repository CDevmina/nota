import type { CSSProperties } from 'react';
import Reveal from '../Reveal';
import type { SpecsSection } from '@/lib/types';

/** The spec sheet: label and value per row, brought in group by group. */
export default function Specs({ section }: { section: SpecsSection }) {
  return (
    <section id={section.anchorId || undefined} className="specs">
      <h2 className="section-heading">{section.heading}</h2>
      <Reveal className="specs__grid">
        {section.groups.map((group, i) => (
          <div
            key={group.id ?? i}
            className="spec-group"
            style={{ ['--i' as string]: i } as CSSProperties}
          >
            <h3 className="spec-group__title">{group.title}</h3>
            <dl>
              {group.rows.map((row, j) => (
                <div key={row.id ?? j} className="spec-row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
