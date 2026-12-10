import { html, css, nothing } from "lit";
import { tokens } from "../shared/styles";
import { state } from "lit/decorators.js";
import { GlowlineCard } from "../shared/base";
import { formEditor } from "../shared/editor";
import { formatTime, moreInfo, objectId, registerCard, type LovelaceCardConfig } from "../shared/ha";
import {
  espnPath,
  hexToRgb,
  kickoffLabel,
  needsRefresh,
  parseEspnSchedule,
  parseLast3,
  startsSoon,
  type Last3Cache,
  type PastGame,
} from "../shared/game";

export interface GameConfig extends LovelaceCardConfig {
  entity: string;
  name?: string;
  /** Two hex colors for the background, e.g. "#1d428a, #c8102e". Default: team_colors. */
  colors?: string | string[];
  /** Show the last three results (default true). */
  last3?: boolean;
  /** input_text with "W,us,them,@|vs,ABBR,M/D|...". Default: fetch from ESPN. */
  last3_entity?: string;
  /** Jellyfin next-channel sensor. Default: sensor.jellyfin_next_channel_<team sensor name>. */
  jellyfin_entity?: string;
}

const CACHE_PREFIX = "glowline-last3:";

export class GlowlineGameCard extends GlowlineCard<GameConfig> {
  @state() private _fetched: PastGame[] = [];
  private _loading = false;

  static getConfigElement() {
    return formEditor([
      {
        name: "entity",
        label: "TeamTracker sensor",
        required: true,
        selector: { entity: { domain: "sensor", integration: "teamtracker" } },
      },
      { name: "name", label: "Team name (shown when there is no game)", selector: { text: {} } },
      { name: "colors", label: "Background colors, e.g. #1d428a, #c8102e (default: team colors)", selector: { text: {} } },
      { name: "last3", label: "Show the last 3 results", selector: { boolean: {} } },
      {
        name: "last3_entity",
        label: "Last 3 helper (optional; default: fetched from ESPN)",
        selector: { entity: { domain: "input_text" } },
      },
      {
        name: "jellyfin_entity",
        label: "Jellyfin next-channel sensor (optional)",
        selector: { entity: { domain: "sensor" } },
      },
    ]);
  }

  static getStubConfig(hass: any) {
    const entity = hass
      ? Object.keys(hass.states).find((id) => id.startsWith("sensor.") && hass.states[id].attributes.team_abbr)
      : undefined;
    return { type: "custom:glowline-game-card", entity: entity ?? "sensor.example_team" };
  }

  protected validate(config: GameConfig) {
    if (!config.entity) throw new Error("Set entity to a TeamTracker sensor.");
  }

