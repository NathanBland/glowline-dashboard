import { html, css, nothing } from "lit";
import { tokens } from "../shared/styles";
import { GlowlineCard } from "../shared/base";
import { formEditor } from "../shared/editor";
import { moreInfo, numeric, registerCard, type HomeAssistant, type LovelaceCardConfig } from "../shared/ha";

export interface PrinterConfig extends LovelaceCardConfig {
  /** Print progress sensor (percent). Other sensors are found from its prefix. */
  progress_entity: string;
  status_entity?: string;
  stage_entity?: string;
  remaining_entity?: string;
  file_entity?: string;
  name?: string;
}

const PRINTING = ["running", "prepare", "pause", "printing"];

/** Find a sibling sensor of the progress sensor, e.g. sensor.<p>_print_progress → sensor.<p>_current_stage. */
export function printerSibling(hass: HomeAssistant, progress: string, suffix: string): string | undefined {
  const base = progress.replace(/_print_progress$/, "");
  const id = `${base}_${suffix}`;
  return hass.states[id] ? id : undefined;
}

export function formatRemaining(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min left` : `${m} min left`;
}

export class GlowlinePrinterCard extends GlowlineCard<PrinterConfig> {
  static getConfigElement() {
    return formEditor([
      { name: "progress_entity", label: "Print progress sensor", required: true, selector: { entity: { domain: "sensor" } } },
      { name: "name", label: "Name (default: the printer's device name)", selector: { text: {} } },
      {
        type: "expandable",
        name: "",
        title: "Other sensors (default: found from the progress sensor)",
        schema: [
          { name: "status_entity", label: "Print status", selector: { entity: { domain: "sensor" } } },
          { name: "stage_entity", label: "Current stage", selector: { entity: { domain: "sensor" } } },
          { name: "remaining_entity", label: "Remaining time (minutes)", selector: { entity: { domain: "sensor" } } },
          { name: "file_entity", label: "File name", selector: { entity: { domain: "sensor" } } },
        ],
      },
    ]);
  }

  static getStubConfig(hass: any) {
    const id = hass ? Object.keys(hass.states).find((x) => x.endsWith("_print_progress")) : undefined;
    return { type: "custom:glowline-printer-card", progress_entity: id ?? "sensor.example_printer_print_progress" };
  }

  protected validate(config: PrinterConfig) {
    if (!config.progress_entity) throw new Error("Set progress_entity to the printer's progress sensor.");
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 12, rows: 2 };
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const hass = this.hass;
    const c = this._config;
    const sib = (key: keyof PrinterConfig, suffix: string) =>
      (c[key] as string | undefined) ?? printerSibling(hass, c.progress_entity, suffix);
    const st = (id?: string) => (id ? hass.states[id] : undefined);
    const pct = numeric(st(c.progress_entity)) ?? 0;
    const status = st(sib("status_entity", "print_status"))?.state ?? "unknown";
    const stage = (st(sib("stage_entity", "current_stage"))?.state ?? "").replace(/_/g, " ");
    const rem = numeric(st(sib("remaining_entity", "remaining_time"))) ?? 0;
    const file = st(sib("file_entity", "gcode_filename"))?.state;
    const printing = PRINTING.includes(status);
    const title = printing
      ? status === "pause"
        ? "Paused"
        : "Printing"
      : status === "finish"
        ? "Print finished"
        : status === "failed"
          ? "Print failed"
          : "Idle";
    const entry = hass.entities?.[c.progress_entity];
    const device = entry?.device_id ? hass.devices?.[entry.device_id]?.name : undefined;
    const name = c.name ?? device ?? "3D printer";
    const detail = printing
      ? [formatRemaining(rem), stage].filter(Boolean).join(" · ")
      : file && !["unknown", "unavailable", ""].includes(file)
        ? file
        : "Ready for the next print";
    return html`<ha-card class="clickable" @click=${() => moreInfo(this, c.progress_entity)}>
      <div class="pr ${printing ? "live" : ""}">
        <div class="ring" style="--p:${printing || status === "finish" ? pct : 0}">
          <div class="in"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon></div>
        </div>
        <div class="tx">
          <div class="k ellipsis">${name}</div>
          <div class="t">${title}${printing ? ` · ${Math.round(pct)}%` : ""}</div>
          <div class="s">${detail}</div>
        </div>
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    css`
      .pr {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px 18px;
        height: 100%;
        box-sizing: border-box;
      }
      .ring {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        flex: none;
        display: grid;
        place-items: center;
        background: conic-gradient(var(--gl-cyan) calc(var(--p) * 1%), var(--gl-w10) 0);
      }
      .pr.live .ring {
        animation: glowp 2.6s ease-in-out infinite;
      }
      @keyframes glowp {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(126, 231, 255, 0);
        }
        50% {
          box-shadow: 0 0 24px 2px rgba(126, 231, 255, 0.45);
        }
      }
      .in {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--card-background-color) 85%, #10142a);
        display: grid;
        place-items: center;
      }
      .in ha-icon {
        --mdc-icon-size: 24px;
        color: var(--gl-cyan);
      }
      .tx {
        min-width: 0;
      }
      .k {
        font-size: 12px;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
        font-weight: 600;
      }
      .t {
        font-size: 17px;
        font-weight: 650;
        margin-top: 2px;
      }
      .s {
        font-size: 13px;
        color: color-mix(in srgb, var(--primary-text-color) 68%, transparent);
        margin-top: 2px;
        word-break: break-word;
      }
    `,
  ];
}

customElements.define("glowline-printer-card", GlowlinePrinterCard);
registerCard("glowline-printer-card", "Glowline Printer", "3D printer progress ring, stage and time left (Bambu Lab).");
