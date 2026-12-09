const { app, BrowserWindow, Menu, screen, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

let db;

function openDatabase() {
  const dir = app.getPath('userData');
  fs.mkdirSync(dir, { recursive: true });
  db = new Database(path.join(dir, 'cricket-auction.sqlite'));
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS app_state (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      schema_version INTEGER NOT NULL,
      payload TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS bid_events (
      id TEXT PRIMARY KEY,
      event_at TEXT,
      player_id TEXT,
      team_id TEXT,
      event_type TEXT NOT NULL,
      amount REAL,
      payload TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_bid_events_player ON bid_events(player_id);
    CREATE INDEX IF NOT EXISTS idx_bid_events_team ON bid_events(team_id);
    CREATE INDEX IF NOT EXISTS idx_bid_events_time ON bid_events(event_at);
  `);

  ipcMain.on('auction-db:load', (event) => {
    try {
      const row = db.prepare('SELECT payload FROM app_state WHERE id = 1').get();
      event.returnValue = row ? row.payload : null;
    } catch (error) {
      event.returnValue = null;
    }
  });

  ipcMain.on('auction-db:save', (event, payload) => {
    try {
      if (typeof payload !== 'string' || payload.length > 50 * 1024 * 1024) {
        throw new Error('Invalid or oversized auction state');
      }
      const state = JSON.parse(payload);
      const save = db.transaction(() => {
        db.prepare(`INSERT INTO app_state (id, schema_version, payload, updated_at)
          VALUES (1, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET schema_version=excluded.schema_version,
          payload=excluded.payload, updated_at=excluded.updated_at`)
          .run(Number(state.v || 1), payload, new Date().toISOString());

        if (Array.isArray(state.bidLog)) {
          const insert = db.prepare(`INSERT OR REPLACE INTO bid_events
            (id, event_at, player_id, team_id, event_type, amount, payload)
            VALUES (?, ?, ?, ?, ?, ?, ?)`);
          for (const item of state.bidLog) {
            if (!item || typeof item !== 'object') continue;
            insert.run(
              String(item.id ?? `${item.ts ?? Date.now()}-${Math.random()}`),
              item.at || item.time || null,
              item.playerId == null ? null : String(item.playerId),
              item.teamId == null ? null : String(item.teamId),
              String(item.type || 'event'),
              Number.isFinite(Number(item.amount)) ? Number(item.amount) : null,
              JSON.stringify(item)
            );
          }
        }
      });
      save();
      event.returnValue = { ok: true };
    } catch (error) {
      event.returnValue = { ok: false, error: error.message };
    }
  });

  ipcMain.on('auction-db:integrity', (event) => {
    try {
      event.returnValue = db.pragma('integrity_check').map(r => r.integrity_check);
    } catch (error) {
      event.returnValue = ['error: ' + error.message];
    }
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 850,
    backgroundColor: '#111815',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/projector\.html/.test(url)) {
      const displays = screen.getAllDisplays();
      const here = screen.getDisplayMatching(win.getBounds());
      const ext = displays.find(d => d.id !== here.id);
      const b = (ext || here).bounds;
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          x: b.x, y: b.y, width: ext ? b.width : 1280,
          height: ext ? b.height : 720, fullscreen: !!ext,
          autoHideMenuBar: true, backgroundColor: '#050806',
          title: 'Auction Projector',
          webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true, nodeIntegration: false, sandbox: false
          }
        }
      };
    }
    return { action: 'deny' };
  });

  win.loadFile('index.html');
  win.maximize();
}

app.whenReady().then(() => {
  openDatabase();
  Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('before-quit', () => {
  if (db) { try { db.pragma('wal_checkpoint(TRUNCATE)'); db.close(); } catch (_) {} }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
