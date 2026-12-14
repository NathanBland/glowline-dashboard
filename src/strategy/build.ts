// Build the Glowline dashboard from the area registry. Pure functions, unit-tested.
import { areaEntities, deviceClass, domain, entityArea, numeric, visibleEntities, type HomeAssistant, type LovelaceCardConfig } from "../shared/ha";
import { areaAccent, sceneArea, doorLocks, garageDoors, naturalCompare, onDeviceOf, primaryClimate, printerDeviceEntities, roomLights, roomPlayers, roomTemperatures, sceneIcon, shortName } from "../shared/model";
import type { ColorSetting } from "../shared/styles";

/** An entity, or an entity with its own label and icon. */
export type EntityItem = string | { entity: string; name?: string; icon?: string };

export interface RoomConfig {
  /** Scenes and scripts for the room's row, in order. Default: the room's scenes. */
  scenes?: EntityItem[];
  /** Accent "r,g,b". Default: picked from the room's name. */
  accent?: string;
  /** Room icon for its tile, banner, chip and view. Default: the area's icon, else one picked from its name. */
  icon?: string;
  /** Light tiles, in order; lights or switches. Default: the room's lights. */
  lights?: EntityItem[];
  /** Lights counted in "N of M lights on". Default: the bulbs among the light tiles. */
  count?: string[];
  /** Tiles for the Devices section, in order. Default: picked from the room. */
  devices?: EntityItem[];
  /** Locks and covers for the Access section. Default: the room's own. */
  access?: EntityItem[];
  /** Cameras for the Camera section. Default: the room's own. */
  cameras?: string[];
  /** Media players for the Media section, in order. Default: the room's TV or speaker group. */
  media?: string[];
  /** Occupancy sensors for the presence chip; [] for none. */
  presence?: string[];
  /** Temperature and humidity sensors for the banner, tile and graph. */
  temperature?: string;
  humidity?: string;
  /** Show the Climate · 24 h graph. Default: when the room has both temperature and humidity. */
  graph?: boolean;
  /**
   * A TV remote under Media, drawn with universal-remote-card when it is installed.
   * Default: a remote entity on the same device as one of the room's players.
   */
  remote?: string | { entity: string; media_player?: string };
  /** Red pills on the Home room tile. Default: leak, door and window sensors, locks and garage doors. */
  alerts?: (string | { entity: string; state?: string[]; text?: string })[];
}

const item = (x: EntityItem): { entity: string; name?: string; icon?: string } => (typeof x === "string" ? { entity: x } : x);

/** Room card settings that come from rooms.<area>. */
function roomCardOptions(room: RoomConfig = {}): Record<string, unknown> {
  const lights = room.count ?? room.lights?.map((x) => item(x).entity);
  return {
    ...(room.accent ? { accent: room.accent } : {}),
    ...(room.icon ? { icon: room.icon } : {}),
    ...(lights ? { lights } : {}),
    ...(room.temperature ? { temperature_entity: room.temperature } : {}),
    ...(room.humidity ? { humidity_entity: room.humidity } : {}),
    ...(room.presence ? { occupancy: room.presence } : {}),
    ...(room.alerts ? { alerts: room.alerts } : {}),
  };
}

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
  /** Opponent logo URL for the game cards' last 3, with {league} and {abbr}. Default: abbreviations only. */
  logo_url?: string;
  hidden_entities?: string[];
  weather_entity?: string;
  /** Sensors that report network latency in ms (status chip and Around the house). */
  latency_entities?: EntityItem[];
  /** Media players for Now playing, in order. Default: the best few found. */
  media_players?: string[];
  /** Labels by entity id, for cards the strategy picks itself (Now playing, Climate, Security). */
  names?: Record<string, string>;
  /** Locks for Home's lock chip. Default: every door lock. One lock reads "<name> locked". */
  locks?: string[];
  /** Sensors for Home's Temperatures graph, in order. Default: one per room. */
  temperatures?: EntityItem[];
  /** Set false to leave out the game day section. */
  game_day?: boolean;
  /** Home's sections to show first, in this order; the rest follow in the default order. */
  section_order?: (HomeSection | string)[];
  /** Home's sections to leave out. */
  hidden_sections?: (HomeSection | string)[];
  /** Status chips to show first, in this order; the rest follow in the default order. */
  chip_order?: HomeChip[];
  /** Status chips to leave out. */
  hidden_chips?: HomeChip[];
  /**
   * Cards to show first inside a Home section, by entity id. "graph" is the
   * section's graph; in hero, "greeting" and "chips". The rest keep their order.
   */
  card_order?: Partial<Record<OrderableSection, string[]>>;
  /** Your own entities to add to a Home section, after its own cards. */
  extra_entities?: Partial<Record<HomeSection, EntityItem[]>>;
  /** Your own cards (any card config) to add to a Home section, after its own cards. */
  extra_cards?: Partial<Record<HomeSection, Card[]>>;
  /** Sections of your own on Home. section_order knows them by id (default: custom_1, custom_2, ...). */
  custom_sections?: CustomSection[];
  /** Glow for lights on in white or with no color. Default: white (dark theme), yellow (light theme). */
  active_color?: ColorSetting;
}

