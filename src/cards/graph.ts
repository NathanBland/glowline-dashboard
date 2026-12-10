import { html, css, nothing, svg, type PropertyValues } from "lit";
import { state } from "lit/decorators.js";
import { GlowlineCard } from "../shared/base";
import { formEditor } from "../shared/editor";
import { tokens } from "../shared/styles";
import { friendlyName, moreInfo, registerCard, type LovelaceCardConfig } from "../shared/ha";
import { bucketize, extent, samplesFrom, smoothPath, toPoints, type Sample } from "../shared/graph";

export interface GraphEntity {
  entity: string;
  name?: string;
  color?: string;
  /** Plot an attribute instead of the state, e.g. a weather entity's temperature. */
  attribute?: string;
  /** Use a second scale, e.g. humidity next to temperature. */
  y_axis?: "primary" | "secondary";
}

export interface GraphConfig extends LovelaceCardConfig {
  name?: string;
  entities: (string | GraphEntity)[];
  hours_to_show?: number;
  points_per_hour?: number;
  height?: number;
}

const PALETTE = ["#ff7a59", "#a78bfa", "#4ade80", "#f472b6", "#38bdf8", "#facc15"];
const W = 500;
const REFRESH_MS = 5 * 60_000;

export function graphEntities(config: GraphConfig): (GraphEntity & { color: string })[] {
  return config.entities.map((e, i) => {
    const o = typeof e === "string" ? { entity: e } : e;
    return { ...o, color: o.color ?? PALETTE[i % PALETTE.length] };
  });
}

export class GlowlineGraphCard extends GlowlineCard<GraphConfig> {
  @state() private _samples: Record<string, Sample[]> = {};
  private _fetchedAt = 0;
  private _timer?: number;

  static getConfigElement() {
    return formEditor([
      { name: "name", label: "Title", selector: { text: {} } },
      { name: "entities", label: "Entities", required: true, selector: { entity: { multiple: true } } },
      { name: "hours_to_show", label: "Hours to show (default 24)", selector: { number: { min: 1, max: 168, mode: "box" } } },
    ]);
  }

  static getStubConfig(hass: any) {
    const id = hass ? Object.keys(hass.states).find((x) => hass.states[x].attributes.device_class === "temperature") : undefined;
    return { type: "custom:glowline-graph-card", name: "Temperatures · 24 h", entities: [id ?? "sensor.example_temperature"] };
  }

  protected validate(config: GraphConfig) {
    if (!Array.isArray(config.entities) || !config.entities.length) throw new Error("List at least one entity under entities.");
  }

  getCardSize() {
    return 3;
  }

  getGridOptions() {
    return { columns: 12, rows: 3, min_rows: 2 };
  }

