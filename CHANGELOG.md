# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- Two caches of the same name are ticked off one by one. Give each its own `code`
- No button while the to-do list does not answer, and removing the list clears what it had ticked off

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: someone walks along the path of the map to the next cache, whose pin jumps.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Geocaching card (`custom:geocaching-card`)** with three layouts: hunt (`hunt`), map (`map`), logbook (`logbook`).
- **Geocaching Mini card (`custom:geocaching-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **Found in one tap**, kept in a to-do list of Home Assistant shared by every screen.
- **Nothing leaves your home**: the map is a drawing, no background is downloaded.
- The illustrated header shows the distance of the next cache on a receiver, and the two nearest caches as pins, green once found.
- **Visual editor** for both cards, light and dark themes, 22 languages.