export interface CustomSection {
  id?: string;
  title?: string;
  icon?: string;
  /** Columns on a wide screen, 1 to 4 (default 1). */
  column_span?: number;
  entities?: EntityItem[];
  cards?: Card[];
}

/** Home's sections, in the default order. */
export const HOME_SECTIONS = ["hero", "rooms", "game_day", "climate", "security", "media", "around"] as const;
export type HomeSection = (typeof HOME_SECTIONS)[number];
const SECTION_LOOK: Record<HomeSection, { icon?: string; span: number }> = {
  hero: { span: 4 },
  rooms: { icon: "mdi:floor-plan", span: 2 },
  game_day: { icon: "mdi:trophy-outline", span: 4 },
  climate: { icon: "mdi:thermostat", span: 1 },
  security: { icon: "mdi:shield-home-outline", span: 1 },
  media: { icon: "mdi:play-circle-outline", span: 1 },
  around: { icon: "mdi:home-variant-outline", span: 1 },
};
export const HOME_CHIPS = ["people", "lock", "garage", "lights", "climate", "media", "vacuum", "printer", "latency"] as const;
export type HomeChip = (typeof HOME_CHIPS)[number];
export const HOME_CHIP_LABELS: Record<HomeChip, string> = {
  people: "People home",
  lock: "Locks",
  garage: "Garage",
  lights: "Lights on",
  climate: "Climate",
  media: "Now playing",
  vacuum: "Vacuum",
  printer: "3D printer",
  latency: "Network",
};
/** Sections whose cards card_order can reorder; rooms and favorites have their own lists. */
export const ORDERABLE_SECTIONS = ["hero", "climate", "security", "media", "around"] as const;
export type OrderableSection = (typeof ORDERABLE_SECTIONS)[number];

/** Put the listed keys first, in the given order; the rest keep their order. */
export function orderBy<T>(items: T[], order: readonly string[] | undefined, key: (x: T) => string | undefined): T[] {
  if (!order?.length) return items;
  const rank = (x: T) => {
    const i = order.indexOf(key(x) ?? "");
    return i >= 0 ? i : order.length;
  };
  return items.map((x, i) => ({ x, r: rank(x), i })).sort((a, z) => a.r - z.r || a.i - z.i).map(({ x }) => x);
}

export const HOME_SECTION_LABELS: Record<HomeSection, string> = {
  hero: "Greeting and status",
  rooms: "Rooms and favorites",
  game_day: "Game day",
  climate: "Climate",
  security: "Security",
  media: "Now playing",
  around: "Around the house",
};

