import { useGames } from '@/hooks/useGames'
import { useFiltersActions } from '@/hooks/useFiltersActions'
import { totals } from '@shared/model'
export function useGameRows() {
  const games = useGames()
  const { search, flat, order, hidden, reverse } = useFiltersActions()
  const query = search.trim().toLocaleLowerCase()
  const matches = (name: string) => name.toLocaleLowerCase().includes(query)
  const rows = games.flatMap((entry) => {
    const game = entry.value
    const visible = game.parts.filter(
      (p) => !hidden.includes(p.status) && (matches(game.name) || matches(p.name)),
    )
    if (flat)
      return visible.map((p) => ({
        entry,
        name: p.name,
        parts: [p],
        stats: totals([p]),
        group: false,
        key: entry.id + '-' + p.id,
      }))
    return visible.length
      ? [
          {
            entry,
            name: game.name,
            parts: visible,
            stats: totals(game.parts),
            group: game.series,
            key: entry.id,
          },
        ]
      : []
  })
  if (order === 'name') rows.sort((a, b) => a.name.localeCompare(b.name, 'ru', { numeric: true }))
  else if (order !== 'default') rows.sort((a, b) => b.stats[order] - a.stats[order])
  if (reverse) rows.reverse()
  return { rows, search, empty: !games.length }
}
