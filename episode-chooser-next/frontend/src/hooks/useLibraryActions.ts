import { useWorkspace } from '@/providers/context'
import { api } from '@/store/api'
import type { Entry, Value, Change } from '@shared/model'
export function useLibraryActions() {
  const { scope, editable } = useWorkspace()
  const [save, busy] = api.useSaveMutation()
  const [resolve] = api.useResolveMutation()
  async function commit(changes: Change[]) {
    if (!editable) throw new Error('Только чтение')
    try {
      await save({ scope, changes }).unwrap()
    } catch (reason) {
      throw new Error(String(reason))
    }
  }
  return {
    pending: busy.isLoading,
    writeBatch: (edits: Pick<Change, 'id' | 'base' | 'value'>[]) =>
      commit(edits.map((e) => ({ ...e, version: crypto.randomUUID() }))),
    write: (entry: Entry | undefined, value: Value | null, id = entry?.id ?? crypto.randomUUID()) =>
      commit([{ id, value, base: entry?.version ?? null, version: crypto.randomUUID() }]),
    importRecords: (entries: Entry[]) =>
      commit(entries.map((e) => ({ ...e, version: crypto.randomUUID(), base: null }))),
    choose: (id: string, keep: boolean) => resolve({ scope, id, keep }).unwrap(),
  }
}
