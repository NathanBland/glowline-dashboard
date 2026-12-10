import { LitElement, type CSSResultGroup } from "lit";
import { property, state } from "lit/decorators.js";
import { tokens } from "./styles";
import type { HomeAssistant, LovelaceCardConfig } from "./ha";

/** Shared card plumbing: config, hass, and a tap/hold gesture. */
export abstract class GlowlineCard<C extends LovelaceCardConfig = LovelaceCardConfig> extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() protected _config!: C;

  static styles: CSSResultGroup = [tokens];

  public setConfig(config: C): void {
    if (!config) throw new Error("Invalid configuration");
    this.validate(config);
    this._config = config;
  }

  /** Throw an Error with a readable message if the config can't work. */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected validate(_config: C): void {}

  public getCardSize(): number {
    return 2;
  }

  /**
   * Bind tap and hold (500 ms) to handlers. Returns the event listeners for
   * a lit template: <div @pointerdown=${g.down} @pointerup=${g.up} ...>.
   */
  protected gesture(onTap: () => void, onHold?: () => void) {
    let timer: number | undefined;
    let held = false;
    const clear = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    return {
      down: (ev: PointerEvent) => {
        if (ev.button !== 0) return;
        held = false;
        if (onHold) {
          timer = window.setTimeout(() => {
            held = true;
            onHold();
          }, 500);
        }
      },
      up: () => {
        clear();
        if (!held) onTap();
        held = false;
      },
      cancel: () => {
        clear();
        held = false;
      },
      key: (ev: KeyboardEvent) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          onTap();
        }
      },
    };
  }

  protected haptic(kind: "light" | "success" | "warning" = "light"): void {
    this.dispatchEvent(new CustomEvent("haptic", { detail: kind, bubbles: true, composed: true }));
  }
}