  connectedCallback() {
    super.connectedCallback();
    this._timer = window.setInterval(() => this._fetch(), REFRESH_MS);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("_config")) this._fetchedAt = 0;
    if (this.hass && Date.now() - this._fetchedAt > REFRESH_MS) this._fetch();
  }

  private async _fetch() {
    if (!this.hass?.callWS || !this._config) return;
    this._fetchedAt = Date.now();
    const hours = this._config.hours_to_show ?? 24;
    const start = new Date(Date.now() - hours * 3600_000).toISOString();
    const list = graphEntities(this._config);
    const plain = list.filter((e) => !e.attribute).map((e) => e.entity);
    const withAttr = [...new Set(list.filter((e) => e.attribute).map((e) => e.entity))];
    const ask = (ids: string[], attrs: boolean) =>
      ids.length
        ? this.hass!.callWS!<Record<string, any[]>>({
            type: "history/history_during_period",
            start_time: start,
            entity_ids: ids,
            minimal_response: !attrs,
            no_attributes: !attrs,
            significant_changes_only: !attrs,
          }).catch(() => ({}) as Record<string, any[]>)
        : Promise.resolve({} as Record<string, any[]>);
    const [a, b] = await Promise.all([ask(plain, false), ask(withAttr, true)]);
    const out: Record<string, Sample[]> = {};
    for (const e of list) out[`${e.entity}|${e.attribute ?? ""}`] = samplesFrom((e.attribute ? b : a)[e.entity], e.attribute);
    this._samples = out;
  }

  private _current(e: GraphEntity): number | undefined {
    const s = this.hass!.states[e.entity];
    if (!s) return undefined;
    const raw = e.attribute ? s.attributes[e.attribute] : s.state;
    const v = typeof raw === "number" ? raw : parseFloat(raw);
    return Number.isFinite(v) ? v : undefined;
  }

  private _unit(e: GraphEntity): string {
    const s = this.hass!.states[e.entity];
    if (e.attribute === "temperature") return s?.attributes.temperature_unit ?? this.hass!.config.unit_system.temperature;
    return e.attribute ? "" : (s?.attributes.unit_of_measurement ?? "");
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const c = this._config;
    const list = graphEntities(c);
    const hours = c.hours_to_show ?? 24;
    const count = Math.max(2, Math.round(hours * (c.points_per_hour ?? 2)));
    const end = Date.now();
    const start = end - hours * 3600_000;
    const H = c.height ?? 120;
    const series = list.map((e) => {
      const samples = [...(this._samples[`${e.entity}|${e.attribute ?? ""}`] ?? [])];
      const now = this._current(e);
      if (now !== undefined) samples.push({ t: end - 1, v: now });
      return bucketize(samples, start, end, count);
    });
    // A line in another unit (ms next to %) gets the second scale unless set.
    const unit0 = this._unit(list[0]);
    const second = list.map((e) => e.y_axis === "secondary" || (e.y_axis === undefined && this._unit(e) !== unit0));
    const primary = series.filter((_s, i) => !second[i]);
    const secondary = series.filter((_s, i) => second[i]);
    const r1 = extent(primary);
    const r2 = extent(secondary);
    const first = list[0];
    const value = this._current(first);
    const shown = value === undefined ? "–" : String(Math.round(value * 100) / 100);
    const paths = series.map((vals, i) => {
      const range = second[i] ? r2 : r1;
      if (!range) return { line: "", area: "" };
      // Keep the line inside the box so the 3 px stroke isn't clipped.
      const pts = toPoints(vals, range, W, H - 6).map(([x, y]) => [x, y + 3] as [number, number]);
      const line = smoothPath(pts);
      const area = line ? `${line} L${pts[pts.length - 1][0]},${H} L${pts[0][0]},${H} Z` : "";
      return { line, area };
    });
    return html`<ha-card class="clickable" @click=${() => moreInfo(this, first.entity)}>
      <div class="hd">
        ${c.name ? html`<div class="name ellipsis">${c.name}</div>` : nothing}
        <div class="val"><span>${shown}</span><small>${this._unit(first)}</small></div>
      </div>
      <svg class="plot" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px" aria-hidden="true">
        <defs>
          ${list.map(
            (e, i) =>
              svg`<linearGradient id="g${i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color=${e.color} stop-opacity=${list.length > 2 ? ".14" : ".3"}></stop><stop offset="1" stop-color=${e.color} stop-opacity="0"></stop></linearGradient>`,
          )}
        </defs>
        ${paths.map((p, i) => (p.area ? svg`<path d=${p.area} fill="url(#g${i})"></path>` : nothing))}
        ${paths.map((p, i) => (p.line ? svg`<path class="ln" d=${p.line} stroke=${list[i].color}></path>` : nothing))}
      </svg>
      ${list.length > 1
        ? html`<div class="lg">
            ${list.map((e) => html`<span><i style="background:${e.color}"></i>${e.name ?? friendlyName(this.hass!, e.entity)}</span>`)}
          </div>`
        : nothing}
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      ha-card {
        display: flex;
        flex-direction: column;
      }
      .hd {
        padding: 14px 16px 0;
      }
      .name {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .val {
        margin-top: 6px;
        display: flex;
        align-items: baseline;
        gap: 4px;
      }
      .val span {
        font-size: 26px;
        font-weight: 300;
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }
      .val small {
        font-size: 13px;
        color: var(--gl-muted);
      }
      .lg {
        order: 2;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-around;
        gap: 4px 14px;
        padding: 10px 16px 6px;
        font-size: 11px;
        color: color-mix(in srgb, var(--primary-text-color) 75%, transparent);
      }
      .lg span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .lg i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .plot {
        order: 3;
        display: block;
        width: 100%;
        margin-top: auto;
      }
      .ln {
        fill: none;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      @media (prefers-reduced-motion: no-preference) {
        .plot {
          animation: gl-rise 0.8s ease-out;
        }
        @keyframes gl-rise {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
        }
      }
    `,
  ];
}

customElements.define("glowline-graph-card", GlowlineGraphCard);
registerCard("glowline-graph-card", "Glowline Graph", "Smooth history lines with a faded fill, a legend and the current value.");
