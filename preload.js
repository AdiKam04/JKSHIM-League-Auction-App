const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('auctionDB', Object.freeze({
  load: () => ipcRenderer.sendSync('auction-db:load'),
  save: (payload) => ipcRenderer.sendSync('auction-db:save', payload),
  integrity: () => ipcRenderer.sendSync('auction-db:integrity')
}));
