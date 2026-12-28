import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@mui/material'
import { pages } from '../header.config'
export function usePages() {
  const path = usePathname()?.replace(/\/$/, '') || '/'
  return pages.map(({ id, Icon, name }) => (
    <Button
      component={Link}
      key={id}
      href={id}
      aria-current={id === path ? 'page' : undefined}
      startIcon={<Icon />}
      color={id === path ? 'primary' : 'inherit'}
      sx={{ whiteSpace: 'nowrap', bgcolor: id === path ? 'action.selected' : 'transparent' }}
    >
      {name}
    </Button>
  ))
}
