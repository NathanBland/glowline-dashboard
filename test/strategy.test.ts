import { domain } from "../src/shared/ha";
import { describe, expect, it } from "vitest";
import { buildAreaView, buildDashboard, buildDashboardStubs, buildHomeView, buildView, findTeams, orderedAreas, uniqueGames } from "../src/strategy/build";
import { ent, fakeHass } from "./fake-hass";

const cfg = { type: "custom:glowline" };
const types = (cards: any[]): string[] => cards.flatMap((c) => [c.type, ...(c.cards ? types(c.cards) : [])]);

describe("strategy", () => {
  it("orders areas by floor level, then name; unassigned last", () => {
    expect(orderedAreas(fakeHass(), cfg)).toEqual(["den", "attic"]);
    expect(orderedAreas(fakeHass(), { ...cfg, areas: ["attic", "nope"] })).toEqual(["attic"]);
    expect(orderedAreas(fakeHass(), { ...cfg, hidden_areas: ["attic"] })).toEqual(["den"]);
  });

  it("finds TeamTracker sensors", () => {
    expect(findTeams(fakeHass(), cfg)).toEqual(["sensor.otters"]);
    expect(findTeams(fakeHass(), { ...cfg, teams: [] })).toEqual([]);
  });

  it("builds a home view and one sub-view per area", () => {
    const d = buildDashboard(fakeHass(), cfg);
    expect(d.views.map((v) => v.path)).toEqual(["home", "den", "attic"]);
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
      "custom:glowline-media-card",
    ])
      expect(all).toContain(t);
    expect(v.type).toBe("sections");
    expect(v.dense_section_placement).toBe(true);
  });

  it("home view gives Climate one column after Game day, so it packs beside Rooms", () => {
    const v = buildHomeView(fakeHass(), cfg);
    const title = (sec: any) => sec.cards.find((c: any) => c.type === "heading")?.heading;
    const order = v.sections.map(title).filter(Boolean);
    expect(order.indexOf("Climate")).toBeGreaterThan(order.indexOf("Game day"));
    const climate = v.sections.find((sec) => title(sec) === "Climate")!;
    expect(climate.column_span).toBe(1);
  });

  it("native tiles get the controls for their domain", () => {
    const cards = buildHomeView(fakeHass(), cfg).sections.flatMap((s) => s.cards);
    const lock = cards.find((c: any) => c.type === "tile" && c.entity.startsWith("lock."));
    if (lock) expect(lock).toMatchObject({ features: [{ type: "lock-commands" }], grid_options: { columns: 6 } });
    const vac = cards.find((c: any) => c.type === "tile" && c.entity.startsWith("vacuum."));
    if (vac) expect(vac.features[0].type).toBe("vacuum-commands");
    expect(lock ?? vac).toBeDefined();
  });

  it("climate uses the Glowline graph, with outside temperature from the weather entity", () => {
    const hass = fakeHass();
    const weather = Object.keys(hass.states).find((id) => id.startsWith("weather."));
    const cards = buildHomeView(hass, { ...cfg, weather_entity: weather }).sections.flatMap((s) => s.cards);
    expect(types(cards)).not.toContain("history-graph");
    const graph = cards.find((c: any) => c.type === "custom:glowline-graph-card" && c.name.startsWith("Temperatures"));
    if (graph && weather) expect(graph.entities).toContainEqual({ entity: weather, attribute: "temperature", name: "Outside" });
  });

  it("leaves out game day when asked", () => {
    const v = buildHomeView(fakeHass(), { ...cfg, game_day: false });
    expect(types(v.sections.flatMap((s) => s.cards))).not.toContain("custom:glowline-game-card");
  });

  it("area view has the switcher, banner, scenes and lights", () => {
    const v = buildAreaView(fakeHass(), cfg, "den");
    const cards = v.sections.flatMap((s) => s.cards);
    expect(cards[0].chips.map((c: any) => c.area ?? c.name)).toEqual(["Home", "den", "attic"]);
    expect(cards[0].chips[0]).toMatchObject({ type: "area", path: "home" });
    expect(cards[1]).toMatchObject({ type: "custom:glowline-room-card", area: "den", variant: "banner" });
    const all = types(cards);
    expect(all).toContain("custom:glowline-scene-card");
    expect(all).toContain("custom:glowline-light-card");
    expect(all).not.toContain("custom:glowline-printer-card");
  });

  it("area view puts scenes in the top section and uses three columns", () => {
    const v = buildAreaView(fakeHass(), cfg, "den");
    expect(v.max_columns).toBe(3);
    expect(v.sections[0].column_span).toBe(3);
    expect(types(v.sections[0].cards.flatMap((c: any) => c.cards ?? [c]))).toContain("custom:glowline-scene-card");
    expect(v.sections.flatMap((s) => s.cards).some((c: any) => c.type === "heading" && c.heading === "Scenes")).toBe(false);
  });

  it("an empty area still renders the switcher and banner", () => {
    const v = buildAreaView(fakeHass(), cfg, "porch");
    expect(v.sections.length).toBe(1);
  });
});

