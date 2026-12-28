import { useState } from 'react'
import { Alert, Box, Button, Stack, Typography } from '@mui/material'
import { Google, ComputerRounded } from '@mui/icons-material'
import { Brand } from '../brand/Brand'
import { Landscape } from '../landscape/Landscape'
import { configured, login, goLocal } from '@/integrations/auth'
import { Panel, Stage } from './styled'
export function Login() {
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)
  async function enter() {
    setBusy(true)
    try {
      await login()
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Stage>
      <Panel variant="outlined">
        <Stack p={{ xs: 3, sm: 5 }} spacing={3}>
          <Brand />
          <Typography variant="h4" pt={3}>
            Ваша библиотека игр
          </Typography>
          <Typography color="text.secondary">
            Планируйте выпуски, отмечайте пройденные игры и следите за временем в сериях.
          </Typography>
          {configured && (
            <Button
              size="large"
              disabled={busy}
              variant="contained"
              startIcon={<Google />}
              onClick={enter}
            >
              Войти через Google
            </Button>
          )}
          {error && (
            <Alert severity="error">Вход не завершён. Проверьте сеть и настройки Google.</Alert>
          )}
          <Button
            variant={configured ? 'outlined' : 'contained'}
            startIcon={<ComputerRounded />}
            size="large"
            onClick={goLocal}
          >
            Открыть локально
          </Button>
          <Typography variant="caption" color="text.secondary">
            Локальные данные остаются на этом устройстве. Их можно перенести через экспорт.
          </Typography>
        </Stack>
        <Box sx={{ minHeight: 180, order: { xs: -1, md: 1 }, height: { xs: 180, md: '100%' } }}>
          <Landscape />
        </Box>
      </Panel>
    </Stage>
  )
}
