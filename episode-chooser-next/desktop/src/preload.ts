import { contextBridge, ipcRenderer } from 'electron'
contextBridge.exposeInMainWorld('desktopAuth', { google: () => ipcRenderer.invoke('google') })
