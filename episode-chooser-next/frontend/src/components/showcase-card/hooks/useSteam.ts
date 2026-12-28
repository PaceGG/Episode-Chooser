import { useRef, useState, useEffect } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import type { SteamApp } from '@shared/steam'
import { findApps, normalizeCover, coverUrl, palette } from '@/integrations/steam'
import { useWorkspace } from '@/providers/context'
import type { Controls } from '../types'

export function useSteam({ card, patch, remove }: Controls) {
  const { id, value } = card
  const { user } = useWorkspace()
  const [items, setItems] = useState<SteamApp[]>([])
  const [index, setIndex] = useState(0)
  const [colors, setColors] = useState<string[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const current = useRef<AbortController | null>(null)
  useEffect(() => () => current.current?.abort(), [])
  function reset() {
    current.current?.abort()
    setItems([])
    setIndex(0)
    setColors([])
    setError('')
    setBusy(false)
  }
  function show(items: SteamApp[], position: number) {
    current.current?.abort()
    const controller = new AbortController()
    current.current = controller
    const app = items[position]
    setIndex(position)
    setColors([])
    patch(id, { cover: coverUrl(app.id) })
    palette(app.id, controller.signal)
      .then((list) => {
        if (!controller.signal.aborted) setColors(list)
      })
      .catch(() => {})
  }
  async function search() {
    if (!value.name.trim() || busy) return
    reset()
    setBusy(true)
    const controller = new AbortController()
    current.current = controller
    try {
      const apps = await findApps(user, value.name)
      if (controller.signal.aborted) return
      setBusy(false)
      if (!apps.length) {
        setError('Игра не найдена. Уточните название.')
        return
      }
      setItems(apps)
      show(apps, 0)
    } catch (e) {
      if (!controller.signal.aborted) {
        setBusy(false)
        setError(e instanceof Error ? e.message : 'Проверьте подключение к Steam.')
      }
    }
  }
  function nameChange(e: ChangeEvent<HTMLInputElement>) {
    reset()
    patch(id, { name: e.target.value, extra: '' })
  }
  function coverChange(e: ChangeEvent<HTMLInputElement>) {
    reset()
    patch(id, { cover: e.target.value })
  }
  function normalize() {
    const cover = normalizeCover(value.cover)
    if (cover !== value.cover) patch(id, { cover })
  }
  function keyDown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault()
      void search()
    }
  }
  return {
    items,
    index,
    colors,
    error,
    busy,
    search,
    nameChange,
    coverChange,
    normalize,
    keyDown,
    previous: () => show(items, (index + items.length - 1) % items.length),
    next: () => show(items, (index + 1) % items.length),
    selectColor: (color: string) => patch(id, { color }),
    editColor: (e: ChangeEvent<HTMLInputElement>) => patch(id, { color: e.target.value }),
    editExtra: (e: ChangeEvent<HTMLInputElement>) => patch(id, { extra: e.target.value }),
    pause: (_: ChangeEvent<HTMLInputElement>, disabled: boolean) => patch(id, { disabled }),
    discard: () => remove(id),
  }
}
