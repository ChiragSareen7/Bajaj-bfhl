export default function ChipList({ title, items, variant = 'default' }) {
  if (!items || items.length === 0) return null;

  return (
    <section className={`chip-list chip-list--${variant}`}>
      <h3 className="chip-list__title">{title}</h3>
      <ul className="chip-list__items">
        {items.map((item, i) => (
          <li key={`${item}-${i}`} className="chip-list__chip">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
