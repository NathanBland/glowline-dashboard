import type { HomeAssistant } from "./ha";

/** Parts of hass besides the states that a card may read. HA keeps their identity across state changes. */
const CONTEXT = ["entities", "devices", "areas", "floors", "user", "locale", "language", "localize", "themes", "selectedTheme", "config"];

/** State counts per states object, so cards share one count per hass update. */
const counts = new WeakMap<object, number>();
const stateCount = (states: Record<string, unknown>): number => {
  let n = counts.get(states);
  if (n === undefined) counts.set(states, (n = Object.keys(states).length));
  return n;
};

/** What a render read from hass: entity ids, and the state count if it listed every state. */
export interface HassReads {
  ids: Set<string>;
  stateCount: number;
}

/**
 * Wrap hass so reads of its states are recorded. `done()` returns what was
 * read; reads made later through the same wrapper (say, in a tap handler
 * that captured it) still land in the same set, which only widens it.
 */
export function trackHass(hass: HomeAssistant): { hass: HomeAssistant; done: () => HassReads } {
  const ids = new Set<string>();
  let listed = false;
  const states = new Proxy(hass.states, {
    get(target, key) {
      if (typeof key === "string") ids.add(key);
      return Reflect.get(target, key);
    },
    has(target, key) {
      if (typeof key === "string") ids.add(key);
      return Reflect.has(target, key);
    },
    ownKeys(target) {
      listed = true;
      return Reflect.ownKeys(target);
    },
  });
  const view = new Proxy(hass, { get: (target, key) => (key === "states" ? states : Reflect.get(target, key)) });
  return { hass: view, done: () => ({ ids, stateCount: listed ? stateCount(hass.states) : -1 }) };
}

/** Whether a card that last rendered with `reads` needs to render again for hass going from `old` to `now`. */
export function hassChanged(old: HomeAssistant, now: HomeAssistant, reads: HassReads): boolean {
  const o = old as unknown as Record<string, unknown>;
  const n = now as unknown as Record<string, unknown>;
  if (CONTEXT.some((k) => o[k] !== n[k])) return true;
  if (reads.stateCount >= 0 && stateCount(now.states) !== reads.stateCount) return true;
  for (const id of reads.ids) if (old.states[id] !== now.states[id]) return true;
  return false;
}
