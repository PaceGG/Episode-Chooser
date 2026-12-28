import { Stack, Typography, TextField, Button, Alert, Divider, MenuItem } from '@mui/material'
import { useSharingActions } from './hooks/useSharingActions'
export function Sharing() {
  const { members, email, setEmail, role, setRole, invite, isLoading, error, remove, toggle } =
    useSharingActions()
  return (
    <Stack spacing={1.5}>
      <Divider />
      <Typography variant="h6">Общий доступ</Typography>
      <Typography variant="body2">
        Укажите почту человека, который уже вошёл через Google. Отзыв доступа блокирует обмен с
        сервером, но не стирает сохранённые офлайн-копии.
      </Typography>
      <TextField
        label="Google email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Stack direction="row" gap={1}>
        <TextField
          select
          label="Роль"
          value={role}
          onChange={(e) => setRole(e.target.value === 'viewer' ? 'viewer' : 'editor')}
        >
          <MenuItem value="viewer">Читатель</MenuItem>
          <MenuItem value="editor">Редактор</MenuItem>
        </TextField>
        <Button disabled={isLoading || !email.trim()} onClick={invite}>
          Добавить
        </Button>
      </Stack>
      {error && <Alert severity="warning">{error}</Alert>}
      {members.map((m) => (
        <Stack key={m.uid} direction="row" alignItems="center" gap={1} flexWrap="wrap">
          <Typography>
            {m.email} · {m.role === 'editor' ? 'Редактор' : 'Читатель'}
          </Typography>
          <Button onClick={() => toggle(m)}>Сменить роль</Button>
          <Button color="error" onClick={() => remove(m.uid)}>
            Отозвать
          </Button>
        </Stack>
      ))}
    </Stack>
  )
}