type Card = LovelaceCardConfig;
type Series = Record<string, unknown> & { entity: string };
interface Section {
  type: "grid";
  column_span?: number;
  cards: Card[];
  /** Which Home section this is, for section_order; removed before the view is returned. */
  id?: string;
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

// The printer's status card, then its camera and chamber light from the same device.
function printerCards(hass: HomeAssistant, progress_entity: string): Card[] {
  const dev = hass.entities?.[progress_entity]?.device_id;
  const same = dev ? Object.keys(hass.states).filter((id) => hass.entities?.[id]?.device_id === dev && hass.states[id].state !== "unavailable") : [];
  return [
    { type: "custom:glowline-printer-card", progress_entity, ...printerName(hass, progress_entity), ...FULL },
    ...same.filter((id) => domain(id) === "camera").map((entity) => ({ type: "custom:glowline-camera-card", entity, ...FULL })),
    ...same.filter((id) => domain(id) === "light").map((entity) => ({ type: "tile", entity, name: shortName(hass, entity), grid_options: { columns: "full" } })),
  ];
}

const NETWORK_COLORS = ["#38bdf8", "#a78bfa", "#4ade80", "#f472b6"];

const HVAC_ORDER = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"];

const canPosition = (hass: HomeAssistant, id: string) => {
  const a = hass.states[id]?.attributes ?? {};
  return ((Number(a.supported_features) || 0) & 4) !== 0 && !["garage", "gate", "door"].includes(String(a.device_class));
};

// universal-remote-card is optional: with it installed, a TV gets a d-pad remote.
function remoteCard(hass: HomeAssistant, room: RoomConfig, remotes: string[], players: string[]): Card[] {
  if (typeof customElements === "undefined" || !customElements.get("universal-remote-card")) return [];
  const dev = (id: string) => hass.entities?.[id]?.device_id;
  const conf = typeof room.remote === "string" ? { entity: room.remote } : room.remote;
  const remote = conf?.entity ?? remotes.find((r) => dev(r) && players.some((p) => dev(p) === dev(r)));
  if (!remote || !hass.states[remote]) return [];
  const player = conf?.media_player ?? players.find((p) => dev(p) === dev(remote)) ?? players[0];
  return [
    {
      type: "custom:universal-remote-card",
      platform: "Android TV",
      remote_id: remote,
      ...(player ? { media_player_id: player } : {}),
      rows: [["back", "home", "tv"], ["touchpad"], ["volume_down", "volume_mute", "volume_up"]],
      ...FULL,
    },
  ];
}

// card-mod: an open or unlocked lock or garage door glows red and its icon pulses.
const ALERT_STYLE = `{% if states(config.entity) in ['unlocked','unlocking','open','opening','jammed','on'] %}
ha-card { box-shadow: 0 0 0 1px rgba(255,99,99,.45), 0 10px 34px -10px rgba(255,99,99,.6); }
ha-tile-icon { border-radius: 50%; animation: gl-pulse 1.8s infinite; }
@keyframes gl-pulse { 0% { box-shadow: 0 0 0 0 rgba(255,99,99,.55) } 70% { box-shadow: 0 0 0 12px rgba(255,99,99,0) } 100% { box-shadow: 0 0 0 0 rgba(255,99,99,0) } }
@media (prefers-reduced-motion: reduce) { ha-tile-icon { animation: none; } }
{% endif %}`;

const alertable = (hass: HomeAssistant, id: string) =>
  domain(id) === "lock" || (domain(id) === "cover" && ["garage", "gate", "door"].includes(String(hass.states[id]?.attributes.device_class)));

// A native tile with the controls that fit its domain. Locks and covers come in
// pairs (half width); everything else is full width.
function tile(hass: HomeAssistant, entity: string): Card {
  const d = domain(entity);
  const half = ["switch", "input_boolean"].includes(d);
  const features: Card[] =
    d === "lock"
      ? [{ type: "lock-commands" }]
      : d === "cover"
        ? // Blinds that take a position get a slider under the buttons; garage doors don't.
          [{ type: "cover-open-close" }, ...(canPosition(hass, entity) ? [{ type: "cover-position" }] : [])]
        : d === "vacuum"
          ? [{ type: "vacuum-commands", commands: ["start_pause", "stop", "return_home", "locate"] }]
          : d === "fan" && hass.states[entity]?.attributes.percentage !== undefined
            ? [{ type: "fan-speed" }]
            : d === "climate"
              ? [{ type: "target-temperature" }]
              : [];
  return {
    type: "tile",
    entity,
    ...(features.length ? { features, features_position: "bottom", vertical: false } : {}),
    grid_options: { columns: half ? 6 : "full" },
    ...(alertable(hass, entity) ? { card_mod: { style: ALERT_STYLE } } : {}),
  };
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
function sceneCards(hass: HomeAssistant, config: GlowlineStrategyConfig, items: { entity: string; name?: string; icon?: string }[], areaId?: string): Card[] {
  const group = items.map((x) => x.entity).filter((id) => domain(id) === "scene");
  return items.map(({ entity, name, icon }) => {
    const label = name ?? shortName(hass, entity, areaId);
    const ic = icon ?? hass.states[entity].attributes.icon ?? sceneIcon(label);
    // The highlight takes the room's accent and ends when one of its lights is changed by hand.
    const area = areaId ?? sceneArea(hass, entity);
    const room = area ? config.rooms?.[area] : undefined;
    const lights = room?.count ?? room?.lights?.map((x) => item(x).entity);
    return {
      type: "custom:glowline-scene-card",
      entity,
      name: label,
      ...(ic ? { icon: ic } : {}),
      group,
      ...(area ? { accent: room?.accent ?? areaAccent(hass, area) } : {}),
      ...(lights?.length ? { lights: lights.filter((id) => domain(id) === "light") } : {}),
    };
  });
}

function favoriteCards(hass: HomeAssistant, config: GlowlineStrategyConfig, items: { entity: string; name?: string; icon?: string }[]): Card[] {
  const scenes = items.filter((x) => ["scene", "script"].includes(domain(x.entity)));
  const lights = items.filter((x) => domain(x.entity) === "light");
  const other = items.filter((x) => !scenes.includes(x) && !lights.includes(x));
  const cards: Card[] = [];
  if (scenes.length) cards.push({ type: "custom:glowline-grid-card", min_width: 150, cards: sceneCards(hass, config, scenes), ...FULL });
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
  // A heater with no cooling and no set point (a space heater) reads better as a compact tile with mode buttons.
  const main = primaryClimate(hass, climates);
  const modes = (id: string) => (hass.states[id]?.attributes.hvac_modes as string[] | undefined) ?? [];
  const target = (id: string) => hass.states[id]?.attributes.temperature ?? hass.states[id]?.attributes.target_temp_low;
  const dial = main && (modes(main).some((m) => ["cool", "heat_cool", "auto"].includes(m)) || target(main) != null);
  if (main && dial) cards.push(thermostat(hass, main));
  else if (main) {
    const hvac_modes = ["off", "fan_only", "heat", "dry"].filter((m) => modes(main).includes(m));
    cards.push({ ...tile(hass, main), features: hvac_modes.length > 1 ? [{ type: "climate-hvac-modes", hvac_modes }] : [], features_position: "bottom" });
  }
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
  if (config.latency_entities?.length || config.media_players?.length || config.chip_order?.length || config.hidden_chips?.length) {
    const firstLatency = (config.latency_entities ?? []).slice(0, 1).map(item)[0];
    const list = HOME_CHIPS.filter((type) => !config.hidden_chips?.includes(type)).map((type) =>
      type === "media" && config.media_players?.length
        ? { type, entities: config.media_players }
        : type === "lock" && config.locks?.length
          ? { type, entities: config.locks, ...(config.locks.length === 1 && config.names?.[config.locks[0]] ? { label: config.names[config.locks[0]] } : {}) }
          : // One network chip, from the first latency sensor; the rest go on the network graph.
            type === "latency" && firstLatency
            ? { type, entity: firstLatency.entity }
            : { type },
    );
    chips.chips = orderBy(list, config.chip_order, (c) => c.type);
  }
  sections.push({
    id: "hero",
    type: "grid",
    column_span: 4,
    cards: [
      { type: "custom:glowline-hero-card", weather_entity: config.weather_entity, media_players: config.media_players, hidden_entities: hidden.length ? hidden : undefined, ...FULL },
      ...(config.hidden_chips && HOME_CHIPS.every((t) => config.hidden_chips!.includes(t)) ? [] : [chips]),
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
        ...roomCardOptions(config.rooms?.[area]),
        hidden_entities: hidden.length ? hidden : undefined,
      })),
      ...FULL,
    });
  }
  const favs = (config.favorites ?? []).map(item).filter((x) => hass.states[x.entity]);
  if (favs.length) rooms.push(heading("Favorites", "mdi:star-outline"), ...favoriteCards(hass, config, favs));
  if (rooms.length) sections.push({ id: "rooms", type: "grid", column_span: 2, cards: rooms });

  // 3. Game day.
  const teams = config.game_day === false ? [] : findTeams(hass, config);
  if (teams.length)
    sections.push({
      id: "game_day",
      type: "grid",
      column_span: 4,
      cards: [
        heading("Game day", "mdi:trophy-outline"),
        { type: "custom:glowline-grid-card", min_width: 250, fit: true, cards: uniqueGames(hass, teams).map((entity) => ({ type: "custom:glowline-game-card", entity, ...(config.logo_url ? { logo_url: config.logo_url } : {}) })), ...FULL },
      ],
    });

  // 4. Climate. One column; dense placement fills it in beside Rooms on wide
  // screens, while phones show it after Game day.
  // One temperature line per room, in room order.
  const allTemps = roomTemperatures(hass, all);
  const temps: Series[] = config.temperatures
    ? config.temperatures.map(item).filter((x) => hass.states[x.entity]).map(({ entity, name }) => ({ entity, name: name ?? areaName(hass, entity) }))
    : areas
        .map((area) => allTemps.find((id) => entityArea(hass, id) === area))
        .filter((id): id is string => !!id)
        .slice(0, 5)
        .map((entity) => ({ entity, name: areaName(hass, entity) }));
  if (temps.length && config.weather_entity && hass.states[config.weather_entity])
    temps.push({ entity: config.weather_entity, attribute: "temperature", name: "Outside" });
  const climate = climateCards(hass, all, temps.length ? graphCard("Temperatures · 24 h", temps) : undefined);
  if (climate.length) sections.push({ id: "climate", type: "grid", column_span: 1, cards: [heading("Climate", "mdi:thermostat"), ...climate] });

  // 5. Security.
  const garages = garageDoors(hass, hidden);
  // A vacuum's map camera and a garage opener's remote lock aren't security.
  const mapCams = onDeviceOf(hass, all, (id) => domain(id) === "vacuum");
  const cams = config.cameras?.filter((id) => hass.states[id]) ?? all.filter((id) => domain(id) === "camera" && !mapCams.has(id));
  const locks = doorLocks(hass, hidden).filter((id) => all.includes(id));
  const security: Card[] = [
    ...cams.slice(0, 2).map((entity) => ({ type: "custom:glowline-camera-card", entity, ...FULL })),
    ...[...locks, ...[...garages].sort((a, z) => naturalCompare(shortName(hass, a), shortName(hass, z)))].map((entity) => ({ ...tile(hass, entity), name: shortName(hass, entity), grid_options: { columns: 6 } })),
  ];
  if (security.length) sections.push({ id: "security", type: "grid", column_span: 1, cards: [heading("Security", "mdi:shield-home-outline"), ...security] });

  // 6. Now playing.
  const players = config.media_players?.filter((id) => hass.states[id]) ?? roomPlayers(hass, all, "home").slice(0, 3);
  if (players.length)
    sections.push({
      id: "media",
      type: "grid",
      column_span: 1,
      cards: [heading("Now playing", "mdi:play-circle-outline"), ...players.map((entity) => mediaCard(entity))],
    });

  // 7. Around the house.
  const vacuums = all.filter((id) => domain(id) === "vacuum").sort((a, z) => naturalCompare(shortName(hass, a), shortName(hass, z)));
  const printers = all.filter((id) => id.endsWith("_print_progress"));
  const around: Card[] = [
    ...vacuums.map((entity) => ({ ...tile(hass, entity), name: shortName(hass, entity) })),
    ...printers.map((progress_entity) => ({ type: "custom:glowline-printer-card", progress_entity, ...printerName(hass, progress_entity), ...FULL })),
    ...(config.latency_entities?.length
      ? [
          {
            ...graphCard(
              networkTitle(hass, config.latency_entities),
              // One shared scale from zero, so a quiet network reads as a low, flat line.
              config.latency_entities.slice(0, 4).map((x, i) => ({ ...item(x), y_axis: "primary", color: NETWORK_COLORS[i] })),
              6,
            ),
            from_zero: true,
          },
        ]
      : []),
  ];
  if (around.length) sections.push({ id: "around", type: "grid", column_span: 1, cards: [heading("Around the house", "mdi:home-variant-outline"), ...around] });

  // Labels from config.names, for cards the strategy picked itself.
  const names = config.names ?? {};
  const rename = (cards: Card[]): Card[] =>
    cards.map((c) => ({ ...c, ...(c.entity && names[c.entity as string] ? { name: names[c.entity as string] } : {}), ...(c.cards ? { cards: rename(c.cards as Card[]) } : {}) }));
  for (const sec of sections) sec.cards = rename(sec.cards);

  return {
    title: "Home",
    path: "home",
    icon: "mdi:home",
    type: "sections",
    max_columns: 4,
    dense_section_placement: true,
    top_margin: false,
    sections: withActiveColor(orderSections(orderCards(addYourOwn(hass, config, sections), config), config), config.active_color),
  };
}

