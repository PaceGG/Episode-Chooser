import { randomBytes, createHash } from 'node:crypto'
import { createServer } from 'node:http'
import { shell } from 'electron'
import { readFileSync } from 'node:fs'
import path from 'node:path'

export async function google() {
  const config = JSON.parse(readFileSync(path.join(__dirname, 'oauth.json'), 'utf8'))
  if (!config.clientId) throw new Error('Не указан OAuth Client ID приложения')
  const verifier = randomBytes(48).toString('base64url')
  const state = randomBytes(32).toString('hex')
  const challenge = createHash('sha256').update(verifier).digest('base64url')
  const server = createServer()
  try {
    await new Promise<void>((ok, fail) => {
      server.once('error', fail)
      server.listen(0, '127.0.0.1', ok)
    })
    const addr = server.address()
    if (!addr || typeof addr === 'string') throw new Error('Нет порта для входа')
    const redirect = 'http://127.0.0.1:' + addr.port + '/'
    const params = new URLSearchParams({
      client_id: config.clientId,
      redirect_uri: redirect,
      response_type: 'code',
      scope: 'openid email profile',
      code_challenge: challenge,
      code_challenge_method: 'S256',
      state,
    })
    const code = await new Promise<string>((ok, fail) => {
      const timer = setTimeout(() => fail(new Error('Истекло время входа')), 180000)
      server.once('close', () => clearTimeout(timer))
      server.on('request', (req, res) => {
        const u = new URL(req.url || '/', redirect)
        if (u.pathname !== '/' || u.searchParams.get('state') !== state) {
          res.writeHead(400).end()
          return
        }
        res
          .writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' })
          .end('Вернитесь в Episode Chooser. Эту вкладку можно закрыть.')
        const value = u.searchParams.get('code')
        if (value) ok(value)
        else fail(new Error('Вход отменён'))
      })
      shell.openExternal('https://accounts.google.com/o/oauth2/v2/auth?' + params).catch(fail)
    })
    const body = new URLSearchParams({
      client_id: config.clientId,
      code,
      code_verifier: verifier,
      redirect_uri: redirect,
      grant_type: 'authorization_code',
    })
    if (config.clientSecret) body.set('client_secret', config.clientSecret)
    const token = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(15000),
    })
    const data = (await token.json()) as { id_token?: string }
    if (!token.ok || !data.id_token) throw new Error('Не удалось войти через Google')
    return data.id_token
  } finally {
    server.close()
  }
}
