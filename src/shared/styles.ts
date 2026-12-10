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

/** Warm white, used when a light reports no color (and in place of pure white). */
export const WARM: RGB = [255, 184, 108];

/** A light's color for the neon. On-tiles are never white. */
export function lightRgb(s?: HassEntity): RGB {
  const rgb = s?.attributes.rgb_color as RGB | undefined;
  if (!rgb || rgb.length !== 3) return WARM;
  if (Math.min(...rgb) > 225) return WARM;
  return rgb;
}

export function averageRgb(colors: RGB[]): RGB {
  if (!colors.length) return WARM;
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
