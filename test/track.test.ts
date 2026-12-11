import { describe, expect, it } from "vitest";
import { hassChanged, trackHass } from "../src/shared/track";
import { ent, fakeHass } from "./fake-hass";
import type { HomeAssistant } from "../src/shared/ha";

/** A new hass like Home Assistant hands out: new states object, one entity replaced. */
const withState = (hass: HomeAssistant, id: string, state: string): HomeAssistant => ({
  ...hass,
  states: { ...hass.states, [id]: ent(id, state) },
});

describe("trackHass", () => {
  it("records the entities a render reads", () => {
    const t = trackHass(fakeHass());
    void t.hass.states["light.den_lamp"]?.state;
    void ("lock.side_door" in t.hass.states);
    const reads = t.done();
    expect([...reads.ids].sort()).toEqual(["light.den_lamp", "lock.side_door"]);
    expect(reads.stateCount).toBe(-1);
  });

  it("notes the state count when a render lists every state", () => {
    const hass = fakeHass();
    const t = trackHass(hass);
    const lights = Object.keys(t.hass.states).filter((id) => id.startsWith("light."));
    lights.forEach((id) => t.hass.states[id].state);
    const reads = t.done();
    expect(reads.stateCount).toBe(Object.keys(hass.states).length);
    expect(reads.ids.has("light.den_lamp")).toBe(true);
    expect(reads.ids.has("lock.side_door")).toBe(false);
  });

  it("passes everything else through", () => {
    const hass = fakeHass();
    const t = trackHass(hass);
    expect(t.hass.entities).toBe(hass.entities);
    expect(t.hass.callService).toBe(hass.callService);
  });
});

describe("hassChanged", () => {
  const render = (hass: HomeAssistant, read: (h: HomeAssistant) => void) => {
    const t = trackHass(hass);
    read(t.hass);
    return t.done();
  };

  it("skips changes to entities the card did not read", () => {
    const hass = fakeHass();
    const reads = render(hass, (h) => h.states["light.den_lamp"]);
    expect(hassChanged(hass, withState(hass, "lock.side_door", "locked"), reads)).toBe(false);
  });

  it("re-renders when a read entity changes", () => {
    const hass = fakeHass();
    const reads = render(hass, (h) => h.states["light.den_lamp"]);
    expect(hassChanged(hass, withState(hass, "light.den_lamp", "off"), reads)).toBe(true);
  });

  it("re-renders when a read entity appears", () => {
    const hass = fakeHass();
    const reads = render(hass, (h) => h.states["light.new_lamp"]);
    expect(hassChanged(hass, withState(hass, "light.new_lamp", "on"), reads)).toBe(true);
  });

  it("re-renders when an entity is added and the card listed all states", () => {
    const hass = fakeHass();
    const reads = render(hass, (h) => Object.keys(h.states));
    expect(hassChanged(hass, withState(hass, "light.new_lamp", "on"), reads)).toBe(true);
    expect(hassChanged(hass, withState(hass, "lock.side_door", "locked"), reads)).toBe(false);
  });

  it("re-renders when the registries, user or theme change", () => {
    const hass = fakeHass();
    const reads = render(hass, () => undefined);
    expect(hassChanged(hass, { ...hass, entities: { ...hass.entities } }, reads)).toBe(true);
    expect(hassChanged(hass, { ...hass, themes: { darkMode: true } }, reads)).toBe(true);
    expect(hassChanged(hass, { ...hass, states: { ...hass.states } }, reads)).toBe(false);
  });
});
