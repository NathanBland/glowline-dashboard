// Pure data logic shared by cards and the strategy. No DOM, so it is unit-tested.
import {
  areaEntities,
  deviceClass,
  domain,
  entityArea,
  numeric,
  visibleEntities,
  type HassEntity,
  type HomeAssistant,
} from "./ha";
import { activeRgb, averageRgb, brightnessFraction, lightRgb, type ColorSetting, type RGB } from "./styles";

export interface RoomSummary {
  lights: string[];
  on: string[];
  rgb: RGB;
  f: number;
  temperature?: string;
  humidity?: string;
  occupancy: string[];
  occupied: boolean;
  media: string[];
  playing: boolean;
  alerts: string[];
  /** Short texts for the active alerts ("Leak!", "Unlocked", "Main open"). */
  alertTexts: string[];
}

/** An alert pill: shown while the entity is in one of the states. */
export interface AlertRule {
  entity: string;
  state?: string[];
  text?: string;
}

const OCCUPANCY_CLASSES = ["occupancy", "motion", "presence"];
const ALERT_CLASSES = ["door", "garage_door", "window", "opening", "moisture", "smoke", "gas", "carbon_monoxide"];

export interface RoomOverrides {
  lights?: string[];
  temperature_entity?: string;
  humidity_entity?: string;
  occupancy?: string[];
  media?: string[];
  alerts?: (string | AlertRule)[];
  hidden_entities?: string[];
  /** Glow for lights that are on with no color. Default: white (dark theme), yellow (light theme). */
  active_color?: ColorSetting;
}

/** Find the entities a room tile shows: overrides first, otherwise the area registry. */
export function roomEntities(hass: HomeAssistant, areaId: string | undefined, o: RoomOverrides = {}) {
  const ids = areaId ? areaEntities(hass, areaId, o.hidden_entities) : [];
  const of = (d: string) => ids.filter((id) => domain(id) === d);
  const sensorOf = (cls: string) =>
    of("sensor").find((id) => deviceClass(hass.states[id]) === cls && numeric(hass.states[id]) !== undefined);
  const climate = of("climate")[0];
  const printer = printerDeviceEntities(hass);
  const live = (id: string) => !["unavailable", "unknown"].includes(hass.states[id]?.state) && !printer.has(id);
  return {
    lights: o.lights ?? countedLights(hass, roomLights(hass, of("light")).filter(live)),
    temperature: o.temperature_entity ?? roomTemperatures(hass, of("sensor"))[0] ?? climate,
    humidity: o.humidity_entity ?? sensorOf("humidity"),
    occupancy:
      o.occupancy ?? of("binary_sensor").filter((id) => OCCUPANCY_CLASSES.includes(deviceClass(hass.states[id]) ?? "")),
    media: o.media ?? of("media_player"),
    alerts: (
      o.alerts ?? [
        ...of("binary_sensor").filter((id) => ALERT_CLASSES.includes(deviceClass(hass.states[id]) ?? "")),
        ...of("lock"),
        ...of("cover").filter((id) => ["garage", "gate"].includes(deviceClass(hass.states[id]) ?? "")),
      ]
    ).map((a) => alertRule(hass, a, areaId)),
  };
}

export function roomSummary(hass: HomeAssistant, areaId: string | undefined, o: RoomOverrides = {}): RoomSummary {
  const e = roomEntities(hass, areaId, o);
  const active = e.alerts.filter((a) => a.state.includes(hass.states[a.entity]?.state));
  const on = e.lights.filter((id) => hass.states[id]?.state === "on");
  const f = on.length
    ? on.reduce((t, id) => t + brightnessFraction(hass.states[id].attributes.brightness), 0) / on.length
    : 0;
  return {
    lights: e.lights,
    on,
    rgb: (() => {
      const active = activeRgb(hass.themes?.darkMode, o.active_color);
      return averageRgb(on.map((id) => lightRgb(hass.states[id], active)), active);
    })(),
    f,
    temperature: e.temperature,
    humidity: e.humidity,
    occupancy: e.occupancy,
    occupied: e.occupancy.some((id) => hass.states[id]?.state === "on"),
    media: e.media,
    playing: e.media.some((id) => hass.states[id]?.state === "playing"),
    alerts: active.map((a) => a.entity),
    alertTexts: active.map((a) => a.text!),
  };
}

