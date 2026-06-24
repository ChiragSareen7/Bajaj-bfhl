/**
 * Builds nested tree object from parent->child edges rooted at `root`.
 * Leaves terminate as empty objects {}.
 */
export function buildNestedTree(root, edges) {
  const childrenMap = new Map();

  for (const { parent, child } of edges) {
    if (!childrenMap.has(parent)) childrenMap.set(parent, []);
    childrenMap.get(parent).push(child);
  }

  function buildSubtree(node) {
    const children = childrenMap.get(node) ?? [];
    if (children.length === 0) return {};

    const subtree = {};
    for (const child of children) {
      subtree[child] = buildSubtree(child);
    }
    return subtree;
  }

  return { [root]: buildSubtree(root) };
}

/**
 * Depth = node count on longest root-to-leaf path (not edge count).
 * Lone root with no children = depth 1.
 */
export function calculateDepth(root, edges) {
  const childrenMap = new Map();

  for (const { parent, child } of edges) {
    if (!childrenMap.has(parent)) childrenMap.set(parent, []);
    childrenMap.get(parent).push(child);
  }

  function dfs(node) {
    const children = childrenMap.get(node) ?? [];
    if (children.length === 0) return 1;

    let maxChildDepth = 0;
    for (const child of children) {
      maxChildDepth = Math.max(maxChildDepth, dfs(child));
    }
    return 1 + maxChildDepth;
  }

  return dfs(root);
}