// Binary sensors worth a tile on a room page.
const DEVICE_SENSOR_CLASSES = ["door", "garage_door", "window", "opening", "moisture", "motion", "occupancy", "presence"];


export function buildAreaView(hass: HomeAssistant, config: GlowlineStrategyConfig, areaId: string): View {
  const hidden = config.hidden_entities ?? [];
  const printer = printerDeviceEntities(hass);
  const ids = areaEntities(hass, areaId, hidden).filter(
    (id) => !["unavailable", "unknown"].includes(hass.states[id].state) && (!printer.has(id) || id.endsWith("_print_progress")),
  );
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
        chips: [{ type: "area", name: "Home", icon: "mdi:home-variant", path: "home" }, ...orderedAreas(hass, config).map((a) => ({ type: "area", area: a, path: a, ...(config.rooms?.[a]?.accent ? { accent: config.rooms[a].accent } : {}), ...(config.rooms?.[a]?.icon ? { icon: config.rooms[a].icon } : {}) }))],
        ...FULL,
      },
      { type: "custom:glowline-room-card", area: areaId, variant: "banner", ...roomCardOptions(room), hidden_entities: hidden.length ? hidden : undefined, ...FULL },
      ...(sceneItems.length ? [{ type: "custom:glowline-grid-card", min_width: 140, cards: sceneCards(hass, config, sceneItems, areaId), ...FULL }] : []),
    ],
  });

  // Unavailable lights still get a tile, the way Home Assistant shows them.
  const allLights = areaEntities(hass, areaId, hidden).filter((id) => domain(id) === "light" && !printer.has(id));
  const lightItems = room.lights?.map(item).filter((x) => hass.states[x.entity]) ?? roomLights(hass, allLights).map(item);
  if (lightItems.length)
    sections.push({
      type: "grid",
      column_span: 2,
      cards: [
        heading("Lights", "mdi:lightbulb-group-outline"),
        {
          type: "custom:glowline-grid-card",
          min_width: 160,
          cards: lightItems.map(({ entity, name, icon }) => ({ type: "custom:glowline-light-card", entity, name: name ?? label(entity), ...(icon ? { icon } : {}) })),
          ...FULL,
        },
      ],
    });

  const t = room.temperature ?? roomTemperatures(hass, ids)[0];
  const h = room.humidity ?? sensorsOf(hass, ids, "humidity")[0];
  const series: Series[] = [
    ...(t ? [{ entity: t, name: "Temperature", color: "#ff7a59" }] : []),
    ...(h ? [{ entity: h, name: "Humidity", color: "#38bdf8", ...(t ? { y_axis: "secondary" } : {}) }] : []),
  ];
  const showGraph = room.graph ?? (!!t && !!h);
  const climate = climateCards(hass, ids, showGraph && series.length ? graphCard("Climate · 24 h", series) : undefined);

  const players = room.media?.filter((id) => hass.states[id]) ?? roomPlayers(hass, of("media_player"), "room").slice(0, 4);
  const media = [...players.map((entity) => mediaCard(entity)), ...remoteCard(hass, room, of("remote"), players)];
  // A vacuum's map camera belongs to the vacuum, and a printer's camera to the printer.
  const mapCams = onDeviceOf(hass, ids, (id) => domain(id) === "vacuum");
  const printerCams = onDeviceOf(hass, ids.filter((id) => id.endsWith("_print_progress")), () => true);
  const cameras = room.cameras?.filter((id) => hass.states[id]) ?? of("camera").filter((id) => !mapCams.has(id) && !printer.has(id) && !printerCams.has(id));
  const access = room.access?.map(item).filter((x) => hass.states[x.entity]) ?? [...of("lock"), ...of("cover")].map(item);
  const vacuums = of("vacuum");
  const printers = ids.filter((id) => id.endsWith("_print_progress"));
  // A space heater's timer, mute and power-key switches repeat the heater itself.
  const extras = onDeviceOf(hass, ids, (id) => ["climate", "fan", "media_player", "vacuum", "light", "camera", "lock", "cover"].includes(domain(id)));
  const used = new Set(lightItems.map((x) => x.entity));
  const autoDevices = ids
    .filter((id) => !used.has(id) && !extras.has(id))
    .filter((id) => {
      const d = domain(id);
      const cls = deviceClass(hass.states[id]) ?? "";
      if (["switch", "input_boolean", "humidifier"].includes(d)) return true;
      if (d === "binary_sensor") return DEVICE_SENSOR_CLASSES.includes(cls);
      // A battery that needs changing.
      if (d === "sensor" && cls === "battery") return (numeric(hass.states[id]) ?? 100) < 20;
      return false;
    })
    .sort((a, b) => naturalCompare(label(a), label(b)))
    .map(item);
  const deviceItems = room.devices?.map(item).filter((x) => hass.states[x.entity]) ?? autoDevices;
  const devices: Card[] = deviceItems.map(({ entity, name, icon }) => {
    const n = name ?? label(entity);
    const ic = icon ?? (domain(entity) === "switch" && /\bzone\b/i.test(n) ? "mdi:sprinkler-variant" : undefined);
    return { ...tile(hass, entity), name: n, ...(ic ? { icon: ic } : {}), grid_options: { columns: 6 } };
  });
  const block = (title: string, icon: string, cards: Card[]) => (cards.length ? [heading(title, icon), ...cards] : []);
  const side: Card[] = [
    ...block("Media", "mdi:speaker", media),
    ...block("Camera", "mdi:cctv", cameras.map((entity) => ({ type: "custom:glowline-camera-card", entity, ...FULL }))),
    ...block("Cleaning", "mdi:robot-vacuum", vacuums.map((entity) => ({ ...tile(hass, entity), name: shortName(hass, entity) }))),
    ...block("3D printer", "mdi:printer-3d", printers.flatMap((progress_entity) => printerCards(hass, progress_entity))),
    ...block("Devices", "mdi:devices", devices),
  ];
  // Right column: Climate, then Access, the way layout reads on wide screens.
  const right: Card[] = [
    ...(of("climate").length ? [heading("Climate", "mdi:thermostat")] : []),
    ...climate,
    ...block(
      "Access",
      "mdi:shield-home-outline",
      access.map(({ entity, name, icon }) => ({ ...tile(hass, entity), name: name ?? label(entity), ...(icon ? { icon } : {}), ...FULL })),
    ),
  ];
  if (right.length) sections.push({ type: "grid", column_span: 1, cards: right });
  // With no lights and no right column, the rest takes the full width.
  if (side.length) sections.push({ type: "grid", column_span: lightItems.length || right.length ? 1 : 3, cards: side });

  return {
    ...areaViewMeta(hass, config, areaId),
    type: "sections",
    max_columns: 3,
    dense_section_placement: true,
    top_margin: false,
    sections: withActiveColor(sections, config.active_color),
  };
}

