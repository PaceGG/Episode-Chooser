import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  IconButton,
  Typography,
  Button,
  MenuItem,
  TextField,
  Tooltip,
} from '@mui/material'
import {
  SettingsOutlined,
  CloudDoneOutlined,
  CloudOffOutlined,
  FolderOutlined,
} from '@mui/icons-material'
import { useWorkspace } from '@/providers/context'
import { logout } from '@/integrations/auth'
import { Sharing } from '../sharing/Sharing'
import { useTransfer } from './hooks/useTransfer'
export function Account() {
  const { library, libraries, user, cache, select, status, retry, editable } = useWorkspace()
  const { load, feedback, pending, exportAll } = useTransfer()
  const [open, setOpen] = useState(false)
  const show = () => setOpen(true),
    close = () => setOpen(false)
  const label = cache.pending.length ? 'К отправке · ' + cache.pending.length : status
  return (
    <Stack direction="row" alignItems="center" gap={1}>
      {libraries.length > 1 && (
        <TextField
          select
          value={library.id}
          onChange={(e) => select(e.target.value)}
          slotProps={{ select: { inputProps: { 'aria-label': 'Библиотека' } } }}
          sx={{ maxWidth: 200 }}
        >
          {libraries.map((item) => (
            <MenuItem value={item.id} key={item.id}>
              {item.name}
            </MenuItem>
          ))}
        </TextField>
      )}
      <Tooltip title={user.local ? 'Данные сохранены в этом браузере' : status + ' · Обновить'}>
        <Button
          onClick={user.local ? show : retry}
          size="small"
          color="inherit"
          startIcon={
            user.local ? (
              <FolderOutlined />
            ) : status === 'Офлайн' ? (
              <CloudOffOutlined />
            ) : (
              <CloudDoneOutlined />
            )
          }
        >
          {label}
        </Button>
      </Tooltip>
      <IconButton aria-label="Настройки библиотеки" onClick={show}>
        <SettingsOutlined />
      </IconButton>
      <Dialog open={open} onClose={close}>
        <DialogTitle>Библиотека</DialogTitle>
        <DialogContent>
          <Stack gap={2}>
            <Typography color="text.secondary">
              {user.email} ·{' '}
              {library.role === 'owner' ? 'Владелец' : editable ? 'Редактор' : 'Только чтение'}
            </Typography>
            {user.local && (
              <Typography variant="body2">
                Экспортируйте копию перед очисткой данных браузера или переходом в облако.
              </Typography>
            )}
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {editable && (
                <Button component="label" disabled={pending} variant="contained">
                  Импорт JSON
                  <input type="file" hidden accept=".json" onChange={load} />
                </Button>
              )}
              <Button variant="outlined" onClick={exportAll}>
                Экспорт JSON
              </Button>
            </Stack>
            {editable && (
              <Typography color="text.secondary" variant="body2">
                Поддерживаются db.json и sessions.json из react-remake, месячный отчёт и экспорт Episode
                Chooser. Существующие записи сохранятся.
              </Typography>
            )}
            {feedback && <Typography role="status">{feedback}</Typography>}
            {!user.local && library.role === 'owner' && <Sharing />}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={logout}>
            Выйти
          </Button>
          <Button onClick={close}>Готово</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
