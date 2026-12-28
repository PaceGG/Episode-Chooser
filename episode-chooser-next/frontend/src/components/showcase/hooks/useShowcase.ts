import { useMemo, useState } from 'react'
import { useTheme } from '@mui/material'
import { valueSchema } from '@shared/model'
import type { Change } from '@shared/model'
import { useWorkspace } from '@/providers/context'
import { useLibraryActions } from '@/hooks/useLibraryActions'
import type { CardDraft, FeatureEntry, PatchCard } from '../types'

export function useShowcase() {
  const { cache, editable } = useWorkspace()
  const { writeBatch, pending } = useLibraryActions()
  const theme = useTheme()
  const features = useMemo(
    () =>
      cache.entries
        .filter((e): e is FeatureEntry => e.value?.kind === 'feature')
        .sort((a, b) => a.value.order - b.value.order)
        .map((initial) => ({ id: initial.id, initial, value: initial.value })),
    [cache.entries],
  )
  const [draft, setDraft] = useState<CardDraft[] | null>(null)
  const [error, setError] = useState('')
  const editing = editable && draft !== null
  const cards = editing ? draft.filter((d) => !d.removed) : features
  function edit() {
    setDraft(features)
  }
  function cancel() {
    setDraft(null)
    setError('')
  }
  function add() {
    const card: CardDraft = {
      id: crypto.randomUUID(),
      value: {
        kind: 'feature',
        name: '',
        extra: '',
        cover: '',
        color: theme.palette.primary.main,
        disabled: false,
        order: Date.now(),
      },
    }
    setDraft((prev) => [...(prev ?? features), card])
    setError('')
  }
  const patch: PatchCard = (id, changes) => {
    setDraft(
      (prev) =>
        prev?.map((d) => (d.id === id ? { ...d, value: { ...d.value, ...changes } } : d)) ?? null,
    )
    setError('')
  }
  function remove(id: string) {
    setDraft((prev) => prev?.map((d) => (d.id === id ? { ...d, removed: true } : d)) ?? null)
    setError('')
  }
  async function save() {
    if (!draft || pending) return
    const changes: Pick<Change, 'id' | 'base' | 'value'>[] = []
    for (const { initial, value, removed, id } of draft) {
      if ((removed && !initial) || (!removed && value === initial?.value)) continue
      const parsed = valueSchema.safeParse(value)
      if (!removed && !parsed.success) {
        setError(
          !value.name.trim()
            ? 'Укажите название каждой игры.'
            : 'Проверьте название и адрес обложки «' + value.name + '».',
        )
        return
      }
      changes.push({
        id,
        base: initial?.version ?? null,
        value: removed ? null : (parsed.data ?? null),
      })
    }
    try {
      if (changes.length) await writeBatch(changes)
      cancel()
    } catch (e) {
      setError(String(e))
    }
  }
  return { editable, editing, cards, pending, error, edit, cancel, add, patch, remove, save }
}
