import { html, css, nothing, type PropertyValues } from "lit";
import { tokens } from "../shared/styles";
import { state } from "lit/decorators.js";
import { GlowlineCard } from "../shared/base";
import { GlowlineGridEditor } from "../shared/grid-editor";
import { cardHelpers, registerCard, type LovelaceCardConfig } from "../shared/ha";

export interface GridConfig extends LovelaceCardConfig {
  cards: LovelaceCardConfig[];
  /** Minimum card width in px for the auto-fill grid (default 160). */
  min_width?: number;
  gap?: number;
  /** Stretch cards to fill the row (auto-fit) instead of keeping empty tracks (auto-fill). */
  fit?: boolean;
  title?: string;
  icon?: string;
}

/**
 * An auto-fill grid of child cards: repeat(auto-fill, minmax(min_width, 1fr)).
 * The strategy uses it for room tiles (160px) and game cards (250px). A
 * title gives a section heading in the Glowline style.
 */
export class GlowlineGridCard extends GlowlineCard<GridConfig> {
  // Passes every hass on to the native card it wraps.
  protected static trackEntities = false;

  @state() private _cards: HTMLElement[] = [];
  private _built?: string;

  static getConfigElement() {
    return document.createElement(GlowlineGridEditor.tag);
  }

  static getStubConfig() {
    return { type: "custom:glowline-grid-card", title: "Section", cards: [] };
  }

  protected validate(config: GridConfig) {
    if (!Array.isArray(config.cards)) throw new Error("Set cards to a list of cards.");
  }

  getCardSize() {
    return Math.max(1, Math.ceil((this._config?.cards.length ?? 1) / 2) * 2);
  }

  getGridOptions() {
    return { columns: "full" };
  }

  protected willUpdate(changed: PropertyValues): void {
    const key = JSON.stringify(this._config?.cards);
    if (this._config && key !== this._built) {
      this._built = key;
      this._build();
    }
    if (changed.has("hass")) for (const c of this._cards) (c as any).hass = this.hass;
  }

  private async _build(): Promise<void> {
    const helpers = await cardHelpers();
    if (!helpers) return;
    this._cards = this._config.cards.map((conf) => {
      const el = helpers.createCardElement(conf) as HTMLElement;
      (el as any).hass = this.hass;
      el.addEventListener("ll-rebuild", (ev) => {
        ev.stopPropagation();
        this._built = undefined;
        this.requestUpdate();
      });
      return el;
    });
  }

  protected render() {
    if (!this._config) return nothing;
    const c = this._config;
    return html`${c.title
        ? html`<div class="head">${c.icon ? html`<ha-icon .icon=${c.icon}></ha-icon>` : nothing}<span>${c.title}</span></div>`
        : nothing}
      <div class="grid" style="--min:${c.min_width ?? 160}px;--gap:${c.gap ?? 12}px;--fill:${c.fit ? "auto-fit" : "auto-fill"}">${this._cards}</div>`;
  }

  static styles = [
    tokens,
    css`
      .grid {
        display: grid;
        grid-template-columns: repeat(var(--fill, auto-fill), minmax(min(var(--min), 100%), 1fr));
        gap: var(--gap);
        grid-auto-flow: row dense;
      }
      .grid > * {
        min-width: 0;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 4px 2px 12px;
        font-size: 24px;
        font-weight: 600;
        letter-spacing: -0.2px;
        color: color-mix(in srgb, var(--primary-text-color) 80%, transparent);
      }
      .head ha-icon {
        color: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      }
    `,
  ];
}

customElements.define("glowline-grid-card", GlowlineGridCard);
registerCard("glowline-grid-card", "Glowline Grid", "Auto-fill grid of cards with an optional section title.");
