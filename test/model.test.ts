import { describe, expect, it } from "vitest";
import { areaEntities, entityArea, visibleEntities } from "../src/shared/ha";
import { alertRule, sceneArea, countedLights, roomLights, naturalCompare, areaIcon, garageDoors, lightsOn, onDeviceOf, primaryClimate, printerDeviceEntities, roomPlayers, roomSummary, roomTemperatures, sceneIcon, shortName, withoutGroupMembers, sceneActive,
  areaAccent, temperatureOf } from "../src/shared/model";
import { activeRgb, aliveStyle, averageRgb, brightnessFraction, lightRgb, WARM, WHITE, YELLOW } from "../src/shared/styles";
import { ent, fakeHass } from "./fake-hass";

describe("registry helpers", () => {
  it("falls back to the device's area", () => {
    const hass = fakeHass();
    expect(entityArea(hass, "light.den_lamp")).toBe("den");
    expect(entityArea(hass, "weather.sample_place")).toBeUndefined();
  });
  it("leaves out diagnostic and hidden entities", () => {
    const hass = fakeHass();
    expect(visibleEntities(hass)).not.toContain("sensor.den_lamp_signal");
    expect(visibleEntities(hass, ["light.den_lamp"])).not.toContain("light.den_lamp");
    expect(areaEntities(hass, "den")).toContain("light.den_lamp");
  });
});

describe("roomSummary", () => {
  it("summarizes lights, occupancy, media and alerts", () => {
    const hass = fakeHass();
    const den = roomSummary(hass, "den");
    expect(den.on.sort()).toEqual(["light.den_lamp", "light.den_strip"]);
    expect(den.f).toBeCloseTo(0.5);
    expect(den.rgb).toEqual([128, 0, 128]);
    expect(den.occupied).toBe(true);
    expect(den.playing).toBe(true);
    expect(den.temperature).toBe("sensor.den_temperature");
    const attic = roomSummary(hass, "attic");
    expect(attic.on).toEqual([]);
    expect(attic.alerts).toEqual(["binary_sensor.attic_window"]);
    expect(attic.alertTexts).toEqual(["Open"]);
    expect(attic.temperature).toBe("climate.attic");
  });
  it("uses overrides", () => {
    const den = roomSummary(fakeHass(), "den", { lights: ["light.attic_bulb"] });
    expect(den.lights).toEqual(["light.attic_bulb"]);
    expect(den.on).toEqual([]);
  });
});

describe("helpers", () => {
  it("reads climate temperature", () => {
    const hass = fakeHass();
    expect(temperatureOf(hass.states["climate.attic"])).toBe(64);
    expect(temperatureOf(hass.states["sensor.den_temperature"])).toBe(71.5);
    expect(temperatureOf(undefined)).toBeUndefined();
  });
  it("finds garage doors and lights that are on", () => {
    const hass = fakeHass();
    expect(garageDoors(hass)).toEqual(["cover.garage"]);
    expect(lightsOn(hass).length).toBe(2);
  });
});

describe("sceneActive", () => {
  const group = ["scene.den_movie", "scene.den_bright"];
  it("marks the newest scene in its group, however old", () => {
    const hass = fakeHass();
    expect(sceneActive(hass, "scene.den_movie", group)).toBe(true);
    expect(sceneActive(hass, "scene.den_bright", group)).toBe(false);
  });
  it("marks nothing when no scene has run", () => {
    const hass = fakeHass();
    for (const id of group) hass.states[id] = { ...hass.states[id], state: "unknown" };
    expect(sceneActive(hass, "scene.den_movie", group)).toBe(false);
  });
});

describe("areaAccent", () => {
  it("picks a color by room type, else a stable palette color", () => {
    const hass = fakeHass();
    expect(areaAccent(hass, "bedroom")).toBe("167,139,250");
    expect(areaAccent(hass, "zz_unknown")).toBe(areaAccent(hass, "zz_unknown"));
  });
});

