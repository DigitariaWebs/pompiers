/**
 * Parse a hex (#RRGGBB / #RGB) or rgb()/rgba() string into [r, g, b].
 */
function parseRgb(color: string): [number, number, number] {
  const c = color.trim();
  if (c.startsWith('#')) {
    const hex = c.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split('')
            .map((ch) => ch + ch)
            .join('')
        : hex;
    return [
      parseInt(full.slice(0, 2), 16),
      parseInt(full.slice(2, 4), 16),
      parseInt(full.slice(4, 6), 16),
    ];
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const parts = m[1].split(',').map((s) => parseInt(s.trim(), 10));
    return [parts[0], parts[1], parts[2]];
  }
  return [0, 0, 0];
}

/**
 * Mix `color` with `with` (white | black | another color) by `weight` (0–1).
 * Translates the HTML's `color-mix(in srgb, X 92%, white 8%)` syntax — used by
 * the neo primary button's linear-gradient background.
 */
export function mix(color: string, withColor: 'white' | 'black' | string, weight: number): string {
  const [r1, g1, b1] = parseRgb(color);
  const [r2, g2, b2] =
    withColor === 'white' ? [255, 255, 255] : withColor === 'black' ? [0, 0, 0] : parseRgb(withColor);
  const w = Math.max(0, Math.min(1, weight));
  const r = Math.round(r1 * (1 - w) + r2 * w);
  const g = Math.round(g1 * (1 - w) + g2 * w);
  const b = Math.round(b1 * (1 - w) + b2 * w);
  return `rgb(${r},${g},${b})`;
}

/**
 * Convert a hex (#RRGGBB / #RGB) or rgb()/rgba() color string to rgba with the given alpha.
 *
 * The HTML uses CSS color-mix() and rgba() liberally; RN doesn't support color-mix
 * so we recompose at runtime from the active palette tokens.
 */
export function withAlpha(color: string, alpha: number): string {
  const c = color.trim();

  if (c.startsWith('#')) {
    const hex = c.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split('')
            .map((ch) => ch + ch)
            .join('')
        : hex;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  const rgbMatch = c.match(/rgba?\(([^)]+)\)/);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(',').map((s) => s.trim());
    return `rgba(${parts[0]},${parts[1]},${parts[2]},${alpha})`;
  }

  return c;
}
