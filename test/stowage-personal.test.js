import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { stowageItems, workshopTables } from '../src/stowage.js'
import { workshopRevision } from '../src/stowage-coverage.js'
import { checklistResults } from '../src/stowage-checklist.js'

const field = readFileSync('Stowage.md', 'utf8')
const notes = readFileSync('Stowage-API.md', 'utf8')
const page = id => article(byGuide.get('stowage-' + id))
const surfaces = id => [field, page(id)]
const authors = [notes, page('api')]

test('both illustrated trails use the original fittings and agree on each measurement', () => {
  for (const id of ['protection', 'pump-test']) {
    const figure = page(id).match(/<figure class="stowageSetup">([\s\S]*?)<\/figure>/)[1]
    const art = [...figure.matchAll(/src="\.\/stowage\/(Stowage_\w+)\.png"/g)]
    assert.equal(art.length, 3)
    for (const [, item] of art) {
      assert.ok(stowageItems.some(row => row.id === item))
      assert.ok(field.includes('data/stowage/' + item + '.png'))
    }
    for (const row of workshopTables['stowage-' + id].rows)
      assert.ok(field.includes('| ' + row.join(' | ') + ' |'), row.join(' / '))
  }
  const amount = value => Number(value.replace(' mB', '').replace(',', '').replace('−', '-'))
  let tank = 0
  for (const [, change, balance] of workshopTables['stowage-pump-test'].rows) {
    tank += amount(change)
    assert.equal(tank, amount(balance))
  }
  assert.equal(tank, 2750)
})

test('Protection distinguishes a slot, a guarded drop, a placed pack and independent death rules', () => {
  for (const text of surfaces('protection')) {
    assert.match(text, /Blank Fitting.*three Iron Bars.*Essence of Fire/s)
    assert.match(text, /guarded pack.*despawn timer.*creature.*blocks ordinary damage.*Lift pack into inventory/s)
    assert.match(text, /gold bar.*Automation skips.*seven Copper Bars.*nine.*ordinary expiry/s)
    assert.match(text, /World death rules.*Void loss.*forced deletion/s)
    assert.match(text, /1\.25 blocks.*Magnet.*4 blocks.*Advanced Magnet.*8 blocks/s)
    assert.match(text, /basic Magnet.*claim.*four bars.*pickup delay.*ten ticks/s)
  }
  assert.match(checklistResults('U02'), /stowage-protection.*four samples.*nine.*1\.25 blocks.*six blocks/s)
  for (const text of authors)
    assert.match(text, /Stowage_Protection.*PackProtection.*despawn timer.*authorised lift.*PackPickupLimit.*four packs/s)
})

test('the equipped pack and its child keep the correct contents and the player keeps movement bonuses', () => {
  for (const text of surfaces('pack-tools')) {
    assert.match(text, /42 chest-slot definitions.*eleven Copper Bars.*five upgrades/s)
    assert.match(text, /first eligible weapon.*exact sample.*Chicken.*hotbar slot seven.*protected copy/s)
  }
  for (const text of surfaces('controls'))
    assert.match(text, /Advanced Deposit.*Advanced Restock.*Refill.*Input Filter.*Advanced Output Filter.*only copper through the Input Filter.*only iron and copper.*seven Copper Bars.*seven Iron Bars.*takes five in total.*leaves two/s)
  for (const text of surfaces('fittings'))
    assert.match(text, /three Iron Bars in pockets.*two in the child.*two and four.*eight.*three in pockets/s)
  for (const text of surfaces('field-kit')) {
    assert.match(text, /two drops.*last place.*step away.*expire.*1\.25.*1\.00.*1\.50.*1\.20.*1\.50/s)
    assert.match(text, /Pig returned.*one live Pig.*receipt failed.*thirteen Copper Bars/s)
    assert.match(text, /stowage\.wilds\.recover.*five blocks.*Rescue animal.*role, identity and local use permission/s)
    assert.match(text, /128 generated chests.*256 Trork Unarmed.*20261230.*two packs.*five worn packs.*20261231.*two and four.*nine equipped scouts.*biome/s)
  }
})