describe("neon", () => {
  it("uses the active color for white or missing colors", () => {
    expect(lightRgb(ent("light.x", "on"))).toEqual(YELLOW);
    expect(lightRgb(ent("light.x", "on", { rgb_color: [250, 250, 250] }), WHITE)).toEqual(WHITE);
    expect(lightRgb(ent("light.x", "on", { rgb_color: [10, 20, 30] }), WHITE)).toEqual([10, 20, 30]);
  });
  it("defaults the active color by theme and parses settings", () => {
    expect(activeRgb(true)).toEqual(WHITE);
    expect(activeRgb(false)).toEqual(YELLOW);
    expect(activeRgb(true, "warm")).toEqual(WARM);
    expect(activeRgb(false, "#ff0080")).toEqual([255, 0, 128]);
    expect(activeRgb(false, "10, 20, 30")).toEqual([10, 20, 30]);
    expect(activeRgb(true, [1, 2, 3])).toEqual([1, 2, 3]);
    expect(activeRgb(true, "nonsense")).toEqual(WHITE);
  });
  it("scales with brightness", () => {
    expect(brightnessFraction(undefined)).toBe(1);
    expect(brightnessFraction(0)).toBe(0);
    expect(brightnessFraction(510)).toBe(1);
    expect(averageRgb([])).toEqual(YELLOW);
    const dim = aliveStyle([255, 0, 0], 0);
    const bright = aliveStyle([255, 0, 0], 1);
    expect(dim).toContain("--gl-rgb:255,0,0");
    expect(dim).not.toBe(bright);
    expect(bright).toContain("rgba(255,0,0,0.9)");
  });
});

describe("picking for a real home", () => {
  it("prefers a running thermostat over a space heater that is off", () => {
    const hass = fakeHass();
    hass.states["climate.den_heater"] = ent("climate.den_heater", "off", {});
    expect(primaryClimate(hass, ["climate.den_heater", "climate.attic"])).toBe("climate.attic");
  });
  it("ranks players and drops phones, groups' members, repeats and unavailable ones", () => {
    const hass = fakeHass();
    const add = (id: string, state: string, attrs: Record<string, any> = {}, area?: string) => {
      hass.states[id] = ent(id, state, attrs);
      hass.entities[id] = { entity_id: id, ...(area ? { area_id: area } : {}) };
    };
    add("media_player.phone", "playing", { friendly_name: "Sample+Phone+7" });
    add("media_player.old_tv", "unavailable", {}, "den");
    add("media_player.d5369777_mass", "idle", { friendly_name: "d5369777-music-assistant-sample" });
    add("media_player.den_speakers", "off", { friendly_name: "Den speakers", group_members: ["media_player.den_left", "media_player.den_right"] }, "den");
    add("media_player.den_left", "off", { friendly_name: "Den left" }, "den");
    add("media_player.den_right", "off", { friendly_name: "Den right" }, "den");
    add("media_player.den_tv_cast", "off", { friendly_name: "Den TV - cast" }, "den");
    hass.states["media_player.den_tv"].attributes.friendly_name = "Den TV";
    const ids = Object.keys(hass.states).filter((id) => id.startsWith("media_player."));
    expect(roomPlayers(hass, ids)).toEqual(["media_player.den_tv", "media_player.den_speakers"]);
  });
  it("shortens names like the tile card", () => {
    const hass = fakeHass();
    hass.states["vacuum.den_robot"] = ent("vacuum.den_robot", "docked", { friendly_name: "den robot - X20 Plus den robot - X20 Plus" });
    hass.entities["vacuum.den_robot"] = { entity_id: "vacuum.den_robot", device_id: "dev_robot" };
    hass.devices.dev_robot = { id: "dev_robot", name: "den robot - X20 Plus" };
    expect(shortName(hass, "vacuum.den_robot")).toBe("Den robot");
    hass.states["scene.den_cozy"] = ent("scene.den_cozy", "", { friendly_name: "Den - Cozy" });
    expect(shortName(hass, "scene.den_cozy", "den")).toBe("Cozy");
    hass.states["scene.den_evening"] = ent("scene.den_evening", "", { friendly_name: "den-evening" });
    expect(shortName(hass, "scene.den_evening")).toBe("Den evening");
    hass.states["light.den_nightstand_light_left"] = ent("light.den_nightstand_light_left", "off", { friendly_name: "Den Nightstand Light Left" });
    expect(shortName(hass, "light.den_nightstand_light_left", "den")).toBe("Nightstand Left");
    hass.states["cover.side_garage_door"] = ent("cover.side_garage_door", "closed", { friendly_name: "Side garage door" });
    expect(shortName(hass, "cover.side_garage_door")).toBe("Side garage");
  });
  it("guesses a room icon from the name", () => {
    const hass = fakeHass();
    expect(areaIcon(hass, "attic")).toBe("mdi:home-roof");
    expect(areaIcon(hass, "den")).toBe("mdi:sofa-outline");
    hass.areas.porch.icon = "mdi:door-open";
    expect(areaIcon(hass, "porch")).toBe("mdi:door-open");
  });
  it("finds the entities of a printer's device", () => {
    const hass = fakeHass();
    hass.states["sensor.shop_printer_print_progress"] = ent("sensor.shop_printer_print_progress", "40");
    hass.entities["sensor.shop_printer_print_progress"] = { entity_id: "sensor.shop_printer_print_progress", device_id: "dev_printer" };
    hass.entities["fan.shop_printer_cooling"] = { entity_id: "fan.shop_printer_cooling", device_id: "dev_printer" };
    expect(printerDeviceEntities(hass).has("fan.shop_printer_cooling")).toBe(true);
    expect(printerDeviceEntities(hass).has("light.den_lamp")).toBe(false);
  });
});

