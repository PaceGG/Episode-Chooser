import { openDB } from 'idb'
import type { Entry, Library, Change } from '@shared/model'
export type Scope = { uid: string; owner: string; local: boolean }
export type Cache = { entries: Entry[]; pending: Change[]; conflicts: Entry[]; revision: string }
const empty = (): Cache => ({ entries: [], pending: [], conflicts: [], revision: '' })
let connection: ReturnType<typeof openDB> | undefined
function db() {
  return (connection ??= openDB('episode-chooser', 1, {
    upgrade(database) {
      database.createObjectStore('libraries')
      database.createObjectStore('directory')
    },
  }))
}
function key(s: Scope) {
  return [s.local ? 'device' : 'cloud', s.uid, s.owner]
}
export async function directory(uid: string, libraries?: Library[]): Promise<Library[]> {
  const database = await db()
  if (libraries) await database.put('directory', libraries, uid)
  return (await database.get('directory', uid)) ?? []
}
export async function read(s: Scope): Promise<Cache> {
  return (await (await db()).get('libraries', key(s))) ?? empty()
}
export async function modify(s: Scope, fn: (cache: Cache) => Cache) {
  const tx = (await db()).transaction('libraries', 'readwrite')
  const cache = fn((await tx.store.get(key(s))) ?? empty())
  await tx.store.put(cache, key(s))
  await tx.done
  return cache
}
