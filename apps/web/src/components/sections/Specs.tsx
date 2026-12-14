import type { SpecsSection } from '@/lib/types';

export default function Specs({ section }: { section: SpecsSection }) {
  return (
    <section id={section.anchorId ?? undefined} data-surface="light" className="specs">
      <h2 className="section-heading">{section.heading}</h2>
      <div className="specs__grid">
        {section.groups.map((group) => (
          <div key={group.id} className="spec-group">
            <h3 className="spec-group__title">{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
