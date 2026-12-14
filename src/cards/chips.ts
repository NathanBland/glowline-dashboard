import { html, css, nothing } from "lit";
import { activeRgb, tokens, type ColorSetting } from "../shared/styles";
import { GlowlineCard } from "../shared/base";
import { ACTIVE_COLOR_FIELD, formEditor } from "../shared/editor";
import {
  domain,
  friendlyName,
  moreInfo,
  navigate,
  numeric,
  registerCard,
  type HomeAssistant,
  type LovelaceCardConfig,
} from "../shared/ha";
import { areaAccent, areaIcon, byDomain, doorLocks, shortName, garageDoors, lightsOn, primaryClimate, roomPlayers, temperatureOf } from "../shared/model";

export type ChipType =
  | "people"
  | "lock"
  | "garage"
  | "lights"
  | "climate"
  | "media"
  | "vacuum"
  | "printer"
  | "latency"
  | "entity"
  | "area";

export interface ChipConfig {
  type: ChipType;
  entity?: string;
  entities?: string[];
  area?: string;
  name?: string;
  /** For one entity: the label before its state ("Front door" → "Front door locked"). */
  label?: string;
  icon?: string;
  path?: string;
  /** Accent "r,g,b" for an area chip when its page is open. */
  accent?: string;
}

export interface ChipsConfig extends LovelaceCardConfig {
  chips?: ChipConfig[];
  hidden_entities?: string[];
  /** Color of the lights chip when lights are on. Default: white (dark theme), yellow (light theme). */
  active_color?: ColorSetting;
}

export interface ChipView {
  key: string;
  icon: string;
  text: string;
  color?: string;
  alert?: boolean;
  active?: boolean;
  /** A room switcher chip (smaller, so ten fit on a desktop). */
  room?: boolean;
  /** "r,g,b" for the active chip; default: the theme's primary color. */
  accent?: string;
  tap?: () => void;
}

const AUTO: ChipType[] = ["people", "lock", "garage", "lights", "climate", "media", "vacuum", "printer", "latency"];

