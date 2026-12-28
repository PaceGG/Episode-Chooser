import { styled, Paper } from '@mui/material'
export const Stage = styled('main')(({ theme }) => ({
  minHeight: '100dvh',
  display: 'grid',
  placeItems: 'center',
  padding: theme.spacing(2),
  background: 'radial-gradient(ellipse at 70% 50%, #252136, transparent 65%)',
}))
export const Panel = styled(Paper)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1.05fr',
  width: 'min(100%, 940px)',
  overflow: 'hidden',
  borderRadius: theme.spacing(3),
  [theme.breakpoints.down('md')]: { gridTemplateColumns: '1fr', maxWidth: 480 },
}))
