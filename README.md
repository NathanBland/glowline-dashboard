# Glowline

A glowing, brightness-aware Home Assistant dashboard: Lit cards with visual
editors, plus a dashboard strategy that builds the whole thing from your areas.

- **Hero:** greeting, clock, weather and a one-line summary of the house.
- **Room tiles:** they glow in the average color of the lights that are on,
  scaled by brightness, with badges for motion, media and open doors.
- **Light tiles:** tap to toggle, drag to dim, hold for more info.
- **Scene buttons:** the most recently activated scene in each group stays lit.
- **Game cards** (TeamTracker): pregame, live score with win probability,
  final, and a strip with the last 3 results.
- **3D printer card** (Bambu Lab): progress ring, stage and time left.
- **Status chips:** people, locks, garage, lights, thermostat, media, vacuum,
  printer and network latency.
- **Strategy** `custom:glowline`: a home view plus one sub-view per area.

> **Beta.** Glowline is in beta: expect rough edges, and please report them in
> [Issues](https://github.com/NathanBland/glowline-dashboard/issues).

![The home view in dark mode](docs/screenshots/home-dark.png)

<details>
<summary>More screenshots: light mode, a room view and a phone</summary>

![The home view in light mode](docs/screenshots/home-light.png)
![A room view in dark mode](docs/screenshots/room-dark.png)
![A room view in light mode](docs/screenshots/room-light.png)
<img src="docs/screenshots/mobile-dark.png" alt="The home view on a phone, dark mode" width="300"> <img src="docs/screenshots/mobile-room-light.png" alt="A room view on a phone, light mode" width="300">

</details>

Screenshots come from the demo page with a made-up home (`npm run demo`).

## Quick start

1. Install [card-mod](https://github.com/thomasloven/lovelace-card-mod) from the Marketplace
   (HACS; required, see [Requirements](#requirements)).
2. Install Glowline from the Marketplace ([Install](#install)).
3. Optionally, install the [Glowline theme](#theme) and pick it in your profile.
4. Create a dashboard whose raw configuration is
   `strategy: {type: custom:glowline}` ([Create the dashboard](#create-the-dashboard)).
5. Assign your devices to areas. Glowline builds one room per area.

## Requirements

- Home Assistant 2025.5 or newer.
- The Marketplace ([HACS](https://hacs.xyz)), or a manual install of the JavaScript files.
- [card-mod](https://github.com/thomasloven/lovelace-card-mod),
  from the Marketplace. Without it the dashboard still works, minus the red glow on open
  locks and garage doors, and the browser console warns that it's missing.
- Areas, with your devices assigned to them.
- A browser that supports `color-mix()` and container queries: Chrome or Edge
  111+, Safari 16.4+ (iOS 16.4+), Firefox 113+. The Home Assistant Companion
  apps use the system web view, so they follow the same versions.

### What the full dashboard uses

Glowline needs card-mod and nothing else: no button-card, layout-card,
mushroom or mini-graph-card. Each part of the dashboard lights up when its data
is there and is left out when it isn't.

| For | Install | Required? |
| --- | --- | --- |
| The red glow on open locks and garage doors | [card-mod](https://github.com/thomasloven/lovelace-card-mod) from the Marketplace | Yes |
| A TV remote under a room's TV | [universal-remote-card](https://github.com/Nerwyn/android-tv-card) from the Marketplace | Optional |
| The Glowline look (fonts, headings, background) | [Glowline theme](#theme), from `NathanBland/glowline-theme` | Recommended; the cards follow any theme |
| The 24-hour graphs | Home Assistant's **Recorder** and **History** (on by default) | Yes, for graphs |
| Rooms | Areas, with devices assigned to them | Yes |
| Weather in the hero and the Outside line | Any `weather` entity, such as the built-in Met.no forecast | Optional |
| Game day | [TeamTracker](#teamtracker-setup) from the Marketplace | Optional |
| Last 3 results | A `rest_command`, a text helper and the Glowline blueprint ([setup](#last-3-results-optional)) | Optional |
| The channel on game cards | The Jellyfin integration ([setup](#jellyfin-channel-optional)) | Optional |
| 3D printer card | A printer integration with a `_print_progress` sensor, such as Bambu Lab from the Marketplace | Optional |
| Network graph | A latency sensor, such as the Ping integration, set as `latency_entities` | Optional |

## Install

### Marketplace (HACS custom repository)

[![Open your Home Assistant instance and add this repository to the Marketplace (HACS).](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=NathanBland&repository=glowline-dashboard&category=plugin)

Or by hand:

1. In the Marketplace (HACS), open the menu (⋮) → **Custom repositories**.
2. Add `https://github.com/NathanBland/glowline-dashboard` with the type **Dashboard**.
3. Find **Glowline** in the Marketplace, then download it. While Glowline is in beta,
   turn on **Show beta versions** in the download dialog (or the repository's
   ⋮ → **Redownload**) to get the latest beta release.
4. Reload the browser (on the Companion app, clear the frontend cache under
   **Settings → Companion app → Debugging**).

The Marketplace adds the resource `/hacsfiles/glowline-dashboard/glowline.js` for you.

### Manual

1. Download `glowline.js` from the
   [latest release](https://github.com/NathanBland/glowline-dashboard/releases)
   and copy it to `/config/www/glowline/glowline.js`.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**, enter the
   URL `/local/glowline/glowline.js?v=0.1.0-beta.8` and choose **JavaScript module**.
   (The **Resources** tab appears once **Advanced mode** is on in your profile.)
   Change `?v=` whenever you update the file, so browsers fetch the new one.
3. Reload the browser.

### Theme

The Glowline theme lives in its own repository, `NathanBland/glowline-theme`,
because the Marketplace (HACS) installs a theme and a card from separate repositories.

- **Marketplace (HACS):** add `https://github.com/NathanBland/glowline-theme` as a custom
  repository with the type **Theme**, then download it.
- **Manual:** copy `themes/glowline.yaml` to `/config/themes/`, and make sure
  your `configuration.yaml` loads themes:

  ```yaml
  frontend:
    themes: !include_dir_merge_named themes
  ```

Then run **Developer tools → Actions → `frontend.reload_themes`** and pick
**Glowline** under your profile. Leave the profile's **Mode** on **Auto** to
follow your device's light or dark setting. The cards work with any theme;
they take their colors from it.

## Create the dashboard

1. **Settings → Dashboards → Add dashboard → New dashboard from scratch.**
   Give it a name and URL, for example "Home" and `/glowline-home`.
2. Open it, then **⋮ → Edit dashboard → ⋮ → Raw configuration editor**, and
   replace everything with:

   ```yaml
   strategy:
     type: custom:glowline
   ```

3. Save. Glowline builds a home view and one sub-view per area, and rebuilds
   them as you add areas and devices.

Every option is optional:

```yaml
strategy:
  type: custom:glowline
  areas: [living_room, kitchen, den]   # order; default: all, by floor then name
  hidden_areas: [garage_attic]
  favorites:                           # scenes, scripts, lights or anything else
    - scene.movie_night
    - entity: light.reading_lamp
      name: Reading                    # optional label and icon for any item
  rooms:                               # optional, by area id
    den:
      accent: "125,180,255"            # default: picked from the room's name
      icon: mdi:sofa-outline           # tile, banner, chip and view (default: the area's icon)
      graph: true                      # Climate · 24 h graph (default: when it has temperature and humidity)
      remote: remote.den_tv            # TV remote under Media; needs universal-remote-card (default: the TV's own remote)
      alerts:                          # red pills on the Home room tile (default: leaks, doors, locks, garage doors)
        - entity: binary_sensor.den_leak
          text: Leak!
        - entity: lock.den_door
          state: [unlocked, jammed]
          text: Unlocked
      scenes:                          # the room's scene row, in this order
        - scene.den_movie
        - entity: script.den_fan_on    # scripts work too
          name: Fan on
          icon: mdi:fan
      lights:                          # light tiles, in order (default: the room's lights)
        - entity: light.den_ceiling
          name: Ceiling
        - light.den_lamp
      count: [light.den_lamp]          # lights in "N of M on" (default: bulbs, not groups)
      devices:                         # Devices tiles, in order (default: picked for you)
        - entity: binary_sensor.den_window
          name: Window
      access: [lock.den_door]          # locks and covers (default: the room's own)
      cameras: [camera.den]            # default: the room's own
      media: [media_player.den_tv]     # default: the room's TV or speaker group
      presence: [binary_sensor.den_motion]  # [] hides the presence chip
      temperature: sensor.den_temperature
      humidity: sensor.den_humidity
  cameras: [camera.front_porch]        # default: the first two found
  teams: [sensor.peaks, sensor.otters] # default: every TeamTracker sensor
  logo_url: https://example.com/logos/{league}/{abbr}.png  # opponent logos in the last 3 (default: none)
  locks: [lock.den_door]               # Home lock chip; one lock reads "Den door locked" (default: every door lock)
  game_day: true
  section_order: [hero, security]      # Home sections to show first; the rest keep the default order
  hidden_sections: [around]            # hero, rooms, game_day, climate, security, media, around
  chip_order: [lights, lock]           # status chips first; the rest keep the default order
  hidden_chips: [people]               # people, lock, garage, lights, climate, media, vacuum, printer, latency
  card_order:                          # cards first inside a section, by entity id
    hero: [chips]                      # chips above the greeting ("greeting", "chips")
    security: [lock.den_door]
    climate: [graph]                   # "graph" is the section's graph
  active_color: white                  # glow for lights on in white: white, yellow, warm, #rrggbb or r,g,b
  weather_entity: weather.forecast_home
  latency_entities:
    - sensor.internet_ping
    - entity: sensor.server_cpu
      name: Server CPU
  media_players: [media_player.den_tv, media_player.all_speakers]  # default: picked for you
  temperatures:                        # Home's Temperatures graph, in order (default: one per room)
    - entity: sensor.den_temperature
      name: Den
  names:                               # labels for cards the strategy picks (Now playing, Climate)
    media_player.den_tv: Den TV
  hidden_entities: [light.closet]
```

Entities appear in a room when they, or their device, are assigned to that
area. Hidden entities and diagnostic or configuration entities are left out,
as are unavailable ones and areas with nothing to show. A room page groups
what it finds under Media, Camera, Cleaning, 3D printer and Devices on the
left, and Climate and Access on the right. A scene stays highlighted until one
of its room's lights is changed by hand, and the highlight takes the room's accent.
WLED segment lights are left out, since the device's main light covers them.

Every room has an accent color for its banner, icon and switcher chip. The
newest scene in a room's row is highlighted.

Without `media_players`, Now playing shows the best player in each room:
anything playing, then TVs, speaker groups and speakers. Browser sessions,
phones and players named like ids are skipped, and a speaker group stands in
for its members. Assigning your players to areas makes the pick better.

A light that is on in white, or reports no color, glows in `active_color`.
The default is bright white on a dark theme and bright yellow on a light
theme, where white would vanish against the pale cards. Colored lights keep
their own color. The "lights on" chip and greeting dot use it too, and the
light, room, greeting and chips cards each take `active_color`.

## Customize the layout

You can reorder and hide parts of Home without taking control, so the
dashboard keeps building itself as your devices change.

1. Open the dashboard and select the **pencil** (or **⋮ → Edit dashboard**).
   A pop-up opens: these are Glowline's settings.
2. Open **Home layout: section, chip and card order**:
   - **Home sections to show first:** add sections and drag them into order,
     for example Security, then Greeting and status, to put Security on top.
     Sections you don't add follow in the default order.
   - **Hide these Home sections** and **Hide these status chips:** leave
     those out.
   - **Status chips to show first:** for example Lights on, then Locks.
3. Open **Cards to show first in each section** to reorder cards inside a
   section: in **Greeting section**, add Status chips to put the chips above
   the greeting. For Climate, Security, Now playing and Around the house, pick
   the devices to show first.
4. Select **Save**. Rooms, Favorites and Look are below, in their own groups.

![Glowline's settings: Home layout](docs/screenshots/settings-layout.png)

![Glowline's settings: cards to show first in each section](docs/screenshots/settings-cards.png)

The same settings in YAML (**⋮ → Edit dashboard → ⋮ → Raw configuration
editor**):

```yaml
strategy:
  type: custom:glowline
  section_order: [security, hero]  # hero, rooms, game_day, climate, security, media, around
  hidden_sections: [game_day]
  chip_order: [lights, lock]       # people, lock, garage, lights, climate, media, vacuum, printer, latency
  hidden_chips: [people]
  card_order:
    hero: [chips]                  # status chips above the greeting
    security: [lock.den_door]      # entity ids first; the rest keep their order
    climate: [graph]               # "graph" is the section's graph
```

On a phone, sections stack in exactly that order. On a wide screen the narrow
sections (Climate, Security, Now playing, Around the house) fill in beside
Rooms, so `section_order` decides which come first rather than an exact grid.
Rooms follow **Areas, in order** (`areas`) and favorites follow their list.

### Add your own cards and entities

Each Home section can take entities and cards of your own, after the ones
Glowline picks; they stay put as the rest updates. In the settings pop-up,
open **Your own cards and entities**:

- **Entities to add to each section:** pick entities for the Greeting
  section, Rooms and favorites, Climate, Security, Now playing or Around the
  house. A light becomes a Glowline light card, a scene or script a scene
  card, anything else a tile.
- **Cards to add to each section (YAML):** any card, including other custom
  cards.
- **Sections of your own (YAML):** a new section with a title, icon, width
  and your entities and cards.

```yaml
strategy:
  type: custom:glowline
  extra_entities:
    security: [lock.shed, binary_sensor.back_gate]
    around:
      - entity: switch.sprinklers
        name: Sprinklers
  extra_cards:
    climate:
      - type: custom:glowline-graph-card
        name: Attic humidity
        entities: [sensor.attic_humidity]
  custom_sections:
    - title: Garden
      icon: mdi:flower
      column_span: 2                 # 1 to 4 columns on a wide screen
      entities: [light.garden_path, sensor.soil_moisture]
      cards:
        - type: markdown
          content: Water on Tuesdays.
  section_order: [custom_1, hero]    # your sections are custom_1, custom_2, ... (or set id:)
  card_order:
    security: [lock.shed]            # your entities can go first too
```

A section Glowline left out because it found nothing for it, such as Now
playing with no players, appears once you add something to it.

To change a view by hand instead, use **⋮ → Take control** in the same
pop-up. That copies the generated cards into a normal dashboard you can edit,
and stops the automatic updates.

## Troubleshooting

- **"Custom element doesn't exist: glowline-…"** or **"Unknown strategy
  custom:glowline":** the resource isn't loaded. Check it's listed under
  **Settings → Dashboards → ⋮ → Resources**, then reload the browser without
  its cache (on the Companion app, clear the frontend cache).
- **No red glow on an open lock:** card-mod isn't installed or loaded. The
  browser console says so.
- **An old version keeps showing** after an update: reload without the cache.
  For a manual install, change the resource's `?v=`.
- **A room is missing:** its area has nothing Glowline can show, or its
  entities are hidden, unavailable, or assigned to no area.
- **No graphs:** the Recorder or History integration is off, or the sensors
  have no history yet.

## Cards

Every card has a visual editor; add them from **Add card → Custom: Glowline …**.
YAML examples:

```yaml
type: custom:glowline-hero-card
weather_entity: weather.forecast_home
```

```yaml
type: custom:glowline-room-card
area: den
navigation_path: den        # tap opens this view
variant: tile               # or banner
confirm_hold: true          # hold turns the room's lights off, after a confirm
active_color: white         # glow for lights on in white (default: white dark, yellow light)
```

```yaml
type: custom:glowline-light-card
entity: light.den_lamp
```

```yaml
type: custom:glowline-scene-card
entity: scene.den_movie
group: [scene.den_movie, scene.den_bright]  # default: the scenes in the same area
accent: "125,180,255"
```

```yaml
type: custom:glowline-game-card
entity: sensor.peaks
colors: "#1d428a, #fdb927"   # default: the team's colors from TeamTracker
last3: true
last3_entity: input_text.peaks_last_3       # optional; this name is the default
jellyfin_entity: sensor.jellyfin_next_channel_peaks   # optional, see below
```

```yaml
type: custom:glowline-printer-card
progress_entity: sensor.workshop_printer_print_progress
```

```yaml
type: custom:glowline-media-card    # compact player: art, what's playing, transport, volume
entity: media_player.den_tv
volume: true
```

```yaml
type: custom:glowline-graph-card    # smooth 24 h lines; hover for values, hover or tap a legend item to focus a line
name: Temperatures · 24 h
hours_to_show: 24
entities:
  - sensor.den_temperature
  - entity: sensor.den_humidity
    name: Humidity
    y_axis: secondary                # its own scale
  - entity: weather.forecast_home
    attribute: temperature           # plot an attribute instead of the state
    name: Outside
    color: "#38bdf8"
```

```yaml
type: custom:glowline-camera-card   # live camera view with a CAMERA badge
entity: camera.front_porch
badge: CAMERA                       # text, or false to hide it
```

```yaml
type: custom:glowline-chips-card    # no chips: automatic
chips:
  - type: people
  - type: lock
  - type: climate
    entity: climate.hallway
  - type: latency
    entity: sensor.internet_ping
  - type: entity
    entity: sensor.outdoor_temperature
```

```yaml
type: custom:glowline-grid-card     # auto-fill grid of any cards
min_width: 160
cards:
  - type: custom:glowline-room-card
    area: den
  - type: custom:glowline-room-card
    area: kitchen
```

## TeamTracker setup

The game cards read [TeamTracker](https://github.com/vasqued2/ha-teamtracker)
sensors.

1. Install TeamTracker from the Marketplace (HACS), then restart Home Assistant.
2. **Settings → Devices & services → Add integration → Team Tracker.** Pick
   the league and enter the team's abbreviation, for example `NHL` and `PKS`.
   Repeat for each team; each team gets one sensor, such as `sensor.peaks`.
3. Glowline finds every TeamTracker sensor by itself. To choose and order
   them, list them under `teams:` in the strategy.

## Last 3 results (optional)

The game card can show the team's last three results. Home Assistant fetches
them, not the browser: a `rest_command` reads the team's ESPN schedule, and
the Glowline blueprint writes the last three games to a text helper that the
card reads. The card never contacts ESPN itself; without the helper, the strip
stays hidden.

1. Add this to `configuration.yaml`, then **fully restart** Home Assistant (a
   YAML reload isn't enough the first time a `rest_command` is added):

   ```yaml
   rest_command:
     glowline_espn_schedule:
       url: "https://site.api.espn.com/apis/site/v2/sports/{{ path }}/teams/{{ team }}/schedule"
       method: GET
       timeout: 20
   ```

2. Create a text helper for each team: **Settings → Devices & services →
   Helpers → Create helper → Text**, for example `input_text.peaks_last_3`,
   with **Maximum length** 255.
3. Copy [`blueprints/automation/glowline/last3.yaml`](blueprints/automation/glowline/last3.yaml)
   to `/config/blueprints/automation/glowline/last3.yaml`, then run
   **Developer tools → YAML → Automations** reload (or restart).
4. **Settings → Automations → Blueprints → Glowline — last 3 results →
   Create automation.** Pick the team sensor and its helper. Run it once to
   fill the helper.
5. The card finds a helper named `input_text.<team sensor name>_last_3` by
   itself (`input_text.peaks_last_3` for `sensor.peaks`). For any other name,
   set `last3_entity` on the card.

The helper holds the results oldest first, as
`W,4,1,vs,ABC,1/7|L,2,3,@,XYZ,1/9|...`: result, our score, their score, `vs`
(home) or `@` (away), the opponent's abbreviation and the date.

## Jellyfin channel (optional)

If you watch games through Jellyfin Live TV, the game card can show which
channel carries the next game, in a purple pill. It looks for
`sensor.jellyfin_next_channel_<team sensor's object id>`, for example
`sensor.jellyfin_next_channel_peaks` for `sensor.peaks`, or the sensor you
set with `jellyfin_entity`.

- The sensor's **state** is the channel name to show, as-is.
- Optional attributes: `channel_number`, `channel_name_raw` (shown on hover)
  and `program_name`.

Any integration or template sensor that provides that works. A template
example:

```yaml
template:
  - sensor:
      - name: Jellyfin next channel peaks
        unique_id: jellyfin_next_channel_peaks
        state: "Summit Sports"
        attributes:
          channel_number: "702"
          program_name: "Hockey: Peaks at Otters"
```

## Development

```bash
npm ci
npm run watch    # rebuilds dist/glowline.js on save
npm run check    # eslint, tsc, vitest and the sanitize lint
npm run demo     # demo page with a made-up home: http://localhost:5174/demo/
node scripts/screenshots.mjs   # with the demo running: refresh docs/screenshots
```

See [AGENTS.md](AGENTS.md) for the layout and the rules on made-up values,
and [docs/test-plan.md](docs/test-plan.md) for the manual checks before a
release.

## License

[MIT](LICENSE)
