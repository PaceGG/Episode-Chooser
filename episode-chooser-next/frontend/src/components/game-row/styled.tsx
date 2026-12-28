import { styled, ListItemButton } from '@mui/material'
export const Row = styled(ListItemButton)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '26px minmax(0,1fr) auto 28px',
  gap: theme.spacing(1),
  padding: theme.spacing(1.6, 1.5),
  [theme.breakpoints.down('sm')]: { gap: theme.spacing(0.5), padding: theme.spacing(1.25, 1) },
}))
