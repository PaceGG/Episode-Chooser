const { _electron: electron } = require('@playwright/test')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const profile = path.resolve('test-results', 'desktop-' + Date.now())
async function run() {
  for (const first of [true, false]) {
    const args = ['--user-data-dir=' + profile, '--disable-gpu']
    const app = await electron.launch(
      process.argv.includes('--packaged')
        ? { executablePath: path.resolve('build/desktop/win-unpacked/Episode Chooser.exe'), args }
        : { args: [path.resolve('desktop'), ...args] },
    )
    try {
      const page = await app.firstWindow()
      page.setDefaultTimeout(10000)
      page.on('pageerror', (error) => console.error(error.message))
      if (first && process.env.LIVE_STEAM) {
        await page.getByText('Открыть локально').click()
        await page.getByText('Добавить обложку').click()
        const card = page.getByRole('article')
        await card.getByLabel('Название игры').fill('SOMA')
        await card.getByRole('button', { name: 'Steam', exact: true }).click()
        await card.getByText(/1 \/ \d+ · SOMA/).waitFor({ timeout: 20000 })
        await card.getByRole('img').waitFor({ timeout: 25000 })
        await card
          .getByLabel(/Выбрать цвет/)
          .first()
          .click({ timeout: 20000 })
        await page.getByRole('button', { name: 'Сохранить' }).click()
        await card.getByRole('heading').waitFor()
      }
      await page.context().setOffline(true)
      if (first) {
        if (!process.env.LIVE_STEAM) await page.getByText('Открыть локально').click()
        await page.getByText('Добавить игру', { exact: true }).click()
        await page.getByLabel('Название игры').fill('Offline Desktop')
        await page.getByText('Сохранить', { exact: true }).click()
      }
      await page.getByText('Offline Desktop', { exact: true }).waitFor()
      if (process.env.LIVE_STEAM) {
        const img = page.getByRole('article').getByRole('img')
        await img.waitFor()
        assert.match(await img.getAttribute('src'), /^blob:/)
      }
      assert.equal(await page.evaluate(() => typeof window.desktopAuth?.google), 'function')
      await page.getByRole('link', { name: 'План' }).click()
      await page.getByText('План выпусков').waitFor()
    } finally {
      await app.close()
    }
  }
  console.log('Electron: offline restart and navigation OK')
}
fs.mkdirSync(profile, { recursive: true })
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
