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

const plain = text => text.replace(/<[^>]*>|[\x60*]/g, '')
const evidence = [field, page('playtest'), ...authors, page('compatibility'), read('Stowage-Coverage.md'), page('coverage')].map(plain)

test('the physical .2 session drew the pack and moved one of 64 chests', () => {
  for (const text of evidence) {
    assert.match(text, /isolated Creative Crossroads.*Creative search.*Field Chest.*pack in hand.*Secondary.*27-slot Field Pack.*multiplayer checks remain open/s)
    assert.match(text, /Stowage \+ Lattice preview 0\.0\.10-stowage\.2.*Secondary.*27 cargo spaces, one socket, nine list entries and the belt without red crosses/s)
    assert.match(text, /Right-clicking 64 empty Field Chests moved one.*left 63 on the hotbar.*Fittings and Back.*Close and a second opening worked.*empty socket still showed blank buttons/s)
    assert.match(text, /P conflicted with the player list and O with Creative.*Y correctly asked for a missing Tool Selector/s)
    assert.doesNotMatch(text, /slot backgrounds.*still need a client recheck|physical retest of P, O/)
  }
  assert.match(checklistResults('64 empty chests'), /C01 .*left 63/s)
  assert.match(checklistResults('missing Tool Selector'), /B05 .*Windows client/s)
})

test('the live eight-mod Workshop distinguishes Creative interactions from Adventure shortcuts', () => {
  for (const text of [field, page('playtest'), page('compatibility'), ...authors].map(plain)) {
    assert.match(text, /Workshop in Creative.*all eight installed JARs.*0\.0\.10-stowage\.3.*matched the login hashes/s)
    assert.match(text, /Workshop world.*Secondary.*held Field Pack.*64 empty Field Chests.*left 63.*INSTALL A FITTING.*Pickup on the hotbar.*On and four filter sample slots/s)
    assert.match(text, /Wear the pack in Adventure.*L paused Pickup.*loaded Field Pack to the Chest.*straps.*rotating the character.*backpack.*Hovering.*one stored Field Chest and the fitting/s)
    assert.match(text, /Holding the 63 chests.*pressed I to open the worn pack.*Fittings showed Paused.*copied a sample.*left all 63 in hand.*Enable.*On and Match \/ Exact stack/s)
    assert.match(text, /physical keyboard check covered I and L in Adventure.*shortcuts in Creative and a live tool swap still need testing.*rejected menu textures.*including Lattice/s)
    assert.doesNotMatch(text, /I and L still need a physical client test|opening a worn pack still need a physical client trial|empty socket instructions and hidden buttons also need checking/)
  }
  for (const text of authors.map(plain))
    assert.match(text, /sample rule.*copy with quantity one.*Default.*In stock.*Exact stack.*Enable resumed Pickup/s)
  assert.match(checklistResults('rejected menu textures'), /C01 .*Lattice/s)
  assert.match(checklistResults('actual tool swap'), /B05 .*physical client/s)
  assert.match(checklistResults('INSTALL A FITTING'), /U01 .*Pickup on the hotbar.*four sample slots/s)
  assert.match(checklistResults('Match / Exact stack'), /U02 .*63 chests.*Match \/ Exact stack/s)
})

test('the .4 walkthrough checks the new shortcuts and keeps player saves out of Crossroads', () => {
  for (const text of [...evidence, plain(read('README.md'))]) {
    assert.match(text, /0\.0\.10-stowage\.4 defaults to I for Open Pack, L for Toggle Fitting and Y for Select Tool/)
    assert.match(text, /Controls.*rebind saved shortcuts.*quick tap is missed.*one deliberate press/s)
    assert.match(text, /player saving enabled/)
    assert.doesNotMatch(text, /[Pp]ress P\b|O (?:still )?(?:pauses|toggles)|Stowage_Open_Pack \(P\)|Stowage_Toggle_Fitting \(O\)/)
  }
  for (const text of [field, page('playtest')].map(plain)) {
    assert.match(text, /eight empty Field Chests.*27 cargo slots.*one socket.*nine packing list slots.*one in the pack and seven on the hotbar/s)
    assert.match(text, /Empty socket.*INSTALL A FITTING.*no paging arrows or blank buttons.*Back.*Close.*Reopen the Field Pack with Secondary.*one and seven/s)
    assert.match(text, /L should ask for a fitting in the empty first socket.*Y should ask for a .*Tool Selector/s)
    assert.match(text, /Pickup in the third.*Fittings.*click Pickup on the hotbar.*Pause.*Back.*remove Pickup.*unused controls should disappear/s)
    assert.match(text, /Test in Adventure.*Press L to pause Pickup.*Chest.*select the seven chests.*Press I.*Paused.*Enable.*all seven chests.*press Y/s)
    assert.match(text, /Leave simulation off in Creative Crossroads.*player saving disabled.*dedicated workshop world with player saving enabled/s)
  }
  assert.match(checklistResults('physical keyboard'), /B01 .*In Adventure.*L paused Pickup.*I opened the worn pack.*Next.*I and L.*in Creative/s)
})

