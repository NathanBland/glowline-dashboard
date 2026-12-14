import { html, css, nothing } from "lit";
import { tokens } from "../shared/styles";
import { GlowlineCard } from "../shared/base";
import { ACTIVE_COLOR_FIELD, formEditor } from "../shared/editor";
import { navigate, numeric, registerCard, type LovelaceCardConfig } from "../shared/ha";
import { areaAccent, areaIcon, roomSummary, temperatureOf, type RoomOverrides } from "../shared/model";

export interface RoomConfig extends LovelaceCardConfig, RoomOverrides {
  area?: string;
  name?: string;
  icon?: string;
  navigation_path?: string;
  variant?: "tile" | "banner";
  /** The room's accent "r,g,b". Default: picked from the room's name. */
  accent?: string;
  confirm_hold?: boolean;
}

export class GlowlineRoomCard extends GlowlineCard<RoomConfig> {
  static getConfigElement() {
    return formEditor([
      { name: "area", label: "Area", selector: { area: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", label: "Name", selector: { text: {} } },
          { name: "icon", label: "Icon", selector: { icon: {} } },
        ],
      },
      {
        name: "variant",
        label: "Style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "tile", label: "Tile" },
              { value: "banner", label: "Banner (room header)" },
            ],
          },
        },
      },
      { name: "navigation_path", label: "Open on tap (default: the area's view)", selector: { text: {} } },
      {
        type: "expandable",
        name: "",
        title: "Entities (default: from the area)",
        schema: [
          { name: "lights", label: "Lights", selector: { entity: { multiple: true, domain: "light" } } },
          {
            name: "temperature_entity",
            label: "Temperature",
            selector: { entity: { domain: ["sensor", "climate"] } },
          },
          { name: "humidity_entity", label: "Humidity", selector: { entity: { domain: "sensor" } } },
          {
            name: "occupancy",
            label: "Occupancy / motion",
            selector: { entity: { multiple: true, domain: "binary_sensor" } },
          },
          { name: "media", label: "Media players", selector: { entity: { multiple: true, domain: "media_player" } } },
          { name: "alerts", label: "Alerts (doors, leaks)", selector: { entity: { multiple: true, domain: "binary_sensor" } } },
        ],
      },
      ACTIVE_COLOR_FIELD,
      { name: "confirm_hold", label: "Ask before hold turns the lights off", selector: { boolean: {} } },
    ]);
  }

  static getStubConfig(hass: any) {
    const area = hass ? Object.keys(hass.areas ?? {})[0] : undefined;
    return { type: "custom:glowline-room-card", area };
  }

  protected validate(config: RoomConfig) {
    if (!config.area && !config.lights) throw new Error("Set an area (or a list of lights).");
  }

  getCardSize() {
    return this._config?.variant === "banner" ? 3 : 2;
  }

  getGridOptions() {
    return this._config?.variant === "banner" ? { columns: "full" } : { columns: 6, rows: 2, min_rows: 2 };
  }

  private get _name(): string {
    const c = this._config;
    return c.name ?? (c.area && this.hass?.areas?.[c.area]?.name) ?? "Room";
  }

  private get _icon(): string {
    const c = this._config;
    return c.icon ?? (this.hass ? areaIcon(this.hass, c.area) : "mdi:sofa-outline");
  }

  private get _accent(): string {
    return this._config.accent ?? areaAccent(this.hass!, this._config.area);
  }

  private _open = () => {
    const c = this._config;
    const path = c.navigation_path ?? (c.area ? c.area : undefined);
    if (!path) return;
    this.haptic("light");
    navigate(path.startsWith("/") ? path : `${location.pathname.replace(/\/[^/]*$/, "")}/${path}`);
  };

  private _lightsOff = () => {
    const s = roomSummary(this.hass!, this._config.area, this._config);
    if (!s.on.length) return;
    if (this._config.confirm_hold !== false && !confirm(`Turn off the ${this._name} lights?`)) return;
    this.haptic("warning");
    this.hass!.callService("light", "turn_off", { entity_id: s.on });
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    return this._config.variant === "banner" ? this._banner() : this._tile();
  }

  private _climate(s: ReturnType<typeof roomSummary>) {
    const t = temperatureOf(s.temperature ? this.hass!.states[s.temperature] : undefined);
    const h = numeric(s.humidity ? this.hass!.states[s.humidity] : undefined);
    return { t: t === undefined ? undefined : Math.round(t), h: h === undefined ? undefined : Math.round(h) };
  }

  private _tile() {
    const s = roomSummary(this.hass!, this._config.area, this._config);
    const n = s.on.length;
    const { t, h } = this._climate(s);
    const g = this.gesture(this._open, this._lightsOff);
    const alerts = s.alertTexts;
    return html`<ha-card
      class="clickable"
      tabindex="0"
      role="button"
      aria-label=${`${this._name}: ${n ? `${n} lights on` : "lights off"}`}
      @pointerdown=${g.down}
      @pointerup=${g.up}
      @pointerleave=${g.cancel}
      @pointercancel=${g.cancel}
      @keydown=${g.key}
      @contextmenu=${(e: Event) => e.preventDefault()}
    >
      <div class="room ${n ? "lit" : ""}" style="--rgb:${s.rgb.join(",")};--f:${s.f.toFixed(3)};--acc:${this._accent}">
        <div class="glow"></div>
        <div class="top">
          <div class="ic"><ha-icon .icon=${this._icon}></ha-icon></div>
          <div class="badges">
            ${alerts.map((t) => html`<span class="al">${t}</span>`)}
            ${s.playing ? html`<span class="pl"><ha-icon icon="mdi:play"></ha-icon></span>` : nothing}
            ${s.occupied ? html`<span class="occ" title="Occupied"></span>` : nothing}
          </div>
        </div>
        <div class="name">${this._name}</div>
        <div class="stat">
          <span class="lt">${s.lights.length ? (n ? html`<b>${n}</b> on` : "Lights off") : ""}</span>
        </div>
        <div class="cl">
          ${t !== undefined ? html`<span><ha-icon icon="mdi:thermometer"></ha-icon>${t}°</span>` : nothing}
          ${h !== undefined ? html`<span><ha-icon icon="mdi:water-percent"></ha-icon>${h}%</span>` : nothing}
        </div>
      </div>
    </ha-card>`;
  }

  private _banner() {
    const s = roomSummary(this.hass!, this._config.area, this._config);
    const { t, h } = this._climate(s);
    return html`<ha-card>
      <div class="bn ${s.on.length ? "lit" : ""}" style="--rgb:${this._accent};--ic:${s.on.length ? s.rgb.join(",") : this._accent}">
        <div class="bg"></div>
        <div class="bic"><ha-icon .icon=${this._icon}></ha-icon></div>
        <div class="tx"><div class="kick">Room</div><div class="nm">${this._name}</div></div>
        <div class="facts">
          ${s.lights.length
            ? html`<div class="f">
                <ha-icon icon="mdi:lightbulb-group"></ha-icon><b>${s.on.length}</b><span>of ${s.lights.length} lights on</span>
              </div>`
            : nothing}
          ${t !== undefined
            ? html`<div class="f"><ha-icon icon="mdi:thermometer"></ha-icon><b>${t}°</b><span>temperature</span></div>`
            : nothing}
          ${h !== undefined
            ? html`<div class="f"><ha-icon icon="mdi:water-percent"></ha-icon><b>${h}%</b><span>humidity</span></div>`
            : nothing}
          ${s.occupancy.length
            ? html`<div class="f">
                <ha-icon .icon=${s.occupied ? "mdi:motion-sensor" : "mdi:motion-sensor-off"}></ha-icon
                ><b>${s.occupied ? "Occupied" : "Empty"}</b><span>presence</span>
              </div>`
            : nothing}
        </div>
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      .room {
        position: relative;
        height: 100%;
        min-height: 126px;
        padding: 16px 16px 14px;
        box-sizing: border-box;
        isolation: isolate;
        display: grid;
        grid-template-rows: 40px 1fr 21px 18px 17px;
        grid-template-columns: minmax(0, 1fr);
      }
      .glow {
        position: absolute;
        inset: 0;
        z-index: -1;
        opacity: 0;
        border-radius: var(--gl-radius);
        transition: opacity 0.8s ease;
      }
      .room.lit .glow {
        opacity: 1;
        background: linear-gradient(
          145deg,
          rgba(var(--rgb), calc(0.05 + 0.2 * var(--f))) 0%,
          rgba(var(--rgb), calc(0.02 + 0.05 * var(--f))) 55%,
          transparent 100%
        );
        box-shadow:
          inset 0 0 0 1px rgba(var(--rgb), calc(0.35 + 0.55 * var(--f))),
          inset 0 0 calc(4px + 20px * var(--f)) -6px rgba(var(--rgb), calc(0.15 + 0.45 * var(--f)));
        animation: gl-neon 4s ease-in-out infinite;
      }
      .top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .ic {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        /* Unlit rooms get a neutral chip; the accent shows on hover. */
        background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        color: var(--secondary-text-color);
        transition: all 0.5s ease;
      }
      ha-card:hover .room:not(.lit) .ic {
        background: rgba(var(--acc), 0.85);
        color: #10131f;
      }
      .room.lit .ic {
        background: rgb(var(--rgb));
        color: #fff;
        box-shadow: 0 4px 16px -4px rgba(var(--rgb), 0.9);
      }
      .ic ha-icon {
        --mdc-icon-size: 24px;
      }
      .badges {
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .occ {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #5cf2a5;
        animation: gl-ping 2s infinite;
      }
      .pl {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--gl-w16);
        display: grid;
        place-items: center;
      }
      .pl ha-icon {
        --mdc-icon-size: 14px;
      }
      .al {
        font-size: 11px;
        font-weight: 700;
        color: color-mix(in srgb, #ff9b9b 62%, var(--gl-text));
        background: rgba(255, 107, 107, 0.16);
        padding: 3px 8px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .name {
        grid-row: 3;
        align-self: end;
        font-size: 16px;
        font-weight: 600;
        letter-spacing: -0.1px;
        line-height: 21px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .stat {
        grid-row: 4;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        white-space: nowrap;
        min-width: 0;
        display: flex;
      }
      .stat b {
        color: var(--primary-text-color);
      }
      .lt {
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }
      .cl {
        grid-row: 5;
        display: flex;
        gap: 10px;
        font-size: 12px;
        line-height: 17px;
        color: color-mix(in srgb, var(--secondary-text-color) 85%, transparent);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
      }
      .cl span {
        display: inline-flex;
        align-items: center;
        gap: 1px;
      }
      .cl ha-icon {
        --mdc-icon-size: 14px;
        opacity: 0.65;
      }

      .bn {
        position: relative;
        display: grid;
        grid-template-columns: auto 1fr;
        grid-template-areas: "ic tx" "facts facts";
        gap: 18px 16px;
        padding: 24px;
        box-sizing: border-box;
        isolation: isolate;
      }
      .bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        background: linear-gradient(135deg, rgba(var(--rgb), 0.18), transparent 60%);
        transition: background 1s ease;
        animation: gl-breathe 7s ease-in-out infinite;
      }
      .bn.lit .bg {
        background: radial-gradient(90% 140% at 0% 0%, rgba(var(--rgb), 0.34), transparent 65%);
      }
      .bic {
        grid-area: ic;
        width: 62px;
        height: 62px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        /* Lit rooms take their lights' color; dark rooms the accent. */
        background: rgba(var(--ic, var(--rgb)), 0.92);
        color: #10131f;
        box-shadow: 0 8px 22px -10px rgba(var(--ic, var(--rgb)), 0.7);
      }
      .bn.lit .bic {
        box-shadow: 0 12px 34px -8px rgba(var(--ic, var(--rgb)), 0.95);
      }
      .bic ha-icon {
        --mdc-icon-size: 32px;
      }
      .tx {
        grid-area: tx;
        align-self: center;
        min-width: 0;
      }
      .kick {
        font-size: 12px;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
        font-weight: 600;
      }
      .nm {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.6px;
        line-height: 1.05;
        margin-top: 2px;
        overflow-wrap: anywhere;
      }
      .facts {
        grid-area: facts;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .f {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 13px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--primary-text-color) 11%, transparent);
      }
      .f ha-icon {
        --mdc-icon-size: 18px;
        color: color-mix(in srgb, var(--primary-text-color) 80%, transparent);
      }
      .f b {
        font-size: 15px;
      }
      .f span {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 65%, transparent);
      }
    `,
  ];
}

customElements.define("glowline-room-card", GlowlineRoomCard);
registerCard("glowline-room-card", "Glowline Room", "Room tile with brightness-scaled neon, badges and climate.");