/** One card per entity you add: Glowline light and scene cards, tiles for the rest. */
function ownEntityCards(hass: HomeAssistant, config: GlowlineStrategyConfig, list: EntityItem[] | undefined): Card[] {
  const half = { grid_options: { columns: 6 } };
  return (list ?? [])
    .map(item)
    .filter((x) => hass.states[x.entity])
    .flatMap((x): Card[] => {
      const d = domain(x.entity);
      if (d === "light") return [{ type: "custom:glowline-light-card", entity: x.entity, name: x.name ?? shortName(hass, x.entity), ...(x.icon ? { icon: x.icon } : {}), ...half }];
      if (d === "scene" || d === "script") return sceneCards(hass, config, [x]).map((c) => ({ ...c, ...half }));
      return [{ ...tile(hass, x.entity), ...(x.name ? { name: x.name } : {}), ...(x.icon ? { icon: x.icon } : {}) }];
    });
}

/** Add extra_entities, extra_cards and custom_sections to Home. */
function addYourOwn(hass: HomeAssistant, config: GlowlineStrategyConfig, sections: Section[]): Section[] {
  const out = sections.map((s) => ({ ...s, cards: [...s.cards] }));
  for (const id of HOME_SECTIONS) {
    const extra = [...ownEntityCards(hass, config, config.extra_entities?.[id]), ...(config.extra_cards?.[id] ?? [])];
    if (!extra.length) continue;
    const sec = out.find((s) => s.id === id);
    if (sec) sec.cards.push(...extra);
    else {
      const look = SECTION_LOOK[id];
      const head = id === "hero" ? [] : [heading(HOME_SECTION_LABELS[id], look.icon)];
      out.push({ id, type: "grid", column_span: look.span, cards: [...head, ...extra] });
    }
  }
  (config.custom_sections ?? []).forEach((c, i) => {
    const cards = [...(c.title ? [heading(c.title, c.icon)] : []), ...ownEntityCards(hass, config, c.entities), ...(c.cards ?? [])];
    if (cards.length > (c.title ? 1 : 0))
      out.push({ id: c.id ?? `custom_${i + 1}`, type: "grid", column_span: Math.min(4, Math.max(1, c.column_span ?? 1)), cards });
  });
  return out;
}

