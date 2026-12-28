import { useState } from 'react'
import type { MouseEvent } from 'react'
import { Stack, Typography, Tooltip, IconButton, Box } from '@mui/material'
import {
  KeyboardArrowDownRounded,
  ChevronRightRounded,
  EditOutlined,
  CheckCircleOutlineRounded,
  RadioButtonUncheckedRounded,
  PauseCircleOutlineRounded,
  CancelOutlined,
  PlayCircleOutlineRounded,
} from '@mui/icons-material'
import { duration, statusNames } from '@shared/model'
import { useWorkspace } from '@/providers/context'
import { GameEditor } from '../game-editor/GameEditor'
import type { RowProps } from './types'
import { Row } from './styled'
const icons = {
  complete: CheckCircleOutlineRounded,
  none: RadioButtonUncheckedRounded,
  wait: PauseCircleOutlineRounded,
  bad: CancelOutlined,
  inProgress: PlayCircleOutlineRounded,
}
const colors = {
  complete: 'success',
  none: 'disabled',
  wait: 'warning',
  bad: 'error',
  inProgress: 'info',
} as const
export function GameRow({ row, searching }: RowProps) {
  const { editable } = useWorkspace()
  const [expanded, setExpanded] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const { entry, parts, stats, group, name } = row
  const opened = expanded || searching
  const edit = () => setEditing(group ? '' : parts[0].id)
  function context(event: MouseEvent) {
    if (editable) {
      event.preventDefault()
      edit()
    }
  }
  const select = () => (group ? setExpanded(!expanded) : edit())
  const Icon = icons[stats.status]
  return (
    <Box>
      <Row
        onClick={select}
        onContextMenu={context}
        disabled={!group && !editable}
        aria-expanded={group ? opened : undefined}
      >
        <Tooltip title={statusNames[stats.status]}>
          <Icon color={colors[stats.status]} titleAccess={statusNames[stats.status]} />
        </Tooltip>
        <Stack minWidth={0}>
          <Typography variant="subtitle2" sx={{ overflowWrap: 'anywhere' }}>
            {name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {group ? 'Серия · ' + entry.value.parts.length : statusNames[stats.status]}
          </Typography>
        </Stack>
        <Stack alignItems="end">
          <Typography variant="subtitle2">{duration(stats.seconds)}</Typography>
          <Typography variant="caption" color="text.secondary">
            {stats.episodes} эп.
          </Typography>
        </Stack>
        {group ? (
          opened ? (
            <KeyboardArrowDownRounded />
          ) : (
            <ChevronRightRounded />
          )
        ) : editable ? (
          <EditOutlined fontSize="small" color="action" />
        ) : null}
      </Row>
      {group && opened && (
        <Stack bgcolor="action.hover" px={1} py={1}>
          {editable && (
            <IconButton
              sx={{ alignSelf: 'end' }}
              size="small"
              onClick={edit}
              aria-label={'Изменить серию ' + name}
            >
              <EditOutlined fontSize="small" />
            </IconButton>
          )}
          {parts.map((p) => (
            <GameRow
              key={p.id}
              searching={false}
              row={{ entry, parts: [p], name: p.name, group: false, stats: p, key: p.id }}
            />
          ))}
        </Stack>
      )}
      {editing !== null && editable && (
        <GameEditor entry={entry} focus={editing} close={() => setEditing(null)} />
      )}
    </Box>
  )
}
