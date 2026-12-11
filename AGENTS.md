# Notes for contributors and coding agents

Glowline is a set of Lit + TypeScript Lovelace cards and a dashboard strategy,
bundled into one file, `dist/glowline.js`.

## Layout

- `src/shared/`: Home Assistant types and helpers (`ha.ts`), design tokens and
  the brightness-scaled neon (`styles.ts`), room and scene logic (`model.ts`),
  game card data logic (`game.ts`), the card base class and the `ha-form` editor.
- `src/cards/`: one file per card. Each registers itself in `window.customCards`
  and has a visual editor.
- `src/strategy/`: the `custom:glowline` dashboard strategy. `build.ts` is pure
  and unit-tested; `strategy.ts` registers the element.
- `NOTICE.md`: third-party licenses for code bundled into `dist/glowline.js`
  (Lit). Update it when a new runtime dependency lands in the bundle.
- `test/`: vitest tests against a made-up home in `test/fake-hass.ts`.
- `demo/`: a page that renders the strategy outside Home Assistant with a
  made-up home (`demo/home.ts`); native HA cards are simple stand-ins.
  `npm run demo` serves it; `scripts/screenshots.mjs` refreshes the README
  screenshots from it.

`dist/glowline.js` is committed, because the Marketplace (HACS) serves it from the repository.
Rebuild it with `npm run build` whenever `src/` changes; CI fails if it is stale.

## Style

US English (color, favorite), °F first in examples. card-mod is the one
required custom card (the red glow on open locks and garage doors);
universal-remote-card is optional. No dependency on button-card, layout-card,
mushroom or mini-graph-card. Colors come from Home
Assistant theme variables through `color-mix()`, so cards follow light and dark
themes. Respect `prefers-reduced-motion`.

## Keep the repository free of real setups

Tests, fixtures, README and other docs, and code use **made-up values only**:
teams, venues, channel names, hosts, IP addresses, area names and entity IDs.
Never use the maintainer's or anyone else's real setup. Good examples:
"Summit Peaks", `sensor.peaks`, `light.den_lamp`, `http://homeassistant.test:8123`.

This is enforced by `scripts/check_sanitized.py`, which runs in CI and as a
pre-commit hook. It fails with `file:line` for:

- **Networks:** private, CGNAT/Tailscale, link-local and public IPv4 addresses,
  IPv6 ULA and link-local addresses, and MAC addresses. Use 192.0.2.x,
  198.51.100.x or 203.0.113.x, 2001:db8::, and 00:00:5E:00:53:xx.
- **Hostnames:** home network names (`.lan`, `.home`, `.home.arpa`, `.local`,
  ...), remote-access and dynamic DNS names, and any other host outside an
  allowlist of example and documentation hosts. It also reads a property access
  ending in `.us`, `.home`, `.info` and other top-level domains as a hostname,
  so pick property names that don't end in one.
- **Secrets:** JWTs (such as Home Assistant tokens), GitHub, AWS and Slack
  tokens, private keys, `Authorization` headers and real-looking key, token or
  password values, and long token-like strings.
- **Personal details:** email addresses outside example domains, home
  directories (use `~` or `<user>`) and latitude/longitude pairs.
- **Private denylist:** terms in a file that is never committed,
  `~/.config/sanitize/denylist.txt` (or the file in `$SANITIZE_DENYLIST_FILE`)
  locally and the `SANITIZE_DENYLIST` secret in CI. A match is reported as
  "denylisted term" with the file and line, never the term.

CI also scans the whole git history with gitleaks (`.gitleaks.toml`).

## Checks

```bash
npm ci
npm run build
npm run check   # eslint, tsc, vitest and the sanitize lint
```
