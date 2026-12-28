import '@fontsource-variable/manrope'
import type { ReactNode } from 'react'
import { AppProviders } from '@/providers/AppProviders'
export const metadata = { title: 'Episode Chooser', description: 'Игры, серии и план выпусков' }
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
