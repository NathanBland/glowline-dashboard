// A made-up home for tests. Every name and id here is invented.
import type { HassEntity, HomeAssistant } from "../src/shared/ha";

export function ent(entity_id: string, state: string, attributes: Record<string, any> = {}): HassEntity {
  return { entity_id, state, attributes, last_changed: "", last_updated: "" };
}

export function fakeHass(): HomeAssistant {
  const states: HassEntity[] = [
    ent("light.den_lamp", "on", { brightness: 255, rgb_color: [255, 0, 0], supported_color_modes: ["rgb"] }),
    ent("light.den_strip", "on", { brightness: 0, rgb_color: [0, 0, 255] }),
    ent("light.attic_bulb", "off"),
    ent("sensor.den_temperature", "71.5", { device_class: "temperature", unit_of_measurement: "°F" }),
    ent("sensor.den_humidity", "40", { device_class: "humidity" }),
    ent("binary_sensor.den_motion", "on", { device_class: "motion" }),
    ent("binary_sensor.attic_window", "on", { device_class: "window" }),
    ent("climate.attic", "heat", { current_temperature: 64, temperature: 68, hvac_action: "heating" }),
    ent("media_player.den_tv", "playing", { media_title: "Sample Show" }),
    ent("scene.den_movie", "2026-01-01T19:00:00Z"),
    ent("scene.den_bright", "2026-01-01T18:00:00Z"),
    ent("lock.side_door", "unlocked"),
    ent("cover.garage", "closed", { device_class: "garage" }),
    ent("person.alex_sample", "home"),
    ent("sensor.otters", "PRE", { team_abbr: "OTR", league: "NHL", sport: "hockey" }),
    ent("sensor.den_lamp_signal", "-60", { device_class: "signal_strength" }),
    ent("weather.sample_place", "sunny", { temperature: 72 }),
  ];
  return {
    states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
    entities: {
      "light.den_lamp": { entity_id: "light.den_lamp", device_id: "dev_den" },
      "light.den_strip": { entity_id: "light.den_strip", area_id: "den" },
      "light.attic_bulb": { entity_id: "light.attic_bulb", area_id: "attic" },
      "sensor.den_temperature": { entity_id: "sensor.den_temperature", area_id: "den" },
      "sensor.den_humidity": { entity_id: "sensor.den_humidity", area_id: "den" },
      "binary_sensor.den_motion": { entity_id: "binary_sensor.den_motion", area_id: "den" },
      "binary_sensor.attic_window": { entity_id: "binary_sensor.attic_window", area_id: "attic" },
      "climate.attic": { entity_id: "climate.attic", area_id: "attic" },
      "media_player.den_tv": { entity_id: "media_player.den_tv", area_id: "den" },
      "scene.den_movie": { entity_id: "scene.den_movie", area_id: "den" },
      "scene.den_bright": { entity_id: "scene.den_bright", area_id: "den" },
      "sensor.otters": { entity_id: "sensor.otters", platform: "teamtracker" },
      "sensor.den_lamp_signal": { entity_id: "sensor.den_lamp_signal", device_id: "dev_den", entity_category: "diagnostic" },
    },
    devices: { dev_den: { id: "dev_den", area_id: "den", name: "Den Lamp" } },
    areas: {
      den: { area_id: "den", name: "Den", floor_id: "ground" },
      attic: { area_id: "attic", name: "Attic", floor_id: "upper" },
      porch: { area_id: "porch", name: "Porch" },
    },
    floors: { ground: { floor_id: "ground", name: "Ground", level: 0 }, upper: { floor_id: "upper", name: "Upper", level: 1 } },
    locale: { language: "en", time_format: "12" },
    language: "en",
    config: { unit_system: { temperature: "°F" }, time_zone: "America/Denver" },
    callService: async () => undefined,
  };
}
