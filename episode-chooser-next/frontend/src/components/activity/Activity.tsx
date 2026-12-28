import { useState } from 'react'
import { Box, Typography, Stack, Button, Tooltip } from '@mui/material'
import { useSessions } from '@/hooks/useSessions'
import { useGames } from '@/hooks/useGames'
import { duration } from '@shared/model'
export function Activity() {
  const games = useGames().flatMap((e) => e.value.parts)
  const { sessions } = useSessions()
  const [selected, select] = useState('')
  const [active, setActive] = useState(0)
  const bucket = sessions.find((s) => s.month === selected) ?? sessions.at(-1)
  const index = sessions.indexOf(bucket!)
  const days = bucket ? new Date(+bucket.month.slice(0, 4), +bucket.month.slice(5), 0).getDate() : 0
  function move(delta: number) {
    select(sessions[index + delta].month)
    setActive(0)
  }
  return (
    <Stack pt={2} px={2} gap={1}>
      {bucket && (
        <>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Button aria-label="Предыдущий месяц" disabled={index === 0} onClick={() => move(-1)}>
              ←
            </Button>
            <Typography variant="subtitle2">
              {bucket.month} · {bucket.items.length} сессий
            </Typography>
            <Button
              aria-label="Следующий месяц"
              disabled={index === sessions.length - 1}
              onClick={() => move(1)}
            >
              →
            </Button>
          </Stack>
          <Box display="grid" gridTemplateColumns="repeat(auto-fit,minmax(14px,1fr))" gap={0.45}>
            {Array.from({ length: days }, (_, i) => {
              const count = bucket.items.filter((s) => s.day === i + 1).length
              return (
                <Tooltip key={i} title={i + 1 + ' число · ' + count + ' сессий'}>
                  <Box
                    component="button"
                    aria-label={'День ' + (i + 1)}
                    onClick={() => setActive(i + 1)}
                    sx={{
                      cursor: 'pointer',
                      border: 0,
                      height: 22,
                      p: 0,
                      borderRadius: 0.4,
                      bgcolor: count ? 'primary.main' : 'action.selected',
                      opacity: count ? Math.min(0.25 + count * 0.26, 1) : 1,
                      outline: active === i + 1 ? '1px solid currentColor' : undefined,
                    }}
                  />
                </Tooltip>
              )
            })}
          </Box>
          {bucket.items
            .filter((i) => i.day === active)
            .map((s, i) => (
              <Typography key={i} variant="caption">
                {s.name} · {s.episodes} эп. · {duration(s.seconds)}
              </Typography>
            ))}
        </>
      )}
      <Stack direction="row" gap={2} flexWrap="wrap">
        <Typography variant="body2" color="primary">
          Пройдено · {games.filter((p) => p.status === 'complete').length}
        </Typography>
        <Typography variant="body2" color="error">
          Брошено · {games.filter((p) => p.status === 'bad').length}
        </Typography>
      </Stack>
    </Stack>
  )
}
