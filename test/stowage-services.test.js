import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, items, recipes } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { stowageItems, workshopTables } from '../src/stowage.js'
import { checklistResults } from '../src/stowage-checklist.js'
import { workshopRevision } from '../src/stowage-coverage.js'

const field = readFileSync('Stowage.md', 'utf8')
const notes = readFileSync('Stowage-API.md', 'utf8')
const page = id => article(byGuide.get('stowage-' + id))
const both = id => [field, page(id)]
const authors = [notes, page('api')]

test('each illustrated draw pays whole points and keeps one Rootstock balance', () => {
  const html = page('liquid-xp')
  const { rows, caption } = workshopTables['stowage-liquid-xp']
  assert.ok(field.includes(caption))
  assert.equal(rows.length, 3)
  for (const [index, row] of rows.entries()) {
    assert.ok(field.includes('| ' + row.join(' | ') + ' |'))
    const points = parseInt(row[1])
    const volume = parseInt(row[2].replaceAll(',', ''))
    assert.equal(points * 10 + volume, 1600)
    assert.equal(points, Math.min(index * 100, 160))
  }
  for (const id of ['Stowage_Experience_Pump', 'Iron_Barrel', 'Field_Cistern']) {
    assert.ok(html.includes('./stowage/' + id + '.png'))
    assert.ok(field.includes('data/stowage/' + id + '.png'))
  }
  for (const text of both('liquid-xp')) {
    assert.match(text, /10 mB.*earlier rate.*both faces.*Reservoir first.*paused.*operation stops/is)
    assert.match(text, /Store XP in tank.*Draw XP from tank.*Balance XP with tank.*1,000 mB.*whole points/s)
    assert.match(text, /Stop other host.*1,040 points.*27.*1,050 mB.*280 mB.*1,200 points/s)
  }
  assert.match(checklistResults('liquid XP'), /U10 .*Rootstock.*10 and 7 mB/s)
})

test('both saved balance sections link to the six-step Rootstock XP check', () => {
  const url = 'https://github.com/404Developer/infinite-mods/blob/adecde0b6c347ddfacb1d4feb403eb66d41cc080/mods/stowage/SERVICES.md#check-a-rootstock-transfer-after-restart'
  const markdown = field.split('**Check a saved balance.**')[1].split('\n')[0]
  const html = page('liquid-xp').split('<h2>Check a saved balance</h2>')[1].split('</section>')[0]
  assert.ok(markdown.includes('[six-step Rootstock XP check](' + url + ')'))
  assert.ok(html.includes('href="' + url + '">six-step Rootstock XP check</a>'))
})

test('author examples settle a complete quote and keep consent on a single account', () => {
  for (const text of authors) {
    assert.match(text, /ServiceDose.*FOOD.*HEALTH.*STAMINA.*0\.2 seconds.*empty vessel.*Registrations\.undo.*ServiceDose\.register/s)
    assert.match(text, /ExperienceProvider\.Liquid.*1–1,000 mB.*InfiniteXP:.*provider.*rate.*free sources/s)
    assert.match(text, /FluidPort\.balance\(actor\).*identity.*column membership.*provider.*rate.*fitting.*target/s)
    assert.match(text, /exchange\(actor, expected, id, after\).*both face.*absolute.*stale or partial.*crash journal/s)
    assert.match(text, /Containers\.portableRevision\(\).*same process.*recipe or fitting/s)
  }
})

test('personal services recheck grants, cooldowns, samples and return space', () => {
  for (const text of both('services')) {
    assert.match(text, /Exact stack.*Item type.*broad rule.*empty vessel/s)
    assert.match(text, /native health drink.*native stamina drink.*Tonic.*Cup.*Draught.*refused/s)
    assert.match(text, /Stop auto.*second login spent nothing.*Closing the page alone/s)
  }
  for (const text of both('supply'))
    assert.match(text, /temporary grant stopped an open page.*denied claim.*group grant returned after restart/s)
  for (const text of both('reels'))
    assert.match(text, /same item ID.*Play.*listener received playback packets.*stamped original.*spare/s)
  for (const text of both('intake'))
    assert.match(text, /15 of 17.*seven plain pearls.*destroyed five.*maker-marked pearl.*identical sample/s)
  for (const text of both('drawers'))
    assert.match(text, /15 drawer.*Pickup.*Magnet.*Refill.*Return Tags.*Right-click.*without spending.*disarmed/s)
})

test('Trial stock, consumables and rewards stay in the independent fixture', () => {
  assert.equal(stowageItems.length, 216)
  assert.ok(stowageItems.every(({ id }) => id.startsWith('Stowage_')))
  assert.ok(items.every(({ id }) => !id.startsWith('Trial_')))
  for (const { input, output } of recipes) assert.doesNotMatch(JSON.stringify([input, output]), /Trial_/)
  assert.doesNotMatch(readFileSync('data/stowage.json', 'utf8'), /Trial_/)
  for (const text of both('processing'))
    assert.match(text, /Stopper.*last hotbar slot.*before payment.*three plain pearls.*one Lens.*211 points once/s)
  for (const text of both('interop')) {
    assert.match(text, /16 items every ten ticks.*343 pearls.*68 bundles.*17 bundles and three.*ten bundles and three/s)
    assert.match(text, /315 pearls.*340 pearls.*cannot also withdraw bundles.*17 bundles by hand.*270.*33 bundles.*134 pearls/s)
    assert.match(text, /211 points.*7 mB.*994 mB.*252 mB.*30 points.*777 mB.*140 mB/s)
  }
})

test('a forced process stop and an independent restore exercise different saves', () => {
  for (const text of both('shared')) {
    assert.match(text, /six-boot.*256 rounds.*ten to seven.*two starts.*eleven.*twelve/s)
    assert.match(text, /stopped backup.*ten bars.*twelve.*twelve.*nine.*Failed drives.*incomplete backups/s)
  }
  for (const text of authors)
    assert.match(text, /stowageRecovery.*disposable.*child server.*two world threads.*two reopens.*fresh copy/s)
  assert.match(checklistResults('quarantined'), /F05 .*256 two-world rounds/s)
})

test('the archive keeps service and safety tests with their original workshop and Lattice builds', () => {
  for (const text of [...both('compatibility'), ...authors]) {
    const [current, archive] = text.split('Earlier workshop and Lattice evidence')
    assert.ok(current.includes('216-item workshop at ' + workshopRevision.slice(0, 9)))
    assert.match(archive, /Service and safety checks.*ac85405ec.*headless players.*independent Trial.*test fixture.*114209113.*Stowage a96807f75/s)
    assert.match(archive, /1, 64 and 256 stores.*six races per size.*300 quiet.*1,800 edits.*populated server/s)
    assert.doesNotMatch(current, /Service and safety checks|Personal pack playtest|Earlier workshop checks/)
    assert.match(archive, /Personal pack playtest.*a96807f75.*25e6786d8.*720 changes.*<\/details>/s)
  }
})
