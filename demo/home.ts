// A made-up home for the demo page and screenshots. Every name is invented.
import type { HassEntity, HomeAssistant } from "../src/shared/ha";

const iso = (minutesAgo: number) => new Date(Date.now() - minutesAgo * 60e3).toISOString();
const inHours = (h: number) => new Date(Date.now() + h * 3600e3).toISOString();

function logo(abbr: string, a: string, b: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${a}" stroke="${b}" stroke-width="6"/><text x="50" y="62" font-family="Arial,sans-serif" font-size="30" font-weight="700" text-anchor="middle" fill="#fff">${abbr}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

interface Def {
  id: string;
  state: string;
  attrs?: Record<string, any>;
  area?: string;
}

const defs: Def[] = [
  // Office: lamp at full brightness, warm orange.
  { id: "light.office_lamp", state: "on", area: "office", attrs: { friendly_name: "Office Lamp", brightness: 255, rgb_color: [255, 120, 30], supported_color_modes: ["rgb"] } },
  { id: "light.office_ceiling", state: "off", area: "office", attrs: { friendly_name: "Office Ceiling", supported_color_modes: ["brightness"] } },
  { id: "sensor.office_temperature", state: "70.8", area: "office", attrs: { device_class: "temperature", unit_of_measurement: "°F", friendly_name: "Office Temperature" } },
  { id: "sensor.office_humidity", state: "38", area: "office", attrs: { device_class: "humidity", unit_of_measurement: "%", friendly_name: "Office Humidity" } },
  { id: "binary_sensor.office_presence", state: "on", area: "office", attrs: { device_class: "occupancy" } },
  { id: "scene.office_focus", state: iso(40), area: "office", attrs: { friendly_name: "Focus" } },
  { id: "scene.office_relax", state: iso(300), area: "office", attrs: { friendly_name: "Relax" } },
  { id: "sensor.workshop_printer_print_progress", state: "64", area: "office", attrs: { unit_of_measurement: "%", friendly_name: "Print progress" } },
  { id: "sensor.workshop_printer_print_status", state: "running", area: "office" },
  { id: "sensor.workshop_printer_current_stage", state: "printing", area: "office" },
  { id: "sensor.workshop_printer_remaining_time", state: "83", area: "office" },
  // Living room.
  { id: "light.living_floor_lamp", state: "on", area: "living_room", attrs: { friendly_name: "Floor Lamp", brightness: 150, rgb_color: [120, 90, 255], supported_color_modes: ["rgb"] } },
  { id: "light.living_shelf", state: "on", area: "living_room", attrs: { friendly_name: "Shelf Strip", brightness: 110, rgb_color: [60, 200, 255], supported_color_modes: ["rgb"] } },
  { id: "light.living_ceiling", state: "off", area: "living_room", attrs: { friendly_name: "Ceiling", supported_color_modes: ["brightness"] } },
  { id: "sensor.living_temperature", state: "71.6", area: "living_room", attrs: { device_class: "temperature", unit_of_measurement: "°F", friendly_name: "Living Room Temperature" } },
  { id: "media_player.living_tv", state: "playing", area: "living_room", attrs: { friendly_name: "Living Room TV", media_title: "Ocean Frontiers", media_artist: "Nature Hour", app_name: "Media", supported_features: 16445, volume_level: 0.35, device_class: "tv" } },
  { id: "scene.living_movie", state: iso(25), area: "living_room", attrs: { friendly_name: "Movie Night" } },
  { id: "scene.living_bright", state: iso(500), area: "living_room", attrs: { friendly_name: "Bright" } },
  { id: "scene.living_evening", state: iso(900), area: "living_room", attrs: { friendly_name: "Evening" } },
  { id: "climate.hallway", state: "heat", area: "living_room", attrs: { friendly_name: "Hallway", current_temperature: 70, temperature: 71, hvac_action: "heating", hvac_modes: ["off", "heat", "cool", "heat_cool"], unit_of_measurement: "°F" } },
  // Kitchen.
  { id: "light.kitchen_pendants", state: "off", area: "kitchen", attrs: { friendly_name: "Pendants", supported_color_modes: ["brightness"] } },
  { id: "light.kitchen_under_cabinet", state: "off", area: "kitchen", attrs: { friendly_name: "Under Cabinet", supported_color_modes: ["onoff"] } },
  { id: "sensor.kitchen_temperature", state: "69.9", area: "kitchen", attrs: { device_class: "temperature", unit_of_measurement: "°F", friendly_name: "Kitchen Temperature" } },
  { id: "binary_sensor.back_door", state: "off", area: "kitchen", attrs: { device_class: "door" } },
  // Bedroom.
  { id: "light.bedroom_bedside", state: "off", area: "bedroom", attrs: { friendly_name: "Bedside", supported_color_modes: ["rgb"] } },
  { id: "light.bedroom_ceiling", state: "off", area: "bedroom", attrs: { friendly_name: "Ceiling", supported_color_modes: ["brightness"] } },
  { id: "sensor.bedroom_temperature", state: "67.4", area: "bedroom", attrs: { device_class: "temperature", unit_of_measurement: "°F", friendly_name: "Bedroom Temperature" } },
  { id: "sensor.bedroom_humidity", state: "42", area: "bedroom", attrs: { device_class: "humidity", unit_of_measurement: "%", friendly_name: "Bedroom Humidity" } },
  { id: "scene.bedroom_night", state: iso(1500), area: "bedroom", attrs: { friendly_name: "Night" } },
  { id: "scene.bedroom_wake", state: iso(2000), area: "bedroom", attrs: { friendly_name: "Wake Up" } },
  { id: "fan.bedroom_fan", state: "off", area: "bedroom", attrs: { friendly_name: "Ceiling Fan" } },
  // Patio.
  { id: "light.patio_string", state: "off", area: "patio", attrs: { friendly_name: "String Lights", supported_color_modes: ["onoff"] } },
  { id: "binary_sensor.patio_gate", state: "on", area: "patio", attrs: { device_class: "opening", friendly_name: "Patio Gate" } },
  { id: "camera.front_porch", state: "idle", area: "patio", attrs: { friendly_name: "Front Porch" } },
  // House.
  { id: "lock.front_door", state: "locked", attrs: { friendly_name: "Front Door" } },
  { id: "lock.back_door", state: "locked", attrs: { friendly_name: "Back Door" } },
  { id: "cover.garage_door", state: "closed", attrs: { friendly_name: "Garage Door", device_class: "garage" } },
  { id: "person.sam_sample", state: "home", attrs: { friendly_name: "Sam" } },
  { id: "person.riley_sample", state: "not_home", attrs: { friendly_name: "Riley" } },
  { id: "vacuum.downstairs", state: "docked", attrs: { friendly_name: "Downstairs Vacuum" } },
  { id: "sensor.internet_ping", state: "18", attrs: { unit_of_measurement: "ms", friendly_name: "Internet Ping" } },
  { id: "weather.forecast_sample", state: "partlycloudy", attrs: { friendly_name: "Forecast", temperature: 44, temperature_unit: "°F", humidity: 52, wind_speed: 8, wind_speed_unit: "mph" } },
  { id: "sun.sun", state: "above_horizon", attrs: { next_setting: inHours(5), next_rising: inHours(19) } },
  // Teams (TeamTracker shape), all made up.
  ...[
    { id: "sensor.peaks", name: "Summit Peaks", abbr: "PKS", c: ["#1f4e8c", "#f2b134"], opp: ["Harbor Gulls", "HBG", "#0f766e", "#e2e8f0"], h: 3, league: "NHL", sport: "hockey", rec: "18-9-3", orec: "15-12-2", channel: "SUMMIT SN", last: "W,4,1,vs,RVR,12/2|L,2,3,@,CDR,12/5|W,5,2,vs,BAY,12/7" },
    { id: "sensor.otters", name: "River Otters", abbr: "RVR", c: ["#7c2d12", "#fdba74"], opp: ["Canyon Hawks", "CNH", "#7f1d1d", "#fca5a5"], h: 26, league: "NBA", sport: "basketball", rec: "12-8", orec: "9-11", channel: "VALLEY TV", last: "L,101,108,@,LKS,12/1|W,115,99,vs,PNS,12/4|W,120,117,@,DST,12/6" },
    { id: "sensor.comets", name: "Prairie Comets", abbr: "PRC", c: ["#4c1d95", "#c4b5fd"], opp: ["Lakeside Owls", "LKO", "#14532d", "#86efac"], h: 74, league: "NFL", sport: "football", rec: "9-4", orec: "7-6", channel: "NET ONE", last: "W,27,20,vs,MTN,11/23|W,31,17,@,DLT,11/30|L,13,24,vs,SND,12/7" },
  ].flatMap((t) => [
    {
      id: t.id,
      state: "PRE",
      attrs: {
        friendly_name: t.name,
        sport: t.sport,
        league: t.league,
        team_abbr: t.abbr,
        team_name: t.name,
        team_record: t.rec,
        team_logo: logo(t.abbr, t.c[0], t.c[1]),
        team_colors: t.c,
        team_homeaway: "home",
        opponent_name: t.opp[0],
        opponent_abbr: t.opp[1],
        opponent_record: t.orec,
        opponent_logo: logo(t.opp[1], t.opp[2], t.opp[3]),
        date: inHours(t.h),
        kickoff_in: t.h < 24 ? `in ${t.h} hours` : `in ${Math.round(t.h / 24)} day${Math.round(t.h / 24) === 1 ? "" : "s"}`,
        venue: "Sample Arena",
        tv_network: t.channel,
      },
    },
    { id: `input_text.${t.id.split(".")[1]}_last_3`, state: t.last },
  ]),
  { id: "sensor.jellyfin_next_channel_peaks", state: "Summit Sports Net", attrs: { channel_number: "702", channel_name_raw: "US: SUMMIT SPORTS NET [HD]", program_name: "Hockey: Gulls at Peaks" } },
];

export function demoHass(): HomeAssistant {
  const states: Record<string, HassEntity> = {};
  const entities: HomeAssistant["entities"] = {};
  for (const d of defs) {
    states[d.id] = { entity_id: d.id, state: d.state, attributes: d.attrs ?? {}, last_changed: iso(10), last_updated: iso(10) };
    entities[d.id] = { entity_id: d.id, area_id: d.area ?? null, platform: d.id.startsWith("sensor.") && d.attrs?.team_abbr ? "teamtracker" : "demo" };
  }
  const area = (area_id: string, name: string, icon: string, floor_id: string) => ({ area_id, name, icon, floor_id });
  return {
    states,
    entities,
    devices: {},
    areas: {
      living_room: area("living_room", "Living Room", "mdi:sofa", "main"),
      kitchen: area("kitchen", "Kitchen", "mdi:silverware-fork-knife", "main"),
      office: area("office", "Office", "mdi:desk", "main"),
      bedroom: area("bedroom", "Bedroom", "mdi:bed", "upper"),
      patio: area("patio", "Patio", "mdi:flower", "outside"),
    },
    floors: {
      main: { floor_id: "main", name: "Main", level: 0 },
      upper: { floor_id: "upper", name: "Upper", level: 1 },
      outside: { floor_id: "outside", name: "Outside", level: 2 },
    },
    user: { name: "Sam Sample" },
    locale: { language: "en-US", time_format: "12" },
    language: "en",
    config: { unit_system: { temperature: "°F" }, time_zone: "America/Denver" },
    callService: async (...args: unknown[]) => console.log("callService", ...args),
    // Made-up history: a gentle wave per entity around its current value.
    callWS: async (msg: any) => {
      const out: Record<string, any[]> = {};
      const start = Date.parse(msg.start_time);
      for (const [n, id] of (msg.entity_ids as string[]).entries()) {
        const s = states[id];
        const base = parseFloat(msg.minimal_response ? s?.state : s?.attributes.temperature);
        if (!Number.isFinite(base)) continue;
        const amp = Math.max(1.5, Math.abs(base) * 0.06);
        out[id] = Array.from({ length: 49 }, (_x, i) => {
          const t = start + i * 30 * 60_000;
          const v = Math.round((base + amp * Math.sin(i / 7 + n * 1.3) + (amp / 3) * Math.sin(i / 2.3 + n)) * 10) / 10;
          return msg.minimal_response ? { s: String(v), lu: t / 1000 } : { s: s.state, a: { temperature: v }, lu: t / 1000 };
        });
      }
      return out as any;
    },
  };
}

export const demoConfig = {
  type: "custom:glowline",
  favorites: ["scene.living_movie", "scene.office_focus", "light.office_lamp", "light.living_floor_lamp"],
  latency_entities: ["sensor.internet_ping"],
  weather_entity: "weather.forecast_sample",
};
