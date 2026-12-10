import { describe, expect, it } from "vitest";
import { areaEntities, entityArea, visibleEntities } from "../src/shared/ha";
import { roomSummary, sceneActive, temperatureOf, garageDoors, lightsOn } from "../src/shared/model";
import { aliveStyle, averageRgb, brightnessFraction, lightRgb, WARM } from "../src/shared/styles";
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
  const now = Date.parse("2026-01-01T20:00:00Z");
  const group = ["scene.den_movie", "scene.den_bright"];
  it("marks the newest scene in its group within 12 hours", () => {
    const hass = fakeHass();
    expect(sceneActive(hass, "scene.den_movie", group, now)).toBe(true);
    expect(sceneActive(hass, "scene.den_bright", group, now)).toBe(false);
  });
  it("expires after 12 hours", () => {
    expect(sceneActive(fakeHass(), "scene.den_movie", group, now + 13 * 3600e3)).toBe(false);
  });
});

describe("neon", () => {
  it("uses warm white for white or missing colors", () => {
    expect(lightRgb(ent("light.x", "on"))).toEqual(WARM);
    expect(lightRgb(ent("light.x", "on", { rgb_color: [250, 250, 250] }))).toEqual(WARM);
    expect(lightRgb(ent("light.x", "on", { rgb_color: [10, 20, 30] }))).toEqual([10, 20, 30]);
  });
  it("scales with brightness", () => {
    expect(brightnessFraction(undefined)).toBe(1);
    expect(brightnessFraction(0)).toBe(0);
    expect(brightnessFraction(510)).toBe(1);
    expect(averageRgb([])).toEqual(WARM);
    const dim = aliveStyle([255, 0, 0], 0);
    const bright = aliveStyle([255, 0, 0], 1);
    expect(dim).toContain("--gl-rgb:255,0,0");
    expect(dim).not.toBe(bright);
    expect(bright).toContain("rgba(255,0,0,0.9)");
  });
});
