import { openDB } from 'idb'
import type { Profile } from './auth'
import { request } from './http'
import { steamResults } from '@shared/steam'
import type { SteamApp } from '@shared/steam'

export async function findApps(user: Profile, name: string): Promise<SteamApp[]> {
  const term = name.trim()
  const app = term.match(/^https?:\/\/store\.steampowered\.com\/app\/(\d+)(?:\/|$)/i)
  if (app) return [{ id: Number(app[1]), name: 'Steam ' + app[1] }]
  const query = '?term=' + encodeURIComponent(term)
  if (!user.local && !window.desktopAuth) return request(user.uid, '/media/steam' + query)
  const base =
    process.env.NODE_ENV === 'development'
      ? (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/steam/'
      : '/api/steam'
  const response = await fetch(base + query, { signal: AbortSignal.timeout(15000) })
  if (!response.ok)
    throw new Error('Недоступен поиск по названию. Вставьте ссылку Steam в поле обложки.')
  return steamResults((await response.json()).items)
}

export function coverUrl(appId: number) {
  return (
    'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/' +
    appId +
    '/library_600x900_2x.jpg'
  )
}
export function normalizeCover(text: string) {
  const match = text
    .trim()
    .match(/^(?:https?:\/\/store\.steampowered\.com\/app\/)?(\d{1,10})(?:\/.*)?$/i)
  return match ? coverUrl(Number(match[1])) : text.trim()
}
function steamId(url: string) {
  return url.match(
    /^https:\/\/(?:cdn\.akamai|shared\.fastly|shared\.akamai)\.steamstatic\.com\/(?:store_item_assets\/)?steam\/apps\/(\d+)\/library_600x900(?:_2x)?\.jpg$/,
  )?.[1]
}
let storage: ReturnType<typeof openDB> | undefined
function images() {
  return (storage ??= openDB('episode-chooser-art', 1, {
    upgrade(db) {
      db.createObjectStore('covers')
    },
  }))
}
export async function loadCover(url: string, signal: AbortSignal) {
  const id = steamId(url)
  if (!id) return url
  const db = await images().catch(() => null)
  const stored = await db?.get('covers', id).catch(() => null)
  if (stored) return URL.createObjectURL(stored)
  for (const candidate of new Set([url, coverUrl(+id), coverUrl(+id).replace('_2x', '')])) {
    signal.throwIfAborted()
    try {
      const res = await fetch(candidate, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(9000)]),
        referrerPolicy: 'no-referrer',
      })
      if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) continue
      const blob = await res.blob()
      if (blob.size > 0 && blob.size < 6000000) {
        await db?.put('covers', blob, id).catch(() => null)
        return URL.createObjectURL(blob)
      }
    } catch {
      signal.throwIfAborted()
    }
  }
  return url
}
export async function palette(appId: number, signal: AbortSignal) {
  const colors: string[] = []
  for (const image of ['logo.png', 'library_600x900.jpg']) {
    try {
      const response = await fetch(coverUrl(appId).replace('library_600x900_2x.jpg', image), {
        signal: AbortSignal.any([signal, AbortSignal.timeout(6500)]),
      })
      if (!response.ok) continue
      const bitmap = await createImageBitmap(await response.blob(), { resizeWidth: 100 })
      const canvas = document.createElement('canvas')
      canvas.width = bitmap.width
      canvas.height = bitmap.height
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        bitmap.close()
        return []
      }
      ctx.drawImage(bitmap, 0, 0)
      bitmap.close()
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      const bins = new Map<string, number>()
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 128) continue
        const rgb = [data[i], data[i + 1], data[i + 2]]
        if (Math.max(...rgb) < 60) continue
        const key =
          '#' +
          rgb
            .map((n) =>
              Math.round(n / 17)
                .toString(16)
                .repeat(2),
            )
            .join('')
        bins.set(key, (bins.get(key) ?? 0) + 1)
      }
      for (const [hex] of [...bins].sort((a, b) => b[1] - a[1])) {
        const channel = (value: string, i: number) => parseInt(value.slice(i, i + 2), 16)
        if (
          colors.some(
            (other) =>
              [1, 3, 5].reduce((sum, i) => sum + Math.abs(channel(hex, i) - channel(other, i)), 0) < 90,
          )
        )
          continue
        colors.push(hex)
        if (colors.length === 5) return colors
      }
    } catch {
      signal.throwIfAborted()
    }
  }
  return colors
}
