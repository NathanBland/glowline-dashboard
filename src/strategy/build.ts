// Build the Glowline dashboard from the area registry. Pure functions, unit-tested.
import { areaEntities, deviceClass, domain, entityArea, numeric, visibleEntities, type HomeAssistant, type LovelaceCardConfig } from "../shared/ha";
import { garageDoors, onDeviceOf, primaryClimate, printerDeviceEntities, roomPlayers } from "../shared/model";

export interface GlowlineStrategyConfig {
  type: string;
  /** Areas to show, in order. Default: every area, by floor then name. */
  areas?: string[];
  hidden_areas?: string[];
  /** Scenes, lights or other entities for the Favorites block. */
  favorites?: string[];
  /** TeamTracker sensors. Default: every TeamTracker sensor found. */
  teams?: string[];
  hidden_entities?: string[];
  weather_entity?: string;
  /** Sensors that report network latency in ms (status chip and Around the house). */
  latency_entities?: string[];
  /** Set false to leave out the game day section. */
  game_day?: boolean;
}

type Card = LovelaceCardConfig;
type Series = Record<string, unknown> & { entity: string };
interface Section {
  type: "grid";
  column_span?: number;
  cards: Card[];
}
export interface View {
  title: string;
  path: string;
  icon?: string;
  type: "sections";
  max_columns: number;
  dense_section_placement: boolean;
  top_margin: boolean;
  subview?: boolean;
  sections: Section[];
}

// In a section that spans N columns a card gets 12×N grid columns, so full
// width must be "full" and half of a span-2 section is 12.
const FULL = { grid_options: { columns: "full" } };

const heading = (heading: string, icon?: string): Card => ({ type: "heading", heading, icon, heading_style: "title" });

const graphCard = (name: string, entities: (string | Series)[], hours = 24): Card => ({
  type: "custom:glowline-graph-card",
  name,
  hours_to_show: hours,
  entities,
  ...FULL,
});

// A sensor's area name ("Kitchen"), or its own name when it has no area.
function areaName(hass: HomeAssistant, entity: string): string | undefined {
  const entry = hass.entities?.[entity];
  const area = entry?.area_id ?? (entry?.device_id ? hass.devices?.[entry.device_id]?.area_id : undefined);
  return area ? hass.areas?.[area]?.name : undefined;
}

