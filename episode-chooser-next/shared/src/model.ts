import { z } from 'zod'

export const id = z
  .string()
  .regex(/^[a-zA-Z0-9_-]{1,128}$/)
  .refine((s) => !/^__.*__$/.test(s))
export const statuses = ['inProgress', 'none', 'wait', 'complete', 'bad'] as const
export const statusNames = {
  inProgress: 'В процессе',
  none: 'В очереди',
  wait: 'Отложено',
  complete: 'Пройдено',
  bad: 'Брошено',
}
export type Status = (typeof statuses)[number]
const count = z.number().int().nonnegative()
const name = z.string().trim().min(1).max(250)
const url = z.url({ protocol: /^https?$/ }).max(2048)
const seconds = z.number().nonnegative().max(1e10)
const part = z.object({ id, name, status: z.enum(statuses), seconds, episodes: count })
const game = z
  .object({
    kind: z.literal('game'),
    name,
    series: z.boolean(),
    parts: z.array(part).min(1).max(200),
    order: count,
  })
  .refine((g) => g.series || (g.parts.length === 1 && g.parts[0].name === g.name))
  .refine((g) => new Set(g.parts.map((p) => p.id)).size === g.parts.length)
const feature = z.object({
  kind: z.literal('feature'),
  name,
  extra: z.string().max(250),
  cover: url.or(z.literal('')),
  color: z.string().regex(/^#[a-f0-9]{6}$/i),
  disabled: z.boolean(),
  order: count,
})
const link = z.object({ kind: z.literal('link'), name, url, order: count })
const plan = z.object({
  kind: z.literal('plan'),
  items: z
    .array(id)
    .max(3000)
    .refine((a) => new Set(a).size === a.length),
})
const report = z.object({
  kind: z.literal('report'),
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  entries: z.array(z.object({ name, seconds, episodes: count, sessions: count })).max(500),
  days: z.array(z.number().int().min(1).max(31)).max(31),
})
const preferences = z.object({ kind: z.literal('filters'), hidden: z.array(z.enum(statuses)).max(5) })
const sessions = z.object({
  kind: z.literal('sessions'),
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  items: z
    .array(z.object({ name, day: z.number().int().min(1).max(31), seconds, episodes: count }))
    .max(750),
})
export type SessionMonth = z.infer<typeof sessions>
export const valueSchema = z.discriminatedUnion('kind', [
  game,
  feature,
  link,
  plan,
  report,
  preferences,
  sessions,
])
export type Value = z.infer<typeof valueSchema>
export type Game = z.infer<typeof game>
export type Part = z.infer<typeof part>
export type Report = z.infer<typeof report>
export type Feature = z.infer<typeof feature>
export type LinkItem = z.infer<typeof link>
export const entrySchema = z.object({ id, version: id, value: valueSchema.nullable() })
export type Entry = z.infer<typeof entrySchema>
export const changeSchema = entrySchema.extend({ base: id.nullable() })
export type Change = z.infer<typeof changeSchema>
export const batchSchema = z
  .array(changeSchema)
  .min(1)
  .max(30)
  .refine((a) => new Set(a.map((e) => e.id)).size === a.length)
export type Role = 'owner' | 'editor' | 'viewer'
export type Library = { id: string; name: string; role: Role }
export type Member = { uid: string; email: string; role: Exclude<Role, 'owner'> }
export type Snapshot = { revision: string; entries: Entry[] }
export type WriteResult = { accepted: string[]; conflicts: Entry[] }
export function totals(parts: Part[]) {
  return {
    status: statuses.find((s) => parts.some((p) => p.status === s)) ?? 'none',
    seconds: parts.reduce((a, p) => a + p.seconds, 0),
    episodes: parts.reduce((a, p) => a + p.episodes, 0),
  }
}
export function duration(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, Math.floor(seconds % 60)]
    .map((v) => String(v).padStart(2, '0'))
    .join(':')
}
export function parseDuration(input: string) {
  const v = input.trim()
  if (!v) return 0
  if (!/^\d{1,7}(:[0-5]?\d){0,2}$/.test(v)) return NaN
  return v.split(':').reduce((n, a) => n * 60 + Number(a), 0)
}
export function decide(change: Change, current?: Entry) {
  if (current?.version === change.version) return 'duplicate'
  return (current?.version ?? null) === change.base ? 'write' : 'conflict'
}
