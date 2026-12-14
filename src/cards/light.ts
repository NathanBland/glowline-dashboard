import { html, css, nothing } from "lit";
import { state } from "lit/decorators.js";
import { GlowlineCard } from "../shared/base";
import { ACTIVE_COLOR_FIELD, formEditor } from "../shared/editor";
import { domain, friendlyName, moreInfo, registerCard, type LovelaceCardConfig } from "../shared/ha";
import { activeRgb, aliveStyle, brightnessFraction, lightRgb, tokens, type ColorSetting } from "../shared/styles";

export interface LightConfig extends LovelaceCardConfig {
  entity: string;
  name?: string;
  icon?: string;
  /** Glow when the light is on in white or has no color. Default: white (dark theme), yellow (light theme). */
  active_color?: ColorSetting;
}

// Groups get the group bulb; off lights the crossed-out bulb.
function defaultIcon(s: { entity_id: string; attributes: Record<string, any> }, on: boolean): string {
  const group = Array.isArray(s.attributes.entity_id) && s.attributes.entity_id.length > 1;
  if (domain(s.entity_id) === "switch") return on ? "mdi:light-switch" : "mdi:light-switch-off";
  return group ? (on ? "mdi:lightbulb-group" : "mdi:lightbulb-group-off") : on ? "mdi:lightbulb" : "mdi:lightbulb-off-outline";
}

export class GlowlineLightCard extends GlowlineCard<LightConfig> {
  /** Brightness % while the slider is being dragged. */
  @state() private _drag?: number;

  static getConfigElement() {
    return formEditor([
      { name: "entity", label: "Light", required: true, selector: { entity: { domain: ["light", "switch"] } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", label: "Name", selector: { text: {} } },
          { name: "icon", label: "Icon", selector: { icon: {} } },
        ],
      },
      ACTIVE_COLOR_FIELD,
    ]);
  }

  static getStubConfig(hass: any) {
    const entity = hass ? Object.keys(hass.states).find((id) => id.startsWith("light.")) : undefined;
    return { type: "custom:glowline-light-card", entity: entity ?? "light.example" };
  }

  protected validate(config: LightConfig) {
    if (!config.entity || !["light", "switch"].includes(domain(config.entity))) throw new Error("Set entity to a light or a light switch.");
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 6, rows: 2, min_columns: 4 };
  }

  private _toggle = () => {
    this.haptic("light");
    this.hass!.callService(domain(this._config.entity), "toggle", { entity_id: this._config.entity });
  };

  private _slide = (ev: Event) => {
    this._drag = Number((ev.target as HTMLInputElement).value);
  };

  private _commit = (ev: Event) => {
    const pct = Number((ev.target as HTMLInputElement).value);
    this._drag = undefined;
    this.hass!.callService("light", "turn_on", { entity_id: this._config.entity, brightness_pct: pct });
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const s = this.hass.states[this._config.entity];
    const name = this._config.name ?? friendlyName(this.hass, this._config.entity);
    if (!s) return html`<ha-card><div class="row muted">${name}: not found</div></ha-card>`;
    const on = s.state === "on";
    const f = brightnessFraction(s.attributes.brightness);
    const pct = this._drag ?? (on ? Math.max(1, Math.round(f * 100)) : 0);
    const dimmable = (s.attributes.supported_color_modes ?? []).some((m: string) => m !== "onoff");
    const color = lightRgb(s, activeRgb(this.hass.themes?.darkMode, this._config.active_color));
    const g = this.gesture(this._toggle, () => moreInfo(this, this._config.entity));
    return html`<ha-card style=${on ? aliveStyle(color, this._drag !== undefined ? pct / 100 : f) : ""} class=${on ? "on" : ""}>
      <div
        class="row clickable"
        tabindex="0"
        role="switch"
        aria-checked=${on ? "true" : "false"}
        aria-label=${name}
        @pointerdown=${g.down}
        @pointerup=${g.up}
        @pointerleave=${g.cancel}
        @pointercancel=${g.cancel}
        @keydown=${g.key}
        @contextmenu=${(e: Event) => e.preventDefault()}
      >
        <div class="ic"><ha-icon .icon=${this._config.icon ?? s.attributes.icon ?? defaultIcon(s, on)}></ha-icon></div>
        <div class="tx">
          <div class="nm">${name}</div>
          <div class="st muted">${s.state === "unavailable" ? "Unavailable" : on ? (dimmable ? `${pct}%` : "On") : "Off"}</div>
        </div>
      </div>
      ${dimmable
        ? html`<input
            class="slider"
            type="range"
            min="1"
            max="100"
            .value=${String(pct || 1)}
            aria-label=${`${name} brightness`}
            @input=${this._slide}
            @change=${this._commit}
          />`
        : nothing}
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      ha-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px 14px;
        --gl-rgb: 250, 204, 21;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .ic {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        background: var(--gl-w10);
        transition: all 0.5s ease;
      }
      .on .ic {
        background: rgb(var(--gl-rgb));
        color: #10131f;
      }
      .ic ha-icon {
        --mdc-icon-size: 22px;
      }
      .tx {
        min-width: 0;
      }
      .nm {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.2;
      }
      .st {
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
      }
      .slider {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 28px;
        margin: 0;
        border-radius: 8px;
        background: var(--gl-w10);
        overflow: hidden;
        cursor: pointer;
        --fill: var(--gl-w24);
      }
      .on .slider {
        --fill: rgba(var(--gl-rgb), 0.75);
      }
      .slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 4px;
        height: 28px;
        border-radius: 2px;
        background: var(--gl-handle, #fff);
        box-shadow: -100vw 0 0 100vw var(--fill);
      }
      .slider::-moz-range-thumb {
        width: 4px;
        height: 28px;
        border: none;
        border-radius: 2px;
        background: var(--gl-handle, #fff);
        box-shadow: -100vw 0 0 100vw var(--fill);
      }
      /* Off: an empty bar, with no handle sliver at the left. */
      :not(.on) > .slider::-webkit-slider-thumb {
        background: transparent;
        box-shadow: none;
      }
      :not(.on) > .slider::-moz-range-thumb {
        background: transparent;
        box-shadow: none;
      }
      .slider:focus-visible {
        outline: 2px solid var(--gl-primary);
        outline-offset: 2px;
      }
    `,
  ];
}

customElements.define("glowline-light-card", GlowlineLightCard);
registerCard("glowline-light-card", "Glowline Light", "Light tile with a brightness slider and the alive neon.");
