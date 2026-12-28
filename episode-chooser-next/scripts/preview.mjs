import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { steamResponse } from '../shared/src/steam.ts'
const types = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
}
const root = path.resolve('build/web')
createServer(async (req, res) => {
  try {
    const address = new URL(req.url, 'http://localhost')
    if (req.method === 'GET' && address.pathname === '/api/steam') {
      const response = await steamResponse(address)
      res.writeHead(response.status, { 'Content-Type': 'application/json' }).end(await response.text())
      return
    }
    const url = decodeURIComponent(address.pathname)
    const file = path.resolve(root, '.' + url + (url.endsWith('/') ? 'index.html' : ''))
    if (!file.startsWith(root + path.sep)) throw Error()
    const content = await readFile(file)
    res
      .writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' })
      .end(content)
  } catch {
    res.writeHead(404).end()
  }
}).listen(Number(process.env.PREVIEW_PORT || 4000), '127.0.0.1', function () {
  console.log('http://127.0.0.1:' + this.address().port)
})
