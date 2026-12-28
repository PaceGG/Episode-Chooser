import {
  Stack,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  Button,
  Switch,
  FormControlLabel,
  TextField,
  Alert,
  IconButton,
  MenuItem,
} from '@mui/material'
import { Undo, Redo, AddRounded } from '@mui/icons-material'
import type { EditorProps } from './types'
import { useGameForm } from './hooks/useGameForm'
import { PartFields } from '../part-fields/PartFields'
import { masks } from './masks'
export function GameEditor(props: EditorProps) {
  const form = useGameForm(props)
  const { series, draft } = form
  return (
    <Dialog
      open
      onClose={(_, reason) => {
        if (reason === 'escapeKeyDown') props.close()
      }}
    >
      <DialogTitle>
        {props.entry ? (series ? 'Изменить серию' : 'Изменить игру') : 'Добавить игру'}
      </DialogTitle>
      <DialogContent>
        <Stack gap={2} pt={1}>
          <Stack direction="row" alignItems="center">
            <FormControlLabel
              sx={{ flex: 1 }}
              control={
                <Switch
                  checked={series}
                  disabled={draft.parts.length > 1}
                  onChange={(e) => form.setSeries(e.target.checked)}
                />
              }
              label="Серия игр"
            />
            <IconButton disabled={!form.canUndo} aria-label="Отменить действие" onClick={form.undo}>
              <Undo />
            </IconButton>
            <IconButton disabled={!form.canRedo} aria-label="Повторить" onClick={form.redo}>
              <Redo />
            </IconButton>
          </Stack>
          {series && (
            <>
              <TextField
                label="Название серии"
                value={draft.name}
                onChange={(e) => form.rename(e.target.value)}
              />
              <Stack direction="row" gap={1}>
                <TextField
                  select
                  label="Маска названий"
                  value={form.mask}
                  onChange={(e) => form.setMask(Number(e.target.value))}
                >
                  {masks.map((m, i) => (
                    <MenuItem key={m.label} value={i}>
                      {m.label}
                    </MenuItem>
                  ))}
                </TextField>
                <Button
                  sx={{ whiteSpace: 'nowrap' }}
                  disabled={!draft.name.trim()}
                  onClick={() => form.apply()}
                >
                  Для всех
                </Button>
              </Stack>
            </>
          )}
          {draft.parts.map((p, i) => (
            <PartFields
              key={p.id}
              part={p}
              series={series}
              index={i}
              total={draft.parts.length}
              autoFocus={form.target ? form.target === p.id : i === 0}
              move={form.move}
              update={form.update}
              apply={form.apply}
              drop={form.drop}
            />
          ))}
          {series && (
            <Button startIcon={<AddRounded />} variant="outlined" onClick={form.append}>
              Добавить часть
            </Button>
          )}
          {form.error && <Alert severity="error">{form.error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        {props.entry && (
          <Button color="error" sx={{ mr: 'auto' }} onClick={form.remove}>
            Удалить
          </Button>
        )}
        <Button color="inherit" onClick={props.close}>
          Отмена
        </Button>
        <Button variant="contained" disabled={form.pending} onClick={form.save}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}
