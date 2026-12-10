import { LitElement, html, css, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { ensureHaForm, fireEvent, type HomeAssistant } from "./ha";

export interface FormField {
  name: string;
  label?: string;
  helper?: string;
  required?: boolean;
  selector?: Record<string, any>;
  type?: string;
  schema?: FormField[];
  [key: string]: any;
}

/**
 * One visual editor for every Glowline card and the strategy: it renders
 * HA's own ha-form from a schema, so editors look native and stay small.
 */
export class GlowlineFormEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public schema: FormField[] = [];
  @state() private _config: Record<string, any> = {};
  @state() private _ready = false;

  public setConfig(config: Record<string, any>): void {
    this._config = config;
  }

  connectedCallback(): void {
    super.connectedCallback();
    ensureHaForm().then(() => (this._ready = true));
  }

  protected render() {
    if (!this.hass || !this._ready) return nothing;
    return html`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${this.schema}
      .computeLabel=${(f: FormField) => f.label ?? f.name}
      .computeHelper=${(f: FormField) => f.helper}
      @value-changed=${this._changed}
    ></ha-form>`;
  }

  private _changed(ev: CustomEvent): void {
    ev.stopPropagation();
    const config = { ...ev.detail.value };
    for (const key of Object.keys(config)) {
      if (config[key] === "" || config[key] === undefined) delete config[key];
    }
    this._config = config;
    fireEvent(this, "config-changed", { config });
  }

  static styles = css`
    :host {
      display: block;
    }
  `;
}

if (!customElements.get("glowline-form-editor")) customElements.define("glowline-form-editor", GlowlineFormEditor);

export function formEditor(schema: FormField[]): HTMLElement {
  const el = document.createElement("glowline-form-editor") as GlowlineFormEditor;
  el.schema = schema;
  return el;
}
