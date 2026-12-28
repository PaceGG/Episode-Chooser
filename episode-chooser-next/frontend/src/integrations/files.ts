import { entrySchema } from '@shared/model'
import type { Entry } from '@shared/model'
import { importLegacy } from '@shared/legacy'
export async function parseFile(file: File) {
  const data = JSON.parse((await file.text()).replace(/^\uFEFF/, ''))
  if (data?.format === 'episode-chooser/1') return entrySchema.array().parse(data.entries)
  return importLegacy(data)
}
export function download(entries: Entry[]) {
  const blob = new Blob(
    [JSON.stringify({ format: 'episode-chooser/1', entries: entries.filter((e) => e.value) }, null, 2)],
    { type: 'application/json' },
  )
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'episode-chooser-' + new Date().toISOString().slice(0, 10) + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
