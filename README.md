# Cricket Auction

An offline-capable desktop application for managing cricket player auctions for colleges, clubs and independent tournaments.

## v1.6.0 feature set

### Auction operations
- Team and player management with photos, logos, categories and role tags.
- Live bidding with configurable bid increments and team budgets.
- Bid-event ledger recording bid increments, selected bidding teams, sales and unsold outcomes.
- Searchable auction history and Excel bid-history worksheet.
- Undo history for sales, unsold actions and skipped players.
- Optional configurable auction countdown (5–300 seconds); expiry never automatically sells a player.
- Optional minimum and maximum squad-size rules; maximum size is enforced during sales.

### Analytics and reporting
- Total spend, average purchase price, highest purchase and unsold counts.
- Highest-spending team and largest remaining purse.
- Team-by-team spending, average, high/low purchases and squad counts.
- Spending distribution by player category.
- Excel exports including summary, team sheets, unsold players and bid history.

### Projector mode
- Dedicated audience display with player photos, live bid and bidding team.
- Team purse ticker, countdown, recent purchases and next-player preview.
- SOLD/UNSOLD overlays and live leaderboard.

### Data safety
- Local browser storage remains the active data store in this release.
- A best-effort recovery snapshot is maintained alongside the primary save.
- JSON backup and restore include the auction state, bid log, rules and media data.
- Existing data is migrated forward in the application schema.

## Platforms
- Windows 10/11 desktop build
- macOS desktop build
- Linux desktop build
- Android compatibility build (requires separate device testing)

## Build

```bash
npm ci
npm start
```

Desktop distribution builds:

```bash
npm run dist:win
npm run dist:mac
npm run dist:linux
```

Android CI builds a debug APK using the Capacitor workflow. It is not a signed production Play Store bundle.

## Projector

Use the **Projector** control in the application. Electron opens it on a second display when available. Browser use requires allowing pop-ups and moving the projector window to the presentation screen. The projector uses the same local auction session and is intended to run on the same computer/browser profile.

## Important release status

**v1.6.0 is a combined development/release-candidate build and has not yet completed runtime acceptance testing.** The current persistence engine is still `localStorage` with a recovery snapshot. SQLite migration is intentionally not claimed as complete; it requires a separate migration implementation and verification path to protect existing auction data.

Before public distribution, test bidding, undo/redo, timer expiry, squad limits, backup/restore, Excel export, projector sync, and platform installers on real devices.

## License

MIT License. Copyright (c) 2026 Aditya Kamath. See [LICENSE](LICENSE).

## Contributing

Bug reports and contributions are welcome through GitHub Issues and Pull Requests.


## v1.6.0 SQLite storage

The Electron desktop edition now uses a SQLite database in Electron's application
user-data directory (`cricket-auction.sqlite`). The first launch imports the
existing `auc7` localStorage state into SQLite on the next save. SQLite becomes
the primary desktop store; a localStorage mirror remains as a recovery and
compatibility fallback. The Capacitor Android/web edition continues to use
browser storage until a native Android database adapter is implemented.

The desktop database contains a versioned full-state record and an indexed
bid-event table. Before distributing this build, test migration using a copy
of a real auction backup and verify the SQLite integrity check. Do not delete
the older application data until the migrated database has been verified.
