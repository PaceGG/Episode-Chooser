import { useMemo } from 'react'
import { useWorkspace } from '@/providers/context'
import type { Report, SessionMonth } from '@shared/model'
function summarize(bucket: SessionMonth): Report {
  const entries = new Map<string, Report['entries'][number]>()
  for (const item of bucket.items) {
    const e = entries.get(item.name) ?? { name: item.name, seconds: 0, episodes: 0, sessions: 0 }
    e.episodes += item.episodes
    e.seconds += item.seconds
    e.sessions++
    entries.set(e.name, e)
  }
  return {
    kind: 'report',
    month: bucket.month,
    entries: [...entries.values()],
    days: [...new Set(bucket.items.map((s) => s.day))],
  }
}
export function useSessions() {
  const {
    cache: { entries },
  } = useWorkspace()
  return useMemo(() => {
    const sessions = entries
      .flatMap((e) => (e.value?.kind === 'sessions' ? [e.value] : []))
      .sort((a, b) => a.month.localeCompare(b.month))
    const monthly = sessions.map(summarize)
    return { sessions, monthly }
  }, [entries])
}
