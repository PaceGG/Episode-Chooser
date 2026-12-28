import { styled } from '@mui/material'
export const Home = styled('main')(({ theme }) => ({
  display: 'grid',
  alignItems: 'start',
  gridTemplateColumns: '86px minmax(0,1fr) 218px',
  gap: theme.spacing(3),
  maxWidth: 1840,
  margin: 'auto',
  padding: theme.spacing(4),
  [theme.breakpoints.down('lg')]: {
    padding: theme.spacing(2),
    gap: theme.spacing(2),
    gridTemplateColumns: '72px minmax(0,1fr) 208px',
  },
  [theme.breakpoints.down('md')]: { gridTemplateColumns: 'minmax(0,1fr)' },
}))
export const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1.15fr) minmax(350px,1fr)',
  gap: theme.spacing(2),
  alignItems: 'start',
  [theme.breakpoints.down('lg')]: { gridTemplateColumns: 'minmax(0,1fr)' },
}))
