import { html, css, nothing } from "lit";
import { tokens } from "../shared/styles";
import { GlowlineCard } from "../shared/base";
import { formEditor } from "../shared/editor";
import { moreInfo, registerCard, type HassEntity, type LovelaceCardConfig } from "../shared/ha";
import { shortName } from "../shared/model";

export interface MediaConfig extends LovelaceCardConfig {
  entity: string;
  name?: string;
  /** Set false to hide the volume slider. */
  volume?: boolean;
}

// media_player supported_features bits.
const F = { PAUSE: 1, VOLUME_SET: 4, VOLUME_MUTE: 8, PREVIOUS: 16, NEXT: 32, TURN_ON: 128, TURN_OFF: 256, STOP: 4096, PLAY: 16384 };
const has = (s: HassEntity, bit: number) => ((s.attributes.supported_features ?? 0) & bit) !== 0;

/** "Title · Artist", the app, or the state, for the second line. */
export function mediaLine(s: HassEntity): string {
  const a = s.attributes;
  if (["playing", "paused"].includes(s.state) && a.media_title) return [a.media_title, a.media_artist ?? a.media_series_title].filter(Boolean).join(" · ");
  if (a.app_name && s.state !== "off") return a.app_name;
  return s.state === "idle" ? "Idle" : s.state === "on" ? "On" : s.state.charAt(0).toUpperCase() + s.state.slice(1);
}

export class GlowlineMediaCard extends GlowlineCard<MediaConfig> {
  static getConfigElement() {
    return formEditor([
      { name: "entity", label: "Media player", required: true, selector: { entity: { domain: "media_player" } } },
      { name: "name", label: "Name", selector: { text: {} } },
      { name: "volume", label: "Show the volume slider", selector: { boolean: {} } },
    ]);
  }

  static getStubConfig(hass: any) {
    const id = hass ? Object.keys(hass.states).find((x) => x.startsWith("media_player.")) : undefined;
    return { type: "custom:glowline-media-card", entity: id ?? "media_player.example" };
  }

  protected validate(config: MediaConfig) {
    if (!config.entity) throw new Error("Set entity to a media player.");
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto" as const, min_rows: 1 };
  }

