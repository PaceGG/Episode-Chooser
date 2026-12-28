'use client'
import { Stack } from '@mui/material'
import { Home, Columns } from './styled'
import { Links } from '@/components/links/Links'
import { Showcase } from '@/components/showcase/Showcase'
import { GamesList } from '@/components/games-list/GamesList'
import { Filters } from '@/components/filters/Filters'
import { LibraryHeading } from '@/components/library-heading/LibraryHeading'
export default function Page() {
  return (
    <Home>
      <Links />
      <Stack gap={2.5} minWidth={0}>
        <LibraryHeading />
        <Columns>
          <Showcase />
          <GamesList />
        </Columns>
      </Stack>
      <Filters />
    </Home>
  )
}
