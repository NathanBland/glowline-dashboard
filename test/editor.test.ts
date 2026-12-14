import { describe, expect, it } from "vitest";
import { fromFormData, toFormData, type FormField } from "../src/shared/editor";

const schema: FormField[] = [
  { name: "favorites", selector: { entity: { multiple: true } } },
  { type: "grid", name: "", schema: [{ name: "alerts", selector: { entity: { multiple: true } } }] },
  { name: "weather_entity", selector: { entity: {} } },
];

describe("form editor entity lists", () => {
  const config = {
    favorites: [{ entity: "scene.den_movie", name: "Movie", icon: "mdi:movie" }, "light.den_lamp"],
    alerts: [{ entity: "binary_sensor.den_door", name: "Door" }],
    weather_entity: "weather.summit",
    rooms: { den: { icon: "mdi:sofa" } },
  };

  it("shows objects as their entity ids, at any depth", () => {
    const data = toFormData(config, schema);
    expect(data.favorites).toEqual(["scene.den_movie", "light.den_lamp"]);
    expect(data.alerts).toEqual(["binary_sensor.den_door"]);
    expect(data.rooms).toEqual(config.rooms);
  });

  it("keeps the objects for entities still picked, and adds new ids as strings", () => {
    const value = { ...toFormData(config, schema), favorites: ["light.den_lamp", "scene.den_movie", "switch.den_fan"] };
    const out = fromFormData(value, config, schema);
    expect(out.favorites).toEqual(["light.den_lamp", config.favorites[0], "switch.den_fan"]);
    expect(out.alerts).toEqual(config.alerts);
    expect(out.rooms).toEqual(config.rooms);
  });

  it("drops an object when its entity is removed", () => {
    const out = fromFormData({ ...toFormData(config, schema), favorites: ["light.den_lamp"] }, config, schema);
    expect(out.favorites).toEqual(["light.den_lamp"]);
  });
});

describe("object lists in nested groups", () => {
  const schema: any[] = [{ name: "extra_entities", type: "expandable", flatten: false, schema: [{ name: "security", selector: { entity: { multiple: true } } }] }];
  it("shows ids and keeps the objects", () => {
    const config = { extra_entities: { security: [{ entity: "lock.a", name: "A" }, "lock.b"] } };
    const data = toFormData(config, schema);
    expect(data.extra_entities.security).toEqual(["lock.a", "lock.b"]);
    expect(config.extra_entities.security[0]).toEqual({ entity: "lock.a", name: "A" });
    const back = fromFormData({ extra_entities: { security: ["lock.a"] } }, config, schema);
    expect(back.extra_entities.security).toEqual([{ entity: "lock.a", name: "A" }]);
  });
});
