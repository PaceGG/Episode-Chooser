import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { importLegacy } from '../../shared/src/legacy'
import { id, totals } from '../../shared/src/model'
import { LibrariesRepository } from './libraries/libraries.repository'
import { identity } from './firebase/firebase'
async function main() {
  const [file, flag, uid] = process.argv.slice(2)
  const entries = importLegacy(JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')))
  const games = entries.flatMap((e) => (e.value?.kind === 'game' ? [e.value] : []))
  const parts = games.flatMap((g) => g.parts)
  console.log({
    records: entries.length,
    series: games.filter((g) => g.series).length,
    games: parts.length,
    seconds: totals(parts).seconds,
    episodes: totals(parts).episodes,
  })
  if (flag !== '--apply') {
    console.log('Проверка без записи')
    return
  }
  const owner = id.parse(uid)
  await identity.getUser(owner)
  const repository = new LibrariesRepository()
  let skipped = 0
  for (let i = 0; i < entries.length; i += 25) {
    const result = await repository.write(
      owner,
      owner,
      entries.slice(i, i + 25).map((e) => ({ ...e, base: null })),
    )
    skipped += result.conflicts.length
  }
  console.log('Существующие изменения пропущены:', skipped)
}
main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