describe("game dedupe", () => {
  it("shows one card when two tracked teams play each other", () => {
    const hass = fakeHass();
    const game = { league: "NHL", sport: "hockey", date: "2026-12-10T02:00Z" };
    hass.states["sensor.otters"] = ent("sensor.otters", "PRE", { ...game, team_abbr: "OTR", opponent_abbr: "SPK" });
    hass.states["sensor.peaks"] = ent("sensor.peaks", "PRE", { ...game, team_abbr: "SPK", opponent_abbr: "OTR" });
    expect(uniqueGames(hass, ["sensor.otters", "sensor.peaks"])).toEqual(["sensor.otters"]);
  });
});

describe("game dedupe keeps last 3", () => {
  it("prefers the sensor whose last-3 helper exists", () => {
    const hass = fakeHass();
    const game = { league: "NFL", sport: "football", team_abbr: "SPK", opponent_abbr: "OTR", date: "2026-12-13T18:00Z", event_id: "9001" };
    hass.states["sensor.team_tracker"] = ent("sensor.team_tracker", "PRE", game);
    hass.states["sensor.peaks"] = ent("sensor.peaks", "PRE", game);
    hass.states["input_text.peaks_last_3"] = ent("input_text.peaks_last_3", "W,3,1,vs,OTR,12/1");
    expect(uniqueGames(hass, ["sensor.team_tracker", "sensor.peaks"])).toEqual(["sensor.peaks"]);
  });
});

