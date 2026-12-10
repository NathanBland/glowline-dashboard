import { describe, expect, it } from "vitest";
import { buildAreaView, buildDashboard, buildHomeView, findTeams, orderedAreas } from "../src/strategy/build";
import { fakeHass } from "./fake-hass";

const cfg = { type: "custom:glowline" };
const types = (cards: any[]): string[] => cards.flatMap((c) => [c.type, ...(c.cards ? types(c.cards) : [])]);

describe("strategy", () => {
  it("orders areas by floor level, then name; unassigned last", () => {
    expect(orderedAreas(fakeHass(), cfg)).toEqual(["den", "attic", "porch"]);
    expect(orderedAreas(fakeHass(), { ...cfg, areas: ["attic", "nope"] })).toEqual(["attic"]);
    expect(orderedAreas(fakeHass(), { ...cfg, hidden_areas: ["porch"] })).toEqual(["den", "attic"]);
  });

  it("finds TeamTracker sensors", () => {
    expect(findTeams(fakeHass(), cfg)).toEqual(["sensor.otters"]);
    expect(findTeams(fakeHass(), { ...cfg, teams: [] })).toEqual([]);
  });

  it("builds a home view and one sub-view per area", () => {
    const d = buildDashboard(fakeHass(), cfg);
    expect(d.views.map((v) => v.path)).toEqual(["home", "den", "attic", "porch"]);
    expect(d.views.slice(1).every((v) => v.subview)).toBe(true);
  });

  it("home view has hero, chips, rooms, climate, game day and security", () => {
    const v = buildHomeView(fakeHass(), cfg);
    const all = types(v.sections.flatMap((s) => s.cards));
    for (const t of [
      "custom:glowline-hero-card",
      "custom:glowline-chips-card",
      "custom:glowline-room-card",
      "custom:glowline-game-card",
      "thermostat",
      "media-control",
    ])
      expect(all).toContain(t);
    expect(v.type).toBe("sections");
    expect(v.dense_section_placement).toBe(true);
  });

  it("leaves out game day when asked", () => {
    const v = buildHomeView(fakeHass(), { ...cfg, game_day: false });
    expect(types(v.sections.flatMap((s) => s.cards))).not.toContain("custom:glowline-game-card");
  });

  it("area view has the switcher, banner, scenes and lights", () => {
    const v = buildAreaView(fakeHass(), cfg, "den");
    const cards = v.sections.flatMap((s) => s.cards);
    expect(cards[0].chips.map((c: any) => c.area)).toEqual(["den", "attic", "porch"]);
    expect(cards[1]).toMatchObject({ type: "custom:glowline-room-card", area: "den", variant: "banner" });
    const all = types(cards);
    expect(all).toContain("custom:glowline-scene-card");
    expect(all).toContain("custom:glowline-light-card");
    expect(all).not.toContain("custom:glowline-printer-card");
  });

  it("an empty area still renders the switcher and banner", () => {
    const v = buildAreaView(fakeHass(), cfg, "porch");
    expect(v.sections.length).toBe(1);
  });
});
