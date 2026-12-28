import {
  Paper,
  Stack,
  Typography,
  Checkbox,
  Button,
  FormControlLabel,
  Switch,
  MenuItem,
  TextField,
  IconButton,
  useMediaQuery,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material'
import type { Theme } from '@mui/material'
import { ExpandMore, SwapVertRounded } from '@mui/icons-material'
import { statusNames } from '@shared/model'
import { useFiltersActions } from '@/hooks/useFiltersActions'
export function Filters() {
  const compact = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'))
  return compact ? (
    <Accordion component="aside" variant="outlined" sx={{ order: -1 }}>
      <AccordionSummary expandIcon={<ExpandMore />}>Фильтры и сортировка</AccordionSummary>
      <AccordionDetails>
        <Options />
      </AccordionDetails>
    </Accordion>
  ) : (
    <Paper component="aside" variant="outlined" sx={{ p: 2, position: 'sticky', top: 16 }}>
      <Options />
    </Paper>
  )
}
function Options() {
  const { statuses, toggle, hidden, order, reverse, flat, update, reset } = useFiltersActions()
  return (
    <>
      <Typography variant="subtitle2" mb={1}>
        Статус
      </Typography>
      <Stack>
        {statuses.map((status) => (
          <FormControlLabel
            key={status}
            sx={{ mr: 0 }}
            slotProps={{ typography: { variant: 'body2' } }}
            control={
              <Checkbox
                size="small"
                checked={!hidden.includes(status)}
                onChange={() => toggle(status)}
              />
            }
            label={statusNames[status]}
          />
        ))}
      </Stack>
      <Typography variant="subtitle2" mt={2} mb={1.5}>
        Сортировка
      </Typography>
      <Stack direction="row" gap={0.5}>
        <TextField
          select
          value={order}
          slotProps={{ select: { inputProps: { 'aria-label': 'Сортировка' } } }}
          onChange={(e) => update({ order: e.target.value as typeof order })}
        >
          <MenuItem value="default">По порядку</MenuItem>
          <MenuItem value="name">Название</MenuItem>
          <MenuItem value="seconds">Время</MenuItem>
          <MenuItem value="episodes">Эпизоды</MenuItem>
        </TextField>
        <IconButton
          onClick={() => update({ reverse: !reverse })}
          color={reverse ? 'primary' : 'default'}
          aria-label="Обратный порядок"
          aria-pressed={reverse}
        >
          <SwapVertRounded />
        </IconButton>
      </Stack>
      <FormControlLabel
        sx={{ mt: 1, mr: 0 }}
        slotProps={{ typography: { variant: 'body2' } }}
        control={<Switch size="small" checked={!flat} onChange={() => update({ flat: !flat })} />}
        label="По сериям"
      />
      <Button fullWidth color="inherit" size="small" onClick={reset} sx={{ mt: 1 }}>
        Сбросить
      </Button>
    </>
  )
}