describe("onDeviceOf", () => {
  it("finds entities that share a device", () => {
    const hass = fakeHass();
    hass.states["vacuum.den_robot"] = ent("vacuum.den_robot", "docked");
    hass.states["camera.den_robot_map"] = ent("camera.den_robot_map", "idle");
    hass.entities["vacuum.den_robot"] = { entity_id: "vacuum.den_robot", device_id: "dev_robot" };
    hass.entities["camera.den_robot_map"] = { entity_id: "camera.den_robot_map", device_id: "dev_robot" };
    const found = onDeviceOf(hass, ["camera.den_robot_map", "light.den_lamp"], (id) => id.startsWith("vacuum."));
    expect([...found]).toEqual(["camera.den_robot_map"]);
  });
});

describe("room-level picks", () => {
  it("keeps room temperatures and drops CPU, printer and wrong-unit sensors", () => {
    const hass = fakeHass();
    hass.states["sensor.den_cpu_temperature"] = ent("sensor.den_cpu_temperature", "52", { device_class: "temperature", unit_of_measurement: "°F", friendly_name: "Den CPU temperature" });
    hass.states["sensor.den_probe"] = ent("sensor.den_probe", "23", { device_class: "temperature", unit_of_measurement: "°C" });
    expect(roomTemperatures(hass, Object.keys(hass.states))).toEqual(["sensor.den_temperature"]);
  });
  it("guesses scene icons from names", () => {
    expect(sceneIcon("Night red")).toBe("mdi:weather-night");
    expect(sceneIcon("Off")).toBe("mdi:power");
    expect(sceneIcon("Very dim")).toBe("mdi:brightness-4");
    expect(sceneIcon("Sample")).toBeUndefined();
  });
  it("shows a light group instead of its members", () => {
    const hass = fakeHass();
    hass.states["light.den_all"] = ent("light.den_all", "on", { entity_id: ["light.den_lamp", "light.den_strip"] });
    expect(withoutGroupMembers(hass, ["light.den_all", "light.den_lamp", "light.den_strip", "light.attic_bulb"])).toEqual(["light.den_all", "light.attic_bulb"]);
  });
  it("counts the smaller groups when a group holds groups", () => {
    const hass = fakeHass();
    hass.states["light.den_pair"] = ent("light.den_pair", "off", { entity_id: ["light.den_lamp", "light.den_strip"] });
    hass.states["light.den_every"] = ent("light.den_every", "off", { entity_id: ["light.den_pair", "light.attic_bulb"] });
    expect(withoutGroupMembers(hass, ["light.den_every", "light.den_pair", "light.den_lamp", "light.den_strip", "light.attic_bulb"])).toEqual(["light.den_pair", "light.attic_bulb"]);
  });
});

