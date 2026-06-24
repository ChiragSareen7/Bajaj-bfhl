/**
 * Parses comma- or newline-separated edge strings from user input.
 */
export function parseInput(raw) {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}
