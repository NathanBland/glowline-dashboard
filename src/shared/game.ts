// Game card data logic: kickoff labels and the "last 3" results.

export interface PastGame {
  win: boolean;
  ours: string;
  theirs: string;
  atHome: boolean;
  opp: string;
  date: string;
}

const dayStart = (d: Date): number => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** "Tonight · 8:00 PM", "Today · 1:00 PM", "Tomorrow · ...", a weekday, or "Dec 15 · ...". */
export function kickoffLabel(date: Date, now: Date, time: (d: Date) => string, locale?: string): string {
  const days = Math.round((dayStart(date) - dayStart(now)) / 864e5);
  const t = time(date);
  if (days === 0) return `${date.getHours() >= 17 ? "Tonight" : "Today"} · ${t}`;
  if (days === 1) return `Tomorrow · ${t}`;
  if (days > 1 && days < 7) return `${date.toLocaleDateString(locale, { weekday: "long" })} · ${t}`;
  return `${date.toLocaleDateString(locale, { month: "short", day: "numeric" })} · ${t}`;
}

/** True in the 3 hours before kickoff (and the first hour after, until the sensor flips to IN). */
export function startsSoon(state: string, date: Date | undefined, now: Date): boolean {
  if (state !== "PRE" || !date) return false;
  const hours = (date.getTime() - now.getTime()) / 36e5;
  return hours < 3 && hours > -1;
}

/**
 * Parse the helper text "W,us,them,@|vs,ABBR,M/D|..." (oldest to newest).
 * The fourth field is "@" for an away game or "vs" for a home game.
 */
export function parseLast3(text: string | undefined): PastGame[] {
  if (!text || ["unknown", "unavailable"].includes(text)) return [];
  return text
    .split("|")
    .map((x) => x.split(",").map((p) => p.trim()))
    .filter((x) => x.length >= 5 && /^[WLT]$/i.test(x[0]))
    .map((x) => ({
      win: x[0].toUpperCase() === "W",
      ours: x[1],
      theirs: x[2],
      atHome: x[3] === "vs",
      opp: x[4],
      date: x[5] ?? "",
    }))
    .slice(-3);
}

export function hexToRgb(hex: string | undefined, fallback = "136,136,136"): string {
  let h = (hex ?? "").replace("#", "").trim();
  if (h.length === 3) h = [...h].map((x) => x + x).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return fallback;
  const n = parseInt(h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
