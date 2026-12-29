import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, byItem, guides, items, mods, recipes, search } from '../src/catalog.js'
import { about, article, directory, home } from '../src/pages.js'
import { materials, stowageChecks } from '../src/stowage.js'
import { stowageBench } from '../src/stowage-workshop.js'
import { esc } from '../src/ui.js'
import previewItems from '../data/stowage.json' with { type: 'json' }

const chapter = readFileSync('Stowage.md', 'utf8')
const notes = readFileSync('Stowage-API.md', 'utf8')

test('Stowage is a guide-only preview outside pack 0.0.10', () => {
  assert.deepEqual(Object.keys(mods).sort(), ['api', 'circuitry', 'glyph', 'kinetic', 'rootstock', 'signals'])
  assert.equal(items.length, 1711)
  assert.equal(recipes.length, 3981)
  assert.equal(guides.filter(g => g.mod !== 'stowage').length, 138)
  assert.doesNotMatch(home(), /#mod\/(stowage|lattice)/)
  for (const type of ['items', 'recipes'])
    assert.doesNotMatch(directory(type, new URLSearchParams()), /value="(stowage|lattice)"/)
  assert.match(about(), /0\.0\.10.*#mod\/glyph.*0\.9\.0.*#guide\/stowage.*unreleased.*Lattice/i)
  const index = directory('guides', new URLSearchParams({ mod: 'stowage' }))
  assert.match(index, /value="stowage" selected.*5 results.*Stowage · Unreleased/s)
  const readme = readFileSync('README.md', 'utf8')
  assert.match(readme, /1,711 illustrated player items, 3,981 recipes.*138 guides.*143/)
  for (const id of ['stowage', 'stowage-recipes', 'stowage-controls', 'stowage-compatibility', 'stowage-api']) {
    assert.ok(readme.includes('/#guide/' + id + ')'))
    assert.ok(index.includes('href="#guide/' + id + '"'))
    const page = article(byGuide.get(id))
    assert.match(page, /href="#guides\?mod=stowage">Stowage · Unreleased/)
    assert.doesNotMatch(page, /#(?:mod|item|recipe)\/(?:stowage|lattice)/i)
  }
})

test('search distinguishes the local trip, controls, recipes and proposed connections', () => {
  for (const [query, id] of [
    ['Stowage', 'stowage'], ['Return Tag', 'stowage'], ['stale preview', 'stowage'],
    ['Field Pack', 'stowage-controls'], ['Lock sample', 'stowage-controls'], ['Pickup', 'stowage-controls'],
    ['worn pack', 'stowage-controls'], ['Adamantite Pack', 'stowage-controls'], ['Refill', 'stowage-controls'],
    ['StowagePack', 'stowage-api'], ['ProtectedHigh', 'stowage-api'],
    ['Transfer one stack', 'stowage-controls'],
    ['Stowage Drawer recipe', 'stowage-recipes'], ['Stowage Workbench', 'stowage-recipes'],
    ['Travel Trunk', 'stowage-compatibility'], ['StockView', 'stowage-api'], ['PortableStorage', 'stowage-api'],
    ['storage bus', 'stowage-compatibility'], ['Lattice priority', 'stowage-compatibility'],
    ['Stowage diagnostic results', 'stowage-compatibility'],
    ['Stowage Stock Links', 'stowage-compatibility'], ['ItemPort.stockSources()', 'stowage-api'],
    ['storageKey', 'stowage-api'], ['stock catalogue', 'stowage-api'],
  ]) {
    const result = search(query)[0]
    assert.equal(result.href, '#guide/' + id, query)
    assert.match(result.sub, /Unreleased/)
  }
  for (const key of ['S01', 'F01', 'B01', 'B02', 'C01', 'U01', 'U02', 'N01', 'N03', 'N04', 'N06']) {
    assert.equal(search(key)[0].href, key === 'N06' ? '#guide/stowage' : '#guide/stowage-controls')
    assert.ok(notes.includes(key))
  }
})

test('all preview items are searchable and grouped by their Workbench recipe status', () => {
  const bench = article(byGuide.get('stowage-recipes'))
  const [crafts, other] = bench.split('<h2>No Workbench recipe</h2>')
  const count = previewItems.filter(item => item.inputs).length
  assert.equal(new Set(previewItems.map(item => item.id)).size, previewItems.length)
  assert.ok(bench.includes(`${previewItems.length} items and ${count} Workbench recipes`))
  assert.ok(about().includes(previewItems.length + ' unreleased Stowage items'))
  assert.ok(about().includes(count + ' Workbench recipes</a> are separate'))
  const totals = new Map()
  for (const { id, name, inputs, output, description, maxStack } of previewItems) {
    assert.equal(byItem.has(id), false, id)
    assert.equal(search(id)[0].href, '#guide/stowage-recipes')
    const section = inputs ? crafts : other
    assert.ok(section.includes(esc(name)) && section.includes(esc(description)), id)
    assert.ok(section.includes('./stowage/' + id + '.png'), id)
    assert.ok(Number.isSafeInteger(maxStack) && maxStack > 0, id)
    assert.equal(readFileSync('data/stowage/' + id + '.png').readUInt32BE(0), 0x89504e47, id)
    if (inputs) assert.ok(inputs.length && (output ?? 1) > 0, id)
    else assert.equal(output, undefined, id)
    for (const [part, quantity] of inputs ?? []) {
      assert.ok(Number.isSafeInteger(quantity) && quantity > 0, part)
      assert.equal(bench.includes('href="#item/' + part + '"'), byItem.has(part), part)
      totals.set(part, (totals.get(part) ?? 0) + quantity)
    }
  }
  const bill = crafts.split('<ul>')[0]
  assert.deepEqual([...bill.matchAll(/<span>(\d+)× /g)].map(match => Number(match[1])), [...totals.values()])
})

test('the illustrated first trip keeps its original materials and Iron Pack upgrade as more items arrive', () => {
  const blocks = ['Field_Chest', 'Drawer', 'Store_Controller']
  const keys = [...blocks, 'Field_Pack', 'Iron_Kit', 'Return_Tag', 'Pickup', 'Deposit', 'Restock', 'Iron_Pack']
  const firstTrip = keys.map(key => previewItems.find(item => item.id === 'Stowage_' + key))
  assert.ok(firstTrip.every(Boolean))
  assert.deepEqual(firstTrip.filter(item => !item.inputs).map(item => item.id), ['Stowage_Iron_Pack'])
  const totals = {}
  for (const { id, inputs, maxStack, output } of firstTrip) {
    // The workshop consumes one kit regardless of the source item's stack limit.
    if (!id.endsWith('_Kit')) assert.equal(maxStack, blocks.some(key => id === 'Stowage_' + key) ? 64 : 1, id)
    assert.equal(output ?? 1, 1)
    assert.ok(chapter.includes('data/stowage/' + id + '.png'))
    if (!inputs) continue
    const row = chapter.split('\n').find(line => line.includes(id + '.png'))
    for (const [part, count] of inputs) {
      assert.ok(byItem.has(part) && materials[part], part)
      assert.ok(row.toLowerCase().includes(count + ' ' + materials[part].toLowerCase()), id + ' ' + part)
      totals[part] = (totals[part] ?? 0) + count
    }
  }
  assert.deepEqual(totals, {
    Any_Wood_Planks: 18, Ingredient_Fibre: 11, Ingredient_Leather_Light: 8, Ingredient_Bar_Copper: 6, Ingredient_Bar_Iron: 9,
  })
  assert.match(stowageBench(firstTrip), /Workbench → Tinkering.*18× .*11× .*6× .*9× .*8× .*No Workbench recipe.*Stowage_Iron_Pack/s)
  assert.match(article(byGuide.get('stowage-recipes')), /In-place upgrade.*consumes the kit/s)
  const images = [...chapter.matchAll(/src="(data\/stowage\/\w+\.png)"/g)].map(match => match[1])
  for (const key of blocks) assert.ok(images.includes('data/stowage/' + key + '.png'))
  for (const file of images) assert.equal(readFileSync(file).readUInt32BE(0), 0x89504e47, file)
})

test('the first trip uses direct neighbours, split stacks and a single confirmed transfer', () => {
  const trip = article(byGuide.get('stowage'))
  assert.match(trip, /Drawer\.png.*Store_Controller\.png.*Field_Chest\.png/s)
  assert.doesNotMatch(trip, /stowage\.svg|access point|storage bus/i)
  for (const text of [trip, chapter]) {
    assert.match(text, /760 of 800.*48 copper ore.*25 \+ 23.*Protect.*Set list.*16.*Iron Kit.*Deposit.*Restock/s)
    assert.match(text, /Bind held Return Tag here.*Both.*40 in.*13 out.*Equipment or fitting/s)
    assert.match(text, /Confirm transfer.*second press.*Stock changed\. Preview again\..*Things changed\. No transfer made\..*Both/s)
    assert.match(text, /8 copper ore|eight copper ore|8 ore in the pack/)
  }
  const controls = article(byGuide.get('stowage-controls'))
  assert.match(controls, /Secondary.*27 slots.*54 slots.*Pickup.*newly added.*nine entries.*gold bar/s)
  assert.match(controls, /Store matching stacks.*32 normal stacks.*Lock sample.*six sides.*no inventory.*without a tag/s)
  assert.match(controls, /locked samples first.*existing matches.*Short supply/s)
  for (const text of [controls, chapter]) {
    assert.match(text, /upgrade kits and Return Tags.*packing list and automatic transfers/)
    assert.match(text, /Transfer one stack.*controller binding.*Deposit.*Restock.*Confirm transfer.*The offer changed\. Preview again\./s)
  }
  const author = article(byGuide.get('stowage-api'))
  assert.match(author, /0\.9\.0.*ItemLookup\.registerComponent.*previewInsertFrom.*storageKey.*FluidLookup\.identity/s)
  for (const text of [author, notes]) {
    assert.match(text, /StockView\.read.*member ID.*Proposed catalogue.*revision/s)
    assert.match(text, /PortableStorage.*Containers\.holdsItems.*Released API 0\.9\.0 checks native container capacity only/s)
  }
})

test('the six pack tiers, worn selection and hotbar refill agree across the walkthroughs', () => {
  const controls = article(byGuide.get('stowage-controls'))
  const tiers = [
    ['Field', '27', '1'], ['Copper', '45', '1'], ['Iron', '54', '2'],
    ['Gold', '81', '3'], ['Cobalt', '108', '5'], ['Adamantite', '120', '7'],
  ]
  const rows = controls.matchAll(/<th scope="row">(\w+)<\/th><td>(\d+)<\/td><td>(\d+)<\/td>/g)
  assert.deepEqual(Array.from(rows, row => row.slice(1)), tiers)
  const markdown = chapter.matchAll(/^\| (\w+) \| (\d+) \| (\d+) \|$/gm)
  assert.deepEqual(Array.from(markdown, row => row.slice(1)), tiers)
  for (const text of [controls, chapter]) {
    assert.match(text, /Secondary.*Chest.*armour slot.*zero damage resistance.*Utility Pack/s)
    assert.match(text, /Return Tag.*Primary.*held pack.*worn pack.*hotbar in slot order.*ordinary storage/s)
    assert.match(text, /Gold Kit.*skipping Copper and Iron.*higher tier.*fittings.*protected slots/s)
    assert.match(text, /Refill.*three torches on your hotbar.*16.*Refill matching hotbar stacks.*13 torches.*unprotected pack slots/s)
    assert.match(text, /each existing hotbar stack.*native stack limit.*Empty slots stay empty.*Restock/s)
  }
  for (const text of [article(byGuide.get('stowage-api')), notes]) {
    assert.match(text, /worn packs expose no block ports.*Stowage_Refill.*unprotected/s)
    assert.match(text, /StowagePack.*Version 1 Field and Iron.*version 2 on the next write.*ProtectedHigh.*1–64.*65–120/s)
  }
})

test('the default build, diagnostic worlds and outstanding validation are distinct on both surfaces', () => {
  const compatibility = article(byGuide.get('stowage-compatibility'))
  const author = article(byGuide.get('stowage-api'))
  const count = chapter.match(/\b[1-9]\d* isolated inventory checks\b/)?.[0]
  assert.ok(count, 'the chapter reports the isolated inventory result')
  for (const text of [chapter, compatibility, notes, author]) {
    assert.deepEqual(text.match(/\b\d+ isolated inventory checks\b/g), [count])
    assert.match(text, /default .*build.*isolated inventory checks.*0\.8\.3.*test items/is)
    assert.match(text, /pack slot edits.*protected slots.*metadata.*once across overlapping/s)
    assert.match(text, /every upgrade path.*slots 64, 65 and 120/s)
    assert.match(text, /Automatic transfers skip Iron Kits.*missing saved contents.*stays unavailable/s)
    assert.match(text, /diagnostic.*0\.8\.3.*0\.7\.7 assets/is)
    assert.match(text, /strict .*still fails even without mods.*matching assets/is)
    assert.match(text, /simulated inserts refused.*Glyph Field Case.*Circuitry Carry Case.*Kinetic Toolbox/is)
    assert.match(text, /simulated players used the menus.*Pickup collected.*ordinary storage.*confirmed .*Both.*refused.*stale .*Restock.*confirmation/s)
    assert.match(text, /Glyph Rover took one copper ore from the drawer.*Circuitry Item Pipe returned it/)
    assert.match(text, /both diagnostic setups.*restocked torches from a native chest.*refused access through its closed face/s)
    assert.match(text, /open face.*eight copper ore.*accepted only three.*same pack kept the other five/s)
    assert.match(text, /switched off the Rover before saving.*reload with the Rover active remains unverified.*items in transit/s)
    assert.match(text, /real clients, multiplayer, full pipe and Rover trials, crafting and Lattice/i)
  }
  for (const text of [notes, author]) {
    assert.match(text, /gradlew build.*StockView.*checkMods/s)
    assert.match(text, /missing saved contents.*newer save format stays unavailable/s)
    assert.match(text, /simulated claim denial hid the drawer from .*StockView.*blocked the old port/s)
  }
  for (const text of [chapter, compatibility]) {
    assert.match(text, /disposable void worlds.*real game items.*40 of 48 copper ore.*3 to 16 torches.*protected pickaxe/s)
    assert.match(text, /second press.*stale preview.*simulated claim denial moved nothing.*empty drawer.*locked sample/s)
    assert.match(text, /loaded 25 copper ore.*Pickup collected the next 23.*took 13 torches.*inconsistent stock count/s)
  }
  const pages = guides.filter(g => g.mod === 'stowage').map(article)
  for (const text of [...pages, chapter, notes, readFileSync('README.md', 'utf8')])
    assert.doesNotMatch(text, /--ignore-broken-mods/)
})

test('the diagnostic item transfers link to the five released items and cover retrieval after restart', () => {
  const html = article(byGuide.get('stowage-compatibility'))
  for (const text of [chapter, html]) {
    assert.match(text, /all seven development mods.*controller accepted.*survived the restart.*Field Chest exactly once/is)
  }
  for (const id of ['Kinetic_Cogwheel', 'Circuitry_Core_Silicon', 'Signals_Lever', 'Rootstock_Imperium_Ingot', 'Glyph_Paper']) {
    const label = id.replaceAll('_', ' ')
    assert.ok(byItem.has(id) && chapter.includes(label), id)
    assert.ok(html.includes(`href="#item/${id}">${label}</a>`), id)
  }
})

test('Kinetic counts overlapping live sources once and the diagnostic leaves I04 open', () => {
  const author = article(byGuide.get('stowage-api'))
  for (const text of [notes, author]) {
    assert.match(text, /development API adds .*ItemPort\.stockSources\(\).*default returns the port itself/s)
    assert.match(text, /live withdrawal view per backing store.*face, permissions, filters and lifetime checks/s)
    assert.match(text, /returned views.*storageBase.*Omit the parent total.*selected view.*next operation/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-compatibility')), notes, author]) {
    assert.match(text, /Kinetic Stock Links.*0\.8\.3 diagnostic world.*controller.*drawer directly/is)
    assert.match(text, /7 copper ore in the drawer and 4 in the chest as 11.*all-or-nothing order for 12 moved nothing/s)
    assert.match(text, /order for 11 emptied both stores once.*I04 remains open.*Lattice remains unverified/s)
  }
})

test('all integration checks stay open until the full versioned trials', () => {
  const rows = stowageChecks.flatMap(table => table.rows)
  const expected = [
    ...Array.from({ length: 10 }, (_, i) => 'I' + String(i + 1).padStart(2, '0')),
    ...Array.from({ length: 8 }, (_, i) => 'A0' + (i + 1)),
  ]
  assert.deepEqual(rows.map(([name]) => name.slice(0, 3)), expected)
  const html = article(byGuide.get('stowage-compatibility'))
  assert.match(html, /stowage\.svg.*Future proposals only.*Glyph_Field_Case.*Circuitry_Carry_Case/s)
  assert.match(html, /worn and carried packs.*placed packs.*access points.*wider networks.*Proposed network/s)
  for (const [name, target, versions, status] of rows) {
    assert.ok(target && html.includes(name))
    assert.equal(versions, 'None', name)
    assert.equal(status, 'Planned', name)
    assert.equal(search(name.slice(0, 3))[0].href, '#guide/stowage-compatibility')
  }
  assert.equal(html.match(/<td>None<\/td><td>Planned<\/td>/g).length, 18)
  assert.match(html, /Test double only.*Verified.*real pairing/s)
  const checks = [...chapter.matchAll(/^\| ([IA]\d\d) \|[^|]+\|[^|]+\| (.+?) \| (.+?) \|$/gm)]
  assert.deepEqual(checks.map(match => match.slice(1)), rows.map(([name, , versions, status]) => [name.slice(0, 3), versions, status]))
  assert.match(chapter, /\(Stowage-API\.md\).*\(src\/stowage\.svg\).*18 checks/s)
  assert.match(notes, /0\.9\.0.*Proposed catalogue extension/s)
})
