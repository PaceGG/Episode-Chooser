import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  Box,
} from '@mui/material'
import { useState } from 'react'
import { useWorkspace } from '@/providers/context'
import { useLibraryActions } from '@/hooks/useLibraryActions'
export function Conflicts() {
  const { cache, editable } = useWorkspace()
  const { choose } = useLibraryActions()
  const [open, setOpen] = useState(false)
  const conflict = cache.conflicts[0]
  if (!conflict) return null
  const local = cache.pending.find((p) => p.id === conflict.id)
  return (
    <Alert severity="warning" action={<Button onClick={() => setOpen(true)}>Сравнить</Button>}>
      Разные версии записей · {cache.conflicts.length}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Какую версию сохранить?</DialogTitle>
        <DialogContent>
          <Stack gap={2}>
            {[local, conflict].map((e, i) => (
              <Box key={i}>
                <Typography color="primary">{i ? 'Облако' : 'Устройство'}</Typography>
                <Box component="pre" sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                  {e?.value ? JSON.stringify(e.value, null, 2) : 'Удалено'}
                </Box>
              </Box>
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Позже</Button>
          <Button onClick={() => choose(conflict.id, false)}>Из облака</Button>
          <Button disabled={!editable} onClick={() => choose(conflict.id, true)}>
            С устройства
          </Button>
        </DialogActions>
      </Dialog>
    </Alert>
  )
}
