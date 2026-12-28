import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useWorkspace } from '@/providers/context'
import { parseFile, download } from '@/integrations/files'
import { useLibraryActions } from '@/hooks/useLibraryActions'
export function useTransfer() {
  const { cache } = useWorkspace()
  const { importRecords, pending } = useLibraryActions()
  const [feedback, message] = useState('')
  async function load(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const entries = await parseFile(file)
      const known = new Set(cache.entries.map((e) => e.id))
      const added = entries.filter((e) => !known.has(e.id) && e.value)
      if (added.length) await importRecords(added)
      message(
        'Добавлено записей — ' +
          added.length +
          '. Пропущено — ' +
          (entries.length - added.length) +
          '.',
      )
    } catch {
      message('Не удалось импортировать файл. Проверьте формат и идентификаторы.')
    }
  }
  return { load, feedback, pending, exportAll: () => download(cache.entries) }
}
