import { LitElement, html, css, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { cardHelpers, ensureHaForm, fireEvent, type HomeAssistant, type LovelaceCardConfig } from "./ha";
import type { FormField } from "./editor";

const SCHEMA: FormField[] = [
  {
    type: "grid",
    name: "",
    schema: [
      { name: "title", label: "Title", selector: { text: {} } },
      { name: "icon", label: "Icon", selector: { icon: {} } },
      { name: "min_width", label: "Minimum card width", selector: { number: { min: 80, max: 600, step: 10, mode: "box", unit_of_measurement: "px" } } },
      { name: "gap", label: "Gap", selector: { number: { min: 0, max: 48, step: 1, mode: "box", unit_of_measurement: "px" } } },
    ],
  },
  { name: "fit", label: "Stretch cards to fill the row", selector: { boolean: {} } },
];

/**
 * The grid card's editor: an ha-form for the grid settings, and below it
 * Home Assistant's own stack editor for the child cards (tabs, add, move,
 * and each card's own visual editor).
 */
export class GlowlineGridEditor extends LitElement {
  static tag = "glowline-grid-editor";
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public lovelace?: unknown;
  @state() private _config: LovelaceCardConfig = { type: "custom:glowline-grid-card", cards: [] };
  @state() private _stack?: HTMLElement & Record<string, any>;

  public setConfig(config: LovelaceCardConfig): void {
    this._config = config;
    this._stack?.setConfig(this._stackConfig());
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this._load();
  }

  private _stackConfig() {
    return { type: "vertical-stack", cards: this._config.cards ?? [] };
  }

  private async _load(): Promise<void> {
    if (this._stack) return;
    await ensureHaForm();
    const helpers = await cardHelpers();
    helpers?.createCardElement({ type: "vertical-stack", cards: [] });
    await customElements.whenDefined("hui-vertical-stack-card");
    const stack = await (customElements.get("hui-vertical-stack-card") as any).getConfigElement();
    stack.setConfig(this._stackConfig());
    // The stack editor has its own title field; the form above already has one.
    const hide = new CSSStyleSheet();
    hide.replaceSync("ha-form { display: none; }");
    if (stack.shadowRoot) stack.shadowRoot.adoptedStyleSheets = [...stack.shadowRoot.adoptedStyleSheets, hide];
    else stack.updateComplete?.then(() => stack.shadowRoot && (stack.shadowRoot.adoptedStyleSheets = [...stack.shadowRoot.adoptedStyleSheets, hide]));
    stack.addEventListener("config-changed", (ev: CustomEvent) => {
      ev.stopPropagation();
      this._emit({ ...this._config, cards: ev.detail.config.cards ?? [] });
    });
    this._stack = stack;
  }

  private _formChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    this._emit({ ...this._config, ...ev.detail.value });
  }

  private _emit(next: LovelaceCardConfig): void {
    const config: LovelaceCardConfig = { ...next };
    for (const key of Object.keys(config)) {
      if (config[key] === "" || config[key] === undefined) delete config[key];
    }
    this._config = config;
    fireEvent(this, "config-changed", { config });
  }

  protected render() {
    if (!this.hass) return nothing;
    if (this._stack) {
      this._stack.hass = this.hass;
      this._stack.lovelace = this.lovelace;
    }
    const settings: Record<string, unknown> = { ...this._config };
    delete settings.cards;
    delete settings.type;
    return html`<ha-form
        .hass=${this.hass}
        .data=${settings}
        .schema=${SCHEMA}
        .computeLabel=${(f: FormField) => f.label ?? f.name}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="cards">${this._stack ?? nothing}</div>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .cards {
      margin-top: 16px;
    }
  `;
}

if (!customElements.get(GlowlineGridEditor.tag)) customElements.define(GlowlineGridEditor.tag, GlowlineGridEditor);
