import { useState } from 'react'
import { Button, Stack, TextField, Alert } from '@mui/material'
import type { FieldProps } from '../part-fields/types'
import { useSessions } from '@/hooks/useSessions'
import { useWorkspace } from '@/providers/context'
import { duration } from '@shared/model'
import { request } from '@/integrations/http'
export function StatsSource({ part, update }: Pick<FieldProps, 'part' | 'update'>) {
  const { user } = useWorkspace()
  const { monthly } = useSessions()
  const [url, setUrl] = useState('')
  const [error, setError] = useState(false)
  const matches = monthly.flatMap((m) => m.entries.filter((e) => e.name === part.name.trim()))
  function apply(seconds: number, episodes: number) {
    update(part.id, { time: duration(seconds), original: seconds, episodes: String(episodes) })
  }
  function fromSessions() {
    apply(
      matches.reduce((n, m) => n + m.seconds, 0),
      matches.reduce((n, m) => n + m.episodes, 0),
    )
  }
  async function fromPlaylist() {
    try {
      const id = url.includes('://') ? new URL(url).searchParams.get('list') : url
      const result = await request<{ seconds: number; episodes: number }>(
        user.uid,
        '/media/playlist?id=' + encodeURIComponent(id ?? ''),
      )
      apply(result.seconds, result.episodes)
      setError(false)
    } catch {
      setError(true)
    }
  }
  return (
    <>
      {matches.length > 0 && (
        <Button size="small" onClick={fromSessions}>
          Заполнить по сессиям
        </Button>
      )}
      {!user.local && (
        <Stack direction="row" gap={1}>
          <TextField label="Плейлист YouTube" value={url} onChange={(e) => setUrl(e.target.value)} />
          <Button disabled={!url} onClick={fromPlaylist}>
            Загрузить
          </Button>
        </Stack>
      )}
      {error && <Alert severity="warning">Проверьте плейлист и ключ YouTube на сервере.</Alert>}
    </>
  )
}
