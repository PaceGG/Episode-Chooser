import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
  Alert,
} from '@mui/material'
import { valueSchema } from '@shared/model'
import { useLibraryActions } from '@/hooks/useLibraryActions'
import type { ItemProps } from './types'
export function ItemEditor({ item, close }: ItemProps) {
  const link = item?.value?.kind === 'link' ? item.value : null
  const [name, setName] = useState(link?.name ?? '')
  const [url, setUrl] = useState(link?.url ?? '')
  const [error, setError] = useState('')
  const { write, pending } = useLibraryActions()
  async function submit(remove: boolean) {
    const data = valueSchema.safeParse({ kind: 'link', name, url, order: link?.order ?? Date.now() })
    if (!remove && !data.success) {
      setError('Проверьте название и адрес http или https.')
      return
    }
    try {
      await write(item ?? undefined, remove ? null : (data.data ?? null))
      close()
    } catch (e) {
      setError(String(e))
    }
  }
  return (
    <Dialog open onClose={close}>
      <DialogTitle>Полезная ссылка</DialogTitle>
      <DialogContent>
        <Stack pt={1} gap={2}>
          <TextField
            autoFocus
            label="Название"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField label="URL" value={url} onChange={(e) => setUrl(e.target.value)} />
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        {item && (
          <Button color="error" disabled={pending} onClick={() => submit(true)}>
            Удалить
          </Button>
        )}
        <Button onClick={close}>Отмена</Button>
        <Button disabled={pending} variant="contained" onClick={() => submit(false)}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}
