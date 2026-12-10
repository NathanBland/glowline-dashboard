// Build the Glowline dashboard from the area registry. Pure functions, unit-tested.
import { areaEntities, deviceClass, domain, numeric, visibleEntities, type HomeAssistant, type LovelaceCardConfig } from "../shared/ha";
import { garageDoors } from "../shared/model";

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
  for (const entity of other) cards.push({ type: "tile", entity, grid_options: { columns: 12 } });
  return cards;
}

function climateCards(ids: string[], title: string, hoursSensors: string[]): Card[] {
  const climates = ids.filter((id) => domain(id) === "climate");
  const fans = ids.filter((id) => domain(id) === "fan" || (domain(id) === "switch" && /heater|fan/i.test(id)));
  const cards: Card[] = [];
  for (const entity of climates) cards.push({ type: "thermostat", entity, ...FULL });
  for (const entity of fans) cards.push({ type: "tile", entity, grid_options: { columns: 12 } });
  if (hoursSensors.length)
    cards.push({ type: "history-graph", title, hours_to_show: 24, entities: hoursSensors.slice(0, 6), ...FULL });
  return cards;
}

export function buildHomeView(hass: HomeAssistant, config: GlowlineStrategyConfig): View {
  const hidden = config.hidden_entities ?? [];
  const all = visibleEntities(hass, hidden);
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

  // 3. Climate.
  const climate = climateCards(all, "Temperature, last 24 hours", sensorsOf(hass, all, "temperature"));
  if (climate.length) sections.push({ type: "grid", column_span: 2, cards: [heading("Climate", "mdi:thermostat"), ...climate] });

  // 4. Game day.
  const teams = config.game_day === false ? [] : findTeams(hass, config);
  if (teams.length)
    sections.push({
      type: "grid",
      column_span: 4,
      cards: [
        heading("Game day", "mdi:trophy-outline"),
        { type: "custom:glowline-grid-card", min_width: 250, fit: true, cards: teams.map((entity) => ({ type: "custom:glowline-game-card", entity })), ...FULL },
      ],
    });

  // 5. Security.
  const cams = all.filter((id) => domain(id) === "camera");
  const locks = all.filter((id) => domain(id) === "lock");
  const garages = garageDoors(hass, hidden);
  const security: Card[] = [
    ...cams.slice(0, 2).map((entity) => ({ type: "picture-entity", entity, camera_view: "auto", show_state: false, ...FULL })),
    ...[...locks, ...garages].map((entity) => ({ type: "tile", entity, grid_options: { columns: 12 } })),
  ];
  if (security.length) sections.push({ type: "grid", column_span: 2, cards: [heading("Security", "mdi:shield-home-outline"), ...security] });

  // 6. Now playing.
  const players = all.filter((id) => domain(id) === "media_player").slice(0, 4);
  if (players.length)
    sections.push({
      type: "grid",
      column_span: 2,
      cards: [heading("Now playing", "mdi:play-circle-outline"), ...players.map((entity) => ({ type: "media-control", entity, ...FULL }))],
    });

  // 7. Around the house.
  const vacuums = all.filter((id) => domain(id) === "vacuum");
  const printers = all.filter((id) => id.endsWith("_print_progress"));
  const around: Card[] = [
    ...vacuums.map((entity) => ({ type: "tile", entity, grid_options: { columns: 12 } })),
    ...printers.map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...FULL })),
    ...(config.latency_entities ?? []).map((entity) => ({ type: "tile", entity, grid_options: { columns: 12 } })),
  ];
  if (around.length) sections.push({ type: "grid", column_span: 2, cards: [heading("Around the house", "mdi:home-variant-outline"), ...around] });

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

  sections.push({
    type: "grid",
    column_span: 4,
    cards: [
      { type: "custom:glowline-chips-card", chips: orderedAreas(hass, config).map((a) => ({ type: "area", area: a, path: a })), ...FULL },
      { type: "custom:glowline-room-card", area: areaId, variant: "banner", hidden_entities: hidden.length ? hidden : undefined, ...FULL },
    ],
  });

  const scenes = of("scene");
  const lights = of("light");
  const lighting: Card[] = [];
  if (scenes.length)
    lighting.push(heading("Scenes", "mdi:palette-outline"), {
      type: "custom:glowline-grid-card",
      min_width: 150,
      cards: scenes.map((entity) => ({ type: "custom:glowline-scene-card", entity, group: scenes })),
      ...FULL,
    });
  if (lights.length)
    lighting.push(heading("Lights", "mdi:lightbulb-group-outline"), {
      type: "custom:glowline-grid-card",
      min_width: 160,
      cards: lights.map((entity) => ({ type: "custom:glowline-light-card", entity })),
      ...FULL,
    });
  if (lighting.length) sections.push({ type: "grid", column_span: 2, cards: lighting });

  const graph = [...sensorsOf(hass, ids, "temperature"), ...sensorsOf(hass, ids, "humidity")];
  const climate = climateCards(ids, "Last 24 hours", graph);
  if (climate.length) sections.push({ type: "grid", column_span: 2, cards: [heading("Climate", "mdi:thermostat"), ...climate] });

  const devices: Card[] = [
    ...of("camera").map((entity) => ({ type: "picture-entity", entity, camera_view: "auto", show_state: false, ...FULL })),
    ...of("media_player").map((entity) => ({ type: "media-control", entity, ...FULL })),
    ...ids
      .filter((id) => OTHER_DOMAINS.includes(domain(id)) && !(domain(id) === "fan"))
      .map((entity) => ({ type: "tile", entity, grid_options: { columns: 12 } })),
    ...ids
      .filter((id) => id.endsWith("_print_progress"))
      .map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...FULL })),
  ];
  if (devices.length) sections.push({ type: "grid", column_span: 2, cards: [heading("Devices", "mdi:devices"), ...devices] });

  return {
    title: area.name,
    path: areaId,
    icon: area.icon ?? undefined,
    type: "sections",
    max_columns: 4,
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
