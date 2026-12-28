import {
  Injectable,
  BadGatewayException,
  ServiceUnavailableException,
  BadRequestException,
} from '@nestjs/common'
import { z } from 'zod'
import { searchSteam } from '../../../shared/src/steam'

const pages = z.object({
  nextPageToken: z.string().optional(),
  items: z.array(z.object({ contentDetails: z.object({ videoId: z.string() }) })),
})
const videos = z.object({
  items: z.array(z.object({ contentDetails: z.object({ duration: z.string() }) })),
})
async function read<T>(endpoint: string, params: Record<string, string>, schema: z.ZodType<T>) {
  try {
    const res = await fetch(endpoint + '?' + new URLSearchParams(params), {
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) throw new Error()
    return schema.parse(await res.json())
  } catch {
    throw new BadGatewayException('Внешний сервис недоступен')
  }
}
function seconds(value: string) {
  const match = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(value)
  if (!match) throw new BadGatewayException('Неизвестный формат длительности')
  return match.slice(1).reduce((sum, n, i) => sum + Number(n ?? 0) * [86400, 3600, 60, 1][i], 0)
}
@Injectable()
export class MediaService {
  async steam(term: string) {
    try {
      return await searchSteam(term)
    } catch (e) {
      if (e instanceof RangeError) throw new BadRequestException()
      throw new BadGatewayException('Steam недоступен')
    }
  }
  async playlist(playlistId: string) {
    const key = process.env.YOUTUBE_API_KEY
    if (!key) throw new ServiceUnavailableException()
    if (typeof playlistId !== 'string' || !/^[-_a-zA-Z0-9]{5,128}$/.test(playlistId))
      throw new BadRequestException()
    const root = 'https://www.googleapis.com/youtube/v3/'
    const params = { key, part: 'contentDetails' }
    let pageToken = '',
      episodes = 0,
      total = 0
    do {
      const page = await read(
        root + 'playlistItems',
        { ...params, playlistId, maxResults: '50', pageToken },
        pages,
      )
      if (page.items.length) {
        const id = page.items.map((v) => v.contentDetails.videoId).join(',')
        const data = await read(root + 'videos', { ...params, id }, videos)
        for (const video of data.items) total += seconds(video.contentDetails.duration)
        episodes += page.items.length
      }
      pageToken = page.nextPageToken ?? ''
      if (episodes >= 2500 && pageToken) throw new BadRequestException('Слишком большой плейлист')
    } while (pageToken)
    return { seconds: total, episodes }
  }
}
