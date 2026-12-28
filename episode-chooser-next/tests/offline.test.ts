import 'fake-indexeddb/auto'
import { it, expect } from 'vitest'
import { read } from '../frontend/src/integrations/cache'
import { save, flush, resolve } from '../frontend/src/integrations/sync'
import type { Change, Entry } from '../shared/src/model'
const scope = { uid: 'ann', owner: 'ann', local: false }
const change: Change = { id: 'one', version: 'v1', base: null, value: { kind: 'plan', items: ['a'] } }
const empty = async () => ({ snapshot: null })
it('Данные привязаны к аккаунту и библиотеке', async () => {
  await save(scope, [change])
  expect((await read({ ...scope, uid: 'other' })).entries).toHaveLength(0)
  expect((await read({ ...scope, owner: 'other' })).entries).toHaveLength(0)
  expect((await read({ ...scope, local: true })).entries).toHaveLength(0)
})
it('Очередь переживает сбой, правку во время записи и повторную отправку', async () => {
  const s = { ...scope, owner: 'two' }
  await save(s, [change])
  await expect(
    flush(s, {
      write: async () => {
        throw Error('offline')
      },
      pull: empty,
    }),
  ).rejects.toThrow('offline')
  expect((await read(s)).pending).toHaveLength(1)
  await flush(s, {
    write: async () => {
      await save(s, [{ ...change, version: 'v2', base: 'v1' }])
      return { accepted: ['v1'], conflicts: [] }
    },
    pull: empty,
  })
  expect((await read(s)).pending[0]).toMatchObject({ version: 'v2', base: 'v1' })
  await flush(s, { write: async () => ({ accepted: ['v2'], conflicts: [] }), pull: empty })
  expect((await read(s)).pending).toHaveLength(0)
})
it.each([true, false])('Явное разрешение конфликта, сохранить локально %s', async (keep) => {
  const s = { ...scope, owner: 'conflict' + keep }
  const other: Entry = { ...change, version: 'remote', value: null }
  await save(s, [change])
  await flush(s, {
    write: async () => ({ accepted: [], conflicts: [other] }),
    pull: async () => ({ snapshot: { revision: 'r', entries: [other] } }),
  })
  expect((await read(s)).entries[0].value).toEqual(change.value)
  await resolve(s, other.id, keep)
  const result = await read(s)
  expect(result.conflicts).toHaveLength(0)
  expect(result.pending).toHaveLength(keep ? 1 : 0)
  if (keep) expect(result.pending[0].base).toBe('remote')
  else expect(result.entries[0].value).toBeNull()
})
