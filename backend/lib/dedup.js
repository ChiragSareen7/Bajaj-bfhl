/**
 * Deduplicates valid edges (first occurrence wins) and resolves diamond conflicts
 * where a child would have multiple parents — first-encountered parent wins;
 * later conflicting edges are silently discarded.
 */
export function deduplicateAndResolveDiamonds(validEntries) {
  const seenEdges = new Set();
  const duplicateEdges = [];
  const duplicateEdgeSet = new Set();
  const childToParent = new Map();
  const usedEdges = [];

  for (const { trimmed } of validEntries) {
    if (seenEdges.has(trimmed)) {
      if (!duplicateEdgeSet.has(trimmed)) {
        duplicateEdgeSet.add(trimmed);
        duplicateEdges.push(trimmed);
      }
      continue;
    }

    seenEdges.add(trimmed);

    const [parent, child] = trimmed.split('->');

    // Diamond resolution: keep only the first parent for each child
    if (childToParent.has(child)) {
      continue;
    }

    childToParent.set(child, parent);
    usedEdges.push({ parent, child, edge: trimmed });
  }

  return { usedEdges, duplicateEdges };
}
