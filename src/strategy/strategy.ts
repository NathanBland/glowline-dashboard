import { ACTIVE_COLOR_FIELD, formEditor } from "../shared/editor";
import type { HomeAssistant } from "../shared/ha";
import { buildDashboardStubs, buildView, HOME_CHIP_LABELS, HOME_CHIPS, HOME_SECTION_LABELS, HOME_SECTIONS, type GlowlineStrategyConfig, type GlowlineViewStrategyConfig } from "./build";

const SECTION_OPTIONS = HOME_SECTIONS.map((value) => ({ value, label: HOME_SECTION_LABELS[value] }));
const CHIP_OPTIONS = HOME_CHIPS.map((value) => ({ value, label: HOME_CHIP_LABELS[value] }));
const entityList = (name: string, label: string) => ({
  name,
  label,
  selector: { entity: { multiple: true, reorder: true } },
});

/**
 * Dashboard strategy: `strategy: { type: custom:glowline }`.
 * Lists a home view and one sub-view per area from the registries; each view
 * is built by the view strategy below when it's opened, which keeps
 * generate() fast. Home Assistant reruns it when the entity, device, area or
 * floor registry changes.
 */
export class GlowlineDashboardStrategy extends HTMLElement {
  static async generate(config: GlowlineStrategyConfig, hass: HomeAssistant) {
    if (!customElements.get("card-mod"))
      console.warn("Glowline: card-mod is not installed, so open locks and garage doors won't glow. Install card-mod from the Marketplace (HACS).");
    return buildDashboardStubs(hass, config);
  }

  static getCreateSuggestions() {
    return { title: "Glowline", icon: "mdi:home-lightbulb-outline" };
  }

  static async getConfigElement() {
    return formEditor([
      {
        type: "expandable",
        name: "",
        title: "Home layout: section, chip and card order",
        icon: "mdi:sort",
        expanded: true,
        schema: [
          {
            name: "section_order",
            label: "Home sections to show first, in order",
            helper: "Drag to reorder. Sections you leave out follow in the default order.",
            selector: { select: { multiple: true, reorder: true, mode: "list", custom_value: true, options: SECTION_OPTIONS } },
          },
          { name: "hidden_sections", label: "Hide these Home sections", selector: { select: { multiple: true, mode: "dropdown", custom_value: true, options: SECTION_OPTIONS } } },
          {
            name: "chip_order",
            label: "Status chips to show first, in order",
            selector: { select: { multiple: true, reorder: true, mode: "list", options: CHIP_OPTIONS } },
          },
          { name: "hidden_chips", label: "Hide these status chips", selector: { select: { multiple: true, mode: "dropdown", options: CHIP_OPTIONS } } },
          {
            name: "card_order",
            type: "expandable",
            title: "Cards to show first in each section",
            flatten: false,
            schema: [
              {
                name: "hero",
                label: "Greeting section",
                selector: {
                  select: {
                    multiple: true,
                    reorder: true,
                    mode: "list",
                    options: [
                      { value: "chips", label: "Status chips" },
                      { value: "greeting", label: "Greeting" },
                    ],
                  },
                },
              },
              entityList("climate", "Climate"),
              entityList("security", "Security"),
              entityList("media", "Now playing"),
              entityList("around", "Around the house"),
            ],
          },
        ],
      },
      {
        type: "expandable",
        name: "",
        title: "Your own cards and entities",
        icon: "mdi:card-plus-outline",
        schema: [
          {
            name: "extra_entities",
            type: "expandable",
            title: "Entities to add to each section",
            flatten: false,
            schema: [
              entityList("hero", "Greeting section"),
              entityList("rooms", "Rooms and favorites"),
              entityList("climate", "Climate"),
              entityList("security", "Security"),
              entityList("media", "Now playing"),
              entityList("around", "Around the house"),
            ],
          },
          {
            name: "extra_cards",
            label: "Cards to add to each section (YAML)",
            helper: "Any card, by section: climate:, security:, media:, around:, rooms:, hero:. Each takes a list of cards.",
            selector: { object: {} },
          },
          {
            name: "custom_sections",
            label: "Sections of your own (YAML)",
            helper: "A list; each has title, icon, column_span (1 to 4), entities and cards. Order them with section_order by id: custom_1, custom_2, ...",
            selector: { object: {} },
          },
        ],
      },
      {
        type: "expandable",
        name: "",
        title: "Rooms",
        icon: "mdi:floor-plan",
        schema: [
          { name: "areas", label: "Areas, in order (default: all areas)", selector: { area: { multiple: true } } },
          { name: "hidden_areas", label: "Hide these areas", selector: { area: { multiple: true } } },
        ],
      },
      {
        type: "expandable",
        name: "",
        title: "Favorites and content",
        icon: "mdi:star-outline",
        schema: [
          { name: "favorites", label: "Favorites (scenes, lights, anything)", selector: { entity: { multiple: true } } },
          { name: "weather_entity", label: "Weather", selector: { entity: { domain: "weather" } } },
          {
            name: "teams",
            label: "Teams (TeamTracker sensors; default: all)",
            selector: { entity: { multiple: true, domain: "sensor", integration: "teamtracker" } },
          },
          { name: "game_day", label: "Show the game day section", selector: { boolean: {} } },
          { name: "latency_entities", label: "Network latency sensors", selector: { entity: { multiple: true, domain: "sensor" } } },
          { name: "hidden_entities", label: "Hide these entities", selector: { entity: { multiple: true } } },
        ],
      },
      { type: "expandable", name: "", title: "Look", icon: "mdi:palette-outline", schema: [ACTIVE_COLOR_FIELD] },
    ]);
  }

}

/** View strategy: builds one Glowline view (home or an area) on demand. */
export class GlowlineViewStrategy extends HTMLElement {
  static async generate(config: GlowlineViewStrategyConfig, hass: HomeAssistant) {
    return buildView(hass, config);
  }
}

if (!customElements.get("ll-strategy-dashboard-glowline"))
  customElements.define("ll-strategy-dashboard-glowline", GlowlineDashboardStrategy);
if (!customElements.get("ll-strategy-view-glowline")) customElements.define("ll-strategy-view-glowline", GlowlineViewStrategy);

// List the strategy in the "new dashboard" dialog.
const w = window as unknown as { customStrategies?: Record<string, unknown>[] };
w.customStrategies = w.customStrategies ?? [];
if (!w.customStrategies.some((s) => s.type === "glowline" && s.strategyType === "dashboard"))
  w.customStrategies.push({
    type: "glowline",
    strategyType: "dashboard",
    name: "Glowline",
    description: "A glowing home view with one sub-view per area.",
    documentationURL: "https://github.com/NathanBland/glowline-dashboard",
  });
