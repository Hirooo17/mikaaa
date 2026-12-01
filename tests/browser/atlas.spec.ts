import { test, expect } from '@playwright/test'
import { chapters } from '../../src/content/months'
test('browse the illustrated chart and all sixteen chapter notes', async ({
  page,
  baseURL,
}, info) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('requestfailed', (r) => errors.push(r.url()))
  page.on('request', (r) => {
    if (!r.url().startsWith(baseURL! + '/'))
      errors.push('External request ' + r.url())
  })
  await page.goto('/#/atlas')
  await expect(
    page.getByRole('heading', { name: 'The Voyage of Us' }),
  ).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await expect(page.locator('.chart img')).toHaveJSProperty(
    'naturalWidth',
    1200,
  )
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width)
  await page.screenshot({
    path: 'docs/screenshots/' + info.project.name + '.png',
    fullPage: true,
  })
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip to content')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  for (const c of chapters.slice(0, 4)) {
    await page
      .getByRole('link', { name: 'Preview ' + c.title, exact: true })
      .click()
    await expect(
      page.getByRole('heading', { name: c.title, exact: true }),
    ).toBeFocused()
    await page.goBack()
  }
  await page.getByRole('link', { name: 'Open chapter notes' }).click()
  await page.getByRole('link', { name: 'Browse island index' }).click()
  const search = page.getByRole('searchbox')
  await search.fill('nonexistent')
  await expect(page.getByRole('status')).toHaveText('0 islands found')
  await search.fill('lagoon')
  await expect(page.getByRole('status')).toHaveText('1 island found')
  await search.fill('')
  for (const c of chapters) {
    await page.locator('.directory a').filter({ hasText: c.title }).click()
    await expect(
      page.getByRole('heading', { name: c.title, exact: true }),
    ).toBeVisible()
    await page.goBack()
  }
  await page.goto('/#/chapter/invalid')
  await expect(
    page.getByRole('heading', { name: 'The Voyage of Us' }),
  ).toBeVisible()
  expect(errors).toEqual([])
})
