const { app, BrowserWindow, Menu, screen } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 850,
    backgroundColor: '#111815',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });

  // Projector window: opens full screen on the second monitor when there is one.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/projector\.html/.test(url)) {
      const displays = screen.getAllDisplays();
      const here = screen.getDisplayMatching(win.getBounds());
      const ext = displays.find(d => d.id !== here.id);
      const b = (ext || here).bounds;
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          x: b.x,
          y: b.y,
          width: ext ? b.width : 1280,
          height: ext ? b.height : 720,
          fullscreen: !!ext,
          autoHideMenuBar: true,
          backgroundColor: '#050806',
          title: 'Auction Projector',
          webPreferences: { contextIsolation: true }
        }
      };
    }
    return { action: 'deny' };
  });

  win.loadFile('index.html');
  win.maximize();
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
