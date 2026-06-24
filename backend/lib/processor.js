import { validateEntries } from './validate.js';
import { deduplicateAndResolveDiamonds } from './dedup.js';
import { findConnectedComponents, edgesForComponent } from './graph.js';
import { hasCycle, findRoots, lexSmallest } from './cycle.js';
import { buildNestedTree, calculateDepth } from './tree.js';
import { getIdentityFields } from './config.js';

function buildSummary(hierarchies) {
  const nonCyclic = hierarchies.filter((h) => !h.has_cycle);
  const cyclic = hierarchies.filter((h) => h.has_cycle);

  let largestTreeRoot = '';
  let maxDepth = -1;

  for (const h of nonCyclic) {
    if (h.depth > maxDepth || (h.depth === maxDepth && h.root < largestTreeRoot)) {
      maxDepth = h.depth;
      largestTreeRoot = h.root;
    }
  }

  return {
    total_trees: nonCyclic.length,
    total_cycles: cyclic.length,
    largest_tree_root: largestTreeRoot,
  };
}

function processComponent(component, usedEdges) {
  const edges = edgesForComponent(usedEdges, component);
  const nodes = component;
  const roots = findRoots(nodes, edges);
  const cyclic = hasCycle(nodes, edges) || roots.length === 0;

  if (cyclic) {
    return {
      root: lexSmallest(nodes),
      tree: {},
      has_cycle: true,
    };
  }

  // Multiple roots in one component: lexicographically smallest becomes the root.
  const root = roots.sort()[0];
  const tree = buildNestedTree(root, edges);

  return {
    root,
    tree,
    depth: calculateDepth(root, edges),
  };
}

/**
 * Main processing pipeline: validate → dedup → diamond resolve → components → hierarchies.
 */
export function processBfhlData(data) {
  const { validEntries, invalidEntries } = validateEntries(data);
  const { usedEdges, duplicateEdges } = deduplicateAndResolveDiamonds(validEntries);
  const components = findConnectedComponents(usedEdges);

  const hierarchies = components.map((component) =>
    processComponent(component, usedEdges)
  );

  const summary = buildSummary(hierarchies);

  return {
    ...getIdentityFields(),
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary,
  };
}
