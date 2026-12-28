import { app, BrowserWindow, ipcMain, protocol, net, shell, session } from 'electron'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { google } from './google'
import { steamResponse } from '../../shared/src/steam'
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true },
  },
])
const local = (url: string) => url.startsWith('app://chooser/')
function createWindow() {
  const win = new BrowserWindow({
    width: 1490,
    height: 950,
    minWidth: 700,
    minHeight: 540,
    backgroundColor: '#0d1015',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
    },
  })
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) void shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (e, url) => {
    if (!local(url)) e.preventDefault()
  })
  void win.loadURL('app://chooser/')
}
void app.whenReady().then(() => {
  const root = path.join(app.getAppPath(), 'web')
  session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) =>
    callback(false),
  )
  protocol.handle('app', async (request) => {
    try {
      if (!local(request.url)) return new Response(null, { status: 403 })
      const pathname = decodeURIComponent(new URL(request.url).pathname)
      if (request.method === 'GET' && pathname === '/api/steam')
        return steamResponse(new URL(request.url))
      const file = path.resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''))
      if (!file.startsWith(root + path.sep)) return new Response(null, { status: 403 })
      const resource = await net.fetch(pathToFileURL(file).href)
      const headers = new Headers(resource.headers)
      headers.set(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self' 'unsafe-inline' https://apis.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self' https: http://127.0.0.1:4100; frame-src https://*.firebaseapp.com; object-src 'none'; base-uri 'none'",
      )
      return new Response(resource.body, { headers, status: resource.status })
    } catch {
      return new Response(null, { status: 404 })
    }
  })
  ipcMain.handle('google', (event) => {
    if (
      !event.senderFrame ||
      event.senderFrame !== event.sender.mainFrame ||
      !local(event.senderFrame.url)
    )
      throw new Error('Запрещено')
    return google()
  })
  createWindow()
  app.on('activate', () => {
    if (!BrowserWindow.getAllWindows().length) createWindow()
  })
})
app.on('window-all-closed', () => app.quit())
