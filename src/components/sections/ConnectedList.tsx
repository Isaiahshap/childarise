import './connected-list.css';

type Entry = { title: string; description: string };

interface ConnectedListProps {
  id: string;
  label: string;
  title: string;
  intro?: string;
  items: readonly [Entry, Entry, Entry, Entry];
}

// Each curve has its own view box. Its top edge follows the number of its row.
const curves = [
  'M0 100 C0 68 46 74 60 46 S73 0 100 0',
  'M4 100 C4 63 50 74 67 40 C79 16 80 0 100 0',
  'M8 100 C8 55 54 73 73 34 C84 11.4 85 0 100 0',
  'M12 100 C12 35 58 55 80 18 C88 4.5 93 0 100 0',
];

export function ConnectedList({ id, label, title, intro, items }: ConnectedListProps) {
  return (
    <section id={id} className="connected-section section-divider editorial-section" aria-labelledby={`${id}-title`}>
      <div className="section-container connected-list">
        <header>
          <span className="section-label">{label}</span>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p className="prose-reading-lg">{intro}</p>}
        </header>
        {curves.map((path, index) => (
          <div key={path} className="strand" aria-hidden="true" style={{ gridRow: `${index + 2} / -1` }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" focusable="false">
              <path vectorEffect="non-scaling-stroke" d={path} />
            </svg>
          </div>
        ))}
        <ol>
          {items.map((item, index) => (
            <li key={item.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                <p className="prose-reading">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
