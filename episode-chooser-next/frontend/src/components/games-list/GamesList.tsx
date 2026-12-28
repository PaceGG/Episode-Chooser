import { Paper, Stack, Typography, Divider } from '@mui/material'
import { GameRow } from '../game-row/GameRow'
import { useGameRows } from './hooks/useGameRows'
import { GameSearch } from '../game-search/GameSearch'
import { Activity } from '../activity/Activity'
export function GamesList() {
  const { rows, empty, search } = useGameRows()
  return (
    <Paper variant="outlined" sx={{ minWidth: 0, overflow: 'hidden' }}>
      <Activity />
      <GameSearch />
      <Stack divider={<Divider />}>
        {rows.map((row) => (
          <GameRow key={row.key} row={row} searching={!!search.trim()} />
        ))}
      </Stack>
      {!rows.length && (
        <Stack p={4} gap={1} alignItems="center" textAlign="center">
          <Typography variant="h6">{empty ? 'Библиотека пока пуста' : 'Игр не найдено'}</Typography>
          <Typography variant="body2" color="text.secondary">
            {empty
              ? 'Добавьте игру или откройте настройки для импорта db.json.'
              : 'Измените поиск или сбросьте фильтры.'}
          </Typography>
        </Stack>
      )}
    </Paper>
  )
}
