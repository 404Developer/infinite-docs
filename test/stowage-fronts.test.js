import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { byGuide } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { stowageItems, workshopTables } from '../src/stowage.js'
import { frontExamples, frontReading } from '../src/stowage-readouts.js'
import { checklistResults } from '../src/stowage-checklist.js'

const field = readFileSync('Stowage.md', 'utf8')
const page = id => article(byGuide.get('stowage-' + id))
const authors = [readFileSync('Stowage-API.md', 'utf8'), page('api')]

test('the drawer front distinguishes a pull, a stack, a menu and a denied transfer', () => {
  const guide = field.split('### Use the drawer front\n')[1].split('### Slots and pocket moves')[0]
  const { headers, rows } = workshopTables['stowage-fronts']
  for (const row of [headers, ...rows]) assert.ok(guide.includes('| ' + row.join(' | ') + ' |'))
  assert.deepEqual(rows[0], ['Pull', 'Store one', 'Take one'])
  assert.deepEqual(rows[1], ['Wood around the pull', 'Store the held stack', 'Take up to one normal stack'])
  for (const text of [guide, page('fronts')]) {
    assert.match(text, /Adventure.*six blocks.*seven.*empty hand.*Crouch and Use.*six on the front.*other three/s)
    assert.match(text, /claim.*excess stays.*disposal.*Fluid Drawer.*tools.*compacting recipes.*shared stores.*Echo/s)
    assert.match(text, /Count \+ fill.*Fill only.*Count only.*No figures.*eight segments.*1,234 mB.*Capacity 8/s)
    assert.match(text, /twelve blocks.*claim can hide them for everyone.*menu checks your own access.*overlap.*cannot be picked up/s)
  }
  const quick = stowageItems.filter(i => i.description.includes('Crouch + Use'))
  assert.equal(quick.length, 28)
  for (const item of quick) assert.match(item.id, /^Stowage_(Drawer(_[234])?|\w+_Limited_Barrel_[1234])$/)
  assert.match(checklistResults('Crouch and Use'), /F01 .*stowage-fronts.*claim.*42 complete/s)
})

test('decimal pairs retain leading zeroes and only a full world gauge lights the eighth segment', () => {
  const read = amount => frontReading({ amount, capacity: 2147483647 })
  assert.deepEqual([0, 1, 2147483646, 2147483647].map(x => read(x).level), [0, 1, 7, 8])
  assert.deepEqual(read(10007).tiles, ['Pair10', 'Pair0', 'Digit7', 'Level1'])
  const examples = frontExamples.map(frontReading)
  assert.deepEqual(examples.map(row => row.level), [1, 1, 0, 8, 2, 1, 0])
  assert.deepEqual(examples.at(-1).tiles, ['Digit0', 'Level0', 'Lock', 'Fitted1'])
  const assets = new Set(examples.flatMap(row => row.tiles).map(id => 'Read' + id + '.png'))
  assert.deepEqual(new Set(readdirSync('data/stowage').filter(f => f.startsWith('Read'))), assets)
  for (const name of assets) {
    const png = readFileSync('data/stowage/' + name)
    assert.equal(png.readUInt32BE(16), /^Read(Level|Fitted)/.test(name) ? 32 : 16, name)
    assert.equal(png.readUInt32BE(20), 16, name)
    assert.ok(!stowageItems.some(i => i.id === 'Stowage_' + name.slice(0, -4)))
  }
})

test('front labels respect every observer and have separate viewer, world and batch limits', () => {
  for (const text of authors) {
    assert.match(text, /Fronts\.target.*fallback.*StoreControls\.quick.*six blocks.*Cargo\.automatic/s)
    assert.match(text, /FrontPanels.*machine access and every viewer.*single denial.*menu permissions/s)
    assert.match(text, /24 panels per viewer.*64 panels and 512 display entities.*72 new parts.*FrontProp.*no stock/s)
    assert.match(text, /FrontTests.*256 four-part drawers.*42 complete panels.*504 parts.*pair in place/s)
  }
})

test('a supported role still needs an unequipped animal that fits the release area', () => {
  for (const text of [field, page('field-kit')]) {
    assert.match(text, /Bear_Grizzly.*Advanced Creature Carrier.*large grizzly.*smaller one.*Catch creature.*equipment/s)
    assert.match(text, /place the occupied pack.*restart.*lift.*clear patch.*refused capture.*14 roles.*original UUID.*Copied receipts failed/is)
  }
  for (const text of authors) {
    assert.match(text, /WildsArchive\.sameEntity.*ActiveEntityEffects.*EntityEffectId.*immunities.*unrelated arrays/s)
    assert.match(text, /stowageCarriers.*Trial_Bag.*TrialStrap.*All 14 roles.*UUID.*receipt failed.*maximum-size grizzly/s)
  }
  assert.match(checklistResults('maximum-size grizzly'), /B09 .*14 roles.*bag.*UUID/s)
})

test('natural stash observations stay separate from the controlled scout drops', () => {
  for (const text of [field, page('field-kit')]) {
    assert.match(text, /void worlds.*Trork Unarmed scouts.*1,024 chunk columns.*1798597021323.*360.*328.*ten Field Packs.*1798597129259.*349.*295.*twelve packs/s)
    assert.match(text, /22 distinct packs held three Plant Fibre.*709 containers.*same slots.*pack IDs.*623 eligible.*NPC spawning was off/s)
  }
  for (const text of authors) {
    assert.match(text, /-PkineticTest=stowageSurvey.*-PstowageSeed=1798597021323.*32 × 32.*0–319.*never places chests/s)
    assert.match(text, /1798597129259.*295.*349.*every slot.*item type.*quantity.*pack UUID.*NPC spawning was off/s)
  }
  assert.match(checklistResults('natural terrain'), /B10 .*22 packs.*623 eligible stashes.*709 containers/s)
})

test('the combined relay rules leave ordinary commands subject to their existing checks', () => {
  for (const text of [field, page('partners')]) {
    assert.match(text, /Command Relay.*glyph protect.*glyph unprotect.*glyph track.*Other Glyph commands.*permission checks/s)
    assert.match(text, /66bf52adf.*reserved for operators.*grid reports.*monitoring.*channel mode.*theme.*terminal.*Creative palette.*checks/s)
  }
  for (const text of authors)
    assert.match(text, /66bf52adf.*channel mode setters.*lattice channelmode.*no argument.*lattice theme.*lattice open.*lattice palette.*Creative/s)
  for (const text of [field, page('compatibility'), ...authors])
    assert.match(text, /216-item workshop at bc76bc0c5.*graphical client.*66bf52adf.*216-item workshop at c8c18b197.*804b7f212.*b61ab14de/s)
})
