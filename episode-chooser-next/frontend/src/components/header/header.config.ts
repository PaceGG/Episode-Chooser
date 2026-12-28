import {
  SportsEsportsRounded,
  CalendarMonthRounded,
  BarChartRounded,
  AutoAwesomeRounded,
} from '@mui/icons-material'
import type { SvgIconComponent } from '@mui/icons-material'
export const pages = [
  { id: '/', name: 'Игры', Icon: SportsEsportsRounded },
  { id: '/plan', name: 'План', Icon: CalendarMonthRounded },
  { id: '/stats', name: 'Статистика', Icon: BarChartRounded },
  { id: '/recap', name: 'Итоги', Icon: AutoAwesomeRounded },
] as const satisfies readonly { id: string; name: string; Icon: SvgIconComponent }[]
