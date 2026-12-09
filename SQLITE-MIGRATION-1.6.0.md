# SQLite integration and migration notes

## Desktop storage
- Database file: `cricket-auction.sqlite` in `app.getPath('userData')`.
- `app_state` stores the complete versioned application state as JSON.
- `bid_events` stores indexed copies of bid ledger entries for future reporting.
- WAL journaling is enabled; a checkpoint is attempted on clean shutdown.
- The Electron preload exposes only synchronous load/save/integrity methods through contextBridge.

## Migration
1. If SQLite has no state row, renderer loads existing `auc7`, then `auc7_recovery` if needed.
2. On the next save, the complete state is transactionally written to SQLite.
3. A localStorage mirror and recovery snapshot are still written for rollback/compatibility.
4. Existing historical sales remain; bid-by-bid history starts only after the event ledger was introduced.

## Platform scope
Electron desktop uses SQLite. Capacitor Android/web continues to use localStorage because the desktop `better-sqlite3` native module cannot run inside Android WebView. A native Android database adapter is a separate task.

## Required release checks
- Build native module for each Electron target architecture.
- Test first-run import from `auc7`.
- Test restart/reopen persistence.
- Test interrupted save and SQLite integrity.
- Test restore from JSON backup.
- Confirm projector and browser storage mirror still update.
