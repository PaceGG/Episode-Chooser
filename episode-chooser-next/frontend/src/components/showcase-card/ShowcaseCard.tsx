import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  IconButton,
  Alert,
  Switch,
  FormControlLabel,
  CircularProgress,
} from '@mui/material'
import {
  ImageOutlined,
  ChevronLeftRounded,
  ChevronRightRounded,
  DeleteOutlineRounded,
  SearchRounded,
} from '@mui/icons-material'
import { useCover } from './hooks/useCover'
import { useSteam } from './hooks/useSteam'
import type { CardProps, Controls } from './types'
import { Artwork, Swatch } from './styled'

function Editor(props: Controls) {
  const {
    card: { initial, value },
  } = props
  const form = useSteam(props)
  const app = form.items[form.index]
  return (
    <Stack gap={1.5} pt={1} px={0.75}>
      <TextField
        autoFocus={!initial}
        label="Название игры"
        value={value.name}
        onChange={form.nameChange}
        onKeyDown={form.keyDown}
      />
      <TextField label="Дополнение" value={value.extra} onChange={form.editExtra} />
      <Stack gap={0.5}>
        <Stack direction="row" alignItems="center">
          {form.items.length > 1 && (
            <IconButton size="small" aria-label="Предыдущий результат Steam" onClick={form.previous}>
              <ChevronLeftRounded />
            </IconButton>
          )}
          <Button
            fullWidth
            variant="outlined"
            size="small"
            onClick={form.search}
            disabled={!value.name.trim() || form.busy}
            startIcon={form.busy ? <CircularProgress size={14} /> : <SearchRounded />}
          >
            Steam
          </Button>
          {form.items.length > 1 && (
            <IconButton size="small" aria-label="Следующий результат Steam" onClick={form.next}>
              <ChevronRightRounded />
            </IconButton>
          )}
        </Stack>
        {app && (
          <Typography align="center" role="status" color="text.secondary" variant="caption">
            {form.index + 1} / {form.items.length} · {app.name}
          </Typography>
        )}
        {form.error && (
          <Alert severity="warning" icon={false}>
            {form.error}
          </Alert>
        )}
      </Stack>
      <TextField
        label="Обложка или ссылка Steam"
        value={value.cover}
        onChange={form.coverChange}
        onBlur={form.normalize}
      />
      <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
        <Box
          component="input"
          sx={{ width: 38, height: 29, border: 0, p: 0, bgcolor: 'transparent', cursor: 'pointer' }}
          aria-label="Цвет карточки"
          type="color"
          value={value.color}
          onChange={form.editColor}
        />
        {form.colors.map((color) => (
          <Swatch
            key={color}
            aria-label={'Выбрать цвет ' + color}
            aria-pressed={color === value.color}
            style={{ color }}
            onClick={() => form.selectColor(color)}
          />
        ))}
      </Stack>
      <Stack direction="row" justifyContent="space-between">
        <FormControlLabel
          control={<Switch size="small" checked={value.disabled} onChange={form.pause} />}
          label="На паузе"
        />
        <IconButton aria-label="Убрать с витрины" onClick={form.discard}>
          <DeleteOutlineRounded />
        </IconButton>
      </Stack>
    </Stack>
  )
}
export function ShowcaseCard({ card, editing, patch, remove }: CardProps) {
  const { value } = card
  const { src, failed, onError } = useCover(value.cover)
  return (
    <Stack component="article" gap={1.25}>
      <Artwork color={value.color} disabled={value.disabled}>
        {src ? (
          <Box
            component="img"
            alt={value.name}
            src={src}
            referrerPolicy="no-referrer"
            onError={onError}
          />
        ) : (
          <Stack
            height="100%"
            gap={1}
            alignItems="center"
            justifyContent="center"
            color="text.secondary"
          >
            {value.cover && !failed && /^https?:\/\//.test(value.cover) ? (
              <CircularProgress size={24} />
            ) : (
              <>
                <ImageOutlined fontSize="large" />
                <Typography variant="caption">
                  {failed ? 'Обложка недоступна' : 'Нет обложки'}
                </Typography>
              </>
            )}
          </Stack>
        )}
      </Artwork>
      {editing ? (
        <Editor card={card} patch={patch} remove={remove} />
      ) : (
        <Typography
          component="h2"
          variant="h6"
          textAlign="center"
          sx={{
            color: value.disabled ? 'text.secondary' : value.color,
            lineHeight: 1.3,
            overflowWrap: 'anywhere',
          }}
        >
          {value.name}
          {value.extra && ': ' + value.extra}
        </Typography>
      )}
    </Stack>
  )
}
