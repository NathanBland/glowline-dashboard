// Build the Glowline dashboard from the area registry. Pure functions, unit-tested.
import { areaEntities, deviceClass, domain, entityArea, numeric, visibleEntities, type HomeAssistant, type LovelaceCardConfig } from "../shared/ha";
import { doorLocks, garageDoors, onDeviceOf, primaryClimate, printerDeviceEntities, roomPlayers, roomTemperatures, sceneIcon, shortName } from "../shared/model";

/** An entity, or an entity with its own label and icon. */
export type EntityItem = string | { entity: string; name?: string; icon?: string };

export interface RoomConfig {
  /** Scenes and scripts for the room's row, in order. Default: the room's scenes. */
  scenes?: EntityItem[];
  /** Accent "r,g,b". Default: picked from the room's name. */
  accent?: string;
}

const item = (x: EntityItem) => (typeof x === "string" ? { entity: x } : x);

export interface GlowlineStrategyConfig {
  type: string;
  /** Areas to show, in order. Default: every area, by floor then name. */
  areas?: string[];
  hidden_areas?: string[];
  /** Scenes, lights or other entities for the Favorites block. */
  favorites?: EntityItem[];
  /** Per-room settings, by area id. */
  rooms?: Record<string, RoomConfig>;
  /** Cameras for Security, in order. Default: the first two found. */
  cameras?: string[];
  /** TeamTracker sensors. Default: every TeamTracker sensor found. */
  teams?: string[];
  hidden_entities?: string[];
  weather_entity?: string;
  /** Sensors that report network latency in ms (status chip and Around the house). */
  latency_entities?: EntityItem[];
  /** Media players for Now playing, in order. Default: the best few found. */
  media_players?: string[];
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

// Two sensors for one game (the same team twice, or two tracked teams playing
// each other) show one card: the one whose last-3 helper exists, else the first.
export function uniqueGames(hass: HomeAssistant, teams: string[]): string[] {
  const key = (id: string) => {
    const a = hass.states[id]?.attributes ?? {};
    if (a.event_id) return `event|${a.event_id}`;
    if (!a.opponent_abbr || !a.date) return `id|${id}`;
    return `${a.league}|${[a.team_abbr, a.opponent_abbr].sort().join("-")}|${a.date}`;
  };
  const hasLast3 = (id: string) => !!hass.states[`input_text.${id.split(".")[1]}_last_3`];
  const best = new Map<string, string>();
  for (const id of teams) {
    const k = key(id);
    const cur = best.get(k);
    if (!cur || (!hasLast3(cur) && hasLast3(id))) best.set(k, id);
  }
  const keep = new Set(best.values());
  return teams.filter((id) => keep.has(id));
}

// "Network · 6 h", or "Network & server · 6 h" when a CPU or memory sensor rides along.
function networkTitle(hass: HomeAssistant, items: EntityItem[]): string {
  const units = new Set(items.map(item).map((x) => hass.states[x.entity]?.attributes.unit_of_measurement));
  return units.size > 1 ? "Network & server · 6 h" : "Network · 6 h";
}

const mediaCard = (entity: string): Card => ({ type: "custom:glowline-media-card", entity, ...FULL });

// "Bambu Lab P1S" reads better than the serial-number device name.
function printerName(hass: HomeAssistant, progress: string): { name?: string } {
  const e = hass.entities?.[progress];
  const d = e?.device_id ? hass.devices?.[e.device_id] : undefined;
  return d?.model ? { name: [d.manufacturer, d.model].filter(Boolean).join(" ") } : {};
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
  // Leave out areas with nothing to show (a storage area, a room with no devices yet).
  const showable = (a: string) =>
    areaEntities(hass, a, config.hidden_entities).some((id) =>
      ["light", "switch", "media_player", "climate", "fan", "cover", "lock", "camera", "vacuum"].includes(domain(id)) ||
      (domain(id) === "sensor" && ["temperature", "humidity"].includes(deviceClass(hass.states[id]) ?? "")),
    );
  return Object.keys(hass.areas ?? {})
    .filter((a) => !hidden.includes(a) && showable(a))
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

// Scene and script buttons. The newest scene in the row is highlighted.
function sceneCards(hass: HomeAssistant, items: { entity: string; name?: string; icon?: string }[], areaId?: string): Card[] {
  const group = items.map((x) => x.entity).filter((id) => domain(id) === "scene");
  return items.map(({ entity, name, icon }) => {
    const label = name ?? shortName(hass, entity, areaId);
    const ic = icon ?? hass.states[entity].attributes.icon ?? sceneIcon(label);
    return { type: "custom:glowline-scene-card", entity, name: label, ...(ic ? { icon: ic } : {}), group };
  });
}

function favoriteCards(hass: HomeAssistant, items: { entity: string; name?: string; icon?: string }[]): Card[] {
  const scenes = items.filter((x) => ["scene", "script"].includes(domain(x.entity)));
  const lights = items.filter((x) => domain(x.entity) === "light");
  const other = items.filter((x) => !scenes.includes(x) && !lights.includes(x));
  const cards: Card[] = [];
  if (scenes.length) cards.push({ type: "custom:glowline-grid-card", min_width: 150, cards: sceneCards(hass, scenes), ...FULL });
  if (lights.length)
    cards.push({
      type: "custom:glowline-grid-card",
      min_width: 160,
      cards: lights.map(({ entity, name, icon }) => ({ type: "custom:glowline-light-card", entity, name: name ?? shortName(hass, entity), ...(icon ? { icon } : {}) })),
      ...FULL,
    });
  for (const x of other) cards.push({ ...tile(hass, x.entity), ...(x.name ? { name: x.name } : {}), ...(x.icon ? { icon: x.icon } : {}) });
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
  if (config.latency_entities?.length || config.media_players?.length) {
    chips.chips = [
      ...["people", "lock", "garage", "lights", "climate", "media", "vacuum", "printer"].map((type) =>
        type === "media" && config.media_players?.length ? { type, entities: config.media_players } : { type },
      ),
      ...(config.latency_entities ?? []).map(item).map(({ entity }) => ({ type: "latency", entity })),
    ];
  }
  sections.push({
    type: "grid",
    column_span: 4,
    cards: [
      { type: "custom:glowline-hero-card", weather_entity: config.weather_entity, media_players: config.media_players, hidden_entities: hidden.length ? hidden : undefined, ...FULL },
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
      cards: areas.map((area) => ({
        type: "custom:glowline-room-card",
        area,
        navigation_path: area,
        ...(config.rooms?.[area]?.accent ? { accent: config.rooms[area].accent } : {}),
        hidden_entities: hidden.length ? hidden : undefined,
      })),
      ...FULL,
    });
  }
  const favs = (config.favorites ?? []).map(item).filter((x) => hass.states[x.entity]);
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
  const allTemps = roomTemperatures(hass, all);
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
  const cams = config.cameras?.filter((id) => hass.states[id]) ?? all.filter((id) => domain(id) === "camera" && !mapCams.has(id));
  const locks = doorLocks(hass, hidden).filter((id) => all.includes(id));
  const security: Card[] = [
    ...cams.slice(0, 2).map((entity) => ({ type: "picture-entity", entity, camera_view: "auto", show_state: false, show_name: false, ...FULL })),
    ...[...locks, ...garages].map((entity) => tile(hass, entity)),
  ];
  if (security.length) sections.push({ type: "grid", column_span: 1, cards: [heading("Security", "mdi:shield-home-outline"), ...security] });

  // 6. Now playing.
  const players = config.media_players?.filter((id) => hass.states[id]) ?? roomPlayers(hass, all, "home").slice(0, 3);
  if (players.length)
    sections.push({
      type: "grid",
      column_span: 1,
      cards: [heading("Now playing", "mdi:play-circle-outline"), ...players.map((entity) => mediaCard(entity))],
    });

  // 7. Around the house.
  const vacuums = all.filter((id) => domain(id) === "vacuum");
  const printers = all.filter((id) => id.endsWith("_print_progress"));
  const around: Card[] = [
    ...vacuums.map((entity) => ({ ...tile(hass, entity), name: shortName(hass, entity) })),
    ...printers.map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...printerName(hass, progress_entity), ...FULL })),
    ...(config.latency_entities?.length
      ? [graphCard(networkTitle(hass, config.latency_entities), config.latency_entities.slice(0, 4).map(item), 6)]
      : []),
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

const OTHER_DOMAINS = ["switch", "cover", "lock", "fan", "vacuum", "input_boolean", "humidifier"];

export function buildAreaView(hass: HomeAssistant, config: GlowlineStrategyConfig, areaId: string): View {
  const hidden = config.hidden_entities ?? [];
  const printer = printerDeviceEntities(hass);
  const ids = areaEntities(hass, areaId, hidden).filter(
    (id) => !["unavailable", "unknown"].includes(hass.states[id].state) && (!printer.has(id) || id.endsWith("_print_progress")),
  );
  const area = hass.areas[areaId];
  const label = (entity: string) => shortName(hass, entity, areaId);
  const of = (d: string) => ids.filter((id) => domain(id) === d);
  const sections: Section[] = [];

  // Top: room chips (Home first), the banner, and the room's scenes in one row.
  const room = config.rooms?.[areaId] ?? {};
  const sceneItems = (room.scenes?.map(item) ?? of("scene").map((entity) => ({ entity }))).filter((x) => hass.states[x.entity]);
  sections.push({
    type: "grid",
    column_span: 3,
    cards: [
      {
        type: "custom:glowline-chips-card",
        chips: [{ type: "area", name: "Home", icon: "mdi:home-variant", path: "home" }, ...orderedAreas(hass, config).map((a) => ({ type: "area", area: a, path: a, ...(config.rooms?.[a]?.accent ? { accent: config.rooms[a].accent } : {}) }))],
        ...FULL,
      },
      { type: "custom:glowline-room-card", area: areaId, variant: "banner", ...(room.accent ? { accent: room.accent } : {}), hidden_entities: hidden.length ? hidden : undefined, ...FULL },
      ...(sceneItems.length ? [{ type: "custom:glowline-grid-card", min_width: 140, cards: sceneCards(hass, sceneItems, areaId), ...FULL }] : []),
    ],
  });

  const lights = of("light");
  if (lights.length)
    sections.push({
      type: "grid",
      column_span: 2,
      cards: [
        heading("Lights", "mdi:lightbulb-group-outline"),
        { type: "custom:glowline-grid-card", min_width: 160, cards: lights.map((entity) => ({ type: "custom:glowline-light-card", entity, name: label(entity) })), ...FULL },
      ],
    });

  const t = roomTemperatures(hass, ids)[0];
  const h = sensorsOf(hass, ids, "humidity")[0];
  const series: Series[] = [
    ...(t ? [{ entity: t, name: "Temperature", color: "#ff7a59" }] : []),
    ...(h ? [{ entity: h, name: "Humidity", color: "#38bdf8", ...(t ? { y_axis: "secondary" } : {}) }] : []),
  ];
  const climate = climateCards(hass, ids, series.length ? graphCard("Climate · 24 h", series) : undefined);
  if (climate.length) sections.push({ type: "grid", column_span: 1, cards: climate });

  const media = roomPlayers(hass, of("media_player"), "room").slice(0, 4).map((entity) => mediaCard(entity));
  // A space heater's timer, mute and power-key switches repeat the heater itself.
  const extras = onDeviceOf(hass, ids, (id) => ["climate", "fan", "media_player", "vacuum", "light", "camera"].includes(domain(id)));
  const devices: Card[] = [
    ...of("camera").map((entity) => ({ type: "picture-entity", entity, camera_view: "auto", show_state: false, show_name: false, ...FULL })),
    ...ids
      .filter((id) => OTHER_DOMAINS.includes(domain(id)) && domain(id) !== "fan" && !extras.has(id))
      .map((entity) => ({ ...tile(hass, entity), name: label(entity) })),
    ...ids
      .filter((id) => id.endsWith("_print_progress"))
      .map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...printerName(hass, progress_entity), ...FULL })),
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
