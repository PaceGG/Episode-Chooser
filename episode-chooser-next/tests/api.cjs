const { spawn } = require('node:child_process')
const assert = require('node:assert/strict')
if (
  !process.env.FIRESTORE_EMULATOR_HOST ||
  !process.env.FIREBASE_AUTH_EMULATOR_HOST ||
  !process.env.GCLOUD_PROJECT?.startsWith('demo-')
)
  throw Error('Run on demo emulators only')
const origin = 'http://127.0.0.1:4123/api/libraries'
const server = spawn(process.execPath, ['backend/dist/backend/src/main.js'], {
  env: { ...process.env, PORT: '4123' },
  stdio: ['ignore', 'pipe', 'inherit'],
})
const request = (path = '', token = '', method = 'GET', data) =>
  fetch(origin + path, {
    method,
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
  })
async function login(email, subject) {
  const token = JSON.stringify({ sub: subject, email, email_verified: true, name: subject })
  const r = await fetch(
    'http://' +
      process.env.FIREBASE_AUTH_EMULATOR_HOST +
      '/identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=demo',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestUri: 'http://localhost',
        returnSecureToken: true,
        postBody: new URLSearchParams({ providerId: 'google.com', id_token: token }).toString(),
      }),
    },
  )
  const user = await r.json()
  assert.ok(user.idToken, user.error?.message)
  return user
}
async function run() {
  for (let i = 0; i < 40; i++) {
    const response = await request().catch(() => null)
    if (response) {
      assert.equal(response.status, 401)
      break
    }
    await new Promise((ok) => setTimeout(ok, 250))
  }
  const a = await login('owner@example.com', '111111111111111111111')
  const b = await login('user@example.com', '222222222222222222222')
  const path = '/' + a.localId + '/entries'
  assert.equal((await request('', a.idToken)).status, 200)
  assert.equal((await request(path, b.idToken)).status, 403)
  const change = [{ id: 'plan', value: { kind: 'plan', items: [] }, version: 'new', base: null }]
  assert.equal(
    (await request('/mine/members', a.idToken, 'POST', { role: 'viewer', email: b.email })).status,
    201,
  )
  assert.equal((await request(path, b.idToken)).status, 200)
  assert.equal((await request(path, b.idToken, 'POST', change)).status, 403)
  assert.equal(
    (await request('/mine/members', a.idToken, 'POST', { role: 'editor', email: b.email })).status,
    201,
  )
  assert.equal((await request(path, b.idToken, 'POST', [{}])).status, 400)
  assert.equal((await request(path, b.idToken, 'POST', change)).status, 201)
  const data = await (await request(path, a.idToken)).json()
  assert.equal(data.snapshot.entries[0].id, 'plan')
  assert.equal((await request('/mine/members/' + b.localId, a.idToken, 'DELETE')).status, 200)
  assert.equal((await request(path, b.idToken)).status, 403)
  console.log(
    'API: unauthenticated denial, Google identity emulator, owner/reader/editor, validation and revocation OK',
  )
}
run()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => server.kill())