describe("per-item names and room settings", () => {
  const flat = (cards: any[]): any[] => cards.flatMap((c) => [c, ...(c.cards ? flat(c.cards) : [])]);
  it("uses favorite names and icons from the config", () => {
    const hass = fakeHass();
    const v = buildHomeView(hass, { ...cfg, favorites: [{ entity: "scene.den_movie", name: "Movie" }, { entity: "light.den_lamp", name: "Lamp" }] });
    const cards = flat(v.sections.flatMap((s) => s.cards));
    expect(cards.find((c) => c.entity === "scene.den_movie")).toMatchObject({ type: "custom:glowline-scene-card", name: "Movie" });
    expect(cards.find((c) => c.type === "custom:glowline-light-card" && c.entity === "light.den_lamp")).toMatchObject({ name: "Lamp" });
  });
  it("a room's scene row follows the config order and takes scripts", () => {
    const hass = fakeHass();
    hass.states["script.den_fan_on"] = ent("script.den_fan_on", "off", { friendly_name: "Den fan on" });
    const v = buildAreaView(hass, { ...cfg, rooms: { den: { accent: "1,2,3", scenes: ["scene.den_bright", { entity: "script.den_fan_on", name: "Fan on", icon: "mdi:fan" }, "scene.den_movie"] } } }, "den");
    const top = flat(v.sections[0].cards);
    const scenes = top.filter((c) => c.type === "custom:glowline-scene-card");
    expect(scenes.map((c) => c.entity)).toEqual(["scene.den_bright", "script.den_fan_on", "scene.den_movie"]);
    expect(scenes[1]).toMatchObject({ name: "Fan on", icon: "mdi:fan" });
    expect(scenes[0].group).toEqual(["scene.den_bright", "scene.den_movie"]);
    expect(top.find((c) => c.variant === "banner")).toMatchObject({ accent: "1,2,3" });
  });
  it("room lights, count, devices and sensors come from the config", () => {
    const hass = fakeHass();
    hass.states["switch.den_porch"] = ent("switch.den_porch", "on", { friendly_name: "Den porch" });
    const v = buildAreaView(
      hass,
      { ...cfg, rooms: { den: { lights: [{ entity: "switch.den_porch", name: "Porch light" }, "light.den_lamp"], count: ["light.den_lamp"], devices: [{ entity: "binary_sensor.den_motion", name: "Motion" }], temperature: "sensor.den_humidity" } } },
      "den",
    );
    const cards = flat(v.sections.flatMap((s) => s.cards));
    expect(cards.filter((c) => c.type === "custom:glowline-light-card").map((c) => [c.entity, c.name])).toEqual([
      ["switch.den_porch", "Porch light"],
      ["light.den_lamp", "Den Lamp"],
    ]);
    expect(cards.find((c) => c.variant === "banner")).toMatchObject({ lights: ["light.den_lamp"], temperature_entity: "sensor.den_humidity" });
    expect(cards.find((c) => c.entity === "binary_sensor.den_motion")).toMatchObject({ type: "tile", name: "Motion" });
  });
  it("groups a room's locks and covers, cameras and vacuums under their own headings", () => {
    const hass = fakeHass();
    for (const [id, st] of [["lock.den_door", "locked"], ["cover.den_blind", "open"], ["vacuum.den_robot", "docked"], ["camera.den_cam", "idle"]]) {
      hass.states[id] = ent(id, st, { friendly_name: id.split(".")[1].replace(/_/g, " ") });
      hass.entities![id] = { entity_id: id, area_id: "den" } as any;
    }
    const v = buildAreaView(hass, cfg, "den");
    const headings = flat(v.sections.flatMap((s) => s.cards)).filter((c) => c.type === "heading").map((c) => c.heading);
    expect(headings).toEqual(expect.arrayContaining(["Camera", "Access", "Cleaning"]));
  });
  it("a space heater is a compact tile; names apply on Home", () => {
    const hass = fakeHass();
    hass.states["climate.attic"] = ent("climate.attic", "off", { hvac_modes: ["off", "heat", "fan_only"], current_temperature: 64 });
    const v = buildHomeView(hass, { ...cfg, names: { "climate.attic": "Heater" } });
    const cards = flat(v.sections.flatMap((s) => s.cards));
    expect(cards.find((c) => c.entity === "climate.attic")).toMatchObject({ type: "tile", name: "Heater" });
  });
  it("draws the room graph only with temperature and humidity, unless set", () => {
    const hass = fakeHass();
    const titles = (c: Record<string, unknown>) => flat(buildAreaView(hass, c as typeof cfg, "den").sections.flatMap((s) => s.cards)).map((x) => x.name);
    const tempOnly = { ...cfg, rooms: { den: { temperature: "sensor.den_temperature", humidity: undefined } } };
    hass.states = Object.fromEntries(Object.entries(hass.states).filter(([id]) => !id.includes("humidity")));
    expect(titles(tempOnly)).not.toContain("Climate · 24 h");
    expect(titles({ ...cfg, rooms: { den: { temperature: "sensor.den_temperature", graph: true } } })).toContain("Climate · 24 h");
  });
  it("gives a blind a position slider, not a garage door", () => {
    const hass = fakeHass();
    hass.states["cover.den_blind"] = ent("cover.den_blind", "open", { supported_features: 15, current_position: 40 });
    hass.states["cover.den_gate"] = ent("cover.den_gate", "closed", { supported_features: 15, device_class: "garage" });
    hass.entities["cover.den_blind"] = { entity_id: "cover.den_blind", area_id: "den" } as never;
    hass.entities["cover.den_gate"] = { entity_id: "cover.den_gate", area_id: "den" } as never;
    const cards = flat(buildAreaView(hass, cfg, "den").sections.flatMap((s) => s.cards));
    const types = (id: string) => (cards.find((c) => c.entity === id)?.features as { type: string }[]).map((f) => f.type);
    expect(types("cover.den_blind")).toEqual(["cover-open-close", "cover-position"]);
    expect(types("cover.den_gate")).toEqual(["cover-open-close"]);
  });
  it("adds a TV remote only when universal-remote-card is installed", () => {
    const hass = fakeHass();
    hass.states["remote.den_tv"] = ent("remote.den_tv", "on");
    hass.entities["remote.den_tv"] = { entity_id: "remote.den_tv", area_id: "den" } as never;
    const remotes = () => flat(buildAreaView(hass, cfg, "den").sections.flatMap((s) => s.cards)).filter((c) => c.type === "custom:universal-remote-card");
    const g = globalThis as { customElements?: unknown };
    const saved = g.customElements;
    g.customElements = undefined;
    expect(remotes()).toHaveLength(0);
    g.customElements = { get: (n: string) => n === "universal-remote-card" };
    try {
      expect(buildAreaView(hass, { ...cfg, rooms: { den: { remote: "remote.den_tv" } } }, "den").sections.flatMap((s) => flat(s.cards)).find((c) => c.type === "custom:universal-remote-card")).toMatchObject({ remote_id: "remote.den_tv" });
    } finally {
      g.customElements = saved;
    }
  });
  it("styles lock and garage tiles to glow when open", () => {
    const hass = fakeHass();
    hass.states["lock.den_door"] = ent("lock.den_door", "unlocked");
    hass.entities["lock.den_door"] = { entity_id: "lock.den_door", area_id: "den" } as never;
    const cards = flat(buildAreaView(hass, cfg, "den").sections.flatMap((s) => s.cards));
    const lock = cards.find((c) => c.entity === "lock.den_door") as { card_mod?: { style: string } };
    expect(lock.card_mod?.style).toContain("gl-pulse");
    expect(cards.filter((c) => c.type === "tile" && domain(String(c.entity)) === "switch").every((c) => !c.card_mod)).toBe(true);
  });
  it("shows only the configured cameras", () => {
    const hass = fakeHass();
    const v = buildHomeView(hass, { ...cfg, cameras: [] });
    expect(types(v.sections.flatMap((s) => s.cards))).not.toContain("custom:glowline-camera-card");
  });

  it("lists views as stubs that a view strategy builds on demand", () => {
    const hass = fakeHass();
    const c = { ...cfg, rooms: { den: { icon: "mdi:sofa-outline" } } };
    const stubs = buildDashboardStubs(hass, c).views;
    const full = buildDashboard(hass, c).views;
    const meta = (v: any) => ({ title: v.title, path: v.path, icon: v.icon, subview: v.subview });
    expect(stubs.map(meta)).toEqual(full.map(meta));
    for (const s of stubs) {
      expect(s.strategy.type).toBe("custom:glowline");
      expect((s as any).sections).toBeUndefined();
    }
    expect(buildView(hass, stubs[0].strategy)).toEqual(buildHomeView(hass, c));
    expect(buildView(hass, stubs[1].strategy)).toEqual(buildAreaView(hass, c, "den"));
    expect(buildView(hass, stubs[1].strategy).icon).toBe("mdi:sofa-outline");
  });
});

