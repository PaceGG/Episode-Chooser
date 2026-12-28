import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { decide, totals, parseDuration, changeSchema } from '../shared/src/model'
import { importLegacy } from '../shared/src/legacy'
import { masks } from '../frontend/src/components/game-editor/masks'
describe('Модель', () => {
  it('Секунды и часы', () => {
    expect(parseDuration('101:03:01')).toBe(363781)
    expect(parseDuration('20:61')).toBeNaN()
  })
  it('Статус и сумма серии', () => {
    const part = { id: 'a', name: 'T', episodes: 4, seconds: 2.56 }
    expect(
      totals([
        { ...part, status: 'complete' },
        { ...part, status: 'wait' },
      ]),
    ).toEqual({ episodes: 8, seconds: 5.12, status: 'wait' })
  })
  it('Номер и подзаголовок', () => {
    expect(masks[6].apply('Game', 'DLC', 3)).toBe('Game IV: DLC')
    expect(masks[5].apply('Game', '', 0)).toBe('Game')
  })
  it('Отбрасывает опасные адреса и некорректные пути', () => {
    expect(changeSchema.safeParse({ id: 'a/b', base: null, version: 'v', value: null }).success).toBe(
      false,
    )
    expect(
      changeSchema.safeParse({
        id: 'a',
        base: null,
        version: 'v',
        value: { kind: 'link', name: 'X', url: 'javascript:void(0)', order: 0 },
      }).success,
    ).toBe(false)
  })
  it('Повторная отправка идемпотентна', () => {
    const entry = { id: 'one', version: 'one', value: null }
    expect(decide({ ...entry, base: null }, entry)).toBe('duplicate')
    expect(decide({ ...entry, base: null, version: 'two' }, entry)).toBe('conflict')
  })
  it('Нормализует старые статусы и время', () => {
    const [result] = importLegacy({
      games: [{ id: 3, mainName: 'A', mainTime: 1.234, mainStatus: 'inProcess', additionalGames: [] }],
    })
    expect(result.value).toMatchObject({ parts: [{ seconds: 1.234, status: 'inProgress' }] })
  })
  const file = '../react-remake/db.json'
  it.skipIf(!existsSync(file))('Сохраняет все записи существующей библиотеки', () => {
    const raw = JSON.parse(readFileSync(file, 'utf8'))
    const entries = importLegacy(raw)
    const parts = entries.flatMap((e) => (e.value?.kind === 'game' ? e.value.parts : []))
    const old = raw.games.flatMap((g: { additionalGames: unknown[] }) =>
      g.additionalGames.length ? g.additionalGames : [g],
    )
    expect(parts).toHaveLength(old.length)
    expect(totals(parts).seconds).toBeCloseTo(
      old.reduce(
        (sum: number, g: { time: number; mainTime: number }) => sum + Number(g.time ?? g.mainTime ?? 0),
        0,
      ),
    )
    expect(totals(parts).episodes).toBe(
      old.reduce(
        (sum: number, g: { numberOfEps: number; mainNumberOfEps: number }) =>
          sum + Number(g.numberOfEps ?? g.mainNumberOfEps ?? 0),
        0,
      ),
    )
  })
})
