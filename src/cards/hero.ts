import { html, css, nothing } from "lit";
import { activeRgb, tokens, type ColorSetting } from "../shared/styles";
import { GlowlineCard } from "../shared/base";
import { ACTIVE_COLOR_FIELD, formEditor } from "../shared/editor";
import { formatTime, moreInfo, registerCard, type LovelaceCardConfig } from "../shared/ha";
import { doorLocks, garageDoors, greeting, heroHue, lightsOn, roomPlayers, temperatureOf, weatherIcon, byDomain } from "../shared/model";

export interface HeroConfig extends LovelaceCardConfig {
  name?: string;
  weather_entity?: string;
  temperature_entities?: string[];
  locks?: string[];
  garage_doors?: string[];
  media_players?: string[];
  hidden_entities?: string[];
  /** Color of the "lights on" dot. Default: white (dark theme), yellow (light theme). */
  active_color?: ColorSetting;
}

export class GlowlineHeroCard extends GlowlineCard<HeroConfig> {
  private _timer?: number;

  static getConfigElement() {
    return formEditor([
      { name: "name", label: "Name in the greeting (default: your user name)", selector: { text: {} } },
      { name: "weather_entity", label: "Weather", selector: { entity: { domain: "weather" } } },
      {
        name: "temperature_entities",
        label: "Inside temperature (averaged)",
        selector: { entity: { multiple: true, domain: ["sensor", "climate"] } },
      },
      { name: "locks", label: "Door locks", selector: { entity: { multiple: true, domain: "lock" } } },
      { name: "garage_doors", label: "Garage doors", selector: { entity: { multiple: true, domain: "cover" } } },
      { name: "media_players", label: "Media players", selector: { entity: { multiple: true, domain: "media_player" } } },
      ACTIVE_COLOR_FIELD,
    ]);
  }

  static getStubConfig() {
    return { type: "custom:glowline-hero-card" };
  }