describe("player modes", () => {
  it("lets a room's main group stand in, and picks one per room on Home", () => {
    const hass = fakeHass();
    const add = (id: string, state: string, attrs: Record<string, any>, area: string) => {
      hass.states[id] = ent(id, state, attrs);
      hass.entities[id] = { entity_id: id, area_id: area };
    };
    add("media_player.all_attic_speakers", "off", { friendly_name: "All Attic Speakers", group_members: ["media_player.attic_a"] }, "attic");
    add("media_player.attic_pair", "off", { friendly_name: "Attic pair", group_members: ["media_player.attic_b"] }, "attic");
    add("media_player.attic_clock", "off", { friendly_name: "Attic clock" }, "attic");
    const ids = ["media_player.attic_pair", "media_player.attic_clock", "media_player.all_attic_speakers"];
    expect(roomPlayers(hass, ids, "room")).toEqual(["media_player.all_attic_speakers"]);
    expect(roomPlayers(hass, [...ids, "media_player.den_tv"], "home")).toEqual(["media_player.den_tv", "media_player.all_attic_speakers"]);
  });
});

describe("room lights", () => {
  it("drops WLED segments and extra lights, keeps the main one", () => {
    const hass = fakeHass();
    for (const [id, name] of [["light.strip", "Strip"], ["light.strip_segment_1", "Strip Segment 1"], ["light.strip_accent", "Accent"]]) {
      hass.states[id] = ent(id, "off", { friendly_name: name });
      hass.entities![id] = { entity_id: id, device_id: "wled1", platform: "wled" } as any;
    }
    expect(roomLights(hass, ["light.strip", "light.strip_segment_1", "light.strip_accent", "light.den_lamp"])).toEqual(["light.strip", "light.den_lamp"]);
  });
  it("counts bulbs, and groups only when their members aren't listed", () => {
    const hass = fakeHass();
    hass.states["light.pair"] = ent("light.pair", "on", { entity_id: ["light.a", "light.b"] });
    hass.states["light.other"] = ent("light.other", "on", { entity_id: ["light.c"] });
    expect(countedLights(hass, ["light.pair", "light.a", "light.b", "light.other"])).toEqual(["light.a", "light.b", "light.other"]);
  });
  it("keeps a whole name when the room prefix leaves a generic word", () => {
    const hass = fakeHass();
    hass.states["light.den_lights"] = ent("light.den_lights", "off", { friendly_name: "Den Lights" });
    hass.states["light.den_2"] = ent("light.den_2", "off", { friendly_name: "Den 2" });
    expect(shortName(hass, "light.den_lights", "den")).toBe("Den Lights");
    expect(shortName(hass, "light.den_2", "den")).toBe("Den 2");
    expect(["Zone 10", "Zone 2", "Zone 1"].sort(naturalCompare)).toEqual(["Zone 1", "Zone 2", "Zone 10"]);
  });
});

describe("scene highlight and room", () => {
  it("drops the highlight when a room light changed by hand after the scene", () => {
    const hass = fakeHass();
    const t = "2026-01-01T10:00:00.000Z";
    hass.states["scene.den_movie"] = ent("scene.den_movie", t);
    hass.states["scene.den_bright"] = ent("scene.den_bright", "2026-01-01T09:00:00.000Z");
    hass.states["light.den_lamp"] = { ...hass.states["light.den_lamp"], last_changed: "2026-01-01T10:00:20.000Z" };
    const group = ["scene.den_movie", "scene.den_bright"];
    expect(sceneActive(hass, "scene.den_movie", group, ["light.den_lamp"])).toBe(true);
    hass.states["light.den_lamp"] = { ...hass.states["light.den_lamp"], last_changed: "2026-01-01T12:00:00.000Z" };
    expect(sceneActive(hass, "scene.den_movie", group, ["light.den_lamp"])).toBe(false);
  });
  it("finds a scene's room from its name when it has no area", () => {
    const hass = fakeHass();
    hass.states["scene.den_evening"] = ent("scene.den_evening", "unknown", { friendly_name: "den-evening" });
    expect(sceneArea(hass, "scene.den_evening")).toBe("den");
  });
});

describe("alert texts", () => {
  it("words leaks, locks and garage doors", () => {
    const hass = fakeHass();
    hass.states["binary_sensor.den_leak"] = ent("binary_sensor.den_leak", "on", { device_class: "moisture" });
    hass.states["lock.den_door"] = ent("lock.den_door", "unlocked");
    expect(alertRule(hass, "binary_sensor.den_leak").text).toBe("Leak!");
    expect(alertRule(hass, "lock.den_door")).toMatchObject({ text: "Unlocked", state: ["unlocked", "open", "jammed"] });
    expect(alertRule(hass, { entity: "lock.den_door", text: "Patio unlocked" }).text).toBe("Patio unlocked");
  });
});