  getCardSize() {
    return 4;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 6, rows: 4 };
  }

  protected updated(): void {
    this._maybeFetch();
  }

  private _colors(a: Record<string, any>): [string, string] {
    const raw = this._config.colors;
    const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(",") : (a.team_colors ?? []);
    return [hexToRgb(list[0], "51,51,68"), hexToRgb(list[1], "153,153,170")];
  }

  private async _maybeFetch(): Promise<void> {
    const c = this._config;
    if (!this.hass || c.last3 === false || c.last3_entity || this._loading) return;
    const s = this.hass.states[c.entity];
    const a = s?.attributes ?? {};
    const path = espnPath(a.sport, a.league);
    if (!s || !path || !a.team_abbr) return;
    const key = CACHE_PREFIX + c.entity;
    const stamp = `${s.state}|${a.date ?? ""}`;
    let cache: Last3Cache | undefined;
    try {
      cache = JSON.parse(localStorage.getItem(key) ?? "null") ?? undefined;
    } catch {
      cache = undefined;
    }
    if (cache && this._fetched !== cache.games && JSON.stringify(this._fetched) !== JSON.stringify(cache.games)) {
      this._fetched = cache.games;
    }
    if (!needsRefresh(cache, s.state, stamp, Date.now())) return;
    this._loading = true;
    try {
      const url = `https://site.api.espn.com/apis/site/v2/sports/${path}/teams/${encodeURIComponent(a.team_abbr.toLowerCase())}/schedule`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const games = parseEspnSchedule(await res.json(), a.team_abbr);
      const next: Last3Cache = { stamp, at: Date.now(), games };
      localStorage.setItem(key, JSON.stringify(next));
      this._fetched = games;
    } catch {
      // Keep what we have; try again on the next state change or after 12 h.
      if (cache) localStorage.setItem(key, JSON.stringify({ ...cache, at: Date.now() }));
    } finally {
      this._loading = false;
    }
  }

  private _last3(a: Record<string, any>): PastGame[] {
    const c = this._config;
    if (c.last3 === false) return [];
    if (c.last3_entity) return parseLast3(this.hass!.states[c.last3_entity]?.state, a.league);
    return this._fetched;
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const hass = this.hass;
    const s = hass.states[this._config.entity];
    const a = s?.attributes ?? {};
    const st = s?.state ?? "NOT_FOUND";
    const [c1, c2] = this._colors(a);
    const home = a.team_homeaway === "home";
    const date = a.date ? new Date(a.date) : undefined;
    const now = new Date();
    const soon = startsSoon(st, date, now);
    const ts = parseInt(a.team_score);
    const os = parseInt(a.opponent_score);
    const logo = (src: string | undefined, abbr: string | undefined) =>
      src ? html`<img src=${src} alt=${abbr ?? ""} loading="lazy" />` : html`<div class="ph">${abbr ?? "?"}</div>`;

    let badge: unknown;
    let mid: unknown;
    let foot: unknown = nothing;
    if (st === "IN") {
      badge = html`<span class="pill live">LIVE</span>`;
      mid = html`<div class="score">
          <b class=${ts > os ? "lead" : ""}>${Number.isNaN(ts) ? 0 : ts}</b><i>–</i
          ><b class=${os > ts ? "lead" : ""}>${Number.isNaN(os) ? 0 : os}</b>
        </div>
        <div class="clk">${a.clock ?? ""}</div>`;
      const wp = parseFloat(a.team_win_probability);
      foot = Number.isNaN(wp)
        ? html`<div class="sub">${(a.last_play ?? a.down_distance_text ?? "").slice(0, 110)}</div>`
        : html`<div class="wp"><span style="width:${Math.round(wp * 100)}%"></span></div>
            <div class="sub">${Math.round(wp * 100)}% win probability${a.last_play ? ` · ${String(a.last_play).slice(0, 80)}` : ""}</div>`;
    } else if (st === "POST") {
      const won = a.team_winner === true || (a.team_winner !== false && ts > os);
      badge = html`<span class="pill res ${won ? "w" : "l"}">${won ? "WIN" : "LOSS"}</span>`;
      mid = html`<div class="score fin">
          <b class=${won ? "lead" : ""}>${Number.isNaN(ts) ? "–" : ts}</b><i>–</i
          ><b class=${!won ? "lead" : ""}>${Number.isNaN(os) ? "–" : os}</b>
        </div>
        <div class="clk">Final</div>`;
      foot = html`<div class="sub">${a.venue ?? ""}</div>`;
    } else if (st === "PRE") {
      badge = soon ? html`<span class="pill soon">STARTS SOON</span>` : html`<span class="pill kick">${a.kickoff_in ?? ""}</span>`;
      mid = html`<div class="vs">${home ? "vs" : "@"}</div>`;
      foot = html`<div class="sub">${[a.venue, a.odds].filter(Boolean).join(" · ")}</div>`;
    } else {
      badge = html`<span class="pill kick">${st === "BYE" ? "Bye week" : "No game scheduled"}</span>`;
      mid = html`<div class="vs">–</div>`;
    }

    const jfId = this._config.jellyfin_entity ?? `sensor.jellyfin_next_channel_${objectId(this._config.entity)}`;
    const jf = hass.states[jfId];
    const jfOk = jf && !["unknown", "unavailable", "none", ""].includes(jf.state) && st !== "POST";
    const net = String(a.tv_network ?? "")
      .split("/")
      .slice(0, 2)
      .join(" · ");
    const tv = jfOk
      ? html`<div
          class="tv jf"
          title=${`${jf.attributes.channel_name_raw ?? jf.state}${jf.attributes.program_name ? ` · ${jf.attributes.program_name}` : ""}`}
        >
          <ha-icon icon="mdi:television-classic"></ha-icon><span class="cn">${jf.state}</span>${jf.attributes.channel_number
            ? html`<u>${jf.attributes.channel_number}</u>`
            : nothing}<em>Jellyfin</em>
        </div>`
      : net && st !== "POST"
        ? html`<div class="tv"><ha-icon icon="mdi:television-classic"></ha-icon><span>${net}</span></div>`
        : nothing;

    const games = this._last3(a);
    return html`<ha-card class="clickable" @click=${() => moreInfo(this, this._config.entity)}>
      <div class="g ${st.toLowerCase()}" style="--c1:${c1};--c2:${c2}">
        <div class="bg"></div>
        <div class="hd"><span class="lg">${a.league ?? ""}</span>${badge}</div>
        <div class="mu">
          <div class="tm">
            ${logo(a.team_logo, a.team_abbr)}
            <div class="nm">${a.team_name ?? this._config.name ?? ""}</div>
            <div class="rc">${a.team_record ?? ""}</div>
          </div>
          <div class="md">${mid}</div>
          <div class="tm">
            ${st === "NOT_FOUND" || st === "BYE" ? nothing : logo(a.opponent_logo, a.opponent_abbr)}
            <div class="nm">${a.opponent_name ?? ""}</div>
            <div class="rc">${a.opponent_record ?? ""}</div>
          </div>
        </div>
        ${st === "PRE" && date ? html`<div class="when">${kickoffLabel(date, now, (d) => formatTime(hass, d), hass.locale?.language)}</div>` : nothing}
        <div class="ft">${tv}${foot}</div>
        ${this._config.last3 === false
          ? nothing
          : html`<div class="form ${games.length ? "in" : ""}">
              ${games.length
                ? html`<div class="fl">Last ${games.length}</div>
                    <div class="fr">
                      ${games.map(
                        (g) => html`<div class="fg ${g.win ? "w" : "l"}" title=${g.date}>
                          <div class="fo">
                            <i>${g.atHome ? "vs" : "@"}</i>${g.logo
                              ? html`<img src=${g.logo} alt="" loading="lazy" @error=${(e: Event) => (e.target as HTMLElement).remove()} />`
                              : nothing}<span>${g.opp}</span>
                          </div>
                          <div class="fs"><b>${g.win ? "W" : "L"}</b>${g.ours}–${g.theirs}</div>
                        </div>`,
                      )}
                    </div>`
                : nothing}
            </div>`}
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      .g {
        position: relative;
        padding: 16px 18px;
        box-sizing: border-box;
        isolation: isolate;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        background:
          radial-gradient(120% 140% at 0% 0%, rgba(var(--c1), 0.45), transparent 55%),
          radial-gradient(90% 120% at 100% 100%, rgba(var(--c2), 0.18), transparent 60%);
      }
      .g.in .bg {
        animation: gl-breathe 3.5s ease-in-out infinite;
      }
      .hd {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
      }
      .lg {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 1.6px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .pill {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1px;
        padding: 4px 9px;
        border-radius: 999px;
        background: var(--gl-w10);
        white-space: nowrap;
      }
      .live {
        background: #ff3b5c;
        color: #fff;
        animation: lv 1.4s ease-in-out infinite;
      }
      @keyframes lv {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(255, 59, 92, 0.6);
        }
        50% {
          box-shadow: 0 0 0 6px rgba(255, 59, 92, 0);
        }
      }
      .soon {
        background: rgba(255, 196, 107, 0.25);
        color: var(--gl-amber);
      }
      .res.w {
        background: rgba(92, 242, 165, 0.22);
        color: var(--gl-win);
      }
      .res.l {
        background: rgba(255, 107, 107, 0.2);
        color: var(--gl-loss);
      }
      .kick {
        letter-spacing: 0.2px;
        font-weight: 600;
        color: color-mix(in srgb, var(--primary-text-color) 85%, transparent);
      }
      .mu {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 8px;
      }
      .tm {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        min-width: 0;
      }
      .tm img {
        width: 56px;
        height: 56px;
        object-fit: contain;
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
      }
      .ph {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--gl-w10);
        font-weight: 700;
      }
      .nm {
        font-size: 14px;
        font-weight: 600;
        margin-top: 6px;
        line-height: 1.2;
        overflow-wrap: anywhere;
        max-width: 100%;
      }
      .rc {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
        min-height: 15px;
      }
      .md {
        text-align: center;
        min-width: 70px;
      }
      .vs {
        font-size: 20px;
        font-weight: 300;
        color: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      }
      .score {
        display: flex;
        align-items: baseline;
        justify-content: center;
        gap: 6px;
        font-size: 34px;
        font-weight: 300;
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }
      .score b {
        font-weight: 300;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
      }
      .score b.lead {
        color: var(--primary-text-color);
        font-weight: 600;
      }
      .score i {
        font-style: normal;
        color: color-mix(in srgb, var(--primary-text-color) 35%, transparent);
        font-size: 22px;
      }
      .clk {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 75%, transparent);
        margin-top: 6px;
        font-weight: 600;
      }
      .when {
        text-align: center;
        font-size: 15px;
        font-weight: 650;
        letter-spacing: -0.1px;
      }
      .ft {
        margin-top: auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
        align-items: center;
        text-align: center;
        min-width: 0;
      }
      .tv {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 600;
        padding: 5px 11px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        max-width: 100%;
        box-sizing: border-box;
        min-width: 0;
      }
      .tv ha-icon {
        --mdc-icon-size: 15px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
        flex: none;
      }
      .tv .cn,
      .tv > span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tv u {
        text-decoration: none;
        flex: none;
        font-size: 11px;
        opacity: 0.6;
        font-variant-numeric: tabular-nums;
      }
      .tv.jf {
        background: rgba(170, 92, 195, 0.25);
        border-color: rgba(170, 92, 195, 0.5);
      }
      .tv em {
        flex: none;
        font-style: normal;
        font-size: 10.5px;
        opacity: 0.7;
        letter-spacing: 0.6px;
        text-transform: uppercase;
      }
      .sub {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
      }
      .wp {
        width: 100%;
        height: 5px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
        overflow: hidden;
      }
      .wp span {
        display: block;
        height: 100%;
        background: linear-gradient(90deg, rgb(var(--c2)), var(--primary-text-color));
        border-radius: 4px;
        transition: width 1s ease;
      }
      .form {
        margin: 2px -18px -16px;
        padding: 10px 14px 12px;
        border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
        background: color-mix(in srgb, var(--primary-background-color) 30%, transparent);
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 10px;
        opacity: 0;
        transition: opacity 0.5s ease;
        min-height: 38px;
      }
      .form.in {
        opacity: 1;
      }
      .fl {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 50%, transparent);
        writing-mode: vertical-rl;
        transform: rotate(180deg);
      }
      .fr {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
      }
      .fg {
        position: relative;
        padding: 6px 7px 6px 9px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
        overflow: hidden;
        min-width: 0;
      }
      .fg::before {
        content: "";
        position: absolute;
        left: 0;
        top: 6px;
        bottom: 6px;
        width: 2px;
        border-radius: 2px;
      }
      .fg.w::before {
        background: #5cf2a5;
        box-shadow: 0 0 8px rgba(92, 242, 165, 0.7);
      }
      .fg.l::before {
        background: #ff6b6b;
        box-shadow: 0 0 8px rgba(255, 107, 107, 0.6);
      }
      .fo {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        font-weight: 600;
        color: color-mix(in srgb, var(--primary-text-color) 75%, transparent);
        white-space: nowrap;
        overflow: hidden;
      }
      .fo i {
        font-style: normal;
        font-weight: 400;
        color: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
        font-size: 10px;
      }
      .fo img {
        width: 16px;
        height: 16px;
        object-fit: contain;
      }
      .fs {
        margin-top: 3px;
        font-size: 12.5px;
        letter-spacing: -0.2px;
        overflow: hidden;
        text-overflow: ellipsis;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        color: color-mix(in srgb, var(--primary-text-color) 90%, transparent);
      }
      .fs b {
        font-weight: 800;
        margin-right: 4px;
        font-size: 11px;
      }
      .fg.w .fs b {
        color: var(--gl-win);
      }
      .fg.l .fs b {
        color: var(--gl-loss);
      }
    `,
  ];
}

customElements.define("glowline-game-card", GlowlineGameCard);
registerCard("glowline-game-card", "Glowline Game", "TeamTracker game card: pregame, live score, final, and the last 3 results.");
