/** Accepts "1800" or a range such as "1800-2200". Returns null when the studio has not set a rate. */
export function parseRate(v: string): [number, number] | null {
  const n = (v || '').replace(/,/g, '').match(/\d+(\.\d+)?/g)?.map(Number).filter((x) => x > 0);
  if (!n?.length) return null;
  const a = n[0], b = n[1] ?? n[0];
  return a <= b ? [a, b] : [b, a];
}
export function estimate(area: number, rate: string): [number, number] | null {
  const r = parseRate(rate);
  return r && area > 0 ? [Math.round(area * r[0]), Math.round(area * r[1])] : null;
}
export function inr(n: number) {
  if (n >= 1e7) return `₹${+(n / 1e7).toFixed(2)} crore`;
  if (n >= 1e5) return `₹${+(n / 1e5).toFixed(2)} lakh`;
  return `₹${n.toLocaleString('en-IN')}`;
}
export const inrRange = ([a, b]: [number, number]) => (a === b ? inr(a) : `${inr(a)} to ${inr(b)}`);