test('current pack instructions use the same actions across shortcuts, swaps and the Field kit', () => {
  for (const text of [field, page('pack-tools')].map(plain))
    assert.match(text, /press I.*held pack.*worn pack.*L pauses or enables.*Press I, open Fittings, select the Tool Selector/s)
  for (const text of [field, page('field-kit')].map(plain))
    assert.match(text, /Press I for your active carried pack.*L still toggles the first socket.*press I and choose Field kit → Catch creature/s)
  for (const text of [field, page('fittings')].map(plain))
    assert.match(text, /empty socket selected in Fittings.*inventory or hotbar.*choose Back and click the occupied socket/s)
  const controls = plain(page('controls'))
  assert.match(controls, /Press I to open the selected pack.*L toggles the first socket.*press Y to choose a tool/s)
  assert.match(controls, /amount controls stay hidden until you select an entry/)
})

test('the scripted eight-chest checks stay distinct from the physical Windows session', () => {
  for (const text of authors.map(plain)) {
    assert.match(text, /Stowage_Open_Pack \(I\), Stowage_Toggle_Fitting \(L\) and Stowage_Select_Tool \(Y\)/)
    assert.match(text, /Keycode.*PlayerInputActionEvent\.Started.*PackShortcutTests.*UpdateInputActionConfigs.*keycode or scancode.*physical keyboard/s)
    assert.match(text, /BlockScreen\.HubInput.*owning world outside the write lock.*still being viewed.*Stowage\.ui/s)
    assert.match(text, /HubMenuTests.*simulated Creative player.*unacknowledged view.*Fittings.*Back.*pack held two and the hotbar six.*zero simulation steps/s)
    assert.match(text, /0\.0\.10-stowage\.3.*HubMenuTests.*unused controls.*page arrows.*amount controls.*Send.*Confirm/s)
    assert.match(text, /INSTALL A FITTING.*scripted player.*on L and Y.*on I.*reopened .*Fittings.*clicked the third hotbar slot.*Installing Pickup.*Pause.*removing Pickup restored the hint.*unused controls were hidden/s)
  }
  assert.match(checklistResults('non-ticking hub'), /C01 .*stale click moved none/s)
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

test('the two .3 walkthrough links accompany the hub checks and keep .2 restarts separate', () => {
  for (const text of [field, page('compatibility'), ...authors]) {
    const summary = plain(text)
    assert.match(summary, /0\.0\.10-stowage\.2.*seven-mod workshop at 1cb569335.*after restart.*powered Lattice run at de02f0827.*after restart/s)
    assert.match(summary, /0\.0\.10-stowage\.3.*cd6b7453a.*login and hub checks.*c3d9c8994.*isolated inventory checks.*packaged layout.*scripted player used I, L and Y.*separate solo workshop.*after restart.*Workshop in Creative.*login hashes/s)
    for (const build of ['cd6b7453a', 'c3d9c8994']) {
      const pin = new RegExp('/infinite-mods/blob/' + build + '[0-9a-f]{31}/mods/stowage/PLAYTEST\\.txt')
      assert.match(text, pin)
    }
  }
  assert.match(checklistResults('Clicking Pickup in the hotbar'), /C01 .*showed Pause.*empty socket hint/s)
})

test('hub, recipe and cartridge queries find the corresponding player and author pages', () => {
  for (const [id, queries] of [
    ['playtest', ['Creative Crossroads', 'Non-ticking hub', 'Missing slot backgrounds', '0.0.10-stowage.3', 'Player saving', 'Empty socket',
      'Workshop in Creative', 'Adventure shortcuts', 'Menu textures', 'Pickup sample', 'Login hashes']],
    ['pack-tools', ['I Open Pack', 'L Toggle Fitting', 'Y Select Tool', 'Rebind shortcuts']],
    ['recipes', ['196 guide views', 'Kinetic recipe guide']],
    ['partners', ['Competing orders']],
    ['stores', ['French search']],
    ['recovery', ['Lattice cartridge']],
    ['api', ['Cargo.withdrawalOnly', 'StowageRecipeBook']],
  ]) for (const q of queries) assert.equal(search(q)[0].href, '#guide/stowage-' + id, q)
})
