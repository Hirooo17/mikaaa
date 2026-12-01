import { test, expect } from '@playwright/test'
import { ports } from '../../src/world/voyage'
test('sail, anchor, visit every destination and recover the chart', async ({
  page,
}, info) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/#/atlas')
  await page.getByRole('link', { name: 'Take the helm' }).click()
  if (info.project.name === 'portrait') {
    await expect(page.locator('.deck-help')).toContainText('Still chart mode')
    await page.getByRole('button', { name: 'Settings', exact: true }).click()
    await page.getByRole('checkbox').uncheck()
    await page.getByRole('button', { name: 'Close', exact: true }).click()
  }
  await expect(page.locator('.deck-help')).toContainText('Steer with', {
    timeout: 20000,
  })
  await page.locator('canvas').focus()
  await page.keyboard.down('d')
  await expect(page.locator('.navigation-readout')).not.toContainText(
    '· 0 units/s',
  )
  await page.keyboard.up('d')
  const waters = page.locator('canvas')
  const box = (await waters.boundingBox())!
  const helm = (await page.locator('.stick').boundingBox())!
  if (info.project.name === 'portrait') {
    const cdp = await page.context().newCDPSession(page)
    const x = helm.x + helm.width * 0.8,
      y = helm.y + helm.height / 2
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y }],
    })
    await expect(page.locator('.stick')).toHaveCSS('--dx', /.+px/)
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchCancel',
      touchPoints: [],
    })
    await expect(page.locator('.stick')).not.toHaveCSS('--dx', /.+px/)
    await page.touchscreen.tap(
      box.x + box.width * 0.8,
      box.y + box.height * 0.6,
    )
  } else {
    await page.mouse.click(box.x + box.width * 0.8, box.y + box.height * 0.6)
    await page.mouse.wheel(0, -120)
  }
  await expect(page.locator('.navigation-readout')).not.toContainText(
    '· 0 units/s',
  )
  await page.keyboard.press('m')
  for (const p of ports) {
    await page
      .getByRole('button', { name: new RegExp(p.chapter.title) })
      .click()
    await expect(page.locator('.port-card h2')).toHaveText(p.chapter.title)
    await page.getByRole('button', { name: 'Drop anchor' }).click()
    await expect(page.locator('.port-card')).toContainText('At anchor')
    await page.getByRole('button', { name: 'Weigh anchor' }).click()
    await page
      .getByRole('button', { name: 'Destinations', exact: true })
      .click()
  }
  await page.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(page.locator('.navigation-readout')).toContainText('16 / 16')
  await page.getByRole('slider', { name: /Chapter timeline/ }).fill('2')
  await expect(page.locator('.port-card h2')).toHaveText('Lantern Cove')
  await page.screenshot({
    path: 'docs/screenshots/sailing-' + info.project.name + '.png',
    fullPage: true,
  })
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width)
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  console.log(
    info.project.name,
    await page.getByText(/Frame interval/).textContent(),
  )
  await page.keyboard.press('Escape')
  await page.locator('canvas').evaluate((canvas) => {
    if (!(canvas instanceof HTMLCanvasElement))
      throw new Error('Expected a sailing canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    const extension = gl?.getExtension('WEBGL_lose_context')
    if (!extension) throw new Error('WEBGL_lose_context unavailable')
    extension.loseContext()
  })
  await expect(page.locator('.deck-help')).toContainText('Graphics unavailable')
  await page.getByRole('button', { name: 'Destinations', exact: true }).click()
  await page.getByRole('button', { name: /Present-Day Port/ }).click()
  await expect(page.locator('.port-card h2')).toHaveText('Present-Day Port')
  await page.getByRole('link', { name: 'Sea chart', exact: true }).click()
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.getByRole('link', { name: 'Take the helm' }).click()
  await expect(page.locator('.navigation-readout')).toContainText('16 / 16')
  await page.getByRole('button', { name: 'Journal', exact: true }).click()
  await page.getByRole('button', { name: 'Set sail for Lantern Cove' }).click()
  await expect(page.getByRole('status')).toContainText(
    'Course set for',
  )
  await expect(page.locator('.deck-help')).toContainText('Steer with')
  await expect(page.locator('.navigation-readout')).not.toContainText('· 0 units/s')
  expect(errors).toEqual([])
})
test('travels when WebGL cannot initialize', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = new Proxy(original, {
      apply(fn, self, args) {
        return String(args[0]).includes('webgl')
          ? null
          : Reflect.apply(fn, self, args)
      },
    })
  })
  await page.goto('/#/sail')
  await expect(page.locator('.deck-help')).toContainText('Graphics unavailable')
  await page.getByRole('button', { name: 'Destinations', exact: true }).click()
  await page.getByRole('button', { name: /Twinkle Haven/ }).click()
  await expect(page.locator('.port-card h2')).toHaveText('Twinkle Haven')
})
