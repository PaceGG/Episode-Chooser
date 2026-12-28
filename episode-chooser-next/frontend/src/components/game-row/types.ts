import type { useGameRows } from '../games-list/hooks/useGameRows'
export type RowProps = { row: ReturnType<typeof useGameRows>['rows'][number]; searching: boolean }