/** Build the visible chips. Exported for tests. */
export function buildChips(
  hass: HomeAssistant,
  config: ChipsConfig,
  open: (id: string) => void,
  go: (path: string) => void,
): ChipView[] {
  const hidden = config.hidden_entities ?? [];
  const list: ChipConfig[] = config.chips ?? AUTO.map((type) => ({ type }));
  const out: ChipView[] = [];
  const st = (id: string) => hass.states[id];
  for (const [i, c] of list.entries()) {
    const key = `${c.type}-${i}`;
    const ids = (_d: string, fallback: () => string[]): string[] => c.entities ?? (c.entity ? [c.entity] : fallback());
    switch (c.type) {
      case "people": {
        const people = ids("person", () => byDomain(hass, "person", hidden));
        if (!people.length) break;
        const home = people.filter((id) => st(id)?.state === "home").length;
        out.push({
          key,
          icon: c.icon ?? (home ? "mdi:home-account" : "mdi:home-outline"),
          text: c.name ?? (home ? `${home} home` : "Away"),
          color: home ? "var(--gl-win)" : undefined,
          tap: () => open(people[0]),
        });
        break;
      }
      case "lock": {
        const locks = ids("lock", () => doorLocks(hass, hidden));
        if (!locks.length) break;
        const open_ = locks.filter((id) => st(id) && st(id).state !== "locked");
        out.push({
          key,
          icon: c.icon ?? (open_.length ? "mdi:lock-open-variant" : "mdi:lock"),
          text:
            c.name ??
            (locks.length === 1
              ? `${c.label ?? friendlyName(hass, locks[0])} ${st(locks[0])?.state ?? "unknown"}`
              : open_.length
                ? open_.length === 1
                  ? `${friendlyName(hass, open_[0])} unlocked`
                  : `${open_.length} unlocked`
                : "Doors locked"),
          alert: open_.length > 0,
          tap: () => open(open_[0] ?? locks[0]),
        });
        break;
      }
      case "garage": {
        const doors = ids("cover", () => garageDoors(hass, hidden));
        if (!doors.length) break;
        const open_ = doors.filter((id) => st(id) && st(id).state !== "closed");
        out.push({
          key,
          icon: c.icon ?? (open_.length ? "mdi:garage-open-variant" : "mdi:garage-variant"),
          text: c.name ?? (open_.length ? `${open_.length} garage open` : "Garage closed"),
          alert: open_.length > 0,
          tap: () => open(open_[0] ?? doors[0]),
        });
        break;
      }
      case "lights": {
        const on = c.entities ? c.entities.filter((id) => st(id)?.state === "on") : lightsOn(hass, hidden);
        out.push({
          key,
          icon: c.icon ?? (on.length ? "mdi:lightbulb-group" : "mdi:lightbulb-group-off-outline"),
          text: c.name ?? `${on.length} lights on`,
          color: on.length ? `rgb(${activeRgb(hass.themes?.darkMode, config.active_color).join(",")})` : undefined,
          tap: on.length ? () => open(on[0]) : undefined,
        });
        break;
      }
      case "climate": {
        const id = c.entity ?? primaryClimate(hass, byDomain(hass, "climate", hidden));
        const s = id ? st(id) : undefined;
        if (!s) break;
        const t = temperatureOf(s);
        const action = s.attributes.hvac_action as string | undefined;
        out.push({
          key,
          icon: c.icon ?? (action === "heating" ? "mdi:fire" : action === "cooling" ? "mdi:snowflake" : "mdi:thermostat"),
          text: c.name ?? `${t === undefined ? "–" : Math.round(t)}°${s.attributes.temperature ? ` · set ${Math.round(s.attributes.temperature)}°` : ""}`,
          color: action === "heating" ? "var(--gl-amber)" : action === "cooling" ? "var(--gl-cyan)" : undefined,
          tap: () => open(id!),
        });
        break;
      }
      case "media": {
        const players = ids("media_player", () => roomPlayers(hass, byDomain(hass, "media_player", hidden)));
        const playing = players.filter((id) => st(id)?.state === "playing");
        const awake = players.filter((id) => ["paused", "on", "idle"].includes(st(id)?.state ?? ""));
        const id = playing[0] ?? awake[0];
        if (!id) break;
        const s = st(id);
        out.push({
          key,
          icon: c.icon ?? (playing.length ? "mdi:play-circle" : "mdi:television-play"),
          text:
            c.name ??
            s.attributes.media_title ??
            s.attributes.app_name ??
            (s.attributes.device_class === "tv" || /\btv\b/i.test(shortName(hass, id)) ? "TV on" : `${shortName(hass, id)} on`),
          color: "var(--gl-purple)",
          tap: () => open(id),
        });
        break;
      }
      case "vacuum": {
        const vacs = ids("vacuum", () => byDomain(hass, "vacuum", hidden));
        const known = vacs.filter((id) => st(id));
        if (!known.length) break;
        const busy = known.filter((id) => ["cleaning", "returning"].includes(st(id).state));
        const err = known.filter((id) => st(id).state === "error");
        const id = err[0] ?? busy[0] ?? known[0];
        const state = st(id).state.replace(/_/g, " ");
        out.push({
          key,
          icon: c.icon ?? "mdi:robot-vacuum",
          text: c.name ?? (err.length ? "Vacuum stuck" : state.charAt(0).toUpperCase() + state.slice(1)),
          alert: err.length > 0,
          color: busy.length ? "var(--gl-cyan)" : undefined,
          tap: () => open(id),
        });
        break;
      }
      case "printer": {
        const id = c.entity ?? Object.keys(hass.states).find((x) => x.endsWith("_print_progress") && !hidden.includes(x));
        if (!id) break;
        const status = st(id.replace(/_print_progress$/, "_print_status"))?.state;
        const pct = numeric(st(id));
        const running = status ? ["running", "prepare", "pause", "printing"].includes(status) : !!pct;
        const text = running
          ? `Printing ${Math.round(pct ?? 0)}%`
          : status === "finish"
            ? "Print done"
            : status === "failed"
              ? "Print failed"
              : "Printer idle";
        out.push({
          key,
          icon: c.icon ?? "mdi:printer-3d-nozzle",
          text: c.name ?? text,
          alert: status === "failed",
          color: running ? "var(--gl-cyan)" : undefined,
          tap: () => open(id),
        });
        break;
      }
      case "latency": {
        const id = c.entity;
        const v = id ? numeric(st(id)) : undefined;
        if (!id || v === undefined) break;
        out.push({
          key,
          icon: c.icon ?? "mdi:web",
          text: c.name ?? `${Math.round(v)} ms`,
          alert: v > 150,
          tap: () => open(id),
        });
        break;
      }
      case "entity": {
        const id = c.entity;
        const s = id ? st(id) : undefined;
        if (!s) break;
        const unit = s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : "";
        out.push({
          key,
          icon: c.icon ?? s.attributes.icon ?? `mdi:${domain(id!) === "sensor" ? "gauge" : "toggle-switch"}`,
          text: c.name ?? `${s.state}${unit}`,
          tap: () => open(id!),
        });
        break;
      }
      case "area": {
        const area = c.area ? hass.areas?.[c.area] : undefined;
        if (!area && !c.name) break;
        const path = c.path ?? c.area ?? "";
        out.push({
          key,
          icon: c.icon ?? areaIcon(hass, c.area, "mdi:texture-box"),
          text: c.name ?? area!.name,
          active: !!path && location.pathname.endsWith(`/${path.replace(/^\//, "")}`),
          room: true,
          accent: c.accent ?? (c.area ? areaAccent(hass, c.area) : undefined),
          tap: () => go(path),
        });
        break;
      }
    }
  }
  return out;
}

