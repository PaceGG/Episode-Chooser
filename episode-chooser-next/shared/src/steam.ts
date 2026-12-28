export interface SteamApp {
  id: number
  name: string
}

export function steamResults(items: unknown): SteamApp[] {
  if (!Array.isArray(items)) throw new Error('Steam вернул некорректные данные')
  return items
    .filter(
      (item): item is SteamApp =>
        item &&
        (!item.type || item.type === 'app') &&
        Number.isSafeInteger(item.id) &&
        item.id > 0 &&
        typeof item.name === 'string',
    )
    .slice(0, 12)
    .map(({ id, name }) => ({ id, name }))
}
export async function searchSteam(term: string) {
  if (typeof term !== 'string' || !term.trim() || term.length > 150)
    throw new RangeError('Некорректное название')
  const params = new URLSearchParams({ term: term.trim(), l: 'en', cc: 'us' })
  const res = await fetch('https://store.steampowered.com/api/storesearch/?' + params, {
    signal: AbortSignal.timeout(12000),
  })
  if (!res.ok) throw new Error('Steam недоступен')
  return steamResults((await res.json()).items)
}
export async function steamResponse(url: URL) {
  try {
    const items = await searchSteam(url.searchParams.get('term') ?? '')
    return Response.json({ items })
  } catch (e) {
    return Response.json({ error: 'Поиск недоступен' }, { status: e instanceof RangeError ? 400 : 502 })
  }
}
