const VALID_EDGE_PATTERN = /^[A-Z]->[A-Z]$/;

/**
 * Validates a single edge string after trimming.
 * Self-loops (X->X) are invalid per spec, not treated as cycles.
 */
export function isValidEdge(trimmed) {
  if (!trimmed) return false;
  if (!VALID_EDGE_PATTERN.test(trimmed)) return false;

  const [parent, child] = trimmed.split('->');
  return parent !== child;
}

/**
 * Validates entries in original order.
 * Returns { validEntries, invalidEntries } where validEntries preserve
 * trimmed form and original index for ordering.
 */
export function validateEntries(data) {
  const validEntries = [];
  const invalidEntries = [];

  for (let i = 0; i < data.length; i++) {
    const original = data[i];
    const trimmed = original.trim();

    if (isValidEdge(trimmed)) {
      validEntries.push({ trimmed, originalIndex: i });
    } else {
      invalidEntries.push(original);
    }
  }

  return { validEntries, invalidEntries };
}