describe("home section order and active color", () => {
  const title = (s: any) => (s.cards[0].type === "heading" ? s.cards[0].heading : s.cards[0].type);
  const heads = (config: any) => buildHomeView(fakeHass(), { ...cfg, ...config }).sections.map(title);

  it("keeps the default order, and puts section_order's sections first", () => {
    const base = heads({});
    expect(base[0]).toBe("custom:glowline-hero-card");
    const moved = heads({ section_order: ["hero", "security"] });
    expect(moved.slice(0, 2)).toEqual(["custom:glowline-hero-card", "Security"]);
    expect(moved.filter((h) => h !== "Security")).toEqual(base.filter((h) => h !== "Security"));
  });

  it("hides hidden_sections and leaves no ids on the sections", () => {
    const v = buildHomeView(fakeHass(), { ...cfg, hidden_sections: ["security"] });
    expect(v.sections.map(title)).not.toContain("Security");
    expect(v.sections.every((s: any) => !("id" in s))).toBe(true);
  });

  it("passes active_color to every light and room card", () => {
    const all = (v: any) => v.sections.flatMap((s: any) => s.cards);
    const flat = (cards: any[]): any[] => cards.flatMap((c) => [c, ...(c.cards ? flat(c.cards) : [])]);
    const home = flat(all(buildHomeView(fakeHass(), { ...cfg, active_color: "white" })));
    const rooms = home.filter((c) => c.type === "custom:glowline-room-card");
    expect(rooms.length).toBeGreaterThan(0);
    expect(rooms.every((c) => c.active_color === "white")).toBe(true);
    const den = flat(all(buildAreaView(fakeHass(), { ...cfg, active_color: [255, 255, 255] }, "den")));
    expect(den.filter((c) => c.type === "custom:glowline-light-card").every((c) => c.active_color?.[0] === 255)).toBe(true);
    expect(flat(all(buildHomeView(fakeHass(), cfg))).some((c) => "active_color" in c)).toBe(false);
  });
});

