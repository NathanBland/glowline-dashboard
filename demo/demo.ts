// Demo page: renders the strategy's output with a made-up home, outside Home
// Assistant. Native HA cards are drawn as simple stand-ins. For screenshots
// and quick visual checks only: `npm run demo`, then open demo/index.html.
import * as mdi from "@mdi/js";
import { LitElement, css, html } from "lit";
import "../src/glowline";
import { buildDashboard } from "../src/strategy/build";
import { demoConfig, demoHass, withLast3 } from "./home";

// ── stand-ins for HA elements ───────────────────────────────────────────────
const iconPath = (name = ""): string => {
  const key = "mdi" + name.replace(/^mdi:/, "").replace(/(^|-)([a-z0-9])/g, (_m, _d, c: string) => c.toUpperCase());
  return (mdi as Record<string, string>)[key] ?? mdi.mdiHelpCircleOutline;
};

class HaIcon extends LitElement {
  static properties = { icon: { type: String } };
  icon = "";
  static styles = css`
    :host { display: inline-flex; width: var(--mdc-icon-size, 24px); height: var(--mdc-icon-size, 24px); vertical-align: middle; }
    svg { width: 100%; height: 100%; fill: currentColor; }
  `;
  render() {
    return html`<svg viewBox="0 0 24 24"><path d=${iconPath(this.icon)}></path></svg>`;
  }
}
customElements.define("ha-icon", HaIcon);

class HaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<style>:host{display:block;background:var(--ha-card-background,var(--card-background-color));border-radius:var(--ha-card-border-radius,12px);color:var(--primary-text-color)}</style><slot></slot>`;
  }
}
customElements.define("ha-card", HaCard);

// ── native card stand-ins ───────────────────────────────────────────────────
const hass = demoHass();
const st = (id: string) => hass.states[id];
const name = (id: string) => st(id)?.attributes.friendly_name ?? id;

function nativeCard(c: any): HTMLElement {
  const el = document.createElement("div");
  el.className = `native ${c.type}`;
  const icon = (i: string) => `<svg viewBox="0 0 24 24"><path d="${iconPath(i)}"/></svg>`;
  switch (c.type) {
    case "heading":
      el.innerHTML = `<div class="heading">${c.icon ? icon(c.icon) : ""}<span>${c.heading}</span></div>`;
      break;
    case "tile": {
      const s = st(c.entity);
      const domain = c.entity.split(".")[0];
      const icons: Record<string, string> = { lock: "mdi:lock", cover: "mdi:garage-variant", vacuum: "mdi:robot-vacuum", sensor: "mdi:access-point-network", fan: "mdi:fan" };
      const unit = s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : "";
      el.innerHTML = `<div class="card tile">${icon(icons[domain] ?? "mdi:toggle-switch")}<div><b>${name(c.entity)}</b><small>${s.state.replace(/_/g, " ")}${unit}</small></div></div>`;
      break;
    }
    case "thermostat": {
      const s = st(c.entity);
      el.innerHTML = `<div class="card thermo"><small>${name(c.entity)}</small><div class="ring"><div><b>${s.attributes.current_temperature}°</b><small>Heating to ${s.attributes.temperature}°F</small></div></div></div>`;
      break;
    }
    case "media-control": {
      const s = st(c.entity);
      el.innerHTML = `<div class="card media"><div class="art">${icon("mdi:music")}</div><div><b>${s.attributes.media_title ?? name(c.entity)}</b><small>${s.attributes.media_artist ?? s.state}</small></div>${icon(s.state === "playing" ? "mdi:pause" : "mdi:play")}</div>`;
      break;
    }
    case "history-graph": {
      const lines = (c.entities as string[]).map((_e, i) => {
        const pts = Array.from({ length: 24 }, (_x, h) => `${(h / 23) * 300},${60 - 15 * i - 18 * Math.sin((h + i * 3) / 4)}`).join(" ");
        return `<polyline points="${pts}" fill="none" stroke="hsl(${30 + i * 50} 80% 60%)" stroke-width="2"/>`;
      });
      el.innerHTML = `<div class="card graph"><small>${c.title}</small><svg viewBox="0 -10 300 100" preserveAspectRatio="none">${lines.join("")}</svg></div>`;
      break;
    }
    case "picture-entity":
      el.innerHTML = `<div class="card camera"><span>${icon("mdi:cctv")} ${name(c.entity)}</span></div>`;
      break;
    default:
      el.innerHTML = `<div class="card">${c.type}</div>`;
  }
  return el;
}

function createCard(c: any): HTMLElement {
  if (typeof c.type === "string" && c.type.startsWith("custom:")) {
    const el = document.createElement(c.type.slice(7)) as any;
    el.setConfig(c);
    el.hass = hass;
    return el;
  }
  return nativeCard(c);
}
(window as any).loadCardHelpers = async () => ({ createCardElement: createCard });

// ── sections layout ─────────────────────────────────────────────────────────
function columnsOf(card: any, el: HTMLElement, span: number): number {
  const opt = card.grid_options?.columns ?? (el as any).getGridOptions?.()?.columns ?? "full";
  return opt === "full" ? 12 * span : Math.min(Number(opt), 12 * span);
}

function render(): void {
  const params = new URLSearchParams(location.search);
  const viewPath = params.get("view") ?? "home";
  document.documentElement.dataset.mode = params.get("mode") ?? "dark";
  const dash = buildDashboard(hass, demoConfig as any);
  const view = dash.views.find((v) => v.path === viewPath) ?? dash.views[0];
    const root = document.getElementById("view")!;
  root.replaceChildren();
  const mobile = window.innerWidth < 870;
  for (const section of view.sections) {
    const span = mobile ? 1 : (section.column_span ?? 1);
    const sec = document.createElement("div");
    sec.className = "section";
    sec.style.gridColumn = `span ${span}`;
    sec.style.gridTemplateColumns = `repeat(${12 * span}, 1fr)`;
    for (const c of section.cards) {
      const conf = withLast3(c);
      const el = createCard(conf);
      el.style.gridColumn = `span ${columnsOf(conf, el, span)}`;
      sec.append(el);
    }
    root.append(sec);
  }
  root.style.gridTemplateColumns = mobile ? "1fr" : "repeat(4, minmax(0, 1fr))";
}

// Room cards navigate with pushState + location-changed; follow them.
const base = location.pathname;
window.addEventListener("location-changed", () => {
  const view = location.pathname.split("/").pop() || "home";
  const params = new URLSearchParams(location.search);
  params.set("view", view);
  history.replaceState(null, "", `${base}?${params}`);
  render();
});
window.addEventListener("resize", () => render());
render();