  private _call(service: string, data: Record<string, unknown> = {}) {
    this.haptic();
    this.hass!.callService("media_player", service, { entity_id: this._config.entity, ...data });
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const c = this._config;
    const s = this.hass.states[c.entity];
    if (!s) return html`<ha-card class="miss">${c.entity} not found</ha-card>`;
    const playing = s.state === "playing";
    const active = ["playing", "paused", "on", "idle", "buffering"].includes(s.state);
    const name = c.name ?? shortName(this.hass, c.entity);
    const art = s.attributes.entity_picture as string | undefined;
    const vol = s.attributes.volume_level as number | undefined;
    const muted = !!s.attributes.is_volume_muted;
    const stop = (fn: () => void) => (ev: Event) => {
      ev.stopPropagation();
      fn();
    };
    const btn = (icon: string, label: string, fn: () => void) =>
      html`<button class="b" aria-label=${label} title=${label} @click=${stop(fn)}><ha-icon .icon=${icon}></ha-icon></button>`;
    const controls = active
      ? [
          has(s, F.PREVIOUS) ? btn("mdi:skip-previous", "Previous", () => this._call("media_previous_track")) : nothing,
          has(s, F.PAUSE) || has(s, F.PLAY)
            ? btn(playing ? "mdi:pause" : "mdi:play", playing ? "Pause" : "Play", () => this._call("media_play_pause"))
            : has(s, F.STOP) && playing
              ? btn("mdi:stop", "Stop", () => this._call("media_stop"))
              : nothing,
          has(s, F.NEXT) ? btn("mdi:skip-next", "Next", () => this._call("media_next_track")) : nothing,
        ]
      : [];
    const showVol = active && c.volume !== false && has(s, F.VOLUME_SET) && vol !== undefined;
    const power =
      !active && s.state === "off" && has(s, F.TURN_ON) ? btn("mdi:power", "Turn on", () => this._call("turn_on")) : nothing;
    return html`<ha-card class="clickable ${playing ? "playing" : ""}" @click=${() => moreInfo(this, c.entity)}>
      <div class="row">
        <div class="ic" style=${art ? `background-image:url(${art})` : ""}>
          ${art ? nothing : html`<ha-icon .icon=${s.attributes.icon ?? (playing ? "mdi:play-circle" : "mdi:speaker")}></ha-icon>`}
        </div>
        <div class="tx">
          <div class="n ellipsis">${name}</div>
          <div class="s ellipsis">${mediaLine(s)}${showVol ? html` · ${Math.round(vol! * 100)}%` : nothing}</div>
        </div>
        ${power}
      </div>
      ${controls.length || showVol
        ? html`<div class="ctl">
            ${controls}
            ${showVol
              ? html`${has(s, F.VOLUME_MUTE)
                    ? btn(muted ? "mdi:volume-off" : "mdi:volume-high", muted ? "Unmute" : "Mute", () =>
                        this._call("volume_mute", { is_volume_muted: !muted }),
                      )
                    : nothing}
                  <input
                    class="vol"
                    type="range"
                    min="0"
                    max="100"
                    aria-label="Volume"
                    .value=${String(Math.round(vol! * 100))}
                    style="--v:${Math.round(vol! * 100)}%"
                    @click=${(ev: Event) => ev.stopPropagation()}
                    @change=${(ev: Event) => this._call("volume_set", { volume_level: Number((ev.target as HTMLInputElement).value) / 100 })}
                  />`
              : nothing}
          </div>`
        : nothing}
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      ha-card {
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        box-sizing: border-box;
        height: 100%;
        justify-content: center;
      }
      .miss {
        color: var(--secondary-text-color);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .ic {
        width: 40px;
        height: 40px;
        flex: none;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--gl-purple) 20%, transparent) center / cover;
      }
      .ic ha-icon {
        --mdc-icon-size: 22px;
        color: var(--gl-purple);
      }
      ha-card:not(.playing) .ic {
        background-color: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      }
      ha-card:not(.playing) .ic ha-icon {
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
      }
      .tx {
        min-width: 0;
        flex: 1;
      }
      .n {
        font-size: 14px;
        font-weight: 600;
      }
      .s {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .b {
        flex: none;
        width: 42px;
        height: 42px;
        border: 0;
        border-radius: 12px;
        display: grid;
        place-items: center;
        cursor: pointer;
        color: var(--primary-text-color);
        background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      }
      .b:hover {
        background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      }
      .b:focus-visible,
      .vol:focus-visible {
        outline: 2px solid var(--gl-purple);
        outline-offset: 2px;
      }
      .b ha-icon {
        --mdc-icon-size: 20px;
      }
      .vol {
        flex: 1;
        min-width: 60px;
        height: 42px;
        margin: 0;
        border-radius: 12px;
        appearance: none;
        -webkit-appearance: none;
        cursor: pointer;
        background: linear-gradient(
          90deg,
          color-mix(in srgb, var(--gl-purple) 45%, transparent) var(--v),
          color-mix(in srgb, var(--primary-text-color) 6%, transparent) var(--v)
        );
      }
      .vol::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 4px;
        height: 22px;
        border-radius: 2px;
        background: var(--primary-text-color);
      }
      .vol::-moz-range-thumb {
        width: 4px;
        height: 22px;
        border: 0;
        border-radius: 2px;
        background: var(--primary-text-color);
      }
    `,
  ];
}

customElements.define("glowline-media-card", GlowlineMediaCard);
registerCard("glowline-media-card", "Glowline Media", "A compact media player: art, what's playing, transport and volume.");
