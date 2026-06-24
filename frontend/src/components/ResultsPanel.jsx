import SummaryCards from './SummaryCards.jsx';
import ChipList from './ChipList.jsx';
import HierarchyCard from './HierarchyCard.jsx';

export default function ResultsPanel({ result }) {
  return (
    <section className="results">
      <div className="results__identity">
        <span className="results__meta">
          <strong>{result.user_id}</strong>
        </span>
        <span className="results__meta">{result.email_id}</span>
        <span className="results__meta">{result.college_roll_number}</span>
      </div>

      <SummaryCards summary={result.summary} />

      <div className="results__issues">
        <ChipList title="Invalid Entries" items={result.invalid_entries} variant="invalid" />
        <ChipList title="Duplicate Edges" items={result.duplicate_edges} variant="duplicate" />
      </div>

      {result.hierarchies.length > 0 ? (
        <div className="results__hierarchies">
          <h2 className="results__section-title">Hierarchies</h2>
          {result.hierarchies.map((h, i) => (
            <HierarchyCard key={`${h.root}-${i}`} hierarchy={h} index={i} />
          ))}
        </div>
      ) : (
        <p className="results__empty">No valid hierarchies were formed from this input.</p>
      )}
    </section>
  );
}
