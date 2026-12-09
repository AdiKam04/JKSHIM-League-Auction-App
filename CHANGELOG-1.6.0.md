# Cricket Auction v1.6.0


### Home page auction controls
- Moved Auction timer and Squad size rules out of the Settings drawer into a dedicated Auction controls card on the Home page.
- Added responsive two-column layout that stacks on narrow screens.
- Duration and squad-size inputs are disabled until their corresponding option is enabled.
- Kept the existing timer behavior and squad-limit enforcement/analytics logic.

Combined release candidate consolidating the auction-history, analytics, timer, squad-rule, projector and recovery work.

## Included
- Bid event history: bidding start, every bid increment/decrement, selected bidding team, sale and unsold events.
- Searchable bid-event list; bid increments display previous and new amounts.
- Auction Intelligence: total spending, average acquisition price, most expensive player, highest-spending team, largest remaining purse and category spending.
- Team analytics: spend, remaining purse, average, highest/lowest purchase and squad count.
- Optional auction timer, configurable from 5 to 300 seconds. Expiry never triggers an automatic sale.
- Optional minimum/maximum squad-size settings; maximum is enforced on sale and minimum is surfaced as a warning.
- Projector additions: team purse ticker, countdown, recent sales and next-player preview, alongside existing player display, SOLD/UNSOLD overlays and leaderboard.
- Recovery snapshot and schema-versioned JSON backup.
- Excel bid-history worksheet.

## SQLite integration
- Electron desktop edition uses `better-sqlite3` and stores data in `cricket-auction.sqlite` under Electron's application user-data directory.
- The first desktop save imports the existing `auc7` state into SQLite; subsequent desktop saves write SQLite first and maintain a localStorage recovery mirror.
- SQLite includes a versioned state table and indexed bid-event table.
- Android/Capacitor continues using localStorage in this release; native Android SQLite integration is separate work.
- Historical bid-by-bid events cannot be reconstructed for auctions conducted before the bid ledger existed.
- Keep a backup of the original application data until migration is verified.

## Validation status
- Source syntax and JSON structure checks are required before release.
- Real Electron installer builds and physical-device tests have not yet been completed.
- Treat this as a release candidate, not a fully tested production release.


### Player order drag-and-drop
- Replaced the pending-player up/down arrow controls with draggable row handles.
- Dropping a pending player onto another row moves it to that position and renumbers the visible auction order.
- Kept the numeric position field as an accessible alternative. Sold and unsold players cannot be reordered from the Home list.
