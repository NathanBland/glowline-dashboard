import { html, css, nothing, type PropertyValues } from "lit";
import { state } from "lit/decorators.js";
import { GlowlineCard } from "../shared/base";
import { formEditor } from "../shared/editor";
import { cardHelpers, registerCard, type LovelaceCardConfig } from "../shared/ha";
import { tokens } from "../shared/styles";

export interface CameraConfig extends LovelaceCardConfig {
  entity: string;
  /** Badge text in the corner; false hides it. Default "CAMERA". */
  badge?: string | false;
}

/** HA's picture-entity camera view with a live badge in the corner. */
export class GlowlineCameraCard extends GlowlineCard<CameraConfig> {
  // Passes every hass on to the native card it wraps.
  protected static trackEntities = false;

  @state() private _inner?: HTMLElement;
  private _built?: string;

  static getConfigElement() {
    return formEditor([
      { name: "entity", label: "Camera", required: true, selector: { entity: { domain: "camera" } } },
      { name: "badge", label: "Badge text", helper: "Shown in the corner; leave empty for CAMERA.", selector: { text: {} } },
    ]);
  }

  static getStubConfig(hass: { states: Record<string, unknown> }) {
    return { type: "custom:glowline-camera-card", entity: Object.keys(hass.states).find((id) => id.startsWith("camera.")) ?? "camera.example" };
  }

  protected validate(config: CameraConfig) {
    if (!config.entity?.startsWith("camera.")) throw new Error("Set entity to a camera.");
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: "full" };
  }

  protected willUpdate(changed: PropertyValues): void {
    if (this._config && this._config.entity !== this._built) {
      this._built = this._config.entity;
      void this._build();
    }
    if (changed.has("hass") && this._inner) (this._inner as any).hass = this.hass;
  }

  private async _build(): Promise<void> {
    const helpers = await cardHelpers();
    if (!helpers) return;
    const el = helpers.createCardElement({
      type: "picture-entity",
      entity: this._config.entity,
      camera_view: "auto",
      show_name: false,
      show_state: false,
      tap_action: { action: "more-info" },
    }) as HTMLElement;
    (el as any).hass = this.hass;
    this._inner = el;
  }

  protected render() {
    if (!this._config) return nothing;
    const badge = this._config.badge === false ? undefined : (this._config.badge ?? "CAMERA");
    return html`<div class="wrap">
      ${this._inner ?? nothing}${badge ? html`<span class="badge" aria-hidden="true">● ${badge}</span>` : nothing}
    </div>`;
  }

  static styles = [
    tokens,
    css`
      .wrap {
        position: relative;
        border-radius: var(--ha-card-border-radius, 12px);
        overflow: hidden;
      }
      .badge {
        position: absolute;
        top: 14px;
        left: 14px;
        padding: 5px 10px;
        border-radius: 999px;
        font: 700 11px var(--gl-font);
        letter-spacing: 1.2px;
        color: #fff;
        background: rgba(255, 59, 92, 0.85);
        pointer-events: none;
        animation: gl-breathe 2s ease-in-out infinite;
      }
      @keyframes gl-breathe {
        0%,
        100% {
          opacity: 0.75;
        }
        50% {
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .badge {
          animation: none;
        }
      }
    `,
  ];
}

customElements.define("glowline-camera-card", GlowlineCameraCard);
registerCard("glowline-camera-card", "Glowline Camera", "Live camera view with a CAMERA badge.");
