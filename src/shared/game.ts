// Game card data logic: kickoff labels, the "last 3" results and the ESPN schedule.

export interface PastGame {
  win: boolean;
  ours: string;
  theirs: string;
  atHome: boolean;
  opp: string;
  date: string;
  logo?: string;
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

/** ESPN logo for a team abbreviation. */
export const espnLogo = (league: string, abbr: string): string =>
  `https://a.espncdn.com/i/teamlogos/${league.toLowerCase()}/500/${abbr.toLowerCase()}.png`;

/**
 * Parse the helper text "W,us,them,@|vs,ABBR,M/D|..." (oldest to newest).
 * The fourth field is "@" for an away game or "vs" for a home game.
 */
export function parseLast3(text: string | undefined, league?: string): PastGame[] {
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
      logo: league ? espnLogo(league, x[4]) : undefined,
    }))
    .slice(-3);
}

/** TeamTracker's sport and league attributes to an ESPN API path, e.g. "basketball/nba". */
export function espnPath(sport: string | undefined, league: string | undefined): string | undefined {
  if (!sport || !league) return undefined;
  const map: Record<string, string> = {
    NCAAF: "college-football",
    NCAAM: "mens-college-basketball",
    NCAAW: "womens-college-basketball",
    NCAAVB: "college-volleyball",
    WNBA: "wnba",
  };
  const lg = map[league.toUpperCase()] ?? league.toLowerCase();
  return `${sport.toLowerCase()}/${lg}`;
}

/** Read the last three completed games from an ESPN team schedule response. */
export function parseEspnSchedule(json: any, teamAbbr: string): PastGame[] {
  const events: any[] = json?.events ?? [];
  const abbr = teamAbbr.toUpperCase();
  const done = events
    .map((ev) => ({ ev, c: ev?.competitions?.[0] }))
    .filter(({ c }) => c?.status?.type?.completed)
    .sort((a, b) => Date.parse(a.c.date ?? a.ev.date) - Date.parse(b.c.date ?? b.ev.date));
  const games: PastGame[] = [];
  for (const { ev, c } of done) {
    const comps: any[] = c.competitors ?? [];
    const us = comps.find((x) => x?.team?.abbreviation?.toUpperCase() === abbr);
    const them = comps.find((x) => x !== us);
    if (!us || !them) continue;
    const score = (x: any) => String(x?.score?.displayValue ?? x?.score?.value ?? x?.score ?? "");
    const d = new Date(c.date ?? ev.date);
    games.push({
      win: us.winner === true || (us.winner === undefined && Number(score(us)) > Number(score(them))),
      ours: score(us),
      theirs: score(them),
      atHome: us.homeAway === "home",
      opp: them.team?.abbreviation ?? "?",
      date: `${d.getMonth() + 1}/${d.getDate()}`,
      logo: them.team?.logos?.[0]?.href ?? them.team?.logo,
    });
  }
  return games.slice(-3);
}

export interface Last3Cache {
  stamp: string;
  at: number;
  games: PastGame[];
}

const TWELVE_HOURS = 12 * 3600e3;

/**
 * Decide whether to fetch the schedule again. Fetch when there is no cache,
 * when the sensor has moved to a new PRE game, or every 12 hours. Never fetch
 * during IN or POST, so a game that just ended doesn't show twice.
 */
export function needsRefresh(cache: Last3Cache | undefined, state: string, stamp: string, now: number): boolean {
  if (!cache) return true;
  if (state === "IN" || state === "POST") return false;
  if (state === "PRE" && cache.stamp !== stamp) return true;
  return now - cache.at > TWELVE_HOURS;
}

export function hexToRgb(hex: string | undefined, fallback = "136,136,136"): string {
  let h = (hex ?? "").replace("#", "").trim();
  if (h.length === 3) h = [...h].map((x) => x + x).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return fallback;
  const n = parseInt(h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