export class GlowlineChipsCard extends GlowlineCard<ChipsConfig> {
  static getConfigElement() {
    return formEditor([
      {
        name: "chips",
        label: "Chips (a list; leave empty for automatic chips)",
        helper: "Each chip has a type: people, lock, garage, lights, climate, media, vacuum, printer, latency, entity or area.",
        selector: { object: {} },
      },
      {
        name: "hidden_entities",
        label: "Leave out these entities",
        selector: { entity: { multiple: true } },
      },
      ACTIVE_COLOR_FIELD,
    ]);
  }

  static getStubConfig() {
    return { type: "custom:glowline-chips-card" };
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: "full", rows: 1 };
  }

  private _go = (path: string) => {
    this.haptic("light");
    navigate(path.startsWith("/") ? path : `${location.pathname.replace(/\/[^/]*$/, "")}/${path}`);
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const chips = buildChips(this.hass, this._config, (id) => moreInfo(this, id), this._go);
    if (!chips.length) return nothing;
    return html`<div class="row" role="list">
      ${chips.map(
        (c) => html`<button
          class="chip ${c.alert ? "alert" : ""} ${c.active ? "active" : ""} ${c.room ? "room" : ""}"
          role="listitem"
          @click=${c.tap}
          ?disabled=${!c.tap}
          aria-current=${c.active ? "page" : "false"}
          style=${c.accent ? `--acc:${c.accent}` : ""}
        >
          <ha-icon .icon=${c.icon} style=${c.color ? `color:${c.color}` : ""}></ha-icon><span>${c.text}</span>
        </button>`,
      )}
    </div>`;
  }

  // Keep the current room's chip in view when the row scrolls.
  protected updated() {
    const active = this.shadowRoot?.querySelector<HTMLElement>(".chip.active");
    const row = active?.parentElement;
    if (!active || !row || row.scrollWidth <= row.clientWidth) return;
    const left = active.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + active.offsetWidth > row.scrollLeft + row.clientWidth * 0.9)
      row.scrollLeft = Math.max(0, left - row.clientWidth / 2 + active.offsetWidth / 2);
  }

  static styles = [
    tokens,
    css`
      .row {
        display: flex;
        flex-wrap: nowrap;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 2px 4px;
        -webkit-overflow-scrolling: touch;
        mask-image: linear-gradient(90deg, #000 92%, transparent);
        -webkit-mask-image: linear-gradient(90deg, #000 92%, transparent);
      }
      .row::-webkit-scrollbar {
        display: none;
      }
      .chip {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 34px;
        padding: 0 11px;
        border: none;
        border-radius: 10px;
        background: var(--gl-card);
        color: var(--gl-text);
        font: 600 12.5px var(--gl-font);
        cursor: pointer;
        white-space: nowrap;
        max-width: 240px;
      }
      .chip.room {
        gap: 6px;
      }
      .chip span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chip:disabled {
        cursor: default;
      }
      .chip ha-icon {
        --mdc-icon-size: 16px;
        flex: none;
      }
      .chip.alert {
        background: rgba(255, 80, 80, 0.16);
        box-shadow: inset 0 0 0 1px rgba(255, 99, 99, 0.55);
        animation: gl-alert 1.8s infinite;
      }
      .chip.alert ha-icon {
        color: var(--gl-loss);
      }
      .chip.active {
        background: color-mix(in srgb, var(--gl-primary) 22%, var(--gl-card));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gl-primary) 70%, transparent);
      }
      .chip.active[style*="--acc"] {
        background: color-mix(in srgb, rgb(var(--acc)) 24%, var(--gl-card));
        box-shadow: inset 0 0 0 1px rgba(var(--acc), 0.75);
      }
      .chip.active[style*="--acc"] ha-icon {
        color: rgb(var(--acc));
      }
      .chip:focus-visible {
        outline: 2px solid var(--gl-primary);
        outline-offset: 2px;
      }
    `,
  ];
}

customElements.define("glowline-chips-card", GlowlineChipsCard);
registerCard("glowline-chips-card", "Glowline Chips", "Status chips: people, locks, garage, lights, climate, media and more.");
