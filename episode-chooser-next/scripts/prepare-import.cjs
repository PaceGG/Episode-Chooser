const { importLegacy } = require('../backend/dist/shared/src/legacy.js')
const { readFileSync, writeFileSync, mkdirSync } = require('node:fs')
const { resolve } = require('node:path')
const { entrySchema, totals } = require('../backend/dist/shared/src/model.js')
const files = process.argv.slice(2)
if (!files.length) throw new Error('Укажите JSON-файлы для импорта')
const read = (file) => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
const entries = files.flatMap((path) => importLegacy(read(path)))
if (new Set(entries.map((e) => e.id)).size !== entries.length)
  throw new Error('Повторяющиеся записи в исходных файлах')
const dir = resolve('build', 'private')
mkdirSync(dir, { recursive: true })
const file = resolve(dir, 'library-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json')
writeFileSync(file, JSON.stringify({ format: 'episode-chooser/1', entries }), { flag: 'wx' })
const verified = entrySchema.array().parse(read(file).entries)
const games = verified.flatMap((e) => (e.value?.kind === 'game' ? e.value.parts : []))
const sessions = verified.flatMap((e) => (e.value?.kind === 'sessions' ? e.value.items : []))
console.log({
  file,
  records: verified.length,
  games: games.length,
  episodes: totals(games).episodes,
  sessions: sessions.length,
})
