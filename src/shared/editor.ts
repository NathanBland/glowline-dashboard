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
      .data=${toFormData(this._config, this.schema)}
      .schema=${this.schema}
      .computeLabel=${(f: FormField) => f.label ?? f.name}
      .computeHelper=${(f: FormField) => f.helper}
      @value-changed=${this._changed}
    ></ha-form>`;
  }

  private _changed(ev: CustomEvent): void {
    ev.stopPropagation();
    const config = fromFormData(ev.detail.value, this._config, this.schema);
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

/** Names of the fields that pick several entities, at any depth of the schema. */
/** Paths of the entity-list fields; a non-flattened group nests its fields under its name. */
function entityListFields(schema: FormField[], prefix: string[] = [], out: string[][] = []): string[][] {
  for (const f of schema) {
    if (f.schema) entityListFields(f.schema, f.flatten === false && f.name ? [...prefix, f.name] : prefix, out);
    else if (f.selector?.entity?.multiple) out.push([...prefix, f.name]);
  }
  return out;
}

type Entry = string | { entity?: string; [key: string]: unknown };
const entityOf = (x: Entry) => (typeof x === "string" ? x : x?.entity);

/** Copy the objects along a path, so setting a value there leaves the original alone. */
function at(root: Record<string, any>, path: string[]): { get: () => any; set: (v: any) => void } {
  let parent = root;
  for (const key of path.slice(0, -1)) {
    if (!parent[key] || typeof parent[key] !== "object") return { get: () => undefined, set: () => {} };
    parent[key] = { ...parent[key] };
    parent = parent[key];
  }
  const last = path[path.length - 1];
  return { get: () => parent[last], set: (v) => (parent[last] = v) };
}

const get = (root: Record<string, any> | undefined, path: string[]) => path.reduce<any>((o, k) => (o && typeof o === "object" ? o[k] : undefined), root);

/**
 * Lists such as favorites may hold objects ({ entity, name, icon }), which
 * the entity picker can't show. Give the picker the entity ids...
 */
export function toFormData(config: Record<string, any>, schema: FormField[]): Record<string, any> {
  const data = { ...config };
  for (const path of entityListFields(schema)) {
    const slot = at(data, path);
    const list = slot.get();
    if (Array.isArray(list)) slot.set((list as Entry[]).map(entityOf).filter((id) => typeof id === "string"));
  }
  return data;
}

/** ...and on a change, put back the objects whose entity is still picked. */
export function fromFormData(value: Record<string, any>, previous: Record<string, any>, schema: FormField[]): Record<string, any> {
  const config = { ...value };
  for (const path of entityListFields(schema)) {
    const slot = at(config, path);
    const ids = slot.get();
    const before = get(previous, path);
    if (!Array.isArray(ids) || !Array.isArray(before)) continue;
    const kept = new Map((before as Entry[]).filter((x) => typeof x === "object").map((x) => [entityOf(x), x] as const));
    slot.set(ids.map((id: string) => kept.get(id) ?? id));
  }
  return config;
}

if (!customElements.get("glowline-form-editor")) customElements.define("glowline-form-editor", GlowlineFormEditor);

/** The active_color field, shared by the light and room cards and the strategy. */
export const ACTIVE_COLOR_FIELD: FormField = {
  name: "active_color",
  label: "Color for lights on in white",
  helper: "Default: white on a dark theme, yellow on a light theme. In YAML also white, yellow, warm or #rrggbb.",
  selector: { color_rgb: {} },
};

export function formEditor(schema: FormField[]): HTMLElement {
  const el = document.createElement("glowline-form-editor") as GlowlineFormEditor;
  el.schema = schema;
  return el;
}
