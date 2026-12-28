import { useCallback, useEffect, useRef, useState } from 'react'
import { sync } from '@/integrations/sync'
import type { Scope } from '@/integrations/cache'
import { ApiError } from '@/integrations/http'
import { api } from '@/store/api'
import { filterActions, useAppDispatch } from '@/store'
export function useSyncActions(scope: Scope, queue: string) {
  const dispatch = useAppDispatch()
  const [status, setStatus] = useState(scope.local ? 'Локально' : 'Подключение…')
  const running = useRef(false)
  const retry = useCallback(async () => {
    if (scope.local || running.current) return
    if (!navigator.onLine) {
      setStatus('Офлайн')
      return
    }
    running.current = true
    try {
      try {
        await sync(scope)
        setStatus('Синхронизировано')
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 403) throw error
        await sync(scope, true)
        setStatus('Только чтение')
      }
    } catch (e) {
      setStatus(
        e instanceof ApiError
          ? ({ 401: 'Войдите повторно', 403: 'Доступ отозван' }[e.status] ?? 'Ошибка обмена')
          : 'Офлайн',
      )
    } finally {
      running.current = false
      dispatch(api.util.invalidateTags(['Cache']))
    }
  }, [scope, dispatch])
  useEffect(() => {
    const refresh = () => void retry()
    const timer = setTimeout(refresh, queue ? 150 : 0)
    const poll = setInterval(refresh, 30000)
    window.addEventListener('online', refresh)
    window.addEventListener('offline', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      clearTimeout(timer)
      clearInterval(poll)
      window.removeEventListener('online', refresh)
      window.removeEventListener('offline', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [retry, queue])
  const reset = () => dispatch(filterActions.clear())
  return { status, retry, reset }
}
