import { useState } from 'react'
import type { EditorProps, Draft, History, Field } from '../types'
import { masks } from '../masks'
import { duration, parseDuration, valueSchema } from '@shared/model'
import { useLibraryActions } from '@/hooks/useLibraryActions'
function field(): Field {
  return { id: crypto.randomUUID(), name: '', time: '', episodes: '', status: 'none' }
}
function init(entry: EditorProps['entry']): Draft {
  return {
    name: entry?.value.series ? entry.value.name : '',
    parts: entry?.value.parts.map((p) => ({
      id: p.id,
      status: p.status,
      name: p.name,
      time: duration(p.seconds),
      original: p.seconds,
      episodes: String(p.episodes),
    })) ?? [field()],
  }
}
export function useGameForm({ entry, close, focus }: EditorProps) {
  const [initial] = useState(entry)
  const [grouped, setSeries] = useState(initial?.value.series ?? false)
  const [history, setHistory] = useState<History>(() => ({
    past: [],
    draft: init(initial),
    future: [],
  }))
  const [mask, setMask] = useState(0)
  const [error, setError] = useState('')
  const [target, focusPart] = useState(focus)
  const { write, pending } = useLibraryActions()
  const { past, draft, future } = history
  const series = grouped || draft.parts.length > 1
  function change(d: Partial<Draft>) {
    setHistory({ past: [...past.slice(-79), draft], draft: { ...draft, ...d }, future: [] })
    setError('')
  }
  function update(id: string, data: Partial<Field>) {
    change({ parts: draft.parts.map((p) => (p.id === id ? { ...p, ...data } : p)) })
  }
  function undo() {
    if (past.length)
      setHistory({ past: past.slice(0, -1), draft: past[past.length - 1], future: [draft, ...future] })
  }
  function redo() {
    if (future.length) setHistory({ past: [...past, draft], draft: future[0], future: future.slice(1) })
  }
  function append() {
    const part = field()
    change({ parts: [...draft.parts, part] })
    focusPart(part.id)
  }
  function apply(id?: string) {
    change({
      parts: draft.parts.map((p, i) =>
        id && id !== p.id ? p : { ...p, name: masks[mask].apply(draft.name.trim(), p.name, i) },
      ),
    })
  }
  function move(i: number, delta: number) {
    const parts = draft.parts.slice()
    const [item] = parts.splice(i, 1)
    parts.splice(i + delta, 0, item)
    change({ parts })
  }
  async function save() {
    const parts = draft.parts.map(({ name, time, status, id, episodes, original }) => ({
      id,
      status,
      name: name.trim(),
      episodes: Number(episodes),
      seconds: original !== undefined && time === duration(original) ? original : parseDuration(time),
    }))
    const result = valueSchema.safeParse({
      kind: 'game',
      series,
      parts,
      order: initial?.value.order ?? Date.now(),
      name: series ? draft.name : parts[0].name,
    })
    if (!result.success) {
      setError('Проверьте названия, число эпизодов и время в формате ЧЧ:ММ:СС.')
      return
    }
    try {
      await write(initial, result.data)
      close()
    } catch (e) {
      setError(String(e))
    }
  }
  async function remove() {
    if (!initial || !window.confirm('Удалить «' + initial.value.name + '» из библиотеки?')) return
    try {
      await write(initial, null)
      close()
    } catch (e) {
      setError(String(e))
    }
  }
  return {
    series,
    setSeries,
    draft,
    target,
    mask,
    setMask,
    apply,
    append,
    update,
    undo,
    redo,
    move,
    error,
    pending,
    save,
    remove,
    canUndo: !!past.length,
    canRedo: !!future.length,
    rename: (name: string) => change({ name }),
    drop: (id: string) => change({ parts: draft.parts.filter((p) => p.id !== id) }),
  }
}