/** The key card_order knows a card by. */
function cardKey(c: Card): string | undefined {
  if (c.type === "custom:glowline-hero-card") return "greeting";
  if (c.type === "custom:glowline-chips-card") return "chips";
  if (c.type === "custom:glowline-graph-card") return "graph";
  return (c.entity ?? c.progress_entity) as string | undefined;
}

/** Apply card_order inside each section, keeping its heading on top. */
function orderCards(sections: Section[], config: GlowlineStrategyConfig): Section[] {
  const orders = config.card_order ?? {};
  return sections.map((sec) => {
    const order = sec.id && (ORDERABLE_SECTIONS as readonly string[]).includes(sec.id) ? orders[sec.id as OrderableSection] : undefined;
    if (!order?.length) return sec;
    const head = sec.cards[0]?.type === "heading" ? [sec.cards[0]] : [];
    return { ...sec, cards: [...head, ...orderBy(sec.cards.slice(head.length), order, cardKey)] };
  });
}

/** Put section_order's sections first, drop hidden_sections, and remove the ids. */
export function orderSections(sections: Section[], config: GlowlineStrategyConfig): Section[] {
  const hidden = new Set<string>(config.hidden_sections ?? []);
  const order: string[] = config.section_order ?? [];
  const builtIn = (id?: string) => (HOME_SECTIONS as readonly string[]).indexOf(id ?? "");
  const rank = (s: Section) => {
    const i = s.id ? order.indexOf(s.id) : -1;
    const b = builtIn(s.id);
    return i >= 0 ? i : order.length + (b >= 0 ? b : HOME_SECTIONS.length);
  };
  return sections
    .filter((s) => !s.id || !hidden.has(s.id))
    .map((s, i) => ({ s, r: rank(s), i }))
    .sort((a, z) => a.r - z.r || a.i - z.i)
    .map(({ s }) => {
      const { id: _id, ...rest } = s;
      void _id;
      return rest;
    });
}

