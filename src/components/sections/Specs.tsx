import type { SpecsSection } from '@/lib/types';

export default function Specs({ section }: { section: SpecsSection }) {
  return (
    <section id={section.anchorId ?? undefined} data-surface="light" className="specs">
      <h2 className="section-heading">{section.heading}</h2>
      <div className="specs__grid">
        {section.groups.map((group, g) => (
          <div key={group.id ?? g} className="spec-group">
            <h3 className="spec-group__title">{group.title}</h3>
            <ul>
              {group.items.map((item, i) => (
                <li key={item.id ?? i}>{item.label}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
