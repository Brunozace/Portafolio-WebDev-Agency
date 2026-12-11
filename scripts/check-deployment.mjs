import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright-core'

const [url, expectedHash] = process.argv.slice(2)
assert(url && expectedHash, 'Pass the homepage URL and the SHA-256 of the built index.html')
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || 'google-chrome' })
try {
  for (let attempt = 1; ; attempt++) {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    try {
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('response', response => {
        if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
      })
      const response = await page.goto(url, { waitUntil: 'load', timeout: 20000 })
      assert.equal(response.status(), 200)
      const hash = createHash('sha256').update(await response.body()).digest('hex')
      assert.equal(hash, expectedHash, 'The public homepage differs from the deployed build')
      await page.locator('main h1').waitFor({ timeout: 10000 })
      await page.locator('#contact').waitFor({ state: 'attached' })
      for (const [code, name, previewLabel] of [['en', 'English', 'View project'], ['es', 'Español', 'Ver proyecto']]) {
        await page.getByRole('button', { name, exact: true }).click()
        await page.locator('html[lang="' + code + '"]').waitFor()
        const previews = page.getByRole('button', { name: previewLabel, exact: true })
        for (const button of await previews.all()) {
          await button.click()
          const dialog = page.getByRole('dialog')
          await dialog.waitFor()
          await dialog.locator('img').evaluateAll(images => Promise.all(images.map(image => {
            image.loading = 'eager'
            return image.decode()
          })))
          await page.keyboard.press('Escape')
          await dialog.waitFor({ state: 'detached' })
        }
      }
      await page.reload()
      await page.getByRole('button', { name: 'Abrir borrador de correo' }).waitFor()
      await page.getByRole('button', { name: 'English', exact: true }).click()
      await page.getByRole('button', { name: 'Open email draft' }).waitFor()
      assert.deepEqual(errors, [], 'Browser errors loading the portfolio')
      console.log('Verified the deployed HTML, rendered homepage and project previews at', url)
      break
    } catch (error) {
      console.error('Attempt', attempt, error.message)
      if (attempt === 12) throw error
    } finally {
      await page.close()
    }
    await new Promise(resolve => setTimeout(resolve, 10000))
  }
} finally {
  await browser.close()
}
