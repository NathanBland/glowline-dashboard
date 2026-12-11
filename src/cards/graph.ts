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
  /** Start the scale at zero for ms, % and s lines (latency, load). */
  from_zero?: boolean;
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
  /** Bucket under the pointer, while hovering. */
  @state() private _hover?: number;
  /** Line picked in the legend (hover, or tap to pin); the others fade. */
  @state() private _focus?: number;
  @state() private _pinned?: number;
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
    return { columns: 12, rows: "auto" };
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
    this._placeTip();
  }

  /** Put the tooltip beside the cursor on whichever side it fits, inside the card. */
  private _placeTip() {
    const tip = this.renderRoot.querySelector<HTMLElement>(".tip");
    const wrap = tip?.parentElement;
    if (!tip || !wrap) return;
    const W = wrap.clientWidth;
    const w = tip.offsetWidth;
    const x = (Number(tip.dataset.x) || 0) * W;
    const gap = 10;
    let left = x + gap;
    if (left + w > W - 4) left = x - gap - w;
    tip.style.left = `${Math.max(4, Math.min(left, W - w - 4))}px`;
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

  private _move(e: PointerEvent, count: number) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    this._hover = Math.round(f * (count - 1));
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
    // Latency and percentages read best from zero.
    const zero = (i: number) => !!c.from_zero && ["ms", "%", "s"].includes(this._unit(list[i]));
    const r1 = extent(primary, 0.12, list.some((_e, i) => !second[i] && zero(i)) && list.every((_e, i) => second[i] || zero(i)));
    const r2 = extent(secondary, 0.12, list.some((_e, i) => second[i]) && list.every((_e, i) => !second[i] || zero(i)));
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
    const hi = this._hover;
    const hx = hi === undefined ? 0 : (hi / (count - 1)) * W;
    const fmt = (v: number | undefined, i: number) => (v === undefined ? "–" : `${Math.round(v * 10) / 10} ${this._unit(list[i])}`.trim());
    const tipTime = hi === undefined ? "" : new Date(start + (hi / (count - 1)) * (end - start)).toLocaleTimeString(this.hass.locale?.language, { hour: "numeric", minute: "2-digit" });
    const range = (i: number) => (second[i] ? r2 : r1);
    const picked = this._focus ?? this._pinned;
    const fade = (i: number) => (picked !== undefined && picked !== i ? "faded" : "");
    const dotY = (v: number | undefined, i: number) => {
      const r = range(i);
      return v === undefined || !r ? undefined : 3 + (H - 6) - ((v - r[0]) / (r[1] - r[0])) * (H - 6);
    };
    return html`<ha-card class="clickable" @click=${() => moreInfo(this, first.entity)}>
      <div class="hd">
        ${c.name ? html`<div class="name ellipsis">${c.name}</div>` : nothing}
        <div class="val"><span>${shown}</span><small>${this._unit(first)}</small></div>
      </div>
      <div class="plotwrap" @pointermove=${(e: PointerEvent) => this._move(e, count)} @pointerleave=${() => (this._hover = undefined)}>
      <svg class="plot" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px" aria-hidden="true">
        <defs>
          ${list.map(
            (e, i) =>
              svg`<linearGradient id="g${i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color=${e.color} stop-opacity=${list.length > 2 ? ".14" : ".3"}></stop><stop offset="1" stop-color=${e.color} stop-opacity="0"></stop></linearGradient>`,
          )}
        </defs>
        ${paths.map((p, i) => (p.area ? svg`<path class=${fade(i)} d=${p.area} fill="url(#g${i})"></path>` : nothing))}
        ${paths.map((p, i) => (p.line ? svg`<path class="ln ${fade(i)}" d=${p.line} stroke=${list[i].color}></path>` : nothing))}
        ${hi !== undefined ? svg`<line class="cur" x1=${hx} x2=${hx} y1="0" y2=${H}></line>` : nothing}
      </svg>
      ${hi !== undefined
        ? html`${series.map((vals, i) => {
              const y = dotY(vals[hi], i);
              return y === undefined ? nothing : html`<i class="dot" style="left:${(hx / W) * 100}%;top:${y}px;background:${list[i].color}"></i>`;
            })}
            <div class="tip" data-x=${hx / W} style="left:${(hx / W) * 100}%">
              <div class="tt">${tipTime}</div>
              ${list.map(
                (e, i) => html`<span class="n"><i style="background:${e.color}"></i>${e.name ?? friendlyName(this.hass!, e.entity)}</span><b>${fmt(series[i][hi], i)}</b>`,
              )}
            </div>`
        : nothing}
      </div>
      ${list.length > 1
        ? html`<div class="lg">
            ${list.map(
              (e, i) =>
                html`<span
                  class="${fade(i)} ${this._pinned === i ? "pin" : ""}"
                  role="button"
                  tabindex="0"
                  aria-pressed=${this._pinned === i ? "true" : "false"}
                  @mouseenter=${() => (this._focus = i)}
                  @mouseleave=${() => (this._focus = undefined)}
                  @click=${(ev: Event) => {
                    ev.stopPropagation();
                    this._pinned = this._pinned === i ? undefined : i;
                  }}
                  ><i style="background:${e.color}"></i>${e.name ?? friendlyName(this.hass!, e.entity)}</span
                >`,
            )}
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
      .faded {
        opacity: 0.12;
      }
      .ln,
      .lg span,
      path {
        transition: opacity 0.2s ease;
      }
      .lg span.faded {
        opacity: 0.45;
      }
      .lg span.pin {
        font-weight: 600;
      }
      .lg span {
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .lg i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .plotwrap {
        order: 3;
        position: relative;
        margin-top: auto;
        touch-action: pan-y;
      }
      .plot {
        display: block;
        width: 100%;
      }
      .cur {
        stroke: color-mix(in srgb, var(--primary-text-color) 35%, transparent);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
      }
      .dot {
        position: absolute;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 0 2px var(--card-background-color, #fff);
        pointer-events: none;
      }
      /* Sized to its content (an absolute box would otherwise shrink to the
         space right of its anchor), as a name | value grid. */
      .tip {
        position: absolute;
        top: 4px;
        width: max-content;
        max-width: calc(100% - 8px);
        box-sizing: border-box;
        display: grid;
        grid-template-columns: minmax(0, auto) auto;
        column-gap: 12px;
        padding: 6px 9px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--card-background-color, #fff) 92%, transparent);
        box-shadow: 0 6px 20px -6px rgba(0, 0, 0, 0.35);
        font-size: 11px;
        line-height: 1.5;
        white-space: nowrap;
        pointer-events: none;
        z-index: 1;
      }
      .tip .tt {
        grid-column: 1 / -1;
        color: var(--gl-muted);
      }
      .tip .n {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tip i {
        display: inline-block;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        margin-right: 6px;
      }
      .tip b {
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .ln {
        fill: none;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      @media (prefers-reduced-motion: no-preference) {
        .plotwrap {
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
