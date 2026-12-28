import { useState } from 'react'
import { Typography, Stack, Button } from '@mui/material'
import { AddRounded } from '@mui/icons-material'
import { useGames } from '@/hooks/useGames'
import { useWorkspace } from '@/providers/context'
import { GameEditor } from '../game-editor/GameEditor'
import { totals, duration } from '@shared/model'
export function LibraryHeading() {
  const { editable } = useWorkspace()
  const games = useGames()
  const [open, setOpen] = useState(false)
  const parts = games.flatMap((e) => e.value.parts)
  const stats = totals(parts)
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
      <Stack>
        <Typography variant="h4" component="h1">
          Список игр
        </Typography>
        <Typography color="text.secondary" variant="body2" mt={0.75}>
          Игры · {parts.length}　 Эпизоды · {stats.episodes}　 {duration(stats.seconds)}
        </Typography>
      </Stack>
      {editable && (
        <Button variant="contained" startIcon={<AddRounded />} onClick={() => setOpen(true)}>
          Добавить игру
        </Button>
      )}
      {open && <GameEditor close={() => setOpen(false)} />}
    </Stack>
  )
}