  connectedCallback(): void {
    super.connectedCallback();
    // Redraw at the start of each minute for the clock.
    const tick = () => {
      this.requestUpdate();
      this._timer = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    };
    this._timer = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._timer);
  }

  getCardSize() {
    return 5;
  }

  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const hass = this.hass;
    const c = this._config;
    const hidden = c.hidden_entities ?? [];
    const now = new Date();
    const hour = now.getHours();
    const time = formatTime(hass, now);
    const [hm, ap] = time.split(/\s(?=[AaPp]\.?[Mm])/);
    const date = now.toLocaleDateString(hass.locale?.language, { weekday: "long", month: "long", day: "numeric" });
    const who = c.name ?? hass.user?.name?.split(" ")[0];

    const weatherId = c.weather_entity ?? byDomain(hass, "weather", hidden)[0];
    const w = weatherId ? hass.states[weatherId] : undefined;
    const sun = hass.states["sun.sun"];
    const night = sun?.state === "below_horizon";
    const cond = (w?.state ?? "").replace("partlycloudy", "partly cloudy").replace("clear-night", "clear").replace(/-/g, " ");
    const unit = w?.attributes.temperature_unit ?? "°";
    const temp = Math.round(w?.attributes.temperature);
    const wind = Math.round(w?.attributes.wind_speed ?? 0);
    const next = sun
      ? sun.state === "above_horizon"
        ? { up: false, at: sun.attributes.next_setting }
        : { up: true, at: sun.attributes.next_rising }
      : undefined;

    const lights = lightsOn(hass, hidden).length;
    const locks = c.locks ?? doorLocks(hass, hidden);
    const unlocked = locks.filter((id) => hass.states[id] && hass.states[id].state !== "locked").length;
    const garage = (c.garage_doors ?? garageDoors(hass, hidden)).filter(
      (id) => hass.states[id] && hass.states[id].state !== "closed",
    ).length;
    const tempIds =
      c.temperature_entities ??
      byDomain(hass, "climate", hidden).filter((id) => temperatureOf(hass.states[id]) !== undefined);
    const temps = tempIds.map((id) => temperatureOf(hass.states[id])).filter((x): x is number => x !== undefined);
    const avg = temps.length ? Math.round(temps.reduce((a, b) => a + b, 0) / temps.length) : undefined;
    const media = c.media_players ?? roomPlayers(hass, byDomain(hass, "media_player", hidden));
    const playing = media.map((id) => hass.states[id]).find((s) => s?.state === "playing");

    const bits = [
      html`<span class="bit amb" style=${lights ? `--d:rgb(${activeRgb(hass.themes?.darkMode, c.active_color).join(",")})` : ""}
        ><span>${lights ? html`<b>${lights}</b> light${lights === 1 ? "" : "s"} on` : "All lights off"}</span></span
      >`,
    ];
    if (locks.length)
      bits.push(
        unlocked
          ? html`<span class="bit bad"><span><em>${unlocked === 1 ? "A door is" : `${unlocked} doors are`} unlocked</em></span></span>`
          : html`<span class="bit ok"><span>Doors locked</span></span>`,
      );
    if ((c.garage_doors ?? garageDoors(hass, hidden)).length)
      bits.push(
        garage
          ? html`<span class="bit bad"><span><em>${garage} garage door${garage === 1 ? "" : "s"} open</em></span></span>`
          : html`<span class="bit ok"><span>Garage closed</span></span>`,
      );
    if (avg !== undefined) bits.push(html`<span class="bit cool"><span><b>${avg}°</b> inside</span></span>`);
    if (playing) {
      const t = playing.attributes.media_title ?? playing.attributes.app_name;
      bits.push(html`<span class="bit vio"><span>${t ? html`Playing <b>${t}</b>` : "TV on"}</span></span>`);
    }

    return html`<ha-card>
      <div class="wrap">
        <div class="hero" style="--hue:${heroHue(hour)}">
          <div class="blob b1"></div>
          <div class="blob b2"></div>
          <div class="when">
            <div class="date">${date}</div>
            <div class="greet">${greeting(hour)}${who ? `, ${who}` : ""}</div>
            <div class="clock">${hm}<span>${ap ?? ""}</span></div>
          </div>
          ${w
            ? html`<div class="wx clickable" @click=${() => moreInfo(this, w.entity_id)}>
                <div class="wnow">
                  <ha-icon class="wicon" .icon=${weatherIcon(w.state, night)}></ha-icon>
                  <div class="wtemp">${Number.isNaN(temp) ? "–" : temp}<sup>${unit}</sup></div>
                </div>
                <div class="wdesc">
                  <div class="wcond">${cond || "Weather"}</div>
                  <div class="wmeta">
                    <span><ha-icon icon="mdi:water-percent"></ha-icon>${w.attributes.humidity ?? "–"}%</span>
                    <span><ha-icon icon="mdi:weather-windy"></ha-icon>${wind} ${w.attributes.wind_speed_unit ?? ""}</span>
                    ${next?.at
                      ? html`<span
                          ><ha-icon .icon=${next.up ? "mdi:weather-sunset-up" : "mdi:weather-sunset-down"}></ha-icon
                          >${formatTime(hass, new Date(next.at))}</span
                        >`
                      : nothing}
                  </div>
                </div>
              </div>`
            : nothing}
          <div class="summary">${bits}</div>
        </div>
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      .wrap {
        container-type: inline-size;
        width: 100%;
      }
      .hero {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(250px, 340px);
        grid-template-areas: "when wx" "sum sum";
        gap: 22px 28px;
        padding: 28px 30px 22px;
        box-sizing: border-box;
        isolation: isolate;
        overflow: hidden;
      }
      .blob {
        position: absolute;
        z-index: -1;
        border-radius: 50%;
        filter: blur(60px);
        pointer-events: none;
      }
      .b1 {
        width: 60%;
        height: 140%;
        left: -18%;
        top: -55%;
        background: rgba(var(--hue), 0.16);
        animation: d1 26s ease-in-out infinite alternate;
      }
      .b2 {
        width: 45%;
        height: 120%;
        right: -10%;
        bottom: -60%;
        background: rgba(160, 140, 120, 0.16);
        animation: d2 32s ease-in-out infinite alternate;
      }
      @keyframes d1 {
        to {
          transform: translate(18%, 12%) scale(1.1);
        }
      }
      @keyframes d2 {
        to {
          transform: translate(-16%, -10%) scale(1.15);
        }
      }
      .when {
        grid-area: when;
        align-self: center;
        min-width: 0;
      }
      .date {
        font-size: 12.5px;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 66%, transparent);
        font-weight: 650;
      }
      .greet {
        font-size: 24px;
        font-weight: 650;
        margin-top: 6px;
        letter-spacing: -0.2px;
      }
      .clock {
        font-size: 84px;
        line-height: 0.9;
        font-weight: 600;
        letter-spacing: -3px;
        margin-top: 12px;
        white-space: nowrap;
        color: color-mix(in srgb, var(--primary-text-color) 88%, transparent);
        font-variant-numeric: tabular-nums;
      }
      .clock span {
        font-size: 22px;
        letter-spacing: 0.5px;
        margin-left: 10px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      .wx {
        grid-area: wx;
        align-self: center;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 18px 20px;
        border-radius: var(--gl-radius);
        background: var(--gl-w10);
      }
      .wnow {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .wicon {
        --mdc-icon-size: 56px;
        flex: none;
        filter: drop-shadow(0 6px 16px rgba(var(--hue), 0.75));
        animation: float 6s ease-in-out infinite;
      }
      @keyframes float {
        0%,
        100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-4px);
        }
      }
      .wtemp {
        font-size: 50px;
        font-weight: 500;
        line-height: 1;
        letter-spacing: -2px;
      }
      .wtemp sup {
        font-size: 18px;
        font-weight: 500;
        letter-spacing: 0;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
        vertical-align: top;
        position: relative;
        top: 6px;
        margin-left: 3px;
      }
      .wcond {
        font-size: 16px;
        font-weight: 650;
        text-transform: capitalize;
      }
      .wmeta {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: 6px;
        font-size: 13px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .wmeta span {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
      .wmeta ha-icon {
        --mdc-icon-size: 16px;
        color: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      }
      .summary {
        grid-area: sum;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 18px;
        padding-top: 16px;
        border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        font-size: 14.5px;
        color: color-mix(in srgb, var(--primary-text-color) 82%, transparent);
      }
      .bit {
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .bit::before {
        content: "";
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--d);
        box-shadow: 0 0 8px var(--d);
        flex: none;
      }
      .ok {
        --d: #5cf2a5;
      }
      .bad {
        --d: #ff6b6b;
      }
      .amb {
        --d: #ffc46b;
      }
      .cool {
        --d: #6bd3ff;
      }
      .vio {
        --d: #b49bff;
      }
      .bit b {
        color: var(--primary-text-color);
        font-weight: 650;
      }
      .bit em {
        font-style: normal;
        color: var(--gl-loss);
        font-weight: 650;
      }
      @container (max-width: 620px) {
        .hero {
          grid-template-columns: 1fr;
          grid-template-areas: "when" "wx" "sum";
          gap: 18px;
          padding: 22px 20px 18px;
        }
        .clock {
          font-size: 68px;
        }
        .greet {
          font-size: 21px;
        }
        .wx {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          gap: 12px;
        }
        .wicon {
          --mdc-icon-size: 40px;
        }
        .wtemp {
          font-size: 40px;
        }
        .wnow {
          gap: 10px;
        }
        .wdesc {
          text-align: right;
        }
        .wmeta {
          justify-content: flex-end;
          gap: 4px 10px;
          font-size: 12.5px;
        }
        .summary {
          font-size: 13.5px;
          gap: 8px 14px;
        }
      }
      @container (max-width: 300px) {
        .wx {
          flex-direction: column;
          align-items: flex-start;
        }
        .wdesc {
          text-align: left;
        }
        .wmeta {
          justify-content: flex-start;
        }
      }
    `,
  ];
}

customElements.define("glowline-hero-card", GlowlineHeroCard);
registerCard("glowline-hero-card", "Glowline Hero", "Greeting, big clock, weather and a home summary.");

