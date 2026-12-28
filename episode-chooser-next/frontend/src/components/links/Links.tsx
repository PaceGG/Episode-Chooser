import { useState } from 'react'
import { Stack, Paper, Tooltip, Avatar, IconButton, Typography } from '@mui/material'
import { AddLinkRounded, LinkRounded, EditOutlined } from '@mui/icons-material'
import { useWorkspace } from '@/providers/context'
import { ItemEditor } from '../item-editor/ItemEditor'
import type { Entry, LinkItem } from '@shared/model'
export function Links() {
  const { cache, editable } = useWorkspace()
  const links = cache.entries
    .filter((e): e is Entry & { value: LinkItem } => e.value?.kind === 'link')
    .sort((a, b) => a.value.order - b.value.order)
  const [item, setItem] = useState<Entry | null>()
  const [editing, setEditing] = useState(false)
  return (
    <Paper component="nav" variant="outlined" aria-label="Полезные ссылки">
      <Stack
        alignItems="center"
        flexWrap="wrap"
        gap={1}
        py={2}
        direction={{ xs: 'row', md: 'column' }}
        justifyContent="center"
      >
        <Typography variant="caption" color="text.secondary" fontWeight={800}>
          Ссылки
        </Typography>
        {!links.length && <LinkRounded color="disabled" />}
        {links.map((e) => (
          <Tooltip key={e.id} title={e.value.name}>
            <IconButton
              component="a"
              href={e.value.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={e.value.name}
              onClick={(event) => {
                if (editing && editable) {
                  event.preventDefault()
                  setItem(e)
                }
              }}
              onContextMenu={(event) => {
                if (editable) {
                  event.preventDefault()
                  setItem(e)
                }
              }}
            >
              <Avatar
                sx={{
                  bgcolor: 'action.selected',
                  color: editing ? 'warning.main' : 'primary.main',
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                {e.value.name.slice(0, 2).toUpperCase()}
              </Avatar>
            </IconButton>
          </Tooltip>
        ))}
        {editable && links.length > 0 && (
          <IconButton
            size="small"
            color={editing ? 'warning' : 'default'}
            aria-label="Редактировать ссылки"
            aria-pressed={editing}
            onClick={() => setEditing(!editing)}
          >
            <EditOutlined fontSize="small" />
          </IconButton>
        )}
        {editable && (
          <IconButton aria-label="Добавить ссылку" onClick={() => setItem(null)}>
            <AddLinkRounded />
          </IconButton>
        )}
        {item !== undefined && <ItemEditor item={item} close={() => setItem(undefined)} />}
      </Stack>
    </Paper>
  )
}
