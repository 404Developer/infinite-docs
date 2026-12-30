import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { site } from '../tools/serve.js'
import { guides, mods } from '../src/catalog.js'
import stowageItems from '../data/stowage.json' with { type: 'json' }
import { pathsFor } from '../src/stowage-paths.js'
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
page.on('requestfailed', (r) => errors.push([page.url().split('#').at(-1), r.url().split('/').at(-1), r.failure()?.errorText]))
const server = site().listen(0, '127.0.0.1')
await once(server, 'listening')
const base = 'http://127.0.0.1:' + server.address().port + '/'
let checks = 0
let audits = 0
// Finish pending icon requests before switching between the local server and offline files.
async function decodeImages(images) {
  await images.evaluateAll(nodes => Promise.all(nodes.map(img => {
    img.loading = 'eager'
    return img.decode()
  })))
}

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
    // Lazy images in long guides can be waiting for a scroll when the route changes.
    for (const img of images) img.loading = 'eager'
    await Promise.all(images.map((img) => img.decode().catch(() => issues.push(img.getAttribute('src')))))
    if (document.querySelector('h1').innerText.includes('Page not found')) issues.push('not found')
    if (document.body.scrollWidth > innerWidth) issues.push('horizontal overflow ' + document.body.scrollWidth)
    if (!document.querySelector('main').innerText.trim()) issues.push('no content')
    return issues
  })
  errors.push(...problem.map((msg) => width + ' ' + route + ' ' + msg))
  if (axe) {
    audits++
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
  // Both directories have a mod filter. Wait for the hash change to replace Recipes.
  await page.getByRole('heading', { level: 1, name: 'Items', exact: true }).waitFor()
  await page.locator('[name=mod]').selectOption('circuitry')
  await page.locator('[name=q]').fill('Grinder')
  await page.locator('main a[href="#item/Circuitry_Grinder"]').first().click()
  await page.locator('.layout a').first().click()
  await page.waitForURL('**#item/Circuitry_Machine_Frame')
  await page.getByRole('heading', { level: 1, name: 'Machine Frame', exact: true }).waitFor()
  await decodeImages(page.locator('main img'))
  console.log('Search, keyboard, saved pages, filters, scaling, history, pagination and assembly links passed')
  page.setDefaultTimeout(12000)
  await page.goto(pathToFileURL('dist/index.html').href + '#guides?mod=stowage')
  await page.locator('main a[href="#guide/stowage"]').click()
  await page.locator('.stowageSetup img').first().waitFor()
  assert.equal(await page.locator('.stowageSetup img').count(), 3)
  await decodeImages(page.locator('.stowageSetup img'))
  await page.locator('article a[href="#guide/stowage-playtest"]').first().click()
  await page.getByRole('heading', { level: 1, name: 'Stowage · Install the playtest in Hytale: Infinite' }).waitFor()
  const playtest = await page.locator('article').innerText()
  assert.match(playtest, /Infinite-Stowage-playtest\.infpack.*seven bundled JARs.*Infinite-Stowage-Lattice-playtest\.infpack.*eight bundled JARs/s)
  assert.match(playtest, /Library → Browse modpacks → From a \.infpack file… under Install from elsewhere.*installs immediately.*no extra Install step.*six-mod release/s)
  assert.match(playtest, /Go play.*7\/7 mods.*8\/8 mods.*Press Play once.*new disposable world.*Update from file…/s)
  assert.match(playtest, /Windows.*Hytale: Infinite 0\.1\.0.*activated 8\/8 mods in a new Hytale 0\.8\.3 world.*multiplayer checks remain open/s)
  assert.match(playtest, /Creative Crossroads.*Creative search.*Field Chest.*Secondary.*27-slot Field Pack/s)
  assert.match(playtest, /0\.0\.10-stowage\.2.*27 cargo spaces.*belt without red crosses.*64 empty Field Chests.*left 63.*Fittings and Back.*second opening worked/s)
  assert.match(playtest, /0\.0\.10-stowage\.4 defaults to I for Open Pack, L for Toggle Fitting and Y for Select Tool.*rebind saved shortcuts.*quick tap is missed.*one deliberate press/s)
  assert.match(playtest, /Workshop in Creative.*all eight installed JARs.*login hashes.*Secondary.*INSTALL A FITTING.*On and four filter sample slots/s)
  assert.match(playtest, /Adventure.*L paused Pickup.*Chest armour slot.*straps.*backpack.*Holding the 63 chests.*pressed I.*Paused.*left all 63 in hand.*Enable.*Match \/ Exact stack/s)
  assert.match(playtest, /Keyboard shortcuts in Creative and a live tool swap still need testing.*rejected menu textures.*Lattice/s)
  assert.match(playtest, /validated both archives offline.*0\.0\.10-stowage\.2 to 0\.0\.10-stowage\.3.*Only the Stowage JAR changed.*saves and settings.*pack IDs/s)
  assert.match(playtest, /Infinite-Stowage-playtest\.zip.*Infinite-Stowage-Lattice-playtest\.zip.*STOWAGE-TEST\.md.*SHA256SUMS\.txt/s)
  assert.match(playtest, /0\.0\.10-stowage\.4.*need a client test.*Motor Speed.*navigation icons.*held item.*placed block.*Texture atlas rejected image.*multiple of 32/s)
  assert.match(playtest, /Pickup in the third.*Fittings.*click Pickup on the hotbar.*Pause.*Back.*remove Pickup.*unused controls should disappear/s)
  assert.match(playtest, /Press L to pause Pickup.*seven chests.*Press I.*Paused.*Enable.*all seven chests still in hand/s)
  assert.match(playtest, /one in the pack and seven.*Empty socket.*INSTALL A FITTING.*Press I.*L should ask.*Y should ask.*player saving disabled.*player saving enabled/s)
  await page.locator('article a[href="#guide/stowage-api"]').first().click()
  await page.getByRole('heading', { name: 'Build the preview', exact: true }).waitFor()
  assert.match(await page.locator('article').innerText(), /stowagePlaytest.*hytale-infinite-stowage-lattice.*stowageLogin.*52 asset packets.*eight-mod preview opened the Field Pack.*one of 64 chests.*login hashes.*Adventure input worked for I and L.*rejected menu textures.*still need gameplay tests/s)
  assert.match(await page.locator('article').innerText(), /0\.0\.10-stowage\.3.*HubMenuTests.*INSTALL A FITTING.*Installing Pickup.*Pause.*Stowage_Open_Pack \(I\).*Stowage_Toggle_Fitting \(L\).*Stowage_Select_Tool \(Y\)/s)
  await page.locator('article a[href="#guide/stowage-playtest"]').first().click()
  await page.locator('article a[href="#guide/stowage"]').first().click()
  await page.locator('article a[href="#guide/stowage-recipes"]').first().click()
  const stowageBench = page.locator('.stowageBench')
  await stowageBench.waitFor()
  assert.match(await page.locator('article').innerText(), /172 Workbench bills.*196 guide views.*475 ingredient lines.*175 output items.*Reinforced Tape makes four.*44 exclusions/s)
  const crafts = stowageItems.filter(item => pathsFor(item).length).length
  assert.equal(await stowageBench.locator('ul').first().locator('li').count(), crafts)
  assert.equal(await stowageBench.locator('ul').last().locator('li').count(), stowageItems.length - crafts)
  assert.equal(await stowageBench.locator('img').count(), stowageItems.length)
  await decodeImages(stowageBench.locator('img'))
  const workshopGroup = stowageBench.getByLabel('Workshop group')
  const workshopSearch = stowageBench.getByLabel('Find an item or ingredient')
  await workshopGroup.selectOption({ label: 'Pack and store fittings' })
  await workshopSearch.fill('Stowage_Nesting')
  assert.match(await stowageBench.innerText(), /Blank Fitting.*Light Leather.*Gold Bar.*Stowage_Nesting/s)
  await workshopSearch.fill('Stowage_Magnet')
  assert.match(await stowageBench.innerText(), /Stowage_Magnet.*Collect eligible nearby loose items/s)
  await workshopSearch.fill('Stowage_Protection')
  assert.match(await stowageBench.innerText(), /Stowage_Protection.*Essence of Fire.*Protect a dropped or placed pack/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Drawer utilities' })
  assert.equal(await stowageBench.locator('li').count(), 9)
  await workshopGroup.selectOption({ label: 'Drawer capacity' })
  assert.equal(await stowageBench.locator('li').count(), 6)
  await workshopGroup.selectOption({ label: 'Finishing benches' })
  assert.equal(await stowageBench.locator('li').count(), 1)
  assert.match(await stowageBench.locator('li').innerText(), /Finishing Bench.*Stowage_Finishing_Bench/s)
  await decodeImages(stowageBench.locator('img'))
  await workshopGroup.selectOption({ label: 'Liquid stores' })
  assert.equal(await stowageBench.locator('li').count(), 9)
  await workshopSearch.fill('Iron Kit')
  assert.equal(await stowageBench.locator('li').count(), 1)
  assert.match(await stowageBench.locator('li').innerText(), /Iron Cistern.*Iron Kit/s)
  await workshopGroup.selectOption({ label: 'Packs' })
  assert.match(await stowageBench.innerText(), /No (?:Workbench|primary) recipe.*Iron Pack.*Upgrade.*Iron Kit/s)
  await workshopSearch.fill('Fluid Drawer')
  assert.match(await stowageBench.getByRole('status').innerText(), /No matches/)
  await workshopSearch.fill('Adamantite')
  assert.match(await stowageBench.innerText(), /No (?:Workbench|primary) recipe.*Adamantite Pack/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Dyed packs' })
  assert.equal(await stowageBench.locator('li').count(), 36)
  assert.doesNotMatch(await stowageBench.innerText(), /Direct ingredients|Upgrade ·/)
  await decodeImages(stowageBench.locator('img'))
  await workshopSearch.fill('Iron Fern Pack')
  assert.match(await stowageBench.locator('li').innerText(), /Stowage_Iron_Green_Pack.*Fittings → Canvas.*press Dye/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Pack tools, tanks and cells' })
  assert.equal(await stowageBench.locator('li').count(), 6)
  await workshopSearch.fill('Stowage_Advanced_Energy_Cell')
  assert.match(await stowageBench.innerText(), /1× Energy Cell.*5× Gold Bar.*5× Blue Crystal Shards/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Wall links and ports' })
  assert.equal(await stowageBench.locator('li').count(), 8)
  await workshopSearch.fill('Store Access')
  assert.match(await stowageBench.locator('li').innerText(), /Stowage_Store_Access.*8× Wood planks/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Shared storage' })
  assert.equal(await stowageBench.locator('li').count(), 2)
  assert.match(await stowageBench.innerText(), /Echo Drawer.*Link Key|Link Key.*Echo Drawer/s)
  await workshopGroup.selectOption({ label: 'Transfer fittings' })
  assert.equal(await stowageBench.locator('li').count(), 4)
  await workshopSearch.fill('Stowage_Pump')
  assert.match(await stowageBench.locator('li').innerText(), /Blank Fitting.*4× Copper Bar.*2× Iron Bar/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Disposal and compaction' })
  assert.equal(await stowageBench.locator('li').count(), 7)
  await decodeImages(stowageBench.locator('img'))
  await workshopSearch.fill('Stowage_Compression')
  assert.match(await stowageBench.locator('li').innerText(), /Compression.*Blank Fitting.*2× Iron Bar.*2× Blue Crystal Shards.*Fibre Bale/s)
  await workshopSearch.fill('Stowage_Pressed_Felt')
  assert.match(await stowageBench.locator('li').innerText(), /Pressed Felt.*4× Fibre Bale.*irreversible/s)
  await workshopSearch.fill('')
  await workshopGroup.selectOption({ label: 'Camp and carriers' })
  assert.equal(await stowageBench.locator('li').count(), 3)
  await decodeImages(stowageBench.locator('img'))
  assert.match(await stowageBench.innerText(), /Advanced Creature Carrier.*Bedroll.*8× Plant Fibre/s)
  await workshopGroup.selectOption({ label: 'Stack fittings' })
  assert.equal(await stowageBench.locator('li').count(), 11)
  await workshopSearch.fill('Stowage_Stack_1_5')
  assert.match(await stowageBench.locator('li').innerText(), /Stack x1\.5.*Blank Fitting.*4× Plant Fibre/s)
  for (const [family, n, id, materials] of [
    ['Portable trades', 2, 'Stowage_Portable_Smithy', /4× Iron Bar.*3× Gold Bar.*Light Leather/s],
    ['Personal services', 5, 'Stowage_Consumable', /2× Copper Bar.*Empty Potion Bottle/s],
    ['Crafting and stonecutting', 2, 'Stowage_Crafting_Grid', /Blank Fitting.*Workbench.*2× Light Leather/s],
    ['Furnaces and smokers', 6, 'Stowage_Blast_Furnace', /1× Furnace.*5× Iron Bar.*5× Thorium Bar.*5× Cobalt Bar/s],
    ['Tape and Column Cases', 3, 'Stowage_Column_Case', /Pack a liquid store.*Pack column.*Pack drawer/s],
    ['Private supply', 2, 'Stowage_Infinite_Supply', /Operator-issued.*Adventure.*stowage\.supply\.survival/s],
    ['Field reels', 5, 'Stowage_Field_Reel_Shore', /Pebble Shore|2× Plant Fibre.*Copper Bar.*Iron Bar/s],
  ]) {
    await workshopSearch.fill('')
    await workshopGroup.selectOption({ label: family })
    assert.equal(await stowageBench.locator('li').count(), n)
    await decodeImages(stowageBench.locator('img'))
    await workshopSearch.fill(id)
    assert.match(await stowageBench.locator('li').innerText(), materials)
  }
  for (const [id, caption, count, images = 3] of [
    ['controls', 'Pack capacity and fittings', 6], ['protection', 'Reach from a placed pack', 3],
    ['pack-tools', 'Pack equipment limits', 3], ['pump-test', 'Water in the pack', 5],
    ['field-kit', 'Camp and carrier recipes', 3], ['stacks', 'Stack fitting recipes', 11], ['fittings', 'Filter choices', 2],
    ['intake', 'Disposal and compaction recipes', 7], ['compression', 'Spend a balance of 100 Copper Bars', 4],
    ['automation', 'Timed transfer settings', 5],
    ['services', 'Personal service recipes', 5, 4], ['trades', 'Portable trade recipes', 2],
    ['experience', 'Experience Pump operations', 4], ['liquid-xp', 'Draw to level 10 with Rootstock', 3],
    ['reels', 'Reel Player and Field Reel recipes', 5, 5],
    ['processing', 'Crafting and stonecutting recipes', 2], ['heat', 'Furnace and smoker recipes', 6, 6],
    ['supply', 'Supply permissions', 2],
    ['drawers', 'Workbench → Tinkering', 3], ['stores', 'Storage by tier', 6],
    ['network', 'Storage wall entrances', 4], ['shared', 'Shared storage limits', 3], ['liquids', 'Cistern capacity', 6],
    ['fronts', 'Crouch and Use on a single compartment', 2], ['flow', 'Which control chooses a cell?', 3],
    ['columns', 'Move 19,555 mB in one Column Case', 3], ['glyph', 'Copper stock alarm', 3],
    ['partners', 'Read the locked iron drawer', 3],
    ['harvest', 'Refill from five seeds', 4],
    ['recovery', 'What to restore', 3],
    ['interop', 'Trial bench exchanges', 3],
  ]) {
    await page.locator('article a[href="#guide/stowage-' + id + '"]').first().click()
    await page.waitForURL(new RegExp('#guide/stowage-' + id + '$'))
    await page.getByRole('table', { name: caption, exact: true }).waitFor()
    assert.equal(await page.locator('.stowageTiers tbody tr').count(), count)
    assert.equal(await page.locator('.stowageSetup img').count(), images)
    await decodeImages(page.locator('.stowageSetup img'))
    if (id === 'fronts') {
      const panel = page.locator('[data-stowage-readout]')
      const chooser = panel.getByLabel('Compare front labels')
      const status = panel.getByRole('status')
      for (const [label, text, tiles] of [
        ['Start with seven', '7 of 200 Copper Ore', ['Digit7', 'Level1']],
        ['Take one at the pull', '6 of 200 Copper Ore', ['Digit6', 'Level1']],
        ['Empty a locked front', '0 of 8 lit · Locked', ['Digit0', 'Level0', 'Lock']],
        ['Fill all eight stacks', '8 of 8 lit', ['Pair20', 'Digit0', 'Level8']],
        ['Water in cell four', '1,234 of 8,000 mB', ['Pair12', 'Pair34', 'Level2']],
        ['Lock and fit Capacity 8', '1 of 8 lit · Locked · Capacity 8 fitted', ['Pair12', 'Pair34', 'Level1', 'Lock', 'Fitted1']],
        ['Drain the locked cell', '0 of 8 lit · Locked · Capacity 8 fitted', ['Digit0', 'Level0', 'Lock', 'Fitted1']],
      ]) {
        await chooser.selectOption({ label })
        assert.ok((await status.innerText()).includes(text))
        const sprites = status.locator('img')
        await decodeImages(sprites)
        assert.deepEqual(await sprites.evaluateAll(images => images.map(img => img.getAttribute('src'))),
          tiles.map(tile => './stowage/Read' + tile + '.png'))
      }
    }
    if (id === 'flow') assert.match(await page.locator('article').innerText(), /500 mB per stroke.*Only cell 2.*1,502,094.*1,502,180.*first reading.*lever kept the motor stopped.*4,219 E.*14,017 mB/s)
    if (id === 'liquids') assert.match(await page.locator('article').innerText(), /1,547 mB.*269 mB.*1,278 mB.*All cells.*Only cell 1.*Pause ports.*Resume ports/s)
    if (id === 'columns') assert.match(await page.locator('article').innerText(), /19,555 mB.*Pack column.*Confirm packing.*Pack drawer.*Refresh preview.*Deploy.*512 sections/s)
    if (id === 'glyph') {
      assert.equal(await page.getByRole('button', { name: /Copy Lua for/ }).count(), 2)
      assert.match(await page.locator('.glyphProgram code').first().innerText(), /getStockCount.*OFFLINE.*LOW /s)
      assert.match(await page.locator('.glyphProgram code').last().innerText(), /getStockPage.*row\.nbt/s)
    }
    if (id === 'partners') {
      assert.match(await page.locator('article').innerText(), /Advanced Deposit.*Shopping List.*East and West.*Send.*one parcel of ingredients.*128 RPM/s)
      assert.match(await page.locator('article').innerText(), /40 slots.*exactly four.*seven in the drawer.*one parcel.*825 mB.*775 mB.*930 E/s)
      assert.match(await page.locator('.glyphProgram code').innerText(), /getItemDetail\(1\) and 32769 or 32768.*setBundledOutput\("right", set\)/s)
      assert.equal(await page.getByRole('button', { name: 'Copy Lua for Bundled stock indicator' }).count(), 1)
    }
    if (id === 'harvest') assert.match(await page.locator('article').innerText(), /bonus seed.*117 base crops.*eight Glyph Paper.*three Glyph Ink.*28b66017c.*124 crops.*counted the harvest once/s)
    if (id === 'recovery') {
      const recovery = await page.locator('article').innerText()
      assert.match(recovery, /ordinary slot.*pocket refuses the pack.*whole stack.*by hand.*fresh Return Tag preview/s)
      assert.match(recovery, /27-slot.*five Copper Bars.*Iron Pack.*whole save.*fresh copy.*original JARs.*16 boots/s)
      assert.match(recovery, /Lattice cartridge.*withdraw the original once.*17 North pearls.*seven South pearls.*fluid recovery case used test data/s)
    }
    if (id === 'interop') {
      assert.match(await page.locator('article').innerText(), /native pocket.*Trial Harness.*both directions.*wear, label and contents.*Trial:Interop/s)
      assert.match(await page.locator('article').innerText(), /Count three forms.*107 loose pearls.*26 whole bundles.*eight whole caskets.*640 overlapping orders.*2,048 pearls/s)
      assert.match(await page.locator('article').innerText(), /Charge the metered lens.*initial 512 E.*12,037 E.*4,100 mB.*6,675 E/s)
      assert.match(await page.locator('article').innerText(), /one Copper Bar.*725 mB.*Trial:Brine.*544.*Trial:Input.*13 base units.*172 Stowage Workbench/s)
      const baseline = page.locator('.stowageManifest')
      await baseline.locator('summary').press('Enter')
      assert.equal(await baseline.locator('code').count(), 6)
      assert.match(await baseline.innerText(), /Infinite-API-0\.9\.0\.jar.*Infinite-Glyph-0\.9\.0\.jar/s)
      assert.ok(await baseline.evaluate(el => el.scrollWidth <= el.clientWidth))
      await baseline.locator('summary').press('Enter')
    }
    if (id === 'protection') assert.match(await page.locator('article').innerText(), /1\.25 blocks.*Protection.*despawn timer.*Lift pack.*seven Copper Bars.*nine.*six blocks.*ten ticks/s)
    if (id === 'pump-test') {
      assert.match(await page.locator('article').innerText(), /2,750 mB.*Right-click slot 3.*slot 5.*1,536 E.*Pull in.*750 mB.*250 mB.*2,750 mB/s)
      const gauges = page.locator('[data-stowage-meters]')
      await decodeImages(gauges.locator('img'))
      for (const [stage, water, energy, cyan, amber] of [
        ['First trace', '1 mB', '1 E', 1, 1],
        ['Full reservoir', '8,000 mB', '1,025 E', 10, 1],
        ['After restart', '6,250 mB', '512 E', 7, 1],
      ]) {
        await gauges.getByLabel('Compare Gold Pack readings').selectOption({ label: stage })
        const bars = gauges.getByRole('status').locator(':scope > div')
        assert.equal(await bars.count(), 2)
        for (const [i, level, marks] of [[0, water, cyan], [1, energy, amber]]) {
          assert.equal(await bars.nth(i).locator('span').first().innerText(), level)
          assert.equal(await bars.nth(i).locator('.lit').count(), marks)
          assert.equal(await bars.nth(i).locator('small').innerText(), marks + ' of 10 lit')
        }
      }
    }
    if (id === 'pack-tools') {
      const packTools = await page.locator('article').innerText()
      assert.match(packTools, /press I.*L pauses or enables.*Press I, open Fittings, select the Tool Selector/s)
      assert.match(packTools, /Iron Fern Pack.*Tool Selector.*Cargo slot 1.*Circuitry Electric Drill.*512 E.*988 E/s)
    }
    if (id === 'network') assert.match(await page.locator('article').innerText(), /Discover connected.*Link region.*Store Access.*Stow matches/s)
    if (id === 'field-kit') {
      const text = await page.locator('article').innerText()
      assert.match(text, /Deploy bedroll.*Fold bedroll.*Catch creature.*Release.*3 × 3/s)
      assert.match(text, /Save list \+ guards.*Apply template.*90%.*80%.*Recover drop.*Rescue animal/s)
    }
    if (id === 'stacks') assert.match(await page.locator('article').innerText(), /Stack x1\.5.*Packs.*Stack x32.*Stores.*Extreme Stack.*Both.*2,147,483,647.*97 copper ore.*72/s)
    if (id === 'intake') {
      const pageText = await page.locator('article').innerText()
      assert.match(pageText, /Deletion settings.*Overflow only.*Review rule.*Cancel.*Confirm deletion.*Discarded 1.*Stored 0/s)
      assert.match(pageText, /Compaction settings.*17 Plant Fibre.*Unpack one.*Allow 4 bales to felt.*Compact now.*19 Copper Bars/s)
    }
    if (id === 'compression') {
      const table = page.getByRole('table', { name: caption })
      assert.equal(await table.getByRole('columnheader').count(), 3)
      assert.match(await table.innerText(), /Link 19 bars and 9 bundles\s+0\s+100.*Take 1 crate\s+81\s+19.*Take 1 bar\s+1\s+9/s)
      assert.match(await page.locator('article').innerText(), /Iron Barrel.*Fittings.*11 bundles.*right-click.*nine bars.*2,147,483,647.*empty group/s)
    }
    if (id === 'automation') assert.match(await page.locator('article').innerText(), /Transfer settings.*Advanced Hopper.*250 mB.*Clear face filter/s)
    if (id === 'services') assert.match(await page.locator('article').innerText(), /First eligible slot.*Poison myself.*Enable auto.*Confirm auto.*Stop other host/s)
    if (id === 'trades') assert.match(await page.locator('article').innerText(), /Iron 10%.*Goblin 0%.*right-click.*donor.*Thorium.*Memories/s)
    if (id === 'experience') assert.match(await page.locator('article').innerText(), /No unique XP provider.*0 to 999.*1,040.*1,141.*28.*27/s)
    if (id === 'processing') assert.match(await page.locator('article').innerText(), /bench builders.*Keep grid.*Pack missing.*seven items.*Add to list.*Confirm once/s)
    if (id === 'heat') assert.match(await page.locator('article').innerText(), /bar silver.*ore silver.*three sticks.*charcoal.*eight blocks.*Confirm repeat.*no offline catch-up/s)
    if (id === 'supply') assert.match(await page.locator('article').innerText(), /stowage\.supply\.creative.*stowage\.supply\.survival.*Take stack.*25.*Return seed to cargo/s)
    if (id === 'liquid-xp') {
      assert.match(await page.locator('article').innerText(), /1,600 mB.*Draw XP from tank.*100 points.*60.*1,050 mB.*280 mB/s)
      assert.equal(await page.getByRole('link', { name: 'independent add-on', exact: true }).getAttribute('href'), '#guide/stowage-interop')
    }
    if (id === 'reels') {
      assert.match(await page.locator('article').innerText(), /Rain on Canvas.*Hearth Embers.*Pebble Shore.*Play.*Pause.*Resume.*Restart.*Shuffle.*ten blocks.*two simulated players/s)
      assert.equal(await page.locator('audio, video, embed, iframe').count(), 0)
    }
    if (id === 'shared') {
      const article = await page.locator('article').innerText()
      assert.match(article, /Copy code.*64 drawers.*Reset channel.*Channels\.bson.*Needs backup recovery.*Channels\.bson\.session.*Never delete.*second endpoint/s)
      assert.match(article, /version 1 save.*successful change.*Channels\.bson\.receipt.*clean stop.*Stop and preserve.*temporary files.*Restore a separate copy.*Check both ends/s)
    }
    if (id === 'fittings') assert.match(await page.locator('article').innerText(), /Exact stack.*Outer pack.*Pick up in child first/s)
    if (id === 'drawers') assert.match(await page.locator('article').innerText(), /82 bars.*81 bars.*4,096 Harnesses.*2,575 combinations.*539 pearls.*203 and 220 mB.*Confirm discard/s)
    if (id === 'stores') {
      assert.match(await page.locator('article').innerText(), /Slots \+ moves.*Reserve.*Turn display.*Take matching/s)
      await page.locator('article a[href="#guide/stowage-settings"]').first().click()
      await page.getByRole('heading', { name: 'Preview before applying' }).waitFor()
      await decodeImages(page.locator('.stowageExample img'))
      await page.locator('article a[href="#guide/stowage-coop"]').first().click()
      await page.getByRole('table', { name: 'Count all 11 Crude Torches' }).waitFor()
      await decodeImages(page.locator('.stowageSetup img'))
      assert.match(await page.locator('article').innerText(), /Sort by.*Source.*Hotbar first.*Crude Torch.*11 torches and three ore.*cropped screenshot/s)
      await page.locator('article a[href="#guide/stowage-finishes"]').first().click()
      const panel = page.locator('[data-stowage-finishes]')
      await panel.waitFor()
      await decodeImages(panel.locator('img'))
      for (const [colours, key, cost] of [
        ['Fern and Blackwood', 'Green_Blackwood', /blue flower.*yellow flower.*Blackwood plank/],
        ['Indigo and Saffron', 'Blue_Yellow', /blue flower.*yellow flower/],
        ['Lightwood and Heather', 'Lightwood_Violet', /Lightwood plank.*red flower.*blue flower/],
      ]) {
        await panel.getByLabel('Compare body and trim').selectOption({ label: colours })
        const images = panel.locator('figure img')
        assert.equal(await images.count(), 3)
        await decodeImages(images)
        for (const image of await images.all()) {
          assert.ok((await image.getAttribute('src')).endsWith('_' + key + '.png'))
          assert.ok((await image.getAttribute('alt')).includes(colours))
        }
        assert.match(await panel.getByRole('status').innerText(), cost)
      }
      await page.locator('article a[href="#guide/stowage-stores"]').first().click()
      await page.locator('.stowageSetup img').first().waitFor()
      await decodeImages(page.locator('.stowageSetup img'))
    }
  }
  await page.locator('article a[href="#guide/stowage-compatibility"]').first().click()
  await page.locator('.stowageWall img').evaluate(img => img.decode())
  await page.locator('.stowageChecks').first().waitFor()
  assert.equal(await page.locator('.stowageChecks tbody tr').count(), 18)
  const history = page.locator('article .stowageHistory')
  assert.equal(await history.evaluate(el => el.open), false)
  assert.match(await page.locator('article').innerText(), /Routes and liquid stores.*headless players.*64 pending Restock.*804b7f212.*1,800 observed edits.*b61ab14de.*32 distinct Harness/s)
  await history.locator('summary').press('Enter')
  assert.equal(await history.evaluate(el => el.open), true)
  assert.match(await page.locator('article').innerText(), /Signals Hopper.*Circuitry Item Filter.*Glyph Terminal.*Link Port.*21 bars.*fresh preview moved five once/s)
  assert.match(await page.locator('article').innerText(), /1417ffc78.*152 Workbench outputs.*81 bars.*66cc27991.*9,001 copper ore.*797 more.*675 copper ore.*673.*Interface/s)
  assert.match(await page.locator('article').innerText(), /340a7821c.*172 Workbench outputs.*25e6786d8.*205 Stowage items.*720 changes/s)
  assert.match(await page.locator('article').innerText(), /396889fd1.*04b238a72.*LOW 9.*powered Rover.*delivered the bar once.*b4869ee39.*dough.*tankard.*675.*9f5583bba.*eight tested JARs.*28b66017c.*two Interfaces.*2,640 mB.*seven Lattice crops/s)
  assert.match(await history.innerText(), /Service and safety checks.*A08 · Eighteen races.*114209113.*1,800 edits/s)
  const charging = page.locator('article section').filter({ has: page.getByRole('heading', { name: 'I05 · Drill charging' }) })
  assert.match(await charging.innerText(), /1,500 E.*512 E.*low-charge model.*988 E/s)
  assert.equal(await charging.getByRole('link', { name: 'Circuitry Electric Drill' }).getAttribute('href'), '#item/Circuitry_Electric_Drill')
  const family = page.locator('article section').filter({ has: page.getByRole('heading', { name: 'All seven development mods' }) })
  assert.match(await family.innerText(), /survived the restart.*Field Chest exactly once/s)
  await family.getByRole('link', { name: 'Glyph Paper' }).click()
  await page.waitForURL(/#item\/Glyph_Paper$/)
  await page.getByRole('heading', { level: 1, name: 'Paper', exact: true }).waitFor()
  await page.goBack()
  await page.locator('.stowageChecks').first().waitFor()
  await page.locator('main a[href="#guide/stowage-api"]').first().click()
  await page.getByRole('heading', { level: 1, name: 'Stowage for mod authors' }).waitFor()
  assert.match(await page.locator('article').innerText(), /ChannelFiles.*actual bytes.*before calling the payer.*reverse order.*Channels\.bson\.receipt.*ChannelFaultChecks/s)
  assert.equal(await history.evaluate(el => el.open), false)
  assert.match(await page.locator('article').innerText(), /ServiceDose.*ExperienceProvider\.Liquid.*FluidPort\.balance.*absolute.*FaceCells.*PausedPorts.*1,800 observed edits.*stowageLatticeInterop/s)
  assert.match(await page.locator('article').innerText(), /ItemPort\.stockStamp\(\).*dynamic\(\).*WorkOrder.*CraftRecipeEvent\.Pre.*SupplySeed/s)
  assert.match(await page.locator('article').innerText(), /ColumnCase\.read.*Peripherals\.registerInventory.*stowageGlyphRestricted/s)
  assert.match(await page.locator('article').innerText(), /Stowage_Compression.*Ratios.*Balance.*restore the exact original chain.*stockInputs.*72 bars/is)
  await page.locator('article a[href="#guide/stowage-coverage"]').first().click()
  const checklist = page.locator('[data-stowage-checklist]')
  await checklist.waitFor()
  const findCheck = checklist.getByLabel('Find a check')
  const progress = checklist.getByLabel('Progress')
  const section = checklist.getByLabel('Family')
  assert.equal(await checklist.locator('dt').count(), 63)
  await findCheck.fill('F04')
  assert.match(await checklist.locator('dt').innerText(), /Compacting drawers.*Playable in part/s)
  await findCheck.fill('F03')
  await progress.selectOption({ label: 'Playable in part' })
  assert.match(await checklist.locator('dd').innerText(), /eleven timbers.*128 patterns.*graphical client/s)
  await findCheck.fill('F02')
  assert.match(await checklist.locator('dd').innerText(), /One tape.*8,589,934,588 mB/s)
  assert.equal(await checklist.locator('a').first().getAttribute('href'), '#guide/stowage-columns')
  await findCheck.fill('B04')
  assert.equal(await checklist.locator('a').first().getAttribute('href'), '#guide/stowage-protection')
  assert.match(await checklist.locator('dd').innerText(), /expiry.*seven bars.*nine.*Slot guards/s)
  await findCheck.fill('F05')
  assert.match(await checklist.locator('dd').innerText(), /Linking Tool.*between worlds/s)
  await findCheck.fill('')
  assert.equal(await checklist.locator('dt').count(), 45)
  await findCheck.fill('U07')
  assert.match(await checklist.locator('dd').innerText(), /Pin oak.*Stonecutter.*restart.*add-on recipes/s)
  await findCheck.fill('U11')
  assert.match(await checklist.locator('dd').innerText(), /Creative and Adventure.*seed stayed private.*economy/s)
  await findCheck.fill('U08')
  assert.match(await checklist.locator('dd').innerText(), /one or twelve reels.*two-player simulation.*real clients/s)
  await findCheck.fill('U10')
  assert.match(await checklist.locator('dd').innerText(), /250 mB.*Rootstock.*1,200 points/s)
  await findCheck.fill('B09')
  assert.match(await checklist.locator('dd').innerText(), /Chicken.*Spider.*restart/s)
  await findCheck.fill('U09')
  assert.match(await checklist.locator('dd').innerText(), /2,147,483,718.*90.*45.*25.*20/s)
  await findCheck.fill('U04')
  assert.match(await checklist.locator('dd').innerText(), /allow list.*six through restart/s)
  await findCheck.fill('U05')
  assert.match(await checklist.locator('dd').innerText(), /17 Fibre.*irreversible.*nine loose bars/s)
  await findCheck.fill('U06')
  assert.match(await checklist.locator('dd').innerText(), /100 bars.*81 through restart.*Advanced Hopper/s)
  assert.equal(await checklist.locator('a').first().getAttribute('href'), '#guide/stowage-compression')
  await findCheck.fill('B06')
  assert.match(await checklist.locator('dd').innerText(), /Reservoir.*512 E.*988 E.*1,750 mB/s)
  await findCheck.fill('N02')
  assert.match(await checklist.locator('dd').innerText(), /Linking Tool.*eight blocks.*16 × 16.*32.*257th.*255.*256 sources/s)
  await findCheck.fill('')
  await section.selectOption({ label: 'Partner trials' })
  await progress.selectOption({ label: 'Limited' })
  await findCheck.fill('Trial:Brine')
  assert.match(await checklist.locator('dt').innerText(), /I03.*Limited.*[0-9a-f]{9}/s)
  assert.equal(await checklist.locator('a').first().getAttribute('href'), '#guide/stowage-interop')
  await findCheck.fill('I10')
  assert.match(await checklist.locator('dd').innerText(), /172 outputs.*original JARs.*dependent recipes.*Rollback used the original backup/s)
  await progress.selectOption({ label: 'Verified' })
  await findCheck.fill('918c8b774')
  assert.match(await checklist.locator('dt').innerText(), /I07.*Rootstock.*Verified/s)
  await findCheck.fill('')
  await progress.selectOption({ label: 'All stages' })
  await section.selectOption({ label: 'Lattice' })
  assert.equal(await checklist.locator('dt').count(), 8)
  assert.match(await checklist.locator('dd').first().innerText(), /displayed 18.*11 for both.*reload.*Four buses.*64 torches.*reconnection and restart.*Armoury/s)
  await findCheck.fill('9,001')
  assert.match(await checklist.locator('dd').innerText(), /Iron Pack.*9,001 copper ore once/s)
  await findCheck.fill('A02')
  assert.match(await checklist.locator('dd').innerText(), /equal priority.*797 more.*cell stayed empty/s)
  await findCheck.fill('A03')
  assert.match(await checklist.locator('dd').innerText(), /675.*673.*Interface.*11 of 12/s)
  await findCheck.fill('A04')
  assert.match(await checklist.locator('dd').innerText(), /Copper Bar.*Blank Fitting.*crafting CPU.*1 out to 0 out.*pack empty/s)
  await findCheck.fill('A05')
  assert.match(await checklist.locator('dd').innerText(), /Nine withdrawals of nine.*second balance of 82.*one after reload/s)
  await findCheck.fill('A06')
  assert.match(await checklist.locator('dd').innerText(), /250 of 1,000 mB.*9,000 mB stored and 7,000 mB free/s)
  await progress.selectOption({ label: 'Verified' })
  await findCheck.fill('A07')
  assert.match(await checklist.locator('dd').innerText(), /both bus directions.*19 copper.*Unlinking closed both directions.*four on restart/s)
  await progress.selectOption({ label: 'Limited' })
  assert.match(await checklist.getByRole('status').innerText(), /No matches/)
  await progress.selectOption({ label: 'Verified' })
  await findCheck.fill('A08')
  assert.match(await checklist.locator('dd').innerText(), /18 races.*1, 64 and 256 stores.*1,800 edits.*populated servers/s)
  await findCheck.fill('')
  await progress.selectOption({ label: 'All stages' })
  assert.equal(await checklist.locator('dt').count(), 8)
  await findCheck.fill('priority')
  await checklist.getByRole('link', { name: 'Priority', exact: true }).click()
  await page.locator('.stowageChecks').first().waitFor()
  console.log('Offline Stowage trip, recipes, Protection, pump and drill slots, artwork, Column Cases, Glyph alarms, partner workshops, migration, pack equipment, storage walls, Store Cards, finish comparisons, coverage filters, compatibility table and author page passed')
  await page.goto(pathToFileURL('dist/index.html').href + '#mod/glyph')
  await page.locator('main a[href="#guide/glyph-recipes"]').first().click()
  const glyphBench = page.locator('[data-glyph-bench]')
  await glyphBench.getByLabel('Find a recipe').fill('Script Stand')
  await glyphBench.getByLabel('Items wanted').fill('2')
  await glyphBench.locator('a[href="#item/Glyph_Print_Frame"]').click()
  await page.waitForURL('**#item/Glyph_Print_Frame')
  await page.locator('main a[href="#recipe/glyph-make-glyph-script-stand"]').first().click()
  await page.locator('main a[href="#item/Glyph_Script_Stand"]').first().click()
  await page.waitForURL('**#item/Glyph_Script_Stand')
  console.log('Offline Glyph calculator, linked ingredients and recipe pages passed')
  await page.goto(pathToFileURL('dist/index.html').href + '#mod/rootstock')
  assert.match(await page.locator('main').innerText(), /117 of the 124 crops.*7 need Lattice/s)
  await page.locator('main a[href="#guide/rootstock-recipes"]').first().click()
  const bench = page.locator('[data-bench-planner]')
  await bench.getByLabel('Find a recipe').fill('lattice')
  assert.equal(await bench.locator('li').count(), 7)
  assert.match(await bench.innerText(), /Needs Lattice · Outside pack 0\.0\.10/)
  await bench.getByLabel('Find a recipe').fill('raw beef')
  await bench.getByLabel('Items wanted').fill('2')
  assert.match(await bench.innerText(), /2× Cow Seeds.*8× Cow Soul Jar.*64 souls.*128× Raw Beef/s)
  await bench.getByLabel('Find a recipe').fill('yellow jellyfish')
  assert.match(await bench.innerText(), /2× Cyan Jellyfish Seeds.*48 souls.*Cyan Jellyfish or Yellow Jellyfish.*192× Ink Sac.*Passive Soulium Dagger/s)
  await bench.getByLabel('Find a recipe').fill('green jellyfish')
  assert.match(await bench.innerText(), /2× Blue Jellyfish Seeds.*8× Blue Jellyfish Soul Jar.*Blue Jellyfish or Green Jellyfish/s)
  await bench.getByLabel('Find a recipe').fill('Goblin Launcher')
  assert.match(await bench.innerText(), /2× Goblin Launcher Seeds.*8× Goblin Launcher Soul Jar.*160× Gunpowder/s)
  assert.doesNotMatch(await bench.innerText(), /Goblin Lobber|kills/)
  await bench.getByLabel('Find a recipe').fill('workbench')
  assert.match(await bench.innerText(), /2× Inferium Seeds.*Workbench → Tinkering.*2× Wheat Seed Bag.*16× Inferium Essence/s)
  await bench.getByLabel('Bench page').selectOption('Craft')
  await bench.getByLabel('Find a recipe').fill('empty soul jar')
  assert.equal(await bench.getByLabel('Items wanted').isDisabled(), true)
  assert.equal(await bench.getByLabel('Items wanted').isVisible(), false)
  assert.match(await bench.innerText(), /Tray only.*All souls in it are lost.*one empty jar.*never uses your inventory/s)
  assert.equal(await bench.locator('li').count(), 0)
  await bench.getByLabel('Find a recipe').fill('new soul jar')
  assert.equal(await bench.getByLabel('Items wanted').isEnabled(), true)
  assert.equal(await bench.getByLabel('Items wanted').isVisible(), true)
  assert.match(await bench.innerText(), /2× Soul Jar.*2× Soulium Ingot.*6× Soul Glass/s)
  await bench.getByLabel('Find a recipe').fill('inferium farmland')
  assert.match(await bench.innerText(), /2× Tilled Dirt.*2× Dirt.*Any Hoe \(2 uses\).*1 durability unless the hoe is unbreakable/s)
  await bench.getByLabel('Find a recipe').fill('field guide')
  assert.match(await bench.innerText(), /2× Blank Book.*2× Inferium Essence.*Workbench → Tinkering.*2× Wheat Seed Bag.*8× Plant Fiber.*2× Stick/s)
  await bench.getByLabel('Find a recipe').fill('adamantite sickle')
  assert.match(await bench.innerText(), /same durability percentage.*2× Diamond Sickle.*2× Netherite Ingot.*2× Machine Upgrade Base/s)
  assert.match(await bench.innerText(), /Left-click.*7 × 7 × 7 cube.*33%.*Crouching keeps the full area/s)
  await bench.getByLabel('Find a recipe').fill('iron scythe')
  assert.match(await bench.innerText(), /Right-click once.*horizontal 5 × 5 square.*regrow.*Left-click to attack.*67%.*1\.25 blocks horizontally/s)
  await bench.getByLabel('Bench page').selectOption('Pack')
  await bench.getByLabel('Find a recipe').fill('soulstone stairs')
  assert.match(await bench.innerText(), /4× Soulstone Stairs.*2 spare.*6× Soulstone/s)
  await bench.getByLabel('Bench page').selectOption('Augments')
  await bench.getByLabel('Find a recipe').fill('Cuirass')
  assert.match(await bench.innerText(), /Luck III Augment.*Haste I Augment.*Weakness Resistance Augment/s)
  await bench.getByLabel('Find a recipe').fill('Sword')
  assert.match(await bench.innerText(), /Strength III Augment.*\+20 sword damage.*Attack AOE III Augment.*4\.5 blocks.*0\.75 above and below.*20 damage/s)
  assert.doesNotMatch(await bench.innerText(), /Luck I Augment/)
  await bench.getByLabel('Find a recipe').fill('poison resistance')
  assert.match(await bench.innerText(), /8×\s+Milk Canister.*Returns 8×\s+Empty Canister/s)
  await bench.getByLabel('Bench page').selectOption('Produce')
  await bench.getByLabel('Find a recipe').fill('iron ingot')
  await bench.getByLabel('Items wanted').fill('13')
  assert.match(await bench.innerText(), /18× Iron Ingot.*3 batches.*5 spare.*24× Iron Essence/s)
  await bench.getByLabel('Items wanted').fill('0')
  assert.match(await bench.innerText(), /Enter a whole number/)
  await bench.getByLabel('Items wanted').fill('1')
  await bench.getByLabel('Bench page').selectOption('Gear')
  await bench.getByLabel('Current gear tier').selectOption('1')
  await bench.getByLabel('Find a recipe').fill('tertium pickaxe')
  assert.match(await bench.innerText(), /2 tiers per piece.*Inferium Pickaxe.*4× Prosperity Ingot.*4× Prosperity Gemstone.*8× Prudentium Essence.*8× Tertium Essence/s)
  assert.doesNotMatch(await bench.innerText(), /Inferium Essence/)
  await bench.getByLabel('Find a recipe').fill('tier 3 watering can')
  await bench.getByLabel('Items wanted').fill('2')
  assert.match(await bench.innerText(), /2× Inferium Watering Can.*16× Prosperity Ingot.*16× Mystical Fertilizer.*16× Prudentium Essence.*16× Tertium Essence/s)
  assert.doesNotMatch(await bench.innerText(), /Gemstone|Inferium Essence/)
  await bench.getByLabel('Items wanted').fill('1')
  await bench.getByLabel('Find a recipe').fill('tertium spear')
  assert.match(await bench.innerText(), /slot empties during flight.*original slot first.*any free slot.*inventory is full, make room/s)
  await bench.getByLabel('Find a recipe').fill('tertium fishing rod')
  assert.match(await bench.innerText(), /hook a living creature.*2 base damage once.*Switch slots to release.*No fish or fishing XP.*5 durability/s)
  await bench.getByLabel('Current gear tier').selectOption('5')
  await bench.getByLabel('Find a recipe').fill('fishing rod')
  assert.match(await bench.innerText(), /Awakened Supremium Fishing Rod.*no wear when pulling creatures/s)
  assert.doesNotMatch(await bench.innerText(), /pull costs 5 durability/)
  await bench.getByLabel('Bench page').selectOption('Produce')
  assert.ok(await bench.getByLabel('Current gear tier').isHidden())
  await bench.getByLabel('Find a recipe').fill('phase')
  assert.match(await bench.innerText(), /Needs Circuitry.*Needs Lattice · Outside pack 0\.0\.10/s)
  await bench.locator('a[href="#item/Circuitry_Phase_Crystal"]').click()
  await page.waitForURL('**#item/Circuitry_Phase_Crystal')
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock')
  await bench.locator('summary').press('Enter')
  await bench.getByLabel('Find an item by name or ID').fill('Rootstock_Field_Guide')
  assert.match(await bench.innerText(), /Rootstock Field Guide.*right-click/s)
  const oreFinder = page.locator('[data-ore-finder]')
  await oreFinder.locator('summary').press('Enter')
  const oreHeight = oreFinder.getByRole('slider', { name: 'Hytale height' })
  await oreHeight.press('ArrowLeft')
  assert.equal(await oreFinder.locator('output').innerText(), 'Y 63')
  assert.match(await oreHeight.getAttribute('aria-valuetext'), /Y 63.*Deepslate Prosperity Ore.*Deepslate Inferium Ore/)
  assert.match(await oreFinder.innerText(), /Deepslate Prosperity Ore.*Y 4–63.*Deepslate Inferium Ore.*Y 32–63/s)
  await oreHeight.press('ArrowRight')
  assert.doesNotMatch(await oreFinder.locator('[data-ore-bands]').innerText(), /Deepslate/)
  await oreHeight.press('End')
  assert.equal(await oreFinder.locator('output').innerText(), 'Y 128')
  assert.equal(await oreHeight.getAttribute('aria-valuetext'), 'Y 128 · Inferium Ore, Soulstone and Soulium Ore')
  assert.equal(await oreFinder.getByText('Out of range', { exact: true }).count(), 1)
  assert.ok(await oreFinder.evaluate(el => el.scrollWidth <= el.clientWidth))
  const rootstockOptions = page.locator('.rootstockOptions')
  await rootstockOptions.locator('summary').press('Enter')
  assert.equal(await rootstockOptions.locator('dt').count(), 19)
  assert.match(await rootstockOptions.innerText(), /SeedCraftingRecipes\s*Default false/s)
  assert.match(await rootstockOptions.innerText(), /UnbreakableSupremiumArmor\s*Default false/s)
  assert.match(await rootstockOptions.innerText(), /FakePlayerWatering\s*Default true/s)
  assert.match(await rootstockOptions.innerText(), /RequiresEffectiveFarmland\s*Default false/s)
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock-scrolls')
  await bench.getByRole('searchbox').fill('Soul Siphoning')
  await bench.getByLabel('Enchantment level').selectOption('5')
  assert.match(await bench.innerText(), /1\.5 souls per kill.*2\.25 with a matching Passive or Hostile dagger.*Requires a Soulium Dagger/s)
  await bench.getByRole('searchbox').fill('Mystical Enlightenment')
  assert.match(await bench.innerText(), /8 Cognizant Dust.*14 from the Ember Dragon.*tiered Rootstock Sword, Axe or Scythe/s)
  await bench.getByLabel('Enchantment level').selectOption('1')
  await bench.getByRole('searchbox').fill('Looting')
  assert.match(await bench.innerText(), /Looting and Luck add together.*one roll.*one Inferium Essence.*20%/s)
  await bench.getByRole('searchbox').fill('Fortune')
  await bench.getByLabel('Enchantment level').selectOption('3')
  assert.match(await bench.innerText(), /1× Fortune Scroll.*Max level 3.*36× Gold Ingot.*192× Experience Essence.*1× Blank Book.*Fits Pickaxe/s)
  await bench.getByLabel('Result').selectOption('gear')
  await bench.getByLabel('Pieces wanted').fill('2')
  assert.match(await bench.innerText(), /2× Fortune.*72× Gold Ingot.*384× Experience Essence/s)
  assert.doesNotMatch(await bench.innerText(), /Blank Book/)
  await bench.getByLabel('Result').selectOption('scroll')
  await bench.getByLabel('Scrolls wanted').fill('1')
  await bench.getByLabel('Enchantment level').selectOption('highest')
  await bench.getByLabel('Material available').fill('36')
  await bench.getByLabel('Experience Essence available').fill('128')
  assert.match(await bench.innerText(), /Level 2.*24× Gold Ingot.*128× Experience Essence.*1× Blank Book/s)
  await bench.getByRole('searchbox').fill('Luck of the Sea')
  await bench.getByLabel('Result').selectOption('gear')
  await bench.getByLabel('Material available').fill('48')
  await bench.getByLabel('Experience Essence available').fill('192')
  assert.match(await bench.innerText(), /Level 3.*48× Lapis Lazuli.*192× Experience Essence.*48× Blue Crystal Shards.*Fits Fishing Rod/s)
  assert.doesNotMatch(await bench.innerText(), /Blank Book/)
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock-souls')
  const creatureFinder = page.locator('[data-creature-crops]')
  await creatureFinder.locator('summary').press('Enter')
  const creatureFilter = creatureFinder.getByLabel('Find a creature or drop')
  assert.equal(await creatureFinder.locator('li').count(), 30)
  for (const [term, jar] of [['Fish', 'Fish Soul Jar'], ['Skeleton', 'Skeleton Soul Jar'], ['Coal', 'Burnt Skeleton Lancer Soul Jar']]) {
    await creatureFilter.fill(term)
    assert.equal(await creatureFinder.locator('li strong').first().innerText(), jar)
    assert.ok(await creatureFinder.locator('li').count() > 1)
  }
  await creatureFilter.fill('Yellow Jellyfish')
  assert.equal(await creatureFinder.locator('li').count(), 1)
  assert.match(await creatureFinder.innerText(), /Cyan Jellyfish Soul Jar.*Also accepts Yellow Jellyfish.*24× Ink Sac/s)
  await creatureFilter.fill('goblin')
  assert.equal(await creatureFinder.locator('li').count(), 2)
  assert.match(await creatureFinder.innerText(), /Goblin Launcher Soul Jar.*20× Gunpowder.*Goblin Lobber Soul Jar.*20× Boom Powder/s)
  await creatureFilter.fill('Shadow Knight Pearl')
  assert.equal(await creatureFinder.locator('li').count(), 1)
  assert.equal(await creatureFinder.locator('li img').count(), 2)
  await creatureFinder.locator('li img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
  assert.ok(await creatureFinder.evaluate(el => el.scrollWidth <= el.clientWidth))
  const creatureGallery = page.locator('.creatureGallery')
  await creatureGallery.locator('summary').press('Enter')
  assert.equal(await creatureGallery.locator('.cropView img').count(), 3)
  await creatureGallery.locator('img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
  assert.ok(await creatureGallery.evaluate(el => el.scrollWidth <= el.clientWidth))
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock-growing')
  const fieldLayouts = page.locator('.fieldLayouts')
  await fieldLayouts.locator('summary').press('Enter')
  assert.equal(await fieldLayouts.locator('.bedPlan').count(), 3)
  assert.match(await fieldLayouts.innerText(), /1 in 3.*24 min.*1 in 6.*48 min.*1 in 13.*104 min/s)
  await fieldLayouts.locator('.cropView img').evaluate(img => img.decode())
  assert.ok(await fieldLayouts.evaluate(el => el.scrollWidth <= el.clientWidth))
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock-gear')
  const gearGallery = page.locator('.gearGallery')
  assert.equal(await gearGallery.locator('li').count(), 6)
  assert.equal(await gearGallery.locator('a img').count(), 2)
  await gearGallery.locator('img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
  assert.ok(await gearGallery.evaluate(el => el.scrollWidth <= el.clientWidth))
  const weaponStats = page.locator('.weaponStats')
  await weaponStats.locator('summary').press('Enter')
  assert.equal(await weaponStats.locator('tbody tr').count(), 12)
  assert.match(await weaponStats.innerText(), /Spear jab.*29\/7.*30\/8.*32\/10.*26\/4.*×2\.1.*\+4/s)
  assert.ok(await weaponStats.evaluate(el => el.scrollWidth <= el.clientWidth))
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock-tools')
  const waterTable = page.locator('.wateringRanges')
  await waterTable.locator('summary').press('Enter')
  assert.equal(await waterTable.locator('tbody tr').count(), 7)
  assert.match(await waterTable.innerText(), /Basic\s+3 × 3\s+25%\s+±1.*Prudentium\s+5 × 5\s+30%\s+±2.*Awakened Supremium\s+13 × 13\s+50%\s+±6/s)
  assert.ok(await waterTable.evaluate(el => el.scrollWidth <= el.clientWidth))
  await waterTable.locator('summary').press('Enter')
  const fishingOdds = page.locator('.fishingOdds')
  await fishingOdds.locator('summary').press('Enter')
  const catches = fishingOdds.getByRole('table', { name: 'Catch chances in open water' })
  assert.equal(await catches.locator('tbody tr').count(), 7)
  assert.match(await catches.innerText(), /0\s+85%\s+10%\s+5%.*6\s+82%\s+1%\s+17%/s)
  assert.ok(await fishingOdds.evaluate(el => el.scrollWidth <= el.clientWidth))
  await fishingOdds.locator('summary').press('Enter')
  await page.goto(pathToFileURL('dist/index.html').href + '#guide/rootstock-machines')
  const scanTimes = page.locator('.harvesterTimes')
  await scanTimes.locator('summary').press('Enter')
  assert.equal(await scanTimes.locator('tbody tr').count(), 7)
  assert.match(await scanTimes.innerText(), /101 ticks\s+5.05 s\s+45.45 s.*1 tick\s+0.05 s\s+11.25 s/s)
  assert.ok(await scanTimes.evaluate(el => el.scrollWidth <= el.clientWidth))
  await scanTimes.locator('summary').press('Enter')
  await bench.getByLabel('Machine').selectOption('Seed_Reprocessor')
  await bench.getByLabel('Find a recipe').fill('inferium')
  await bench.getByLabel('Items wanted').fill('3')
  assert.match(await bench.innerText(), /4× Inferium Essence.*1 spare.*2× Inferium Seeds/s)
  await bench.getByLabel('Machine').selectOption('Soul_Extractor')
  await bench.getByLabel('Full jars wanted').fill('2')
  await bench.getByLabel('Find a recipe').fill('skeleton skull')
  assert.match(await bench.innerText(), /8 cycles.*2× Soul Jar.*8× Skeleton Skull/s)
  await bench.getByLabel('Machine').selectOption('Soulium_Spawner')
  await bench.getByLabel('Find a recipe').fill('hammerhead')
  assert.match(await bench.innerText(), /2× Hammerhead Shark.*32× Prismarine Essence/s)
  await decodeImages(bench.locator('[data-bills] img'))
  const routes = [
    'mod/glyph',
    'items?mod=glyph',
    'recipes?mod=glyph',
    'guides?mod=glyph',
    'item/Glyph_Terminal',
    'recipe/glyph-make-glyph-script-stand',
    ...mods.glyph.guides.map(guide => 'guide/' + guide.id),
    'mod/rootstock',
    'items?mod=rootstock',
    'recipes?mod=rootstock',
    'guides?mod=rootstock',
    'item/Rootstock_Grafting_Bench',
    'item/Plant_Crop_Rootstock_Diamond_Block',
    'recipe/rootstock-seeds-plant-seeds-diamond',
    'guide/rootstock',
    'guide/rootstock-growing',
    'guide/rootstock-tools',
    'guide/rootstock-recipes',
    'guide/rootstock-refine',
    'guide/rootstock-souls',
    'guide/rootstock-machines',
    'guide/rootstock-gear',
    'guide/rootstock-augments',
    'guide/rootstock-scrolls',
    'guide/rootstock-awakening',
    'guides?mod=stowage',
    ...guides.filter(guide => guide.mod === 'stowage').map(guide => 'guide/' + guide.id),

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
        width === 1440 || (width === 390 && ['home', 'items', 'guide/rotation', 'guide/stowage-compatibility'].includes(route)),
      )
  }
  await page.keyboard.press('/')
  assert.ok(await page.locator('dialog').isVisible())
  await page.getByRole('searchbox').fill('Prism')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await page.waitForSelector('dialog', { state: 'hidden' })
  console.log(checks + ' browser layout checks, ' + audits + ' automated accessibility checks')
  if (errors.length) {
    console.error(JSON.stringify(errors.slice(0, 20), null, 2))
    process.exitCode = 1
  }
} finally {
  server.close()
  await browser.close()
}
