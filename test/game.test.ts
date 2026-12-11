import { describe, expect, it } from "vitest";
import { hexToRgb, kickoffLabel, parseLast3, startsSoon } from "../src/shared/game";

const time = () => "7:00 PM";

describe("kickoffLabel", () => {
  const now = new Date(2026, 0, 5, 10, 0);
  it("labels today, tonight, tomorrow, weekdays and dates", () => {
    expect(kickoffLabel(new Date(2026, 0, 5, 13), now, time)).toBe("Today · 7:00 PM");
    expect(kickoffLabel(new Date(2026, 0, 5, 19), now, time)).toBe("Tonight · 7:00 PM");
    expect(kickoffLabel(new Date(2026, 0, 6, 19), now, time)).toBe("Tomorrow · 7:00 PM");
    expect(kickoffLabel(new Date(2026, 0, 8, 19), now, time, "en-US")).toBe("Thursday · 7:00 PM");
    expect(kickoffLabel(new Date(2026, 0, 20, 19), now, time, "en-US")).toBe("Jan 20 · 7:00 PM");
  });
});

describe("startsSoon", () => {
  const now = new Date(2026, 0, 5, 17);
  it("is true within an hour of a PRE game", () => {
    expect(startsSoon("PRE", new Date(2026, 0, 5, 17, 45), now)).toBe(true);
    expect(startsSoon("PRE", new Date(2026, 0, 5, 19), now)).toBe(false);
    expect(startsSoon("PRE", new Date(2026, 0, 5, 21), now)).toBe(false);
    expect(startsSoon("IN", new Date(2026, 0, 5, 19), now)).toBe(false);
    expect(startsSoon("PRE", undefined, now)).toBe(false);
  });
});

describe("parseLast3", () => {
  it("keeps the last three valid games", () => {
    const g = parseLast3("W,3,1,vs,AAA,1/1|L,0,2,@,BBB,1/3|bad|T,2,2,@,CCC,1/5|W,4,0,vs,DDD,1/7");
    expect(g.map((x) => x.opp)).toEqual(["BBB", "CCC", "DDD"]);
    expect(g[2]).toMatchObject({ win: true, ours: "4", theirs: "0", atHome: true, date: "1/7" });
    expect(parseLast3("unknown")).toEqual([]);
  });
});

describe("hexToRgb", () => {
  it("parses hex colors", () => {
    expect(hexToRgb("#ff8000")).toBe("255,128,0");
    expect(hexToRgb("0f0")).toBe("0,255,0");
    expect(hexToRgb("nope", "1,2,3")).toBe("1,2,3");
  });
});
