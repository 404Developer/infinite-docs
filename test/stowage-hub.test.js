import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, search } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { stowageItems } from '../src/stowage.js'
import { pathsFor } from '../src/stowage-paths.js'
import { checklistResults } from '../src/stowage-checklist.js'

const read = file => readFileSync(file, 'utf8')
const page = id => article(byGuide.get('stowage-' + id))
const field = read('Stowage.md')
const authors = [read('Stowage-API.md'), page('api')]
const item = name => stowageItems.find(i => i.id === 'Stowage_' + name)

test('the first Windows session stops at opening the pack, with the revised hub awaiting a client recheck', () => {
  for (const text of [field, page('playtest'), ...authors, page('compatibility'), read('Stowage-Coverage.md'), page('coverage')]) {
    assert.match(text, /isolated Creative Crossroads.*Creative search.*Field Chest.*pack in hand.*Secondary.*27-slot Field Pack.*multiplayer checks remain open/s)
    assert.match(text, /0\.0\.10-stowage\.2/)
  }
  for (const text of [field, page('playtest')]) {
    assert.match(text, /slot backgrounds missing and clicks unanswered.*client recheck/s)
    assert.match(text, /eight empty Field Chests.*27 cargo slots.*one socket.*nine packing list slots.*one in the pack and seven on the hotbar/s)
    assert.match(text, /scripted server check.*stale view moved nothing.*Fittings.*Back.*two in the pack and six on the hotbar.*without advancing the simulation/s)
    assert.match(text, /Close.*P.*first socket.*Tool Selector.*physical retest/s)
  }
  for (const text of authors) {
    assert.match(text, /Keycode.*PlayerInputActionEvent\.Started.*PackShortcutTests.*UpdateInputActionConfigs.*physical keyboard/s)
    assert.match(text, /BlockScreen\.HubInput.*owning world outside the write lock.*still being viewed.*Stowage\.ui/s)
    assert.match(text, /HubMenuTests.*simulated Creative player.*unacknowledged view.*Fittings.*Back.*pack held two and the hotbar six.*zero simulation steps/s)
  }
  assert.match(checklistResults('non-ticking hub'), /C01 .*stale click moved none/s)
  assert.match(checklistResults('physical keyboard'), /B01 .*P, O and Y/s)
})

test('Kinetic paginates each Workbench bill separately and counts the full batch of tape', () => {
  const bills = stowageItems.flatMap(pathsFor).filter(p => p.stations.some(s => s.id === 'Workbench'))
  const views = bills.reduce((sum, bill) => sum + Math.ceil(bill.inputs.length / 3), 0)
  const lines = bills.flatMap(bill => bill.inputs).length
  const outputs = bills.reduce((sum, bill) => sum + bill.output, 0)
  const excluded = stowageItems.filter(row => !pathsFor(row).length)
  assert.deepEqual([bills.length, views, lines, outputs, excluded.length], [172, 196, 475, 175, 44])
  assert.deepEqual(bills.filter(b => b.output > 1), pathsFor(item('Reinforced_Tape')))
  assert.deepEqual(item('Reinforced_Tape').inputs, [['Ingredient_Fibre', 6], ['Ingredient_Bar_Iron', 1], ['Ingredient_Leather_Light', 2]])
  for (const text of [field, page('recipes')]) {
    assert.match(text, /Workshop Field Guide.*@stowage #tools reinforced tape.*six Plant Fibre, one Iron Bar and two Light Leather/s)
    assert.match(text, /172 Workbench bills.*196 guide views.*475 ingredient lines.*175 output items.*Reinforced Tape makes four.*44 exclusions.*36 dyed packs.*Column Case/s)
    assert.match(text, /Shopping List.*Lightwood Planks.*Write list/s)
  }
  for (const text of authors) {
    assert.match(text, /StowageRecipeBook.*196 guide views for 475 ingredient lines.*175 output items/s)
    assert.match(text, /Lightwood Planks.*Wood_Planks.*164 Mixer jobs and eight Press jobs/s)
  }
  assert.match(checklistResults('196 views'), /I04 .*475 ingredient lines.*175 output items/s)
})

test('the two Kinetic readers use separate languages and compete for one set of ingredients', () => {
  assert.deepEqual(item('Advanced_Deposit').inputs, [['Stowage_Deposit', 1], ['Ingredient_Bar_Gold', 1], ['Ingredient_Crystal_Blue', 1]])
  for (const text of [field, page('partners')]) {
    assert.match(text, /@stowage #tools advanced deposit.*Uses.*Return.*Shopping List.*Iron Barrel.*one plain Deposit.*Gold Bar.*Blue Crystal Shards/s)
    assert.match(text, /Load.*East.*West.*Send.*one parcel of ingredients.*configured fitting and both lists remain/s)
    assert.match(text, /128 RPM.*Reinforced Tape made four.*one Pressed Felt.*marked bale/s)
  }
  for (const text of [field, page('stores')])
    assert.match(text, /@kinetic métallique.*three marked Metal Brackets.*@stowage #tools selector.*Tool Selector for the English reader/s)
  for (const text of authors) {
    assert.match(text, /StowageRecipeTests.*one labelled parcel of ingredients survived restart/s)
    assert.match(text, /TraySearch.*fall back to English.*Guide pratique de l’atelier.*only in the test/s)
  }
  assert.match(checklistResults('Metal Brackets'), /C02 .*French readers/s)
})

test('a loaded cartridge may leave old storage once and cannot be nested again', () => {
  for (const text of [field, page('recovery')]) {
    assert.match(text, /label, partition or charge.*empty cartridge.*filter sample.*even an empty Field Pack/s)
    assert.match(text, /withdraw the original once.*17 North pearls.*seven South pearls.*fluid recovery case used test data/s)
  }
  for (const text of authors) {
    assert.match(text, /Cargo\.allowed.*LatticeCell.*Items.*Counts.*Fluids.*LatticeTray.*Items.*LatticeSpace.*LatticePocket/s)
    assert.match(text, /Cargo\.withdrawalOnly.*Pack\.write.*rejects extra copies.*Isolated checks.*50 units of water.*could leave once/s)
    assert.match(text, /positive native container capacity.*Trial Satchel.*carried nor a placed pack.*17 North pearls.*seven South pearls.*providers and live multiplayer remain open/s)
  }
  assert.match(checklistResults('saved fluid cartridge'), /I09 .*17 North pearls.*other portable storage providers/s)
})

test('hub, recipe and cartridge queries find the corresponding player and author pages', () => {
  for (const [id, queries] of [
    ['playtest', ['Creative Crossroads', 'Non-ticking hub', 'Missing slot backgrounds']],
    ['recipes', ['196 guide views', 'Kinetic recipe guide']],
    ['partners', ['Competing orders']],
    ['stores', ['French search']],
    ['recovery', ['Lattice cartridge']],
    ['api', ['Cargo.withdrawalOnly', 'StowageRecipeBook']],
  ]) for (const q of queries) assert.equal(search(q)[0].href, '#guide/stowage-' + id, q)
})