test('direct exchange, selectable service slots and timed flow use separate gates', () => {
  const descriptions = new Map(stowageItems.map(item => [item.id, item.description]))
  for (const unit of ['Reservoir', 'Energy_Cell']) {
    assert.match(descriptions.get('Stowage_' + unit), /cargo or inventory/)
    assert.match(descriptions.get('Stowage_Advanced_' + unit), /Right-click cargo in Fittings/)
  }
  for (const text of surfaces('pack-tools')) {
    assert.match(text, /hotbar, pockets or unprotected cargo.*Manual exchange.*flow off/s)
    assert.match(text, /Cargo slot 1.*Manual.*Right-click.*different slots.*Both.*Off.*automatic charging/s)
    assert.doesNotMatch(text, /Only the first slot is serviced/)
  }
  for (const text of surfaces('pump-test')) {
    assert.match(text, /slots 1 and 3.*Right-click slot 3.*Input.*full one in slot 1.*Protect slot 4/s)
    assert.match(text, /2,048 E.*512 E.*slot 5.*three transfers.*1,536 E.*standalone.*2,048 E/is)
    assert.match(text, /Pull in.*denied neighbour.*750 mB.*three steps of 250 mB.*old port.*2,750 mB/s)
    assert.match(text, /ten ticks.*socket order.*One success/s)
  }
  for (const text of authors) {
    assert.match(text, /zero-based.*ServiceSlot.*slot 1.*output filter.*input filter.*original item on failure/s)
    assert.doesNotMatch(text, /Automatic service checks only cargo slot 1/)
  }
})

test('drawer limits and independent ports preserve each paid item and liquid quantity', () => {
  for (const text of surfaces('recipes'))
    assert.match(text, /Adventure test.*172 recipes.*one ingredient short.*Echo Drawer.*taped Drawer.*seven copper ore/s)
  for (const text of surfaces('drawers')) {
    assert.match(text, /4,096 Harnesses.*plate through restart.*4,097th.*only the first/s)
    assert.match(text, /343 ordered arrangements.*87 for each.*2,575 combinations.*save and reload/s)
    assert.match(text, /sealed Trial Bench.*539 pearls.*544.*five and four.*203 and 220 mB.*32,000 mB.*1,000 mB/s)
  }
  for (const text of authors) {
    assert.match(text, /registerPortable\(item\).*registerPortable\(item, metadataKey\).*top-level key/s)
    assert.match(text, /Trial_Satchel.*Trial_Harness.*TrialPocket.*empty pocket.*registrations\.close\(\).*overlapping registrations/s)
  }
  assert.match(checklistResults('F06'), /4,096.*4,097th.*one could take it/s)
  assert.match(checklistResults('F08'), /203 and 220 mB.*Spring and Drip/s)
})

test('a stale region, a live unlink and an interrupted shared save have distinct recovery steps', () => {
  for (const text of surfaces('network')) {
    assert.match(text, /16 × 16.*256 links.*33 blocks.*257th.*255.*all three.*256 distinct sources/s)
    assert.match(text, /seven copper ore.*closed the old connections.*claim.*three.*four after restart/s)
  }
  for (const text of surfaces('shared'))
    assert.match(text, /Needs backup recovery.*damaged marker.*Channels\.bson\.session.*Never delete.*complete directories.*second endpoint/s)
  for (const text of authors) {
    assert.match(text, /ChannelSession.*Channels\.bson\.session.*failed ledger write.*membership.*shutdown/s)
    assert.match(text, /64 Echo views.*settled once.*shutdown callback.*hardware failures remain untested/s)
  }
  for (const text of [field, notes, page('compatibility'), page('api')]) {
    assert.match(text, /A07 · Live unlink.*f2c1db4e4.*918c8b774.*Stowage 957039c62.*seven copper ore.*insert or withdraw.*controller blocked payment.*four after restart/s)
    assert.ok(text.includes('216-item workshop at ' + workshopRevision.slice(0, 9)))
    assert.match(text, /Personal pack playtest.*matching Hytale 0\.8\.3.*Physical client.*I01 and U01.*172 recipes.*4,096 distinct items.*256 distinct sources/s)
  }
})
