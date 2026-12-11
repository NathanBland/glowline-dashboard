// Pure helpers for the graph card: bucketing history into even steps,
// scaling and smooth SVG paths. Kept free of Lit so they are easy to test.

export interface Sample {
  /** Time in milliseconds. */
  t: number;
  v: number;
}

/**
 * Average samples into `count` even buckets between start and end. A bucket
 * with no samples takes the last known value (states only change on events);
 * buckets before the first sample stay undefined.
 */
export function bucketize(samples: Sample[], start: number, end: number, count: number): (number | undefined)[] {
  const step = (end - start) / count;
  const sums = new Array<number>(count).fill(0);
  const ns = new Array<number>(count).fill(0);
  let before: number | undefined;
  for (const s of [...samples].sort((a, b) => a.t - b.t)) {
    if (!Number.isFinite(s.v)) continue;
    if (s.t < start) {
      before = s.v;
      continue;
    }
    const i = Math.min(count - 1, Math.floor((s.t - start) / step));
    sums[i] += s.v;
    ns[i]++;
  }
  const out: (number | undefined)[] = [];
  let last = before;
  for (let i = 0; i < count; i++) {
    if (ns[i]) last = sums[i] / ns[i];
    out.push(last);
  }
  return out;
}

/**
 * Min and max of the defined values, padded so lines don't touch the edges.
 * The range spans at least a tenth of the values' size, so a 0.3° wobble in a
 * 70° room doesn't fill the card. With fromZero (ms, %), it starts at 0.
 */
export function extent(series: (number | undefined)[][], pad = 0.12, fromZero = false): [number, number] | undefined {
  const vals = series.flat().filter((v): v is number => v !== undefined);
  if (!vals.length) return undefined;
  let lo = Math.min(...vals);
  let hi = Math.max(...vals);
  if (fromZero && lo >= 0) lo = 0;
  const min = Math.max(1, Math.abs((hi + lo) / 2) * 0.1);
  if (hi - lo < min) {
    const mid = (hi + lo) / 2;
    lo = fromZero && lo === 0 ? 0 : mid - min / 2;
    hi = fromZero && lo === 0 ? Math.max(hi, min) : mid + min / 2;
  }
  const p = (hi - lo) * pad;
  return [fromZero && lo === 0 ? 0 : lo - p, hi + p];
}

/**
 * A smooth path (Catmull-Rom as cubic Béziers) through the defined points.
 * Leading undefined values are skipped. Returns "" with fewer than 2 points.
 */
export function smoothPath(points: [number, number][]): string {
  if (points.length < 2) return "";
  const f = (n: number) => Math.round(n * 100) / 100;
  let d = `M${f(points[0][0])},${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1: [number, number] = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: [number, number] = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

/** Map bucket values to SVG points in a width × height box (y grows down). */
export function toPoints(values: (number | undefined)[], range: [number, number], width: number, height: number): [number, number][] {
  const [lo, hi] = range;
  const n = values.length;
  const out: [number, number][] = [];
  values.forEach((v, i) => {
    if (v === undefined) return;
    out.push([n === 1 ? width : (i / (n - 1)) * width, height - ((v - lo) / (hi - lo)) * height]);
  });
  return out;
}

/** Read Home Assistant's compressed history (history_during_period, minimal_response). */
export function samplesFrom(rows: any[] | undefined, attribute?: string): Sample[] {
  const out: Sample[] = [];
  for (const r of rows ?? []) {
    const raw = attribute ? r.a?.[attribute] : r.s;
    const v = typeof raw === "number" ? raw : parseFloat(raw);
    const t = (r.lu ?? r.lc ?? 0) * 1000;
    if (Number.isFinite(v) && t) out.push({ t, v });
  }
  return out;
}
