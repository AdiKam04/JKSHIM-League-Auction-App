# v1.6.0 release validation

## Build setup
- Run `npm install` once on an internet-connected build machine to resolve `better-sqlite3` and generate a fresh `package-lock.json`.
- Commit the generated lockfile before using `npm ci` in later reproducible builds.
- Verify Electron native dependency rebuilds for each target OS/architecture.

## Desktop SQLite acceptance tests
- Fresh install: no database exists; app opens and saves a new auction.
- Existing install: create a backup of the old app data, launch with an existing `auc7` state, save, restart, and confirm all teams/players/results/settings remain.
- Confirm database path is in Electron userData, not the install directory.
- Confirm bid events are stored in both state payload and indexed `bid_events`.
- Confirm SQLite `integrity_check` returns `ok`.
- Simulate malformed primary localStorage and verify fallback behaviour.
- Restore a JSON backup and verify the restored state persists after restart.
- Confirm projector still receives live updates.

## Android/web acceptance tests
- Confirm Capacitor build continues to use localStorage.
- Confirm Android build does not attempt to load Electron preload or better-sqlite3.

## Release gate
Do not publish until Windows, macOS and Linux native builds have been installed and tested,
and Android has been tested on a physical device. The current source changes have not yet
passed those runtime tests.
