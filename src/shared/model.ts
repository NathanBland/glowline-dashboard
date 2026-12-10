// Pure data logic shared by cards and the strategy. No DOM, so it is unit-tested.
import {
  areaEntities,
  deviceClass,
  domain,
  numeric,
  visibleEntities,
  type HassEntity,
  type HomeAssistant,
} from "./ha";
import { averageRgb, brightnessFraction, lightRgb, type RGB } from "./styles";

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
}

const OCCUPANCY_CLASSES = ["occupancy", "motion", "presence"];
const ALERT_CLASSES = ["door", "garage_door", "window", "opening", "moisture", "smoke", "gas", "carbon_monoxide"];

export interface RoomOverrides {
  lights?: string[];
  temperature_entity?: string;
  humidity_entity?: string;
  occupancy?: string[];
  media?: string[];
  alerts?: string[];
  hidden_entities?: string[];
}

/** Find the entities a room tile shows: overrides first, otherwise the area registry. */
export function roomEntities(hass: HomeAssistant, areaId: string | undefined, o: RoomOverrides = {}) {
  const ids = areaId ? areaEntities(hass, areaId, o.hidden_entities) : [];
  const of = (d: string) => ids.filter((id) => domain(id) === d);
  const sensorOf = (cls: string) =>
    of("sensor").find((id) => deviceClass(hass.states[id]) === cls && numeric(hass.states[id]) !== undefined);
  const climate = of("climate")[0];
  return {
    lights: o.lights ?? of("light"),
    temperature: o.temperature_entity ?? sensorOf("temperature") ?? climate,
    humidity: o.humidity_entity ?? sensorOf("humidity"),
    occupancy:
      o.occupancy ?? of("binary_sensor").filter((id) => OCCUPANCY_CLASSES.includes(deviceClass(hass.states[id]) ?? "")),
    media: o.media ?? of("media_player"),
    alerts: o.alerts ?? of("binary_sensor").filter((id) => ALERT_CLASSES.includes(deviceClass(hass.states[id]) ?? "")),
  };
}

export function roomSummary(hass: HomeAssistant, areaId: string | undefined, o: RoomOverrides = {}): RoomSummary {
  const e = roomEntities(hass, areaId, o);
  const on = e.lights.filter((id) => hass.states[id]?.state === "on");
  const f = on.length
    ? on.reduce((t, id) => t + brightnessFraction(hass.states[id].attributes.brightness), 0) / on.length
    : 0;
  return {
    lights: e.lights,
    on,
    rgb: averageRgb(on.map((id) => lightRgb(hass.states[id]))),
    f,
    temperature: e.temperature,
    humidity: e.humidity,
    occupancy: e.occupancy,
    occupied: e.occupancy.some((id) => hass.states[id]?.state === "on"),
    media: e.media,
    playing: e.media.some((id) => hass.states[id]?.state === "playing"),
    alerts: e.alerts.filter((id) => hass.states[id]?.state === "on"),
  };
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

const TWELVE_HOURS = 12 * 3600e3;

const sceneTime = (s?: HassEntity): number => {
  const t = s ? Date.parse(s.state) : NaN;
  return Number.isNaN(t) ? 0 : t;
};

/**
 * A scene is active when it is the most recently activated scene in its group
 * and that activation is within the last 12 hours. A scene's state is the
 * timestamp of its last activation.
 */
export function sceneActive(hass: HomeAssistant, entityId: string, group: string[], now = Date.now()): boolean {
  const mine = sceneTime(hass.states[entityId]);
  if (!mine || now - mine >= TWELVE_HOURS) return false;
  return group.every((id) => id === entityId || sceneTime(hass.states[id]) <= mine);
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

export const OPEN_STATES = ["unlocked", "open", "opening", "on", "jammed", "unlocking"];
