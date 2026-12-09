# Cricket Auction 1.5.1 development build

## Added
- Recovery snapshot written alongside the primary local auction save; app can recover from the snapshot if the primary state is unreadable.
- Bid event ledger records bid increments, selected bidding teams, sales and unsold outcomes.
- Auction timer can be enabled/disabled and configured from 5 to 300 seconds. Expiry never sells a player automatically.
- Squad-size settings with configurable minimum and maximum; maximum squad size is enforced when selling.
- Analytics view with spend, remaining purse, average purchase price, high/low purchases, squad counts and category spending.
- Searchable bid-event history and Excel bid-history worksheet.
- Projector view now displays team purse balances, timer, recent sales and next-player preview.
- Backup export includes schema metadata.

## Notes
- Existing `localStorage` data remains the active persistence layer in this increment. SQLite is intentionally deferred until a tested migration/import path is implemented.
- The new bid ledger begins recording events after this version is installed; historical bids from earlier versions cannot be reconstructed from existing sale records.
- This is a development increment and requires manual testing on Windows, macOS, Linux and Android before release.
