import { Stack, TextField, IconButton, MenuItem, Paper, Tooltip } from '@mui/material'
import {
  ArrowUpwardRounded,
  ArrowDownwardRounded,
  RemoveCircleOutline,
  AutoFixHighRounded,
} from '@mui/icons-material'
import { statuses, statusNames } from '@shared/model'
import type { Status } from '@shared/model'
import type { FieldProps } from './types'
import { StatsSource } from '../stats-source/StatsSource'
export function PartFields({
  part,
  series,
  index,
  total,
  autoFocus,
  update,
  apply,
  drop,
  move,
}: FieldProps) {
  const { id } = part
  return (
    <Paper variant={series ? 'outlined' : 'elevation'} elevation={0} sx={{ p: series ? 1.5 : 0 }}>
      <Stack spacing={2}>
        <Stack direction="row" alignItems="center">
          <TextField
            label={series ? 'Игра ' + (index + 1) : 'Название игры'}
            value={part.name}
            autoFocus={autoFocus}
            onChange={(e) => update(id, { name: e.target.value })}
          />
          {series && (
            <>
              <Tooltip title="Применить маску">
                <IconButton aria-label="Применить маску" onClick={() => apply(id)}>
                  <AutoFixHighRounded fontSize="small" />
                </IconButton>
              </Tooltip>
              <IconButton
                size="small"
                aria-label="Выше"
                disabled={!index}
                onClick={() => move(index, -1)}
              >
                <ArrowUpwardRounded fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                aria-label="Ниже"
                disabled={index === total - 1}
                onClick={() => move(index, 1)}
              >
                <ArrowDownwardRounded fontSize="small" />
              </IconButton>
              <IconButton aria-label="Убрать из серии" disabled={total === 1} onClick={() => drop(id)}>
                <RemoveCircleOutline fontSize="small" />
              </IconButton>
            </>
          )}
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} gap={1.5}>
          <TextField
            select
            label="Статус"
            value={part.status}
            onChange={(e) => update(id, { status: e.target.value as Status })}
          >
            {statuses.map((s) => (
              <MenuItem key={s} value={s}>
                {statusNames[s]}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Время"
            placeholder="00:00:00"
            value={part.time}
            onChange={(e) => update(id, { time: e.target.value })}
          />
          <TextField
            label="Эпизоды"
            type="number"
            slotProps={{ htmlInput: { min: 0, step: 1 } }}
            value={part.episodes}
            onChange={(e) => update(id, { episodes: e.target.value })}
          />
        </Stack>
        <StatsSource part={part} update={update} />
      </Stack>
    </Paper>
  )
}
