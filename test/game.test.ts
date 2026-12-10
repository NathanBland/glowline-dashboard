import { describe, expect, it } from "vitest";
import { espnPath, hexToRgb, kickoffLabel, needsRefresh, parseEspnSchedule, parseLast3, startsSoon } from "../src/shared/game";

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
  it("is true within 3 hours of a PRE game", () => {
    expect(startsSoon("PRE", new Date(2026, 0, 5, 19), now)).toBe(true);
    expect(startsSoon("PRE", new Date(2026, 0, 5, 21), now)).toBe(false);
    expect(startsSoon("IN", new Date(2026, 0, 5, 19), now)).toBe(false);
    expect(startsSoon("PRE", undefined, now)).toBe(false);
  });
});

describe("parseLast3", () => {
  it("keeps the last three valid games", () => {
    const g = parseLast3("W,3,1,vs,AAA,1/1|L,0,2,@,BBB,1/3|bad|T,2,2,@,CCC,1/5|W,4,0,vs,DDD,1/7", "NHL");
    expect(g.map((x) => x.opp)).toEqual(["BBB", "CCC", "DDD"]);
    expect(g[2]).toMatchObject({ win: true, ours: "4", theirs: "0", atHome: true, date: "1/7" });
    expect(g[0].logo).toContain("/nhl/500/bbb.png");
    expect(parseLast3("unknown")).toEqual([]);
  });
});

describe("espnPath", () => {
  it("maps college leagues", () => {
    expect(espnPath("football", "NCAAF")).toBe("football/college-football");
    expect(espnPath("basketball", "NBA")).toBe("basketball/nba");
    expect(espnPath(undefined, "NBA")).toBeUndefined();
  });
});

describe("parseEspnSchedule", () => {
  const game = (date: string, done: boolean, us: number, them: number, home: boolean) => ({
    date,
    competitions: [
      {
        date,
        status: { type: { completed: done } },
        competitors: [
          { homeAway: home ? "home" : "away", team: { abbreviation: "OTR" }, score: { displayValue: String(us) } },
          { homeAway: home ? "away" : "home", team: { abbreviation: "XYZ", logos: [{ href: "logo.png" }] }, score: { displayValue: String(them) } },
        ],
      },
    ],
  });
  it("returns the last 3 completed games, oldest first", () => {
    const json = {
      events: [
        game("2026-01-04T02:00Z", true, 1, 2, true),
        game("2026-01-01T02:00Z", true, 5, 0, false),
        game("2026-01-06T02:00Z", true, 3, 2, false),
        game("2026-01-08T02:00Z", true, 2, 2, true),
        game("2026-01-10T02:00Z", false, 0, 0, true),
      ],
    };
    const g = parseEspnSchedule(json, "otr");
    expect(g.length).toBe(3);
    expect(g.map((game) => game.ours)).toEqual(["1", "3", "2"]);
    expect(g[1]).toMatchObject({ win: true, atHome: false, opp: "XYZ", logo: "logo.png" });
    expect(g[2].win).toBe(false);
  });
  it("handles an empty response", () => {
    expect(parseEspnSchedule({}, "OTR")).toEqual([]);
  });
});

describe("needsRefresh", () => {
  const cache = { stamp: "PRE|a", at: 0, games: [] };
  it("follows the refresh rules", () => {
    expect(needsRefresh(undefined, "IN", "x", 0)).toBe(true);
    expect(needsRefresh(cache, "IN", "x", 1e12)).toBe(false);
    expect(needsRefresh(cache, "POST", "x", 1e12)).toBe(false);
    expect(needsRefresh(cache, "PRE", "PRE|b", 1)).toBe(true);
    expect(needsRefresh(cache, "PRE", "PRE|a", 1)).toBe(false);
    expect(needsRefresh(cache, "PRE", "PRE|a", 13 * 3600e3)).toBe(true);
  });
});

describe("hexToRgb", () => {
  it("parses hex colors", () => {
    expect(hexToRgb("#ff8000")).toBe("255,128,0");
    expect(hexToRgb("0f0")).toBe("0,255,0");
    expect(hexToRgb("nope", "1,2,3")).toBe("1,2,3");
  });
});
