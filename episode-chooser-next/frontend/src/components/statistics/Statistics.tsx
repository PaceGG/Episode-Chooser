import { useState } from 'react'
import {
  Stack,
  Paper,
  Box,
  Typography,
  MenuItem,
  TextField,
  LinearProgress,
  Tooltip,
  alpha,
} from '@mui/material'
import { duration, statusNames, statuses } from '@shared/model'
import { useWorkspace } from '@/providers/context'
import { useGames } from '@/hooks/useGames'
import { useSessions } from '@/hooks/useSessions'
export function Statistics({ recap = false }: { recap?: boolean }) {
  const { cache } = useWorkspace()
  const { monthly } = useSessions()
  const reports = cache.entries.flatMap((e) => (e.value?.kind === 'report' ? [e.value] : []))
  reports.push(...monthly.filter((m) => !reports.some((r) => r.month === m.month)))
  reports.sort((a, b) => b.month.localeCompare(a.month))
  const [selected, setSelected] = useState('')
  const report =
    reports.find((r) => r.month === selected) ?? (recap && !selected ? reports[0] : undefined)
  const games = useGames().flatMap((g) => g.value.parts)
  const list = [...(report?.entries ?? games)].sort((a, b) => b.seconds - a.seconds)
  const time = list.reduce((n, g) => n + g.seconds, 0)
  const episodes = list.reduce((n, g) => n + g.episodes, 0)
  const count = report
    ? new Date(Number(report.month.slice(0, 4)), Number(report.month.slice(5)), 0).getDate()
    : 0
  return (
    <Stack p={3} maxWidth={1120} mx="auto" gap={3}>
      <Stack direction="row" gap={2} justifyContent="space-between" flexWrap="wrap">
        <Typography variant="h4">{recap ? 'Итоги' : 'Статистика'}</Typography>
        <TextField
          select
          sx={{ width: 210 }}
          label="Период"
          value={report?.month ?? 'all'}
          onChange={(e) => setSelected(e.target.value)}
        >
          <MenuItem value="all">Вся библиотека</MenuItem>
          {reports.map((r) => (
            <MenuItem key={r.month} value={r.month}>
              {r.month}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      {recap && list.length > 0 && (
        <Paper
          variant="outlined"
          sx={{
            p: 4,
            background: (theme) =>
              'linear-gradient(125deg,' +
              alpha(theme.palette.secondary.dark, 0.28) +
              ',' +
              alpha(theme.palette.primary.dark, 0.14) +
              ')',
          }}
        >
          <Typography variant="overline" color="primary">
            Больше всего времени
          </Typography>
          <Typography variant="h4" my={1}>
            {list[0].name}
          </Typography>
          <Typography>
            {duration(list[0].seconds)} · {list[0].episodes} эп.
          </Typography>
        </Paper>
      )}
      <Box display="grid" gap={2} gridTemplateColumns="repeat(auto-fit,minmax(155px,1fr))">
        {[
          ['Игры', list.length],
          ['Время', duration(time)],
          ['Эпизоды', episodes],
          ['На эпизод', duration(episodes ? time / episodes : 0)],
        ].map(([name, value]) => (
          <Paper variant="outlined" key={name} sx={{ p: 2 }}>
            <Typography color="text.secondary">{name}</Typography>
            <Typography variant="h5">{value}</Typography>
          </Paper>
        ))}
      </Box>
      {report ? (
        <Stack gap={1}>
          <Typography>Дней с выпусками · {report.days.length}</Typography>
          <Stack direction="row" gap={0.5}>
            {Array.from({ length: count }, (_, i) => (
              <Tooltip key={i} title={i + 1}>
                <Box
                  sx={{
                    height: 30,
                    flex: 1,
                    borderRadius: 0.5,
                    bgcolor: report.days.includes(i + 1) ? 'primary.main' : 'action.selected',
                  }}
                />
              </Tooltip>
            ))}
          </Stack>
        </Stack>
      ) : (
        <Stack direction="row" flexWrap="wrap" gap={2}>
          {statuses.map((s) => (
            <Typography color="text.secondary" variant="body2" key={s}>
              {statusNames[s]} · {games.filter((g) => g.status === s).length}
            </Typography>
          ))}
        </Stack>
      )}
      {!reports.length && (
        <Typography variant="body2" color="text.secondary">
          Для разбивки по месяцам импортируйте JSON отчёта в настройках библиотеки.
        </Typography>
      )}
      <Stack gap={2}>
        {list.slice(0, recap ? 5 : undefined).map((g, i) => (
          <Stack key={i} gap={1}>
            <Stack direction="row" justifyContent="space-between" gap={1}>
              <Typography variant="subtitle2">
                {i + 1}. {g.name}
              </Typography>
              <Typography variant="body2" whiteSpace="nowrap">
                {g.episodes} эп. · {duration(g.seconds)}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(100 * g.seconds) / (list[0].seconds || 1)}
              color={i ? 'secondary' : 'primary'}
            />
          </Stack>
        ))}
      </Stack>
    </Stack>
  )
}