const LEAK_CLASSES: Record<string, string> = { moisture: "Leak!", smoke: "Smoke!", gas: "Gas!", carbon_monoxide: "CO!" };

/** Fill in an alert's states and text from its domain and device class. */
export function alertRule(hass: HomeAssistant, a: string | AlertRule, areaId?: string): Required<AlertRule> {
  const r = typeof a === "string" ? { entity: a } : a;
  const d = domain(r.entity);
  const cls = deviceClass(hass.states[r.entity]) ?? "";
  const state = r.state ?? (d === "lock" ? ["unlocked", "open", "jammed"] : d === "cover" ? ["open", "opening"] : ["on"]);
  const text =
    r.text ??
    (d === "lock" ? "Unlocked" : LEAK_CLASSES[cls] ?? (d === "cover" ? `${shortName(hass, r.entity, areaId)} open` : "Open"));
  return { entity: r.entity, state, text };
}

/** Temperature of a sensor or a climate entity's current_temperature. */
export function temperatureOf(s?: HassEntity): number | undefined {
  if (!s) return undefined;
  if (domain(s.entity_id) === "climate") {
    const t = parseFloat(s.attributes.current_temperature);
    return Number.isFinite(t) ? t : undefined;
  }
  return numeric(s);
}

// ── scenes ──────────────────────────────────────────────────────────────────

const sceneTime = (s?: HassEntity): number => {
  const t = s ? Date.parse(s.state) : NaN;
  return Number.isNaN(t) ? 0 : t;
};

/**
 * A scene is active when it is the most recently activated scene in its group.
 * A scene's state is the timestamp of its last activation.
 */
export function sceneActive(hass: HomeAssistant, entityId: string, group: string[], lights: string[] = []): boolean {
  const mine = sceneTime(hass.states[entityId]);
  if (!mine) return false;
  if (!group.every((id) => id === entityId || sceneTime(hass.states[id]) <= mine)) return false;
  // A light changed by hand after the scene ran means the scene no longer holds.
  // Lights take a moment to follow the scene, so allow a short grace period.
  return lights.every((id) => {
    const changed = Date.parse(hass.states[id]?.last_changed ?? "");
    return Number.isNaN(changed) || changed <= mine + 60_000;
  });
}

// ── weather ─────────────────────────────────────────────────────────────────

export function weatherIcon(condition: string, night: boolean): string {
  const map: Record<string, string> = {
    "clear-night": "weather-night",
    cloudy: "weather-cloudy",
    fog: "weather-fog",
    hail: "weather-hail",
    lightning: "weather-lightning",
    "lightning-rainy": "weather-lightning-rainy",
    partlycloudy: night ? "weather-night-partly-cloudy" : "weather-partly-cloudy",
    pouring: "weather-pouring",
    rainy: "weather-rainy",
    snowy: "weather-snowy",
    "snowy-rainy": "weather-snowy-rainy",
    sunny: night ? "weather-night" : "weather-sunny",
    windy: "weather-windy",
    "windy-variant": "weather-windy-variant",
    exceptional: "alert-circle-outline",
  };
  return `mdi:${map[condition] ?? "weather-cloudy"}`;
}

export function greeting(hour: number): string {
  return hour < 5
    ? "Good night"
    : hour < 12
      ? "Good morning"
      : hour < 17
        ? "Good afternoon"
        : hour < 22
          ? "Good evening"
          : "Good night";
}

/** Hero blob hue by time of day, as "r,g,b". */
export function heroHue(hour: number): string {
  return hour < 6
    ? "150,120,255"
    : hour < 11
      ? "255,170,90"
      : hour < 17
        ? "70,190,255"
        : hour < 21
          ? "255,110,160"
          : "130,110,255";
}

// ── home-wide counts (hero summary, chips) ──────────────────────────────────

export function lightsOn(hass: HomeAssistant, hidden: string[] = []): string[] {
  return visibleEntities(hass, hidden).filter((id) => domain(id) === "light" && hass.states[id].state === "on");
}

