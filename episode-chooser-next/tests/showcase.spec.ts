import { test, expect } from '@playwright/test'

test('Витрина — общий черновик, вертикальные обложки, ряд и отмена', async ({ page }) => {
  await page.route('https://**', (r) => r.abort())
  await page.route('**/api/steam?*', (route) =>
    route.fulfill({
      json: {
        items: [
          { id: 282140, name: 'SOMA' },
          { id: 1788800, name: 'Soma Union' },
        ],
      },
    }),
  )
  await page.goto('/')
  await page.getByText('Открыть локально').click()
  const section = page.getByRole('region', { name: 'Витрина' })
  const cards = section.getByRole('article')
  const button = (name: string) => section.getByRole('button', { name, exact: true })
  await button('Добавить обложку').click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  const first = cards.first()
  await first.getByLabel('Название игры').fill('SOMA')
  await button('Steam').click()
  await expect(first.getByRole('status')).toContainText('1 / 2')
  await button('Следующий результат Steam').click()
  await expect(first.getByLabel('Обложка или ссылка Steam')).toHaveValue(/1788800/)
  await button('Предыдущий результат Steam').click()
  await first.getByLabel('Дополнение').fill('Test')
  for (const name of ['Cuphead', 'SnowRunner']) {
    await button('Добавить на витрину').click()
    await cards.last().getByLabel('Название игры').fill(name)
  }
  await button('Сохранить').click()
  await expect(first.getByRole('heading')).toHaveText('SOMA: Test')
  const boxes = await cards.evaluateAll((elements) =>
    elements.map((el) => el.firstElementChild!.getBoundingClientRect().toJSON()),
  )
  expect(boxes).toHaveLength(3)
  expect(boxes[1].x).toBeGreaterThan(boxes[0].x)
  expect(boxes[2].y).toBe(boxes[0].y)
  expect(boxes[0].height / boxes[0].width).toBeCloseTo(1.5, 2)
  await button('Изменить витрину').click()
  await first.getByLabel('Название игры').fill('Changed')
  await cards.last().getByLabel('Убрать с витрины').click()
  await button('Отмена').click()
  await expect(cards).toHaveCount(3)
  await expect(first.getByRole('heading')).toHaveText('SOMA: Test')
  await page.setViewportSize({ width: 380, height: 800 })
  await page.reload()
  await expect(cards).toHaveCount(3)
  await button('Вперёд по витрине').click()
  await expect(button('Назад по витрине')).toBeEnabled()
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(380)
})
test('Steam — настоящая обложка и палитра, повторное открытие без Steam', async ({ page }) => {
  test.skip(!process.env.LIVE_STEAM)
  test.setTimeout(90000)
  await page.goto('/')
  await page.getByText('Открыть локально').click()
  await page.getByText('Добавить обложку').click()
  const card = page.getByRole('article')
  await card.getByLabel('Название игры').fill('SOMA')
  await card.getByRole('button', { name: 'Steam', exact: true }).click()
  await expect(card.getByRole('status')).toContainText('SOMA', { timeout: 20000 })
  await expect(card.getByRole('img')).toBeVisible({ timeout: 25000 })
  await card
    .getByLabel(/Выбрать цвет/)
    .first()
    .click({ timeout: 15000 })
  await page.screenshot({ path: 'test-results/steam-editor.png' })
  await page.getByRole('button', { name: 'Сохранить' }).click()
  await expect(card.getByRole('heading')).toHaveText('SOMA')
  await page.route('https://**', (r) => r.abort())
  await page.reload()
  await expect(card.getByRole('img')).toHaveAttribute('src', /^blob:/)
  expect(
    await card.getByRole('img').evaluate((i: HTMLImageElement) => i.naturalHeight > i.naturalWidth),
  ).toBe(true)
})
