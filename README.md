# ha-geocaching-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-geocaching-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-geocaching-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-geocaching-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-geocaching-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-geocaching-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-geocaching-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-geocaching-card)](https://github.com/juju35/ha-geocaching-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-geocaching-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/images/icon.svg" alt="Geocaching Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-geocaching-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Plan a family hunt around nearby caches and keep a map of finds.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-geocaching-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Geocaching | `custom:geocaching-card` | The illustrated header, then one of three layouts: `hunt`, `map`, `logbook` |
| Geocaching Mini | `custom:geocaching-mini-card` | The header alone; a button unfolds the full card |

## Features

- **Found in one tap**, kept in a to-do list of Home Assistant shared by every screen
- **Nothing leaves your home**: the map is a drawing, no background is downloaded
- The illustrated header shows the distance of the next cache on a receiver, and the two nearest caches as pins, green once found
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- No external dependency: the scenes and the icons are drawn in SVG

### Geocaching

- **Hunt (`hunt`)**: The caches, the nearest first, with distance, difficulty and terrain.
- **Map (`map`)**: A sketch of the caches placed where you want them, and their distances.
- **Logbook (`logbook`)**: The caches found, with their size, date and finder.

### Geocaching Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| [To-do list](https://www.home-assistant.io/integrations/todo/) (any `todo` entity, such as [Local to-do](https://www.home-assistant.io/integrations/local_todo/)) | The caches found: an item of the same name, completed |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: the caches are written in the options, the card does not connect to any geocaching site. A to-do list is needed only for the **Log find** button.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-geocaching-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Go to **Settings → Marketplace → Add from link**
2. Paste `https://github.com/juju35/ha-geocaching-card`
3. Select **Dashboard** and click **Add**
4. Click **Install** (resource URL: `/local/community/ha-geocaching-card/geocaching-card.js`)

### Manual

1. Download `geocaching-card.js` and the `geocaching-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-geocaching-card/releases/latest)
2. Copy them all to `/config/www/`
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add `/local/geocaching-card.js` as **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:geocaching-card
```

### Full example

```yaml
type: custom:geocaching-card
layout: hunt
todo_entity: todo.geocaches
caches:
  - code: GC41K9
    name: Riverbank Oak
    distance_km: 0.9
    difficulty: 2
    terrain: 2
  - code: GC72M1
    name: Stone Tower
    distance_km: 2.7
    difficulty: 2.5
    terrain: 3
    size: Regular
    found: true
    found_date: "2026-07-04"
    finder: Team
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Geocaching` | Title of the card |
| `layout` | both | `hunt` | `hunt`, `map` or `logbook` |
| `todo_entity` | both | — | The to-do list that keeps what is found. Without it, no button. For duplicate labels, assign a unique `code` to each entry. The card uses it as the to-do item name. Without one, the key depends on the entry’s position. |
| `caches` | both | — | **YAML only.** The caches (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | Someone walks along the path of the map to the next cache, whose pin jumps. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a cache (`caches`)

| Key | Default | Description |
|---|---|---|
| `code` | `GC1`, `GC2`… | Code of the cache |
| `name` | the code | Name, also the name of its item in the to-do list |
| `distance_km` | — | Distance, in kilometres |
| `difficulty`, `terrain` | — | Ratings, 1 to 5 |
| `size` | — | Size, shown in the logbook |
| `found` | `false` | Already found, whatever the to-do list says |
| `found_date`, `finder` | — | Shown in the logbook |
| `x`, `y` | spread out | Place on the sketch: `x` from 0 to 320, `y` from 0 to 84 |

## Screenshots

### Animations

Someone walks on the map to the next cache:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/walk.gif" alt="someone walks on the map to the next cache, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/walk-dark.gif" alt="someone walks on the map to the next cache, dark" width="380"> |

### Geocaching

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/hunt.png" alt="Geocaching, hunt, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/hunt-dark.png" alt="Geocaching, hunt, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/map.png" alt="Geocaching, map, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/map-dark.png" alt="Geocaching, map, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/logbook.png" alt="Geocaching, logbook, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/logbook-dark.png" alt="Geocaching, logbook, dark" width="380"> |

### Geocaching Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/mini.png" alt="Geocaching Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-geocaching-card/main/screenshots/mini-dark.png" alt="Geocaching Mini, dark" width="380"> |

## How it works

The pins of the map stand where `x` and `y` put them, not at their real position. **Log find** adds the cache to the to-do list if it is not there, then completes it.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-geocaching-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The cards follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-geocaching-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
