function TreeNode({ label, subtree, depth = 0 }) {
  const childEntries = Object.entries(subtree ?? {});

  return (
    <div className="tree-node" style={{ '--depth': depth }}>
      <div className="tree-node__card">
        <span className="tree-node__label">{label}</span>
      </div>
      {childEntries.length > 0 && (
        <div className="tree-node__children">
          {childEntries.map(([childLabel, childTree]) => (
            <div key={childLabel} className="tree-node__branch">
              <div className="tree-node__line" aria-hidden="true" />
              <TreeNode label={childLabel} subtree={childTree} depth={depth + 1} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CycleVisual({ root }) {
  return (
    <div className="cycle-visual">
      <svg viewBox="0 0 220 220" className="cycle-visual__svg" aria-hidden="true">
        <defs>
          <radialGradient id="cycleGlow">
            <stop offset="0%" stopColor="rgba(255, 120, 100, 0.35)" />
            <stop offset="100%" stopColor="rgba(255, 120, 100, 0)" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="110" r="90" fill="url(#cycleGlow)" />
        <circle cx="110" cy="110" r="72" className="cycle-visual__ring cycle-visual__ring--outer" />
        <circle cx="110" cy="110" r="52" className="cycle-visual__ring cycle-visual__ring--inner" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const x = 110 + Math.cos(angle) * 72;
          const y = 110 + Math.sin(angle) * 72;
          return <circle key={i} cx={x} cy={y} r="5" className="cycle-visual__orbit-dot" />;
        })}
        <circle cx="110" cy="110" r="22" className="cycle-visual__node" />
        <text x="110" y="116" textAnchor="middle" className="cycle-visual__text">
          {root}
        </text>
      </svg>
      <p className="cycle-visual__caption">
        Closed loop detected — <strong>{root}</strong> is the lexicographically smallest node in this group.
      </p>
    </div>
  );
}

export default function HierarchyCard({ hierarchy, index }) {
  const isCycle = hierarchy.has_cycle === true;
  const rootKey = hierarchy.root;
  const innerTree = hierarchy.tree[rootKey] ?? {};

  return (
    <article className={`hierarchy-card ${isCycle ? 'hierarchy-card--cycle' : ''}`}>
      <header className="hierarchy-card__header">
        <div>
          <span className="hierarchy-card__index">Group {index + 1}</span>
          <h3 className="hierarchy-card__root">
            Root <span className="hierarchy-card__root-label">{rootKey}</span>
          </h3>
        </div>
        <div className="hierarchy-card__badges">
          {isCycle ? (
            <span className="badge badge--cycle">Cycle detected</span>
          ) : (
            <span className="badge badge--depth">Depth {hierarchy.depth}</span>
          )}
        </div>
      </header>

      <div className="hierarchy-card__body">
        {isCycle ? (
          <CycleVisual root={rootKey} />
        ) : (
          <div className="tree-visual">
            <TreeNode label={rootKey} subtree={innerTree} />
          </div>
        )}
      </div>
    </article>
  );
}
