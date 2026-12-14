import { css, unsafeCSS } from "lit";
import type { HassEntity } from "./ha";

/**
 * Design tokens. Every color derives from the active HA theme with
 * color-mix(), so the cards follow light and dark mode on their own.
 * Accents are tuned for dark and pulled toward the text color, which
 * darkens them on light themes and lightens them on dark ones.
 */
export const tokens = css`
  :host {
    --gl-font: "Inter Variable", Inter, system-ui, -apple-system, "SF Pro Text", Roboto, sans-serif;
    --gl-radius: 10.4px;
    --gl-text: var(--primary-text-color);
    --gl-muted: var(--secondary-text-color);
    --gl-card: color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color, var(--ha-card-background)));
    --gl-w3: color-mix(in srgb, var(--primary-text-color) 3%, transparent);
    --gl-w6: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    --gl-w10: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    --gl-w16: color-mix(in srgb, var(--primary-text-color) 16%, transparent);
    --gl-w24: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    --gl-win: color-mix(in srgb, #7dffbc 62%, var(--primary-text-color));
    --gl-loss: color-mix(in srgb, #ff9b9b 62%, var(--primary-text-color));
    --gl-amber: color-mix(in srgb, #ffd28a 62%, var(--primary-text-color));
    --gl-cyan: color-mix(in srgb, #7ee7ff 62%, var(--primary-text-color));
    --gl-purple: color-mix(in srgb, #c9a2ff 62%, var(--primary-text-color));
    --gl-primary: var(--primary-color, #3396ff);
    display: block;
    font-family: var(--gl-font);
    color: var(--gl-text);
    -webkit-tap-highlight-color: transparent;
  }
  ha-card {
    background: var(--gl-card);
    border: none;
    border-radius: var(--gl-radius);
    box-shadow: none;
    overflow: hidden;
    position: relative;
    height: 100%;
    box-sizing: border-box;
    transition:
      background 0.6s ease,
      box-shadow 0.6s ease,
      transform 0.25s ease;
  }
  .clickable {
    cursor: pointer;
    user-select: none;
  }
  .muted {
    color: var(--gl-muted);
  }
  .ellipsis {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }
  @keyframes gl-breathe {
    0%,
    100% {
      opacity: 0.75;
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes gl-neon {
    0%,
    100% {
      filter: brightness(0.92);
    }
    50% {
      filter: brightness(1.12);
    }
  }
  @keyframes gl-alert {
    0% {
      box-shadow: 0 0 0 0 rgba(255, 99, 99, 0.5);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(255, 99, 99, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(255, 99, 99, 0);
    }
  }
  @keyframes gl-ping {
    0% {
      box-shadow: 0 0 0 0 rgba(92, 242, 165, 0.55);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(92, 242, 165, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(92, 242, 165, 0);
    }
  }
  @keyframes gl-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
    }
  }
`;

export type RGB = [number, number, number];

/** The old warm amber, still available as active_color: warm. */
export const WARM: RGB = [255, 193, 7];
export const WHITE: RGB = [255, 255, 255];
export const YELLOW: RGB = [250, 204, 21];

/** A color for active_color: a name, "#rrggbb", "r,g,b" or [r, g, b]. */
export type ColorSetting = string | number[];

const NAMED: Record<string, RGB> = { white: WHITE, yellow: YELLOW, warm: WARM, amber: WARM };

export function parseColor(c?: ColorSetting): RGB | undefined {
  if (Array.isArray(c)) return c.length === 3 && c.every((n) => Number.isFinite(n)) ? (c.map(Number) as RGB) : undefined;
  if (typeof c !== "string" || !c.trim()) return undefined;
  const v = c.trim().toLowerCase();
  if (NAMED[v]) return NAMED[v];
  const hex = /^#?([0-9a-f]{6})$/.exec(v);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)) as RGB;
  const parts = v.split(",").map((n) => Number(n.trim()));
  return parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? (parts as RGB) : undefined;
}

/**
 * The glow for a light that is on with no color of its own (or plain white).
 * Default: bright white on a dark theme, bright yellow on a light one, where
 * a white glow would vanish against the pale cards.
 */
export function activeRgb(darkMode: boolean | undefined, setting?: ColorSetting): RGB {
  return parseColor(setting) ?? (darkMode ? WHITE : YELLOW);
}

/** A light's color for the neon; white or no color gets the active color. */
export function lightRgb(s: HassEntity | undefined, active: RGB = YELLOW): RGB {
  const rgb = s?.attributes.rgb_color as RGB | undefined;
  if (!rgb || rgb.length !== 3) return active;
  if (Math.min(...rgb) > 225) return active;
  return rgb;
}

export function averageRgb(colors: RGB[], fallback: RGB = YELLOW): RGB {
  if (!colors.length) return fallback;
  const sum = colors.reduce((a, c) => [a[0] + c[0], a[1] + c[1], a[2] + c[2]], [0, 0, 0]);
  return sum.map((v) => Math.round(v / colors.length)) as RGB;
}

const r3 = (n: number): string => String(Math.round(n * 1000) / 1000);
const r1 = (n: number): string => String(Math.round(n * 10) / 10);
export const rgbCss = (c: RGB, a = 1): string => `rgba(${c[0]},${c[1]},${c[2]},${r3(a)})`;

/** Brightness fraction f = brightness / 255, clamped to 0..1. Missing brightness counts as full. */
export const brightnessFraction = (brightness: number | undefined | null): number =>
  Math.max(0, Math.min(1, (brightness ?? 255) / 255));

/**
 * The "alive" neon for a single light, with f = brightness / 255:
 * gradient alpha 0.05+0.20f to 0.02+0.06f, a 1px inset ring at 0.35+0.55f,
 * a glow of blur 3+15f, spread -3+2f, alpha 0.15+0.5f, and a wide glow of
 * blur 6+40f, alpha 0.1+0.55f. Returns inline declarations for ha-card.
 */
export function aliveStyle(color: RGB, f: number): string {
  const bg =
    `linear-gradient(145deg, ${rgbCss(color, 0.05 + 0.2 * f)} 0%, ${rgbCss(color, 0.02 + 0.06 * f)} 55%, ` +
    `color-mix(in srgb, var(--primary-text-color) 9%, transparent) 100%)`;
  const shadow =
    `inset 0 0 0 1px ${rgbCss(color, 0.35 + 0.55 * f)}, ` +
    `0 0 ${r1(3 + 15 * f)}px ${r1(-3 + 2 * f)}px ${rgbCss(color, 0.15 + 0.5 * f)}, ` +
    `0 0 ${r1(6 + 40 * f)}px -10px ${rgbCss(color, 0.1 + 0.55 * f)}`;
  return `background:${bg};box-shadow:${shadow};--gl-rgb:${color.join(",")};`;
}

export const unsafe = unsafeCSS;
