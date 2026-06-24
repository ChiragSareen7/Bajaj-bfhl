/**
 * Groups nodes into connected components treating edges as undirected.
 */
export function findConnectedComponents(usedEdges) {
  const adjacency = new Map();

  function addNode(node) {
    if (!adjacency.has(node)) adjacency.set(node, new Set());
  }

  function connect(a, b) {
    addNode(a);
    addNode(b);
    adjacency.get(a).add(b);
    adjacency.get(b).add(a);
  }

  for (const { parent, child } of usedEdges) {
    connect(parent, child);
  }

  const visited = new Set();
  const components = [];

  for (const node of adjacency.keys()) {
    if (visited.has(node)) continue;

    const component = new Set();
    const stack = [node];

    while (stack.length > 0) {
      const current = stack.pop();
      if (visited.has(current)) continue;
      visited.add(current);
      component.add(current);

      for (const neighbor of adjacency.get(current) ?? []) {
        if (!visited.has(neighbor)) stack.push(neighbor);
      }
    }

    components.push(component);
  }

  return components;
}

/**
 * Filters used edges to those whose endpoints lie in the given node set.
 */
export function edgesForComponent(usedEdges, component) {
  return usedEdges.filter(
    ({ parent, child }) => component.has(parent) && component.has(child)
  );
}
