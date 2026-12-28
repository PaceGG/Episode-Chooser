import { Alert, Stack, IconButton, Typography, Button, Paper, Box } from '@mui/material'
import { AddRounded, EditOutlined, ChevronLeftRounded, ChevronRightRounded } from '@mui/icons-material'
import { Landscape } from '../landscape/Landscape'
import { ShowcaseCard } from '../showcase-card/ShowcaseCard'
import { useShowcase } from './hooks/useShowcase'
import { useRail } from './hooks/useRail'
import { Rail } from './styled'
export function Showcase() {
  const { cards, editable, editing, add, cancel, save, patch, remove, edit, pending, error } =
    useShowcase()
  const { ref, left, right, previous, next } = useRail(cards.length, editing)
  return (
    <Stack component="section" aria-label="Витрина" gap={1.5} minWidth={0}>
      <Stack direction="row" alignItems="center" gap={0.5} flexWrap="wrap">
        <Typography color="text.secondary" variant="overline" mr="auto">
          Витрина
        </Typography>
        {(left || right) && (
          <>
            <IconButton size="small" disabled={!left} aria-label="Назад по витрине" onClick={previous}>
              <ChevronLeftRounded />
            </IconButton>
            <IconButton size="small" disabled={!right} aria-label="Вперёд по витрине" onClick={next}>
              <ChevronRightRounded />
            </IconButton>
          </>
        )}
        {editable && cards.length > 0 && !editing && (
          <Button size="small" color="inherit" startIcon={<EditOutlined />} onClick={edit}>
            Изменить витрину
          </Button>
        )}
        {editable && (
          <IconButton disabled={pending} aria-label="Добавить на витрину" onClick={add}>
            <AddRounded />
          </IconButton>
        )}
        {editing && (
          <>
            <Button size="small" color="inherit" disabled={pending} onClick={cancel}>
              Отмена
            </Button>
            <Button size="small" disabled={pending} variant="contained" onClick={save}>
              Сохранить
            </Button>
          </>
        )}
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      {!cards.length && (
        <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
          <Box height={200}>
            <Landscape />
          </Box>
          <Stack p={2} gap={1}>
            <Typography variant="h6">
              {editing ? 'На витрине не останется игр' : 'Сейчас в игре'}
            </Typography>
            {editable && (
              <Button variant="outlined" onClick={add}>
                Добавить обложку
              </Button>
            )}
          </Stack>
        </Paper>
      )}
      <Rail ref={ref} data-editing={editing}>
        {cards.map((card) => (
          <ShowcaseCard key={card.id} card={card} editing={editing} patch={patch} remove={remove} />
        ))}
      </Rail>
    </Stack>
  )
}
