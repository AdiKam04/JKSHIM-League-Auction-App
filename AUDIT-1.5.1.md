# Cricket Auction source audit and implementation notes

## Baseline findings
- Electron desktop shell loads `index.html`; projector opens `projector.html`.
- Auction data is persisted in `localStorage` under `auc7` with a 250 ms delayed save.
- Projector communication uses `BroadcastChannel('auc7')` plus `auc7live` localStorage records.
- Existing `hist` records sale, unsold and skip actions, but not each bid increment/team selection.
- SheetJS export already produces summary, highest bids, team sheets and unsold sheets.
- Capacitor Android web assets are duplicated under `www/` and must be kept in sync.
- No SQLite dependency or automated test suite was present in the supplied archive.

## Implemented in this development increment
- Best-effort `auc7_recovery` snapshot alongside the primary `auc7` save, with recovery fallback when the primary key cannot be parsed.
- `bidLog` event ledger for bidding start, each bid increment/decrement, selected bidding team, sale and unsold events.
- Searchable bid-event display in Analytics and an Excel `Bid history` worksheet.
- Optional 5–300 second auction timer. Expiry warns the auctioneer and never sells a player automatically.
- Optional squad size limits, maximum enforced during sale, minimum shown as an analytics warning.
- Analytics for total spend, average acquisition price, most expensive player, top spending team, largest remaining purse, team averages/high/low, and category spending.
- Projector shows team purse balances/logos, timer, recent sales and next-player preview.
- Backup metadata and schema version 5.

## Not yet implemented
- SQLite storage and migration. Current localStorage remains authoritative. SQLite should be introduced only with an export-before-migration, integrity checks, and rollback path.
- Role/overseas composition constraints.
- Dedicated animated projector transitions beyond existing SOLD/UNSOLD overlays.
- Full automated end-to-end tests.
- Runtime validation on physical Windows, macOS, Linux and Android devices.

## Validation performed
- JavaScript syntax checks passed for the inline scripts in `index.html` and `projector.html`, and for `main.js`.
- `package.json` and `package-lock.json` parse as valid JSON.
- `npm ci --ignore-scripts --offline` could not run because a required package tarball was not present in the local npm cache. No successful package install or installer build is claimed.