// Two tracked teams playing each other show one card.
export function uniqueGames(hass: HomeAssistant, teams: string[]): string[] {
  const seen = new Set<string>();
  return teams.filter((id) => {
    const a = hass.states[id]?.attributes ?? {};
    if (!a.opponent_abbr || !a.date) return true;
    const key = `${a.league}|${[a.team_abbr, a.opponent_abbr].sort().join("-")}|${a.date}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const HVAC_ORDER = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"];

// A native tile with the controls that fit its domain. Locks and covers come in
// pairs (half width); everything else is full width.
function tile(hass: HomeAssistant, entity: string): Card {
  const d = domain(entity);
  const half = ["lock", "cover", "switch", "input_boolean"].includes(d);
  const features: Card[] =
    d === "lock"
      ? [{ type: "lock-commands" }]
      : d === "cover"
        ? [{ type: "cover-open-close" }]
        : d === "vacuum"
          ? [{ type: "vacuum-commands", commands: ["start_pause", "stop", "return_home"] }]
          : d === "fan" && hass.states[entity]?.attributes.percentage !== undefined
            ? [{ type: "fan-speed" }]
            : d === "climate"
              ? [{ type: "target-temperature" }]
              : [];
  return { type: "tile", entity, ...(features.length ? { features, features_position: "bottom", vertical: false } : {}), grid_options: { columns: half ? 6 : "full" } };
}

function thermostat(hass: HomeAssistant, entity: string): Card {
  const modes = (hass.states[entity]?.attributes.hvac_modes as string[] | undefined) ?? [];
  const hvac_modes = HVAC_ORDER.filter((m) => modes.includes(m));
  return {
    type: "thermostat",
    entity,
    ...(hvac_modes.length > 1 ? { features: [{ type: "climate-hvac-modes", hvac_modes }] } : {}),
    ...FULL,
  };
}

export function orderedAreas(hass: HomeAssistant, config: GlowlineStrategyConfig): string[] {
  const hidden = config.hidden_areas ?? [];
  if (config.areas?.length) return config.areas.filter((a) => hass.areas?.[a] && !hidden.includes(a));
  const level = (a: string) => {
    const floor = hass.areas[a].floor_id;
    return floor ? (hass.floors?.[floor]?.level ?? 0) : 999;
  };
  return Object.keys(hass.areas ?? {})
    .filter((a) => !hidden.includes(a))
    .sort((a, b) => level(a) - level(b) || hass.areas[a].name.localeCompare(hass.areas[b].name));
}

export function findTeams(hass: HomeAssistant, config: GlowlineStrategyConfig): string[] {
  if (config.teams) return config.teams;
  const hidden = config.hidden_entities ?? [];
  return visibleEntities(hass, hidden).filter((id) => {
    if (domain(id) !== "sensor") return false;
    const entry = hass.entities?.[id];
    const a = hass.states[id].attributes;
    return entry?.platform === "teamtracker" || (a.team_abbr !== undefined && a.league !== undefined && a.sport !== undefined);
  });
}

const sensorsOf = (hass: HomeAssistant, ids: string[], cls: string) =>
  ids.filter((id) => domain(id) === "sensor" && deviceClass(hass.states[id]) === cls && numeric(hass.states[id]) !== undefined);

function favoriteCards(hass: HomeAssistant, ids: string[]): Card[] {
  const scenes = ids.filter((id) => ["scene", "script"].includes(domain(id)));
  const lights = ids.filter((id) => domain(id) === "light");
  const other = ids.filter((id) => !scenes.includes(id) && !lights.includes(id) && hass.states[id]);
  const cards: Card[] = [];
  if (scenes.length)
    cards.push({
      type: "custom:glowline-grid-card",
      min_width: 150,
      cards: scenes.map((entity) => ({ type: "custom:glowline-scene-card", entity, group: scenes.filter((s) => domain(s) === "scene") })),
      ...FULL,
    });
  if (lights.length)
    cards.push({
      type: "custom:glowline-grid-card",
      min_width: 160,
      cards: lights.map((entity) => ({ type: "custom:glowline-light-card", entity })),
      ...FULL,
    });
  for (const entity of other) cards.push(tile(hass, entity));
  return cards;
}

function climateCards(hass: HomeAssistant, ids: string[], graph?: Card): Card[] {
  // Printer fans belong on the printer card; unavailable devices add noise.
  const printer = printerDeviceEntities(hass);
  const usable = ids.filter((id) => !printer.has(id) && hass.states[id]?.state !== "unavailable");
  const climates = usable.filter((id) => domain(id) === "climate");
  // A heater or fan switch on a device that already has a climate or fan entity repeats it.
  const covered = onDeviceOf(hass, usable, (id) => ["climate", "fan"].includes(domain(id)));
  const fans = usable.filter((id) => domain(id) === "fan" || (domain(id) === "switch" && /heater|fan/i.test(id) && !covered.has(id)));
  const cards: Card[] = [];
  // The main thermostat gets the full dial; others (space heaters) are tiles.
  const main = primaryClimate(hass, climates);
  if (main) cards.push(thermostat(hass, main));
  for (const entity of climates) if (entity !== main) cards.push(tile(hass, entity));
  for (const entity of fans) cards.push(tile(hass, entity));
  if (graph) cards.push(graph);
  return cards;
}

export function buildHomeView(hass: HomeAssistant, config: GlowlineStrategyConfig): View {
  const hidden = config.hidden_entities ?? [];
  const all = visibleEntities(hass, hidden).filter((id) => hass.states[id].state !== "unavailable");
  const areas = orderedAreas(hass, config);
  const sections: Section[] = [];

  // 1. Hero and status chips.
  const chips: Card = { type: "custom:glowline-chips-card", hidden_entities: hidden.length ? hidden : undefined, ...FULL };
  if (config.latency_entities?.length) {
    chips.chips = [
      ...["people", "lock", "garage", "lights", "climate", "media", "vacuum", "printer"].map((type) => ({ type })),
      ...config.latency_entities.map((entity) => ({ type: "latency", entity })),
    ];
  }
  sections.push({
    type: "grid",
    column_span: 4,
    cards: [
      { type: "custom:glowline-hero-card", weather_entity: config.weather_entity, hidden_entities: hidden.length ? hidden : undefined, ...FULL },
      chips,
    ],
  });

  // 2. Rooms, with favorites under them.
  const rooms: Card[] = [];
  if (areas.length) {
    rooms.push(heading("Rooms", "mdi:floor-plan"));
    rooms.push({
      type: "custom:glowline-grid-card",
      min_width: 160,
      cards: areas.map((area) => ({ type: "custom:glowline-room-card", area, navigation_path: area, hidden_entities: hidden.length ? hidden : undefined })),
      ...FULL,
    });
  }
  const favs = (config.favorites ?? []).filter((id) => hass.states[id]);
  if (favs.length) rooms.push(heading("Favorites", "mdi:star-outline"), ...favoriteCards(hass, favs));
  if (rooms.length) sections.push({ type: "grid", column_span: 2, cards: rooms });

  // 3. Game day.
  const teams = config.game_day === false ? [] : findTeams(hass, config);
  if (teams.length)
    sections.push({
      type: "grid",
      column_span: 4,
      cards: [
        heading("Game day", "mdi:trophy-outline"),
        { type: "custom:glowline-grid-card", min_width: 250, fit: true, cards: uniqueGames(hass, teams).map((entity) => ({ type: "custom:glowline-game-card", entity })), ...FULL },
      ],
    });

  // 4. Climate. One column; dense placement fills it in beside Rooms on wide
  // screens, while phones show it after Game day.
  // One temperature line per room, in room order.
  const allTemps = sensorsOf(hass, all, "temperature");
  const temps: Series[] = areas
    .map((area) => allTemps.find((id) => entityArea(hass, id) === area))
    .filter((id): id is string => !!id)
    .slice(0, 5)
    .map((entity) => ({ entity, name: areaName(hass, entity) }));
  if (temps.length && config.weather_entity && hass.states[config.weather_entity])
    temps.push({ entity: config.weather_entity, attribute: "temperature", name: "Outside" });
  const climate = climateCards(hass, all, temps.length ? graphCard("Temperatures · 24 h", temps) : undefined);
  if (climate.length) sections.push({ type: "grid", column_span: 1, cards: [heading("Climate", "mdi:thermostat"), ...climate] });

  // 5. Security.
  const garages = garageDoors(hass, hidden);
  // A vacuum's map camera and a garage opener's remote lock aren't security.
  const mapCams = onDeviceOf(hass, all, (id) => domain(id) === "vacuum");
  const remoteLocks = onDeviceOf(hass, all, (id) => garages.includes(id));
  const cams = all.filter((id) => domain(id) === "camera" && !mapCams.has(id));
  const locks = all.filter((id) => domain(id) === "lock" && !remoteLocks.has(id));
  const security: Card[] = [
    ...cams.slice(0, 2).map((entity) => ({ type: "picture-entity", entity, camera_view: "auto", show_state: false, ...FULL })),
    ...[...locks, ...garages].map((entity) => tile(hass, entity)),
  ];
  if (security.length) sections.push({ type: "grid", column_span: 1, cards: [heading("Security", "mdi:shield-home-outline"), ...security] });

  // 6. Now playing.
  const players = roomPlayers(hass, all).slice(0, 3);
  if (players.length)
    sections.push({
      type: "grid",
      column_span: 1,
      cards: [heading("Now playing", "mdi:play-circle-outline"), ...players.map((entity) => ({ type: "media-control", entity, ...FULL }))],
    });

  // 7. Around the house.
  const vacuums = all.filter((id) => domain(id) === "vacuum");
  const printers = all.filter((id) => id.endsWith("_print_progress"));
  const around: Card[] = [
    ...vacuums.map((entity) => tile(hass, entity)),
    ...printers.map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...FULL })),
    ...(config.latency_entities?.length ? [graphCard("Network · 6 h", config.latency_entities.slice(0, 4), 6)] : []),
  ];
  if (around.length) sections.push({ type: "grid", column_span: 1, cards: [heading("Around the house", "mdi:home-variant-outline"), ...around] });

  return {
    title: "Home",
    path: "home",
    icon: "mdi:home",
    type: "sections",
    max_columns: 4,
    dense_section_placement: true,
    top_margin: false,
    sections,
  };
}

const OTHER_DOMAINS = ["switch", "cover", "lock", "fan", "remote", "vacuum", "input_boolean", "humidifier", "button", "select"];

export function buildAreaView(hass: HomeAssistant, config: GlowlineStrategyConfig, areaId: string): View {
  const hidden = config.hidden_entities ?? [];
  const ids = areaEntities(hass, areaId, hidden);
  const area = hass.areas[areaId];
  const of = (d: string) => ids.filter((id) => domain(id) === d);
  const sections: Section[] = [];

  // Top: room chips (Home first), the banner, and the room's scenes in one row.
  const scenes = of("scene");
  sections.push({
    type: "grid",
    column_span: 3,
    cards: [
      {
        type: "custom:glowline-chips-card",
        chips: [{ type: "area", name: "Home", icon: "mdi:home-variant", path: "home" }, ...orderedAreas(hass, config).map((a) => ({ type: "area", area: a, path: a }))],
        ...FULL,
      },
      { type: "custom:glowline-room-card", area: areaId, variant: "banner", hidden_entities: hidden.length ? hidden : undefined, ...FULL },
      ...(scenes.length
        ? [{ type: "custom:glowline-grid-card", min_width: 140, cards: scenes.map((entity) => ({ type: "custom:glowline-scene-card", entity, group: scenes })), ...FULL }]
        : []),
    ],
  });

  const lights = of("light");
  if (lights.length)
    sections.push({
      type: "grid",
      column_span: 2,
      cards: [
        heading("Lights", "mdi:lightbulb-group-outline"),
        { type: "custom:glowline-grid-card", min_width: 160, cards: lights.map((entity) => ({ type: "custom:glowline-light-card", entity })), ...FULL },
      ],
    });

  const t = sensorsOf(hass, ids, "temperature")[0];
  const h = sensorsOf(hass, ids, "humidity")[0];
  const series: Series[] = [
    ...(t ? [{ entity: t, name: "Temperature" }] : []),
    ...(h ? [{ entity: h, name: "Humidity", ...(t ? { y_axis: "secondary" } : {}) }] : []),
  ];
  const climate = climateCards(hass, ids, series.length ? graphCard("Climate · 24 h", series) : undefined);
  if (climate.length) sections.push({ type: "grid", column_span: 1, cards: climate });

  const media = roomPlayers(hass, of("media_player")).slice(0, 4).map((entity) => ({ type: "media-control", entity, ...FULL }));
  const devices: Card[] = [
    ...of("camera").map((entity) => ({ type: "picture-entity", entity, camera_view: "auto", show_state: false, ...FULL })),
    ...ids.filter((id) => OTHER_DOMAINS.includes(domain(id)) && domain(id) !== "fan").map((entity) => tile(hass, entity)),
    ...ids
      .filter((id) => id.endsWith("_print_progress"))
      .map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...FULL })),
  ];
  const side: Card[] = [
    ...(media.length ? [heading("Media", "mdi:speaker"), ...media] : []),
    ...(devices.length ? [heading("Devices", "mdi:devices"), ...devices] : []),
  ];
  if (side.length) sections.push({ type: "grid", column_span: 1, cards: side });

  return {
    title: area.name,
    path: areaId,
    icon: area.icon ?? undefined,
    type: "sections",
    max_columns: 3,
    dense_section_placement: true,
    top_margin: false,
    subview: true,
    sections,
  };
}

export function buildDashboard(hass: HomeAssistant, config: GlowlineStrategyConfig): { views: View[] } {
  return {
    views: [buildHomeView(hass, config), ...orderedAreas(hass, config).map((a) => buildAreaView(hass, config, a))],
  };
}
