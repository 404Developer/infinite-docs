import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { site } from '../tools/serve.js'
import { once } from 'node:events'

const browser = await chromium.launch(
  process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {},
)
const page = await browser.newPage()
const errors = []
page.on('pageerror', (error) => errors.push(error.message))
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('requestfailed', (r) => errors.push(r.url().split('/').at(-1) + ' failed'))
const server = site().listen(0, '127.0.0.1')
await once(server, 'listening')
const base = 'http://127.0.0.1:' + server.address().port + '/'
let checks = 0
async function layout(route, width, axe = false) {
  await page.setViewportSize({ width, height: 860 })
  await page.goto(base + '#' + route)
  await page.waitForFunction(() => document.querySelector('h1') && document.fonts.status === 'loaded')
  await page.waitForTimeout(100)
  const problem = await page.evaluate(async () => {
    const issues = []
    const images = Array.from(document.images).filter(
      (x) => x.getBoundingClientRect().y < innerHeight && x.clientWidth,
    )
    await Promise.all(images.map((img) => img.decode().catch(() => issues.push(img.getAttribute('src')))))
    if (document.querySelector('h1').innerText.includes('Page not found')) issues.push('not found')
    if (document.body.scrollWidth > innerWidth) issues.push('horizontal overflow ' + document.body.scrollWidth)
    if (!document.querySelector('main').innerText.trim()) issues.push('no content')
    return issues
  })
  errors.push(...problem.map((msg) => width + ' ' + route + ' ' + msg))
  if (axe) {
    if (!(await page.evaluate(() => window.axe !== undefined)))
      await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
    const issues = await page.evaluate(async () => {
      const audit = await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })
      return audit.violations.map((v) => [v.id, v.nodes.length, v.nodes[0].target, v.nodes[0].failureSummary])
    })
    if (issues.length) errors.push([width, route, issues])
  }
  checks++
}
try {
  page.setDefaultTimeout(12000)
  await page.goto(pathToFileURL('dist/index.html').href)
  await page
    .locator('.hero img')
    .first()
    .evaluate((img) => img.decode())
  await page.goto(base)
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await page.getByRole('searchbox').fill('water wheel')
  await page.keyboard.press('Enter')
  await page.waitForURL('**#item/Kinetic_Water_Wheel')
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await page.reload()
  await page.getByRole('link', { name: 'Saved pages' }).click()
  await page.locator('main a[href="#item/Kinetic_Water_Wheel"]').click()
  await page.getByRole('button', { name: 'Saved', exact: true }).click()
  await page.keyboard.press('Control+k')
  await page.keyboard.press('Escape')
  assert.ok(!(await page.locator('dialog').isVisible()))
  await page.locator('header a[href="#recipes"]').click()
  await page.locator('[name=station]').selectOption('Kinetic_Millstone')
  await page.locator('[name=q]').fill('wheat')
  await page.locator('a[href="#recipe/kinetic-process-kinetic-milling-wheat"]').click()
  await page.getByRole('button', { name: 'One more batch' }).click()
  assert.match(await page.locator('#batch').innerText(), /10×/)
  await page.goBack()
  await page.waitForSelector('[name=station]')
  assert.equal(await page.locator('[name=q]').inputValue(), 'wheat')
  await page.locator('button[type=reset]').click()
  await page.getByRole('link', { name: 'Next', exact: true }).click()
  assert.match(page.url(), /page=2/)
  await page.locator('header a[href="#items"]').click()
  await page.locator('[name=mod]').selectOption('circuitry')
  await page.locator('[name=q]').fill('Grinder')
  await page.locator('main a[href="#item/Circuitry_Grinder"]').first().click()
  await page.locator('.layout a').first().click()
  await page.waitForURL('**#item/Circuitry_Machine_Frame')
  console.log('Search, keyboard, saved pages, filters, scaling, history, pagination and assembly links passed')
  const routes = [
    'home',
    'items',
    'recipes',
    'guides',
    'item/Circuitry_Grinder',
    'guide/rotation',
    'mod/kinetic',
    'recipe/kinetic-grid-crushing-wheel-1',
    'recipe/circuitry-fluid-matrix',
    'guide/network',
    'item/Ingredient_Bar_Copper',
    'about',
  ]
  for (const width of [1440, 390, 768, 320]) {
    for (const route of routes)
      await layout(
        route,
        width,
        width === 1440 || (width === 390 && ['home', 'items', 'guide/rotation'].includes(route)),
      )
  }
  await page.keyboard.press('/')
  assert.ok(await page.locator('dialog').isVisible())
  await page.getByRole('searchbox').fill('Prism')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await page.waitForSelector('dialog', { state: 'hidden' })
  console.log(checks + ' browser layout checks, 15 automated accessibility checks')
  if (errors.length) {
    console.error(JSON.stringify(errors.slice(0, 20), null, 2))
    process.exitCode = 1
  }
} finally {
  server.close()
  await browser.close()
}
