import { styled } from '@mui/material'
export const Rail = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(1.5),
  overflowX: 'auto',
  scrollSnapType: 'x proximity',
  paddingBottom: theme.spacing(1),
  scrollbarWidth: 'thin',
  scrollbarColor: theme.palette.divider + ' transparent',
  '& > article': {
    flex: '0 0 clamp(165px, calc((100% - ' + theme.spacing(3) + ') / 3), 310px)',
    scrollSnapAlign: 'start',
    minWidth: 0,
  },
  '& > article:only-child': { flexBasis: 'min(100%, 300px)', marginInline: 'auto' },
  '& > article:first-child:nth-last-child(2), & > article:first-child:nth-last-child(2) ~ article': {
    flexBasis: 'clamp(170px, calc((100% - ' + theme.spacing(1.5) + ') / 2), 310px)',
  },
  '&[data-editing=true] > article': { minWidth: 'min(230px,100%)' },
}))
