import { describe, expect, it } from "vitest";
import { bucketize, extent, samplesFrom, smoothPath, toPoints } from "../src/shared/graph";

const H = 3600_000;

describe("graph helpers", () => {
  it("averages samples per bucket and carries the last value forward", () => {
    const b = bucketize(
      [
        { t: 0.5 * H, v: 60 },
        { t: 0.6 * H, v: 62 },
        { t: 2.5 * H, v: 70 },
      ],
      0,
      4 * H,
      4,
    );
    expect(b).toEqual([61, 61, 70, 70]);
  });

  it("starts from the value before the window and skips junk", () => {
    const b = bucketize(
      [
        { t: -H, v: 50 },
        { t: 1.5 * H, v: NaN },
      ],
      0,
      2 * H,
      2,
    );
    expect(b).toEqual([50, 50]);
  });

  it("leaves buckets before the first sample empty", () => {
    expect(bucketize([{ t: 1.5 * H, v: 5 }], 0, 2 * H, 2)).toEqual([undefined, 5]);
  });

  it("pads the range and handles flat lines", () => {
    expect(extent([[10, 20]], 0.1)).toEqual([9, 21]);
    expect(extent([[5, 5]], 0)).toEqual([4.5, 5.5]);
    // A 0.4° wobble in a 70° room spans at least 7°.
    const [lo, hi] = extent([[70, 70.4]], 0)!;
    expect(hi - lo).toBeCloseTo(7.02, 1);
    // Latency starts at zero.
    expect(extent([[11, 15]], 0, true)).toEqual([0, 15]);
    expect(extent([[undefined]])).toBeUndefined();
  });

  it("maps values into the box and draws a smooth path", () => {
    const pts = toPoints([undefined, 0, 10], [0, 10], 100, 50);
    expect(pts).toEqual([
      [50, 50],
      [100, 0],
    ]);
    expect(smoothPath(pts)).toMatch(/^M50,50 C/);
    expect(smoothPath([[0, 0]])).toBe("");
  });

  it("reads compressed history, by state or attribute", () => {
    const rows = [
      { s: "68.5", lu: 100 },
      { s: "unavailable", lu: 200 },
      { s: "sunny", a: { temperature: 41 }, lu: 300 },
    ];
    expect(samplesFrom(rows)).toEqual([{ t: 100_000, v: 68.5 }]);
    expect(samplesFrom(rows, "temperature")).toEqual([{ t: 300_000, v: 41 }]);
  });
});
