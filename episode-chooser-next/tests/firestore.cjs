const assert = require('node:assert/strict')
if (!process.env.FIRESTORE_EMULATOR_HOST || !process.env.GCLOUD_PROJECT?.startsWith('demo-'))
  throw Error('Run on demo emulator only')
const { LibrariesRepository } = require('../backend/dist/backend/src/libraries/libraries.repository')
const { database } = require('../backend/dist/backend/src/firebase/firebase')
const repo = new LibrariesRepository()
const owner = { uid: 'alice', email: 'alice@example.com' }
const member = { uid: 'bob', email: 'bob@example.com', role: 'viewer' }
const change = { id: 'plan', version: 'one', base: null, value: { kind: 'plan', items: ['a'] } }
async function run() {
  await assert.rejects(repo.read('alice', 'bob'), /Forbidden/)
  await repo.grant(owner, 'bob', member)
  assert.equal((await repo.list(member))[1].role, 'viewer')
  assert.deepEqual((await repo.read('alice', 'bob')).entries, [])
  await assert.rejects(repo.write('alice', 'bob', [change]), /Forbidden/)
  await repo.grant(owner, 'bob', { ...member, role: 'editor' })
  await repo.write('alice', 'bob', [change])
  const initial = await repo.read('alice', 'alice')
  assert.equal(await repo.read('alice', 'bob', initial.revision), null)
  assert.deepEqual((await repo.write('alice', 'bob', [change])).accepted, ['one'])
  const writes = await Promise.all(
    ['alice', 'bob'].map((uid) => repo.write('alice', uid, [{ ...change, base: 'one', version: uid }])),
  )
  assert.equal(writes.flatMap((x) => x.conflicts).length, 1)
  assert.equal(writes.flatMap((x) => x.accepted).length, 1)
  await repo.grant(owner, 'bob', null)
  await assert.rejects(repo.write('alice', 'bob', [change]), /Forbidden/)
  await assert.rejects(repo.read('alice', 'bob'), /Forbidden/)
  assert.equal((await repo.list(member)).length, 1)
  console.log('Firestore: isolated libraries, roles, revocation, retries and concurrent edits OK')
}
run()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => database.terminate())