describe("order inside Home sections", () => {
  const home = (config: any) => buildHomeView(fakeHass(), { ...cfg, ...config });
  const section = (v: any, heading: string) => v.sections.find((s: any) => s.cards[0].heading === heading);
  const hero = (v: any) => v.sections.find((s: any) => s.cards[0].type === "custom:glowline-hero-card" || s.cards[0].type === "custom:glowline-chips-card");

  it("orders and hides chips", () => {
    const chips = hero(home({ chip_order: ["lights", "lock"], hidden_chips: ["people"] })).cards.find((c: any) => c.chips).chips;
    expect(chips.slice(0, 2).map((c: any) => c.type)).toEqual(["lights", "lock"]);
    expect(chips.map((c: any) => c.type)).not.toContain("people");
    expect(chips.map((c: any) => c.type)).toContain("garage");
  });

  it("drops the chips card when every chip is hidden", () => {
    const all = ["people", "lock", "garage", "lights", "climate", "media", "vacuum", "printer", "latency"];
    expect(hero(home({ hidden_chips: all })).cards.map((c: any) => c.type)).toEqual(["custom:glowline-hero-card"]);
  });

  it("puts chips above the greeting", () => {
    expect(hero(home({ card_order: { hero: ["chips"] } })).cards.map((c: any) => c.type)).toEqual([
      "custom:glowline-chips-card",
      "custom:glowline-hero-card",
    ]);
  });

  it("orders cards in a section by entity, keeping the heading first", () => {
    const base = section(home({}), "Security").cards;
    const last = base[base.length - 1].entity;
    const moved = section(home({ card_order: { security: [last] } }), "Security").cards;
    expect(moved[0].type).toBe("heading");
    expect(moved[1].entity).toBe(last);
    expect(moved.length).toBe(base.length);
  });
});

describe("your own cards and entities on Home", () => {
  const home = (config: any) => buildHomeView(fakeHass(), { ...cfg, ...config });
  const section = (v: any, heading: string) => v.sections.find((s: any) => s.cards[0].heading === heading);

  it("adds entities and cards after a section's own cards", () => {
    const base = section(home({}), "Security").cards.length;
    const v = home({
      extra_entities: { security: ["light.den_lamp", { entity: "lock.side_door", name: "Side" }, "sensor.nope"] },
      extra_cards: { security: [{ type: "markdown", content: "Hi" }] },
    });
    const cards = section(v, "Security").cards;
    expect(cards.length).toBe(base + 3);
    expect(cards.slice(-3).map((c: any) => c.type)).toEqual(["custom:glowline-light-card", "tile", "markdown"]);
    expect(cards[cards.length - 2].name).toBe("Side");
  });

  it("lets card_order move your own entities first", () => {
    const cards = section(home({ extra_entities: { security: ["light.den_lamp"] }, card_order: { security: ["light.den_lamp"] } }), "Security").cards;
    expect(cards[1].entity).toBe("light.den_lamp");
  });

  it("creates a section that had nothing of its own", () => {
    const v = home({ hidden_entities: [], extra_cards: { media: [{ type: "markdown", content: "Radio" }] } });
    expect(section(v, "Now playing").cards.some((c: any) => c.type === "markdown")).toBe(true);
  });

  it("adds sections of your own and orders them by id", () => {
    const v = home({
      custom_sections: [{ title: "Garden", icon: "mdi:flower", entities: ["light.den_lamp"] }, { title: "Empty" }],
      section_order: ["custom_1"],
    });
    expect(v.sections[0].cards[0].heading).toBe("Garden");
    expect(v.sections.some((s: any) => s.cards[0].heading === "Empty")).toBe(false);
    expect(v.sections.every((s: any) => !("id" in s))).toBe(true);
    const hidden = home({ custom_sections: [{ id: "garden", title: "Garden", entities: ["light.den_lamp"] }], hidden_sections: ["garden"] });
    expect(hidden.sections.some((s: any) => s.cards[0].heading === "Garden")).toBe(false);
  });
});
