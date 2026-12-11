import { html, css, nothing } from "lit";
import { tokens } from "../shared/styles";
import { GlowlineCard } from "../shared/base";
import { formEditor } from "../shared/editor";
import { areaEntities, domain, entityArea, friendlyName, registerCard, type LovelaceCardConfig } from "../shared/ha";
import { areaAccent, sceneActive, sceneArea } from "../shared/model";

export interface SceneConfig extends LovelaceCardConfig {
  entity: string;
  name?: string;
  icon?: string;
  /** Scenes that share the highlight. Default: scenes in the same area. */
  group?: string[];
  /** Highlight color "r,g,b". Default: the accent of the scene's room. */
  accent?: string;
  /** Lights whose manual change ends the highlight. */
  lights?: string[];
}

export class GlowlineSceneCard extends GlowlineCard<SceneConfig> {
  static getConfigElement() {
    return formEditor([
      { name: "entity", label: "Scene or script", required: true, selector: { entity: { domain: ["scene", "script"] } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", label: "Label", selector: { text: {} } },
          { name: "icon", label: "Icon", selector: { icon: {} } },
        ],
      },
      {
        name: "group",
        label: "Group (the newest scene here is highlighted; default: scenes in the same area)",
        selector: { entity: { multiple: true, domain: "scene" } },
      },
      { name: "accent", label: "Highlight color (r,g,b)", selector: { text: {} } },
    ]);
  }

  static getStubConfig(hass: any) {
    const entity = hass ? Object.keys(hass.states).find((id) => id.startsWith("scene.")) : undefined;
    return { type: "custom:glowline-scene-card", entity: entity ?? "scene.example" };
  }

  protected validate(config: SceneConfig) {
    if (!config.entity) throw new Error("Set entity to a scene.");
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 6, rows: 1 };
  }

  private _group(): string[] {
    const c = this._config;
    if (c.group?.length) return c.group;
    const area = entityArea(this.hass!, c.entity);
    return area ? areaEntities(this.hass!, area).filter((id) => domain(id) === "scene") : [c.entity];
  }

  private _run = () => {
    this.haptic("success");
    const d = domain(this._config.entity);
    this.hass!.callService(d, "turn_on", { entity_id: this._config.entity });
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const c = this._config;
    const active = domain(c.entity) === "scene" && sceneActive(this.hass, c.entity, this._group(), c.lights);
    const g = this.gesture(this._run);
    return html`<ha-card>
      <div
        class="sc clickable ${active ? "on" : ""}"
        style="--acc:${c.accent ?? (sceneArea(this.hass, c.entity) ? areaAccent(this.hass, sceneArea(this.hass, c.entity)) : "125,180,255")}"
        tabindex="0"
        role="button"
        aria-pressed=${active ? "true" : "false"}
        @pointerdown=${g.down}
        @pointerup=${g.up}
        @pointerleave=${g.cancel}
        @keydown=${g.key}
      >
        <ha-icon .icon=${c.icon ?? this.hass.states[c.entity]?.attributes.icon ?? "mdi:palette-outline"}></ha-icon>
        <span class="ellipsis">${c.name ?? friendlyName(this.hass, c.entity)}</span>
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      .sc {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
        padding: 12px 14px;
        min-height: 52px;
        box-sizing: border-box;
        border-radius: var(--gl-radius);
        transition: all 0.4s ease;
      }
      .sc ha-icon {
        --mdc-icon-size: 22px;
        flex: none;
      }
      .sc span {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.15;
      }
      .sc.on {
        background: linear-gradient(145deg, rgba(var(--acc), 0.24), rgba(var(--acc), 0.06));
        box-shadow:
          inset 0 0 0 1px rgba(var(--acc), 0.85),
          inset 0 0 16px -6px rgba(var(--acc), 0.5);
      }
      .sc.on ha-icon {
        color: rgb(var(--acc));
      }
    `,
  ];
}

customElements.define("glowline-scene-card", GlowlineSceneCard);
registerCard("glowline-scene-card", "Glowline Scene", "Scene button that highlights the newest scene in its group.");
