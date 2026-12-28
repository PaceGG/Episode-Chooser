import { statuses } from '@shared/model'
import type { Status } from '@shared/model'
import { useWorkspace } from '@/providers/context'
import { filterActions, useAppDispatch, useAppSelector } from '@/store'
export function useFiltersActions() {
  const dispatch = useAppDispatch()
  const { cache } = useWorkspace()
  const filters = useAppSelector((s) => s.filters)
  const saved = cache.entries.find((e) => e.id === 'filters')?.value
  const hidden = filters.hidden ?? (saved?.kind === 'filters' ? saved.hidden : [])
  function update(changes: Parameters<typeof filterActions.update>[0]) {
    dispatch(filterActions.update(changes))
  }
  function toggle(status: Status) {
    update({
      hidden: hidden.includes(status) ? hidden.filter((s) => s !== status) : [...hidden, status],
    })
  }
  function reset() {
    dispatch(filterActions.clear())
    update({ hidden: [] })
  }
  return { ...filters, update, hidden, toggle, reset, statuses }
}
