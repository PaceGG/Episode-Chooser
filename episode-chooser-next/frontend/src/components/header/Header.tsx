import { Stack, Divider } from '@mui/material'
import { Brand } from '../brand/Brand'
import { Account } from '../account/Account'
import { usePages } from './hooks/usePages'
export function Header() {
  const pages = usePages()
  return (
    <>
      <Stack
        component="header"
        alignItems="center"
        justifyContent="space-between"
        direction="row"
        flexWrap="wrap"
        gap={1.5}
        px={{ xs: 2, lg: 4 }}
        py={2}
      >
        <Brand />
        <Stack
          component="nav"
          direction="row"
          gap={1}
          sx={{ order: { xs: 3, lg: 0 }, overflowX: 'auto', maxWidth: '100%' }}
        >
          {pages}
        </Stack>
        <Account />
      </Stack>
      <Divider />
    </>
  )
}
