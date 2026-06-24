export default function SummaryCards({ summary }) {
  const cards = [
    { label: 'Total Trees', value: summary.total_trees, accent: 'teal' },
    { label: 'Total Cycles', value: summary.total_cycles, accent: 'coral' },
    {
      label: 'Largest Tree Root',
      value: summary.largest_tree_root || '—',
      accent: 'gold',
      mono: true,
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <div key={card.label} className={`summary-card summary-card--${card.accent}`}>
          <span className="summary-card__label">{card.label}</span>
          <span className={`summary-card__value ${card.mono ? 'summary-card__value--mono' : ''}`}>
            {card.value}
          </span>
        </div>
      ))}
    </div>
  );
}
