# BrewDash interactive prototype

This is separate from the screenshot reference at /brewdash/demo/.

## Source mapping
- Section order, labels and icons: src/ui/app.rs (Section::ALL, label, icon).
- Rail focus, section entry and Back behaviour: src/ui/app.rs (App::key and rail drawing).
- Key model, actions and hit zones: src/ui/mod.rs (Key, Action, Screen, zone).
- 1920x1080 logical layout, rail widths, content margins, palette and typography: src/ui/theme.rs.
- Menu overlay navigation: src/ui/menu.rs.
- 550 ms hold-OK threshold and key mapping: src/main.rs (HOLD and map_key).
- Dashboard cards and quick actions: src/ui/screens/dashboard.rs.
- Service sections and tabs: src/ui/screens/sabnzbd.rs, radarr.rs, sonarr.rs, seerr.rs.
- Calendar filter: src/ui/screens/calendar.rs.
- Pi-hole: src/ui/screens/pihole.rs.
- Settings rows: src/ui/screens/settings.rs.
- Sites: src/ui/screens/sites.rs.

## Behaviour boundary
This is a browser-side model of navigation and selected local interactions, not a port of the Rust renderer or network/domain layer. All data is fictional and embedded locally. No network APIs, companion server, QR pairing, uploads or repository access are included. Actions that would change real services only change local prototype state or show a toast.

## Known gaps
Not every native sub-screen or service action is implemented yet. Data loading, all focus/scroll algorithms, image decoding, full text-entry keyboard and all menus remain to be matched screen-by-screen against Rust source and native captures.
