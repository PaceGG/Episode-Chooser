import { useMemo } from 'react'
import type { Entry, Game } from '@shared/model'
import { useWorkspace } from '@/providers/context'
export type GameEntry = Entry & { value: Game }
export function useGames() {
  const {
    cache: { entries },
  } = useWorkspace()
  return useMemo(
    () =>
      entries
        .filter((e): e is GameEntry => e.value?.kind === 'game')
        .sort((a, b) => a.value.order - b.value.order),
    [entries],
  )
}
