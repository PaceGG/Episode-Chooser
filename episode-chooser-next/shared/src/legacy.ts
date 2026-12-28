import { z } from 'zod'
import { entrySchema, statuses } from './model'
import type { Entry, Status, SessionMonth } from './model'

const number = z.coerce.number().nonnegative().default(0)
const status = z.preprocess((v) => (v === 'inProcess' ? 'inProgress' : v || 'none'), z.enum(statuses))
const key = z.union([z.string(), z.number()])
const source = z.object({
  games: z.array(
    z.object({
      id: key,
      mainName: z.string(),
      mainStatus: status,
      mainTime: number,
      mainNumberOfEps: number,
      additionalGames: z.array(
        z.object({ name: z.string(), status, time: number, numberOfEps: number }),
      ),
    }),
  ),
  showcase: z
    .array(
      z.object({
        id: key,
        name: z.string(),
        extraName: z.string().default(''),
        coverart: z.string(),
        color: z.string(),
        disabled: z.boolean(),
      }),
    )
    .default([]),
  links: z.array(z.object({ id: key, name: z.string() })).default([]),
  filters: z
    .object({ statusBad: z.boolean(), statusWait: z.boolean(), statusComplete: z.boolean() })
    .optional(),
})
const monthly = z.object({
  target_month: z.string(),
  games: z.record(
    z.string(),
    z.object({
      session_count: number,
      episode_count: number,
      total_duration: number,
      episodes: z.array(z.object({ published_at: z.string() })),
    }),
  ),
})
export function importLegacy(raw: unknown): Entry[] {
  const entries: Entry[] = []
  function add(id: string, value: unknown) {
    entries.push(entrySchema.parse({ id, version: 'legacy-v1-' + id, value }))
  }
  if (typeof raw === 'object' && raw && 'target_month' in raw) {
    const report = monthly.parse(raw)
    const month = report.target_month.length === 5 ? '20' + report.target_month : report.target_month
    const entries = Object.entries(report.games).map(([name, g]) => ({
      name,
      seconds: g.total_duration,
      episodes: g.episode_count,
      sessions: g.session_count,
    }))
    const days = [
      ...new Set(
        Object.values(report.games).flatMap((g) =>
          g.episodes.map((e) => Number(e.published_at.slice(8, 10))),
        ),
      ),
    ]
    add('report-' + month, { kind: 'report', month, entries, days })
  } else if (raw && typeof raw === 'object' && !('games' in raw)) {
    const sessions = z
      .record(
        z.string(),
        z.object({
          datetime: number,
          game: z.string().nullish(),
          gameGroup: z.string().nullish(),
          episodes: z.array(z.object({ duration: number })),
        }),
      )
      .parse(raw)
    const months = new Map<string, SessionMonth>()
    for (const s of Object.values(sessions)) {
      const date = new Date(s.datetime * 1000)
      const month = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0')
      const bucket: SessionMonth = months.get(month) ?? { kind: 'sessions', month, items: [] }
      bucket.items.push({
        name: s.gameGroup?.trim() || s.game?.trim() || 'Без названия',
        day: date.getDate(),
        seconds: s.episodes.reduce((n, e) => n + e.duration, 0),
        episodes: s.episodes.length,
      })
      months.set(month, bucket)
    }
    months.forEach((m) => add('sessions-' + m.month, m))
  } else {
    const data = source.parse(raw)
    data.games.forEach((g, order) => {
      const id = 'game-' + g.id
      const series = g.additionalGames.length > 0
      const parts = series
        ? g.additionalGames.map((p, i) => ({
            id: id + '-' + i,
            name: p.name,
            status: p.status,
            seconds: p.time,
            episodes: p.numberOfEps,
          }))
        : [
            {
              id,
              name: g.mainName,
              status: g.mainStatus,
              seconds: g.mainTime,
              episodes: g.mainNumberOfEps,
            },
          ]
      add(id, { kind: 'game', series, name: g.mainName, parts, order })
    })
    data.showcase.forEach((g, order) =>
      add('feature-' + g.id, {
        kind: 'feature',
        name: g.name,
        extra: g.extraName,
        cover: g.coverart,
        color: g.color,
        disabled: g.disabled,
        order,
      }),
    )
    data.links.forEach((l, order) => {
      const u = new URL(l.name)
      if (!['localhost', '127.0.0.1'].includes(u.hostname))
        add('link-' + l.id, {
          kind: 'link',
          name: u.hostname.replace(/^www\./, ''),
          url: l.name,
          order,
        })
    })
    if (data.filters) {
      const hidden: Status[] = []
      if (!data.filters.statusBad) hidden.push('bad')
      if (!data.filters.statusWait) hidden.push('wait')
      if (!data.filters.statusComplete) hidden.push('complete')
      add('filters', { kind: 'filters', hidden })
    }
  }
  if (new Set(entries.map((e) => e.id)).size !== entries.length)
    throw new Error('В исходном файле повторяются идентификаторы')
  return entries
}
