import { createContext, useContext } from 'react'
import type { Profile } from '@/integrations/auth'
import type { Cache, Scope } from '@/integrations/cache'
import type { Library } from '@shared/model'
export type Workspace = {
  user: Profile
  scope: Scope
  library: Library
  libraries: Library[]
  select: (id: string) => void
  cache: Cache
  editable: boolean
  status: string
  retry: () => void
}
export const Context = createContext<Workspace | null>(null)
export function useWorkspace() {
  const ctx = useContext(Context)
  if (!ctx) throw new Error('Нет открытой библиотеки')
  return ctx
}
