'use client'
import { useState, useMemo, useEffect } from 'react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { ThemeProvider, CssBaseline, LinearProgress, Alert } from '@mui/material'
import { theme } from '@/theme'
import { makeStore } from '@/store'
import { api } from '@/store/api'
import { observe } from '@/integrations/auth'
import type { Profile } from '@/integrations/auth'
import { Context } from './context'
import { useSyncActions } from './hooks/useSyncActions'
import { Login } from '@/components/login/Login'
import { Header } from '@/components/header/Header'
import { Conflicts } from '@/components/conflicts/Conflicts'
type Children = { children: ReactNode }
function LibraryProvider({
  user,
  children,
  owner,
  select,
}: { user: Profile; owner: string; select: (id: string) => void } & Children) {
  const scope = useMemo(() => ({ uid: user.uid, local: user.local, owner }), [owner, user])
  const { currentData: libraries, error } = api.useLibrariesQuery(user, {
    pollingInterval: user.local ? 0 : 60000,
  })
  const { currentData: cache, isError } = api.useCacheQuery(scope)
  const { retry, status, reset } = useSyncActions(
    scope,
    cache?.pending.map((c) => c.version).join(',') ?? '',
  )
  const change = (id: string) => {
    reset()
    select(id)
  }
  if (error || isError) return <Alert severity="error">Не удалось открыть хранилище устройства</Alert>
  if (!cache || !libraries) return <LinearProgress />
  const library = libraries.find((l) => l.id === owner)
  if (!library || status === 'Доступ отозван')
    return (
      <Alert
        severity="warning"
        action={<button onClick={() => change(user.uid)}>К своей библиотеке</button>}
      >
        Доступ отозван
      </Alert>
    )
  return (
    <Context.Provider
      value={{
        user,
        scope,
        cache,
        library,
        libraries,
        select: change,
        retry,
        status,
        editable: library.role !== 'viewer' && status !== 'Только чтение',
      }}
    >
      <Header />
      <Conflicts />
      {children}
    </Context.Provider>
  )
}
function Session({ children }: Children) {
  const [user, setUser] = useState<Profile | null>()
  const [owner, select] = useState('')
  useEffect(() => observe(setUser), [])
  if (user === undefined) return <LinearProgress />
  if (!user) return <Login />
  const active = owner.startsWith(user.uid + ':') ? owner.slice(user.uid.length + 1) : user.uid
  return (
    <LibraryProvider
      key={user.uid + ':' + active}
      user={user}
      owner={active}
      select={(id) => select(user.uid + ':' + id)}
    >
      {children}
    </LibraryProvider>
  )
}
export function AppProviders({ children }: Children) {
  const [store] = useState(makeStore)
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Session>{children}</Session>
      </ThemeProvider>
    </Provider>
  )
}