export function byDomain(hass: HomeAssistant, d: string, hidden: string[] = []): string[] {
  return visibleEntities(hass, hidden).filter((id) => domain(id) === d);
}

export const garageDoors = (hass: HomeAssistant, hidden: string[] = []): string[] =>
  byDomain(hass, "cover", hidden).filter((id) => ["garage", "gate"].includes(deviceClass(hass.states[id]) ?? ""));

/** Door locks: every lock except a garage opener's remote lockout, which shares the door's device. */
export function doorLocks(hass: HomeAssistant, hidden: string[] = []): string[] {
  const locks = byDomain(hass, "lock", hidden);
  const garages = garageDoors(hass, hidden);
  const dev = (id: string) => hass.entities?.[id]?.device_id;
  const garageDevices = new Set(garages.map(dev).filter(Boolean));
  return locks.filter((id) => !garageDevices.has(dev(id)));
}

export const OPEN_STATES = ["unlocked", "open", "opening", "on", "jammed", "unlocking"];

/**
 * The main thermostat: one that is running and reports a temperature beats a
 * space heater that is off. Ties keep the original order.
 */
export function primaryClimate(hass: HomeAssistant, ids: string[]): string | undefined {
  const score = (id: string) => {
    const s = hass.states[id];
    if (!s || s.state === "unavailable") return -1;
    return (s.state !== "off" ? 2 : 0) + (temperatureOf(s) !== undefined ? 1 : 0);
  };
  return [...ids].sort((a, b) => score(b) - score(a))[0];
}

const ID_LIKE = /^[0-9a-f]{6,}[-_]|[0-9a-f]{8}-[0-9a-f]{4}|music[-_ ]assistant|\+/i;

/** Players in a speaker group the list already has, by entity id. */
function groupMembers(hass: HomeAssistant, ids: string[]): Set<string> {
  const out = new Set<string>();
  for (const id of ids) for (const m of (hass.states[id]?.attributes.group_members as string[] | undefined) ?? []) if (m !== id) out.add(m);
  return out;
}

/**
 * Media players worth showing, best first: playing or paused, then TVs, speaker
 * groups ("All ..." first) and speakers, players in a room. Browser sessions,
 * phones and players named like ids are left out, as are members of a group the
 * list has and the same device seen through a second integration.
 *
 * mode "room": a room's main speaker group stands in for its other players,
 * unless they are playing. mode "home": the best player of each room.
 */
