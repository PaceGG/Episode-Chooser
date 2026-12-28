import { TextField, InputAdornment, Box } from '@mui/material'
import { SearchRounded } from '@mui/icons-material'
import { useFiltersActions } from '@/hooks/useFiltersActions'
export function GameSearch() {
  const { search, update } = useFiltersActions()
  return (
    <Box p={1.5}>
      <TextField
        type="search"
        placeholder="Найти игру или серию"
        value={search}
        onChange={(e) => update({ search: e.target.value })}
        slotProps={{
          htmlInput: { 'aria-label': 'Поиск игр' },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRounded />
              </InputAdornment>
            ),
          },
        }}
      />
    </Box>
  )
}
