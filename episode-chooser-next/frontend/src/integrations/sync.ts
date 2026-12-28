import type { Change, Entry, Snapshot, WriteResult } from '@shared/model'
import { changeSchema } from '@shared/model'
import { modify, read } from './cache'
import type { Cache, Scope } from './cache'
import { request } from './http'

export function overlay(remote: Entry[], local: Entry[]) {
  const values = new Map(remote.map((e) => [e.id, e]))
  for (const e of local) values.set(e.id, { id: e.id, value: e.value, version: e.version })
  return [...values.values()]
}
function apply(cache: Cache, updates: Change[], local: boolean) {
  const pending = new Map(cache.pending.map((c) => [c.id, c]))
  const current = new Map(cache.entries.map((e) => [e.id, e.version]))
  for (const update of updates) {
    const c = changeSchema.parse(update)
    if ((current.get(c.id) ?? null) !== c.base)
      throw new Error('Запись изменилась. Откройте форму заново.')
    if (!local) {
      const previous = pending.get(c.id)
      pending.set(c.id, { ...c, base: previous ? previous.base : c.base })
    }
  }
  return { ...cache, entries: overlay(cache.entries, updates), pending: [...pending.values()] }
}
export function save(s: Scope, updates: Change[]) {
  return modify(s, (c) => apply(c, updates, s.local))
}
export function resolve(s: Scope, id: string, keep: boolean) {
  return modify(s, (c) => {
    const remote = c.conflicts.find((e) => e.id === id)
    if (!remote) return c
    const pending = c.pending.filter((e) => e.id !== remote.id)
    const mine = c.pending.find((e) => e.id === remote.id)
    if (keep && mine)
      pending.push({
        ...mine,
        version: crypto.randomUUID(),
        base: remote.version === 'missing' ? null : remote.version,
      })
    return {
      ...c,
      pending,
      entries: overlay(c.entries, keep && mine ? [pending[pending.length - 1]] : [remote]),
      conflicts: c.conflicts.filter((e) => e.id !== remote.id),
    }
  })
}
export function reconcile(c: Cache, sent: Change[], result: WriteResult): Cache {
  const pending = c.pending.flatMap((change) => {
    const ack = sent.find(
      (x) =>
        x.id === change.id &&
        result.accepted.includes(x.version) &&
        !result.conflicts.some((c) => c.id === change.id),
    )
    if (!ack) return [change]
    if (ack.version === change.version) return []
    return ack.base === change.base ? [{ ...change, base: ack.version }] : [change]
  })
  return {
    ...c,
    pending,
    conflicts: overlay(
      c.conflicts,
      result.conflicts.filter((e) => pending.some((p) => p.id === e.id)),
    ),
  }
}
type Transport = {
  write: (items: Change[]) => Promise<WriteResult>
  pull: (revision: string) => Promise<{ snapshot: Snapshot | null }>
}
export async function flush(scope: Scope, remote: Transport, readOnly = false) {
  let cache = await read(scope)
  const queue = readOnly ? [] : cache.pending.filter((p) => !cache.conflicts.some((e) => e.id === p.id))
  for (let i = 0; i < queue.length; i += 25) {
    const sent = queue.slice(i, i + 25)
    const result = await remote.write(sent)
    cache = await modify(scope, (c) => reconcile(c, sent, result))
  }
  const { snapshot } = await remote.pull(cache.revision)
  if (snapshot)
    await modify(scope, (c) => ({
      ...c,
      revision: snapshot.revision,
      entries: overlay(snapshot.entries, c.pending),
      conflicts: c.conflicts.map(
        (remote) => snapshot.entries.find((e) => e.id === remote.id) ?? remote,
      ),
    }))
}
export function sync(scope: Scope, readOnly = false) {
  const path = '/libraries/' + scope.owner + '/entries'
  const run = () =>
    flush(
      scope,
      {
        write: (changes) => request(scope.uid, path, 'POST', changes),
        pull: (version) => request(scope.uid, path + '?since=' + encodeURIComponent(version)),
      },
      readOnly,
    )
  return navigator.locks ? navigator.locks.request('sync:' + scope.uid + ':' + scope.owner, run) : run()
}