export function roomPlayers(hass: HomeAssistant, ids: string[], mode: "all" | "room" | "home" = "all"): string[] {
  const live = ids.filter((id) => {
    const s = hass.states[id];
    if (domain(id) !== "media_player" || !s || ["unavailable", "unknown"].includes(s.state)) return false;
    const platform = hass.entities?.[id]?.platform ?? "";
    return !["browser_mod", "browser"].includes(platform) && !ID_LIKE.test(s.attributes.friendly_name ?? id.split(".")[1]);
  });
  const device = (id: string) => {
    const e = hass.entities?.[id];
    return e?.device_id ? hass.devices?.[e.device_id] : undefined;
  };
  const isGroup = (id: string) =>
    !!(hass.states[id].attributes.group_members as string[] | undefined)?.length || /group/i.test(device(id)?.model ?? "");
  const score = (id: string) => {
    const s = hass.states[id];
    const a = s.attributes;
    const text = `${a.friendly_name ?? ""} ${device(id)?.model ?? ""}`;
    let n = 0;
    if (["playing", "paused"].includes(s.state)) n += 8;
    if (a.device_class === "tv" || /\btv\b|television/i.test(text)) n += 5;
    else if (isGroup(id)) n += /^all\b/i.test(a.friendly_name ?? "") ? 5 : 4;
    else if (["speaker", "receiver"].includes(a.device_class ?? "") || /speaker|sonos|soundbar|homepod|echo|audio/i.test(text)) n += 2;
    if (entityArea(hass, id)) n += 1;
    if (device(id) && !device(id)?.manufacturer) n -= 3;
    if (s.state === "off") n -= 1;
    return n;
  };
  const members = groupMembers(hass, live);
  let ranked = live.filter((id) => !members.has(id)).sort((a, b) => score(b) - score(a));
  // One card per device: "Living Room TV - cast" and "Living Room TV" are the same TV.
  const key = (id: string) =>
    (hass.states[id].attributes.friendly_name ?? id).toLowerCase().replace(/\s+-\s+.*$|\s*\(.*\)$/, "").replace(/\s+(streamer|cast)$/, "").trim();
  const seen = new Set<string>();
  ranked = ranked.filter((id) => {
    const k = key(id);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (mode === "room") {
    // A room's TV is its main player.
    const isTv = (id: string) => hass.states[id].attributes.device_class === "tv" || !!hass.states[id].attributes.app_name;
    const tv = ranked.find(isTv);
    if (tv) return ranked.filter((id) => id === tv || ["playing", "paused"].includes(hass.states[id].state));
    const group = ranked.find(isGroup);
    if (group) return ranked.filter((id) => id === group || ["playing", "paused"].includes(hass.states[id].state));
  }
  if (mode === "home") {
    const placed = ranked.filter((id) => entityArea(hass, id));
    if (placed.length) {
      const areas = new Set<string>();
      ranked = placed.filter((id) => {
        const a = entityArea(hass, id)!;
        if (areas.has(a) && !["playing", "paused"].includes(hass.states[id].state)) return false;
        areas.add(a);
        return true;
      });
    }
  }
  return ranked;
}

/**
 * A short label: the entity name without its device or room prefix, the way
 * Home Assistant's tile card does it. "kitchen robot - L10s Ultra" → "Kitchen robot".
 */
export function shortName(hass: HomeAssistant, id: string, areaId?: string): string {
  const s = hass.states[id];
  const e = hass.entities?.[id];
  const dev = e?.device_id ? hass.devices?.[e.device_id] : undefined;
  const devName = (dev?.name_by_user ?? dev?.name ?? "").trim();
  let name = (s?.attributes.friendly_name ?? id.split(".")[1].replace(/_/g, " ")).replace(/\s+/g, " ").trim();
  if (devName && name.toLowerCase().startsWith(devName.toLowerCase())) {
    const rest = name.slice(devName.length).trim();
    // "Floor Right Light" → "Light" says less than the device name.
    name = rest && !/^(light|lamp|bulb|switch|plug|outlet|fan|speaker|media player)$/i.test(rest) ? rest : devName;
  }
  // "kitchen robot - L10s Ultra": drop a trailing model after " - ".
  name = name.replace(/\s+-\s+[\w ]*\d[\w ]*$/, "").replace(/\s+-\s+(cast|airplay|dlna)$/i, "");
  const area = areaId ? hass.areas?.[areaId]?.name : undefined;
  if (area && name.toLowerCase().startsWith(area.toLowerCase())) {
    const rest = name.slice(area.length).replace(/^\s*[-:–]?\s*/, "");
    // "Living Room Lights" → "Lights" or "Living Room 2" → "2" says nothing: keep it whole.
    if (rest && !/^(lights?|lamps?|bulbs?|\d+)$/i.test(rest)) name = rest;
  }
  // "Nightstand Light Left" → "Nightstand Left".
  if (id.startsWith("light.")) name = name.replace(/^(\S.*?)\s+light\s+(left|right|\d+)$/i, "$1 $2");
  // "Side garage door" → "Side garage".
  if (id.startsWith("cover.")) name = name.replace(/^(.+\S)\s+door$/i, "$1");
  // "kitchen-evening" → "Kitchen evening".
  if (!name.includes(" ") && /[-_]/.test(name)) name = name.replace(/[-_]+/g, " ");
  return name.charAt(0).toUpperCase() + name.slice(1);
}

const AREA_ICONS: [RegExp, string][] = [
  [/living|lounge|family|den\b/i, "mdi:sofa-outline"],
  [/kitchen/i, "mdi:fridge-outline"],
  [/bed|nursery|guest/i, "mdi:bed-outline"],
  [/office|study|desk/i, "mdi:desk"],
  [/bath|toilet|powder|shower/i, "mdi:shower"],
  [/entry|hall|foyer|mudroom/i, "mdi:door"],
  [/porch|front/i, "mdi:home-outline"],
  [/garage/i, "mdi:garage-variant"],
  [/up|stairs/i, "mdi:stairs"],
  [/base|cellar/i, "mdi:home-floor-b"],
  [/outside|outdoor|yard|garden/i, "mdi:pine-tree"],
  [/patio|deck|terrace|balcony/i, "mdi:flower-outline"],
  [/pantry|storage|closet/i, "mdi:archive-outline"],
  [/laundry|utility/i, "mdi:washing-machine"],
  [/dining/i, "mdi:silverware-fork-knife"],
  [/lab|server|network/i, "mdi:server"],
  [/gym|fitness/i, "mdi:dumbbell"],
  [/attic/i, "mdi:home-roof"],
];

/** An area's own icon, else one guessed from its name. */
export function areaIcon(hass: HomeAssistant, areaId: string | undefined, fallback = "mdi:sofa-outline"): string {
  const a = areaId ? hass.areas?.[areaId] : undefined;
  if (a?.icon) return a.icon;
  return AREA_ICONS.find(([re]) => re.test(a?.name ?? areaId ?? ""))?.[1] ?? fallback;
}

/** Entities of devices that a printer card already covers (fans, lights, switches). */
export function printerDeviceEntities(hass: HomeAssistant): Set<string> {
  const devices = new Set(
    Object.keys(hass.states)
      .filter((id) => id.endsWith("_print_progress"))
      .map((id) => hass.entities?.[id]?.device_id)
      .filter(Boolean),
  );
  return new Set(Object.values(hass.entities ?? {}).filter((e) => e.device_id && devices.has(e.device_id)).map((e) => e.entity_id));
}

/** Entities that share a device with an entity matching `on` (say, a vacuum's map camera). */
export function onDeviceOf(hass: HomeAssistant, ids: string[], on: (id: string) => boolean): Set<string> {
  const dev = (id: string) => hass.entities?.[id]?.device_id;
  const devices = new Set(Object.keys(hass.states).filter(on).map(dev).filter(Boolean));
  return new Set(ids.filter((id) => devices.has(dev(id))));
}

const SCENE_ICONS: [RegExp, string][] = [
  [/\boff\b/i, "mdi:power"],
  [/night|sleep|bedtime/i, "mdi:weather-night"],
  [/very dim/i, "mdi:brightness-4"],
  [/dim|low/i, "mdi:brightness-6"],
  [/cozy|warm|relax|chill/i, "mdi:fireplace"],
  [/all on|bright|full|default/i, "mdi:brightness-7"],
  [/movie|tv|cinema|film/i, "mdi:movie-open-outline"],
  [/read|focus|work/i, "mdi:book-open-variant"],
  [/morning|wake|sunrise/i, "mdi:weather-sunset-up"],
  [/party|disco|color/i, "mdi:party-popper"],
  [/dinner|dining|meal/i, "mdi:silverware-fork-knife"],
  [/red/i, "mdi:lightbulb-night-outline"],
];

/** An icon for a scene guessed from its name ("Night red" → weather-night). */
export function sceneIcon(name: string): string | undefined {
  return SCENE_ICONS.find(([re]) => re.test(name))?.[1];
}

const NOT_ROOM_TEMP = /cpu|processor|chamber|nozzle|\bbed\b|battery|core|gpu|water|heatsink|board|soc\b|chip/i;

/**
 * Temperature sensors that read the room: in the home's unit, a plausible
 * indoor or outdoor range, and not a CPU, printer bed or battery.
 */
export function roomTemperatures(hass: HomeAssistant, ids: string[]): string[] {
  const unit = hass.config?.unit_system?.temperature ?? "°F";
  const [lo, hi] = unit === "°C" ? [-30, 45] : [-20, 115];
  const printer = printerDeviceEntities(hass);
  return ids.filter((id) => {
    const s = hass.states[id];
    if (domain(id) !== "sensor" || deviceClass(s) !== "temperature" || printer.has(id)) return false;
    const v = numeric(s);
    if (v === undefined || v < lo || v > hi) return false;
    const u = s.attributes.unit_of_measurement;
    if (u && u !== unit) return false;
    return !NOT_ROOM_TEMP.test(`${s.attributes.friendly_name ?? ""} ${id}`);
  });
}

/**
 * The bulbs a room counts: lights that aren't groups, plus groups whose members
 * aren't listed themselves.
 */
export function countedLights(hass: HomeAssistant, lights: string[]): string[] {
  const set = new Set(lights);
  return lights.filter((id) => {
    const m = hass.states[id]?.attributes.entity_id;
    const members = Array.isArray(m) ? m.filter((x: string) => x !== id) : [];
    return !members.length || !members.some((x: string) => set.has(x));
  });
}

/**
 * A room's light tiles: WLED segments and a WLED device's extra lights repeat
 * its main light, so only the main light stays.
 */
export function roomLights(hass: HomeAssistant, lights: string[]): string[] {
  const segment = (id: string) => /\bsegment\s*\d+$/i.test(hass.states[id]?.attributes.friendly_name ?? "") || /_segment_\d+$/.test(id);
  const wledMain = new Map<string, string>();
  for (const id of lights) {
    const e = hass.entities?.[id];
    if (e?.platform !== "wled" || !e.device_id || segment(id)) continue;
    const cur = wledMain.get(e.device_id);
    if (!cur || id.length < cur.length) wledMain.set(e.device_id, id);
  }
  return lights.filter((id) => {
    if (segment(id)) return false;
    const e = hass.entities?.[id];
    return e?.platform !== "wled" || !e.device_id || wledMain.get(e.device_id) === id;
  });
}

/** Sort by name, with numbers in order ("Zone 2" before "Zone 10"). */
export const naturalCompare = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/**
 * Light groups stand in for their members. A group of groups ("all bedroom
 * lights") is left out instead, so the smaller groups each count once.
 */
export function withoutGroupMembers(hass: HomeAssistant, lights: string[]): string[] {
  const membersOf = (id: string): string[] => {
    const m = hass.states[id]?.attributes.entity_id;
    return Array.isArray(m) ? m.filter((x: string) => x !== id) : [];
  };
  const groups = new Set(lights.filter((id) => membersOf(id).length));
  const outer = new Set([...groups].filter((g) => membersOf(g).some((x) => groups.has(x))));
  const members = new Set<string>();
  for (const g of groups) if (!outer.has(g)) for (const x of membersOf(g)) members.add(x);
  return lights.filter((id) => !outer.has(id) && !members.has(id));
}

// Accent "r,g,b" by room type, else from a palette by a hash of the area id.
const ROOM_ACCENTS: [RegExp, string][] = [
  [/living|lounge|family|den\b/i, "255,181,71"],
  [/kitchen|dining/i, "255,122,89"],
  [/bed|nursery|guest/i, "167,139,250"],
  [/office|study|desk/i, "56,189,248"],
  [/entry|hall|foyer|mudroom/i, "244,114,182"],
  [/porch|front/i, "250,204,21"],
  [/up|stairs/i, "74,222,128"],
  [/garage|base|cellar|storage|pantry/i, "148,163,184"],
  [/outside|outdoor|yard|garden|patio|deck/i, "45,212,191"],
];
const PALETTE = ["255,181,71", "255,122,89", "167,139,250", "56,189,248", "244,114,182", "250,204,21", "74,222,128", "45,212,191"];

/** A scene's room: its own area, else the area its name starts with ("Kitchen evening"). */
export function sceneArea(hass: HomeAssistant, entityId: string): string | undefined {
  const own = entityArea(hass, entityId);
  if (own) return own;
  const text = `${hass.states[entityId]?.attributes.friendly_name ?? ""}|${entityId.split(".")[1]}`.toLowerCase().replace(/[_-]/g, " ");
  const hits = Object.values(hass.areas ?? {}).filter((a) => text.startsWith(a.name.toLowerCase()) || text.includes(`|${a.name.toLowerCase()}`));
  return hits.sort((a, b) => b.name.length - a.name.length)[0]?.area_id;
}

export function areaAccent(hass: HomeAssistant, areaId: string | undefined): string {
  if (!areaId) return PALETTE[3];
  const name = `${hass.areas?.[areaId]?.name ?? ""} ${areaId}`;
  const hit = ROOM_ACCENTS.find(([re]) => re.test(name));
  if (hit) return hit[1];
  let h = 0;
  for (const ch of areaId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length];
}
