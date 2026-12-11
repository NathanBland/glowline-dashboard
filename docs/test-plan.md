# Test plan

Run before every release, on a real Home Assistant (2025.5 or newer) with the
Glowline theme. Check each item in **dark** and **light** mode, on a desktop
browser (≥ 1280px wide) and on a phone (Companion app or Safari/Chrome,
≈ 390px wide).

## Automated

- [ ] `npm ci && npm run build && npm run check` passes.
- [ ] CI is green: Tests (gitleaks, sanitize, lint, typecheck, vitest, dist
      up to date) and Validate (the Marketplace's HACS action).

## Install

- [ ] Marketplace (HACS) custom repository (type Dashboard) downloads, and the resource
      loads. The browser console shows `GLOWLINE <version>`.
- [ ] Manual install from `/config/www` with a `?v=` resource works too.
- [ ] Every card appears under **Add card** with a preview, and its visual
      editor opens, changes the config and saves.

## Strategy

- [ ] A new dashboard with `strategy: type: custom:glowline` builds a home
      view and one sub-view per area, ordered by floor then name.
- [ ] `areas`, `hidden_areas`, `favorites`, `teams`, `game_day: false` and
      `hidden_entities` each change the result as documented.
- [ ] The strategy editor (**Edit dashboard** on a strategy dashboard) opens.
- [ ] Sections lay out densely with no top margin; hero, chips and game day
      span the full width.
- [ ] A room sub-view shows the chip switcher (current room highlighted), the
      banner, scenes, lights, climate and devices; empty sections are left out.

## Cards

- [ ] **Hero:** greeting and clock follow the hour and the 12/24-hour setting;
      weather opens more info; the summary counts lights, locks and garage.
- [ ] **Room tile:** glows in the average color of the lights that are on, and
      dims with brightness; badges show motion, media and open doors; tap opens
      the room view; hold asks, then turns the lights off.
- [ ] **Light tile:** tap toggles; dragging dims live; hold opens more info;
      on/off-only lights have no slider.
- [ ] **Scene button:** tap activates; only the newest scene in the group
      stays lit, and it goes dark after 12 hours.
- [ ] **Game card:** PRE shows the kickoff label and "STARTS SOON" in the last
      3 hours; IN shows the live score, the leader in bold and win probability;
      POST shows WIN/LOSS; no game shows "No game scheduled".
- [ ] **Last 3:** hidden with no helper; fills from
      `input_text.<sensor>_last_3`, or from `last3_entity` when set, after the
      blueprint runs; the browser makes no requests to ESPN (check the network
      tab).
- [ ] **Jellyfin pill:** appears instead of the network pill when the sensor
      exists; long names end in an ellipsis.
- [ ] **Printer:** the ring follows progress; stage and time left show while
      printing; idle shows the last file.
- [ ] **Media:** play/pause, next and the volume slider act on the player;
  an idle player shows no bright slab, and an off one shows a power button.
- [ ] **Graph:** lines fill from the recorder within a few seconds and match
      the native history for the same hours; the humidity line on a room
      view uses its own scale; the weather's Outside line appears when
      `weather_entity` is set; it refreshes every five minutes.
- [ ] **Chips:** alerts (unlocked, garage open) pulse red; the row scrolls
      sideways on a phone without a scrollbar.

## Accessibility and motion

- [ ] With **Reduce motion** on, nothing animates.
- [ ] Every control can be reached and used with the keyboard, and shows a
      focus ring.
- [ ] Text stays readable (contrast) on light and dark themes.
