import { useState } from 'react'
import { Stack, Paper, Typography, Box, IconButton, Alert } from '@mui/material'
import {
  ArrowUpwardRounded,
  ArrowDownwardRounded,
  AddRounded,
  RemoveRounded,
} from '@mui/icons-material'
import { useGames } from '@/hooks/useGames'
import { useLibraryActions } from '@/hooks/useLibraryActions'
import { useWorkspace } from '@/providers/context'
import { duration } from '@shared/model'
export function Schedule() {
  const { cache, editable } = useWorkspace()
  const games = useGames().flatMap((e) => e.value.parts)
  const plan = cache.entries.find((e) => e.id === 'plan')
  const ids = plan?.value?.kind === 'plan' ? plan.value.items : []
  const available = games.filter(
    (g) => !ids.includes(g.id) && ['none', 'inProgress'].includes(g.status),
  )
  const scheduled = ids.flatMap((id) => games.filter((g) => g.id === id))
  const { write, pending } = useLibraryActions()
  const [error, setError] = useState('')
  async function move(id: string, index: number | null) {
    if (!editable || pending || !games.some((g) => g.id === id)) return
    const items = scheduled.map((g) => g.id).filter((i) => i !== id)
    if (index !== null) items.splice(index, 0, id)
    try {
      await write(plan, { kind: 'plan', items }, 'plan')
      setError('')
    } catch (e) {
      setError(String(e))
    }
  }
  return (
    <Stack gap={3} maxWidth={1200} mx="auto" p={3}>
      <Typography variant="h4">План выпусков</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Stack direction={{ xs: 'column', md: 'row' }} gap={2}>
        {[available, scheduled].map((column, i) => (
          <Paper
            key={i}
            variant="outlined"
            sx={{ flex: 1, p: 2, minHeight: 240 }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              void move(e.dataTransfer.getData('text/plain'), i ? scheduled.length : null)
            }}
          >
            <Typography variant="h6" mb={2}>
              {i ? 'В плане' : 'Доступные игры'} · {column.length}
            </Typography>
            {!column.length && (
              <Typography color="text.secondary">
                {i
                  ? 'Перетащите игру сюда или нажмите плюс.'
                  : 'Здесь появятся игры в очереди и в процессе.'}
              </Typography>
            )}
            {column.map((g, index) => (
              <Stack
                key={g.id}
                direction="row"
                alignItems="center"
                gap={1}
                draggable={editable}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', g.id)}
                onDrop={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  void move(e.dataTransfer.getData('text/plain'), i ? index : null)
                }}
                sx={{
                  p: 1,
                  borderBottom: 1,
                  borderColor: 'divider',
                  cursor: editable ? 'grab' : 'auto',
                }}
              >
                <Box flex={1}>
                  <Typography variant="subtitle2">{g.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {duration(g.seconds)} · {g.episodes} эп.
                  </Typography>
                </Box>
                {editable && (
                  <>
                    {i === 1 && (
                      <>
                        <IconButton
                          size="small"
                          aria-label="Выше"
                          disabled={!index || pending}
                          onClick={() => move(g.id, index - 1)}
                        >
                          <ArrowUpwardRounded />
                        </IconButton>
                        <IconButton
                          size="small"
                          aria-label="Ниже"
                          disabled={index === column.length - 1 || pending}
                          onClick={() => move(g.id, index + 1)}
                        >
                          <ArrowDownwardRounded />
                        </IconButton>
                      </>
                    )}
                    <IconButton
                      disabled={pending}
                      aria-label={i ? 'Убрать из плана' : 'В план'}
                      onClick={() => move(g.id, i ? null : ids.length)}
                    >
                      {i ? <RemoveRounded /> : <AddRounded />}
                    </IconButton>
                  </>
                )}
              </Stack>
            ))}
          </Paper>
        ))}
      </Stack>
    </Stack>
  )
}
