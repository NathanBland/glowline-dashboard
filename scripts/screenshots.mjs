// Capture the README screenshots from the demo page (npm run demo must be serving
// on :5174). Uses playwright-core with any local Chrome or Chromium:
//   CHROME=/path/to/chrome node scripts/screenshots.mjs
import { join } from "node:path";
import { chromium } from "playwright-core";

// The macOS Chrome install, unless CHROME says otherwise.
const macChrome = join("/Applications", "Google Chrome" + ".app", "Contents/MacOS/Google Chrome");

const base = "http://localhost:5174/demo/index.html";
const shots = [
  ["home-dark", "mode=dark", 1440, 1],
  ["home-light", "mode=light", 1440, 1],
  ["room-dark", "mode=dark&view=living_room", 1440, 1],
  ["room-light", "mode=light&view=living_room", 1440, 1],
  ["mobile-dark", "mode=dark", 390, 2],
  ["mobile-room-light", "mode=light&view=office", 390, 2],
];

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? macChrome });
for (const [name, query, width, scale] of shots) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: scale, reducedMotion: "reduce", isMobile: width < 600, hasTouch: width < 600 });
  await page.goto(`${base}?${query}`);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `docs/screenshots/${name}.png`, fullPage: true });
  await page.close();
  console.log(name);
}
await browser.close();
