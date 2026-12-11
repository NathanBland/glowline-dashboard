import { LitElement, type CSSResultGroup, type PropertyValues } from "lit";
import { state } from "lit/decorators.js";
import { tokens } from "./styles";
import type { HomeAssistant, LovelaceCardConfig } from "./ha";
import { hassChanged, trackHass, type HassReads } from "./track";

/** Shared card plumbing: config, hass, and a tap/hold gesture. */
export abstract class GlowlineCard<C extends LovelaceCardConfig = LovelaceCardConfig> extends LitElement {
  @state() protected _config!: C;

  static styles: CSSResultGroup = [tokens];
  static properties = { hass: { attribute: false, noAccessor: true } };

  /**
   * Skip a render when only hass changed and none of the entities the last
   * render read did. Home Assistant hands every card a new hass on each state
   * change anywhere in the home (several per second), so without this every
   * card re-renders all the time. Cards that pass hass on to native cards
   * turn it off.
   */
  protected static trackEntities = true;

  private _hass?: HomeAssistant;
  /** hass with its states wrapped to record reads, set only while rendering. */
  private _hassView?: HomeAssistant;
  private _reads?: HassReads;

  public get hass(): HomeAssistant | undefined {
    return this._hassView ?? this._hass;
  }

  public set hass(value: HomeAssistant | undefined) {
    const old = this._hass;
    this._hass = value;
    this.requestUpdate("hass", old);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!(this.constructor as typeof GlowlineCard).trackEntities) return true;
    if (!this._reads || changed.size !== 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    return !old || !this._hass || hassChanged(old, this._hass, this._reads);
  }

  protected update(changed: PropertyValues): void {
    if (!this._hass || !(this.constructor as typeof GlowlineCard).trackEntities) {
      super.update(changed);
      return;
    }
    const tracked = trackHass(this._hass);
    this._hassView = tracked.hass;
    try {
      super.update(changed);
    } finally {
      this._hassView = undefined;
    }
    this._reads = tracked.done();
  }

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
