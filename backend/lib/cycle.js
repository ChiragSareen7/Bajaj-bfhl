/**
 * Detects cycles in a directed graph via DFS with an in-progress (recursion stack) set.
 * Returns true if any cycle exists anywhere in the component.
 */
export function hasCycle(nodes, edges) {
  const childrenMap = new Map();

  for (const node of nodes) {
    childrenMap.set(node, []);
  }

  for (const { parent, child } of edges) {
    childrenMap.get(parent).push(child);
  }

  const visited = new Set();
  const inProgress = new Set();

  function dfs(node) {
    if (inProgress.has(node)) return true;
    if (visited.has(node)) return false;

    visited.add(node);
    inProgress.add(node);

    for (const child of childrenMap.get(node) ?? []) {
      if (dfs(child)) return true;
    }

    inProgress.delete(node);
    return false;
  }

  for (const node of nodes) {
    if (dfs(node)) return true;
  }

  return false;
}

/**
 * Nodes that never appear as a child in the used edges of this component.
 */
export function findRoots(nodes, edges) {
  const children = new Set(edges.map(({ child }) => child));
  return [...nodes].filter((node) => !children.has(node));
}

export function lexSmallest(nodes) {
  return [...nodes].sort()[0] ?? '';
}