const GLOWING = ["custom:glowline-light-card", "custom:glowline-room-card", "custom:glowline-hero-card", "custom:glowline-chips-card"];

/** Give every light, room, greeting and chips card the dashboard's active_color, unless it has its own. */
function withActiveColor(sections: Section[], color: ColorSetting | undefined): Section[] {
  if (color === undefined || color === "" || (Array.isArray(color) && !color.length)) return sections;
  const walk = (cards: Card[]): Card[] =>
    cards.map((c) => ({
      ...c,
      ...(GLOWING.includes(c.type) && c.active_color === undefined ? { active_color: color } : {}),
      ...(Array.isArray(c.cards) ? { cards: walk(c.cards as Card[]) } : {}),
    }));
  return sections.map((sec) => ({ ...sec, cards: walk(sec.cards) }));
}

/** What the dashboard needs to list an area's view (tabs, back arrow), without building it. */
function areaViewMeta(hass: HomeAssistant, config: GlowlineStrategyConfig, areaId: string) {
  const area = hass.areas[areaId];
  return { title: area.name, path: areaId, icon: config.rooms?.[areaId]?.icon ?? area.icon ?? undefined, subview: true as const };
}

/** Options for the view strategy: the dashboard's own options plus which view to build. */
export interface GlowlineViewStrategyConfig extends GlowlineStrategyConfig {
  view: string; // "home" or an area id
}

export interface ViewStub {
  title: string;
  path: string;
  icon?: string;
  subview?: boolean;
  strategy: GlowlineViewStrategyConfig;
}

/**
 * The dashboard strategy's output: each view is a stub with a view strategy, so
 * Home Assistant builds a view only when it's opened.
 */
export function buildDashboardStubs(hass: HomeAssistant, config: GlowlineStrategyConfig): { views: ViewStub[] } {
  const options = { ...config, type: "custom:glowline" };
  return {
    views: [
      { title: "Home", path: "home", icon: "mdi:home", strategy: { ...options, view: "home" } },
      ...orderedAreas(hass, config).map((a) => ({ ...areaViewMeta(hass, config, a), strategy: { ...options, view: a } })),
    ],
  };
}

/** The view strategy: builds one view from its stub's options. */
export function buildView(hass: HomeAssistant, config: GlowlineViewStrategyConfig): View {
  const { view, ...options } = config;
  return view === "home" || !hass.areas?.[view] ? buildHomeView(hass, options) : buildAreaView(hass, options, view);
}

export function buildDashboard(hass: HomeAssistant, config: GlowlineStrategyConfig): { views: View[] } {
  return {
    views: [buildHomeView(hass, config), ...orderedAreas(hass, config).map((a) => buildAreaView(hass, config, a))],
  };
}
