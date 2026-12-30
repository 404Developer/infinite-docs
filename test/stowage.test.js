import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, byItem, guides, items, mods, recipes, search } from '../src/catalog.js'
import { about, article, directory, home } from '../src/pages.js'
import { materials, stowageChecks, stowageCounts, stowageGlyphExamples, stowageSignalExample, stowageItems as previewItems, workshopTables } from '../src/stowage.js'
import { pathsFor, recipeSummary } from '../src/stowage-paths.js'
import { stowageBench, stowageBills } from '../src/stowage-workshop.js'
import { esc, guideItemIds } from '../src/ui.js'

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
  assert.match(index, /value="stowage" selected.*40 results.*Stowage · Unreleased/s)
  const readme = readFileSync('README.md', 'utf8')
  assert.match(readme, /1,711 illustrated player items, 3,981 recipes.*138 guides.*178/)
  for (const { id } of guides.filter(g => g.mod === 'stowage')) {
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
    ['Pack canvas', 'stowage-pack-tools'], ['Stowage_Open_Pack', 'stowage-pack-tools'], ['Tool Selector', 'stowage-pack-tools'],
    ['Dropped pack', 'stowage-protection'], ['B04', 'stowage-protection'], ['U02', 'stowage-protection'],
    ['Cargo slot 3', 'stowage-pump-test'], ['Charge two drills', 'stowage-pump-test'], ['Service slot', 'stowage-pump-test'],
    ['Channels.bson.receipt', 'stowage-shared'], ['Version 1 bank', 'stowage-shared'], ['Shared storage recovery', 'stowage-shared'],
    ['ChannelFiles', 'stowage-api'], ['ChannelFaultChecks', 'stowage-api'], ['ChannelPackPort', 'stowage-api'],
    ['Trial_Casket', 'stowage-interop'], ['107 pearls', 'stowage-interop'], ['PartnerPearls', 'stowage-interop'],
    ['76e94cec9', 'stowage-compatibility'], ['3d0541d00', 'stowage-compatibility'],
    ['Channels.bson.session', 'stowage-shared'], ['Needs backup recovery', 'stowage-shared'], ['Live unlink', 'stowage-compatibility'],
    ['256 drawers', 'stowage-network'], ['Loot survey', 'stowage-field-kit'], ['registerPortable', 'stowage-api'], ['TrialPocket', 'stowage-api'],
    ['Charge a drill', 'stowage-pack-tools'], ['Pack charging', 'stowage-pack-tools'],
    ['Manual tool swap', 'stowage-pack-tools'], ['Advanced Reservoir', 'stowage-pack-tools'], ['Energy Cell', 'stowage-pack-tools'],
    ['Field kit menu', 'stowage-field-kit'], ['Bedroll', 'stowage-field-kit'], ['Creature Carrier', 'stowage-field-kit'],
    ['Save list + guards', 'stowage-field-kit'], ['Apply template', 'stowage-field-kit'], ['stowage.wilds.recover', 'stowage-field-kit'],
    ['Stack x1.5', 'stowage-stacks'], ['Stack Divider 8', 'stowage-stacks'], ['Extreme Stack', 'stowage-stacks'],
    ['StowageCamp', 'stowage-api'], ['StowageWilds', 'stowage-api'], ['StowagePlans', 'stowage-api'],
    ['StackSpace', 'stowage-api'], ['insertStock', 'stowage-api'], ['extractStock', 'stowage-api'],
    ['Iron Fern Pack', 'stowage-recipes'], ['Dyed packs', 'stowage-recipes'], ['Energy Cell recipe', 'stowage-recipes'],
    ['Linking Tool', 'stowage-network'], ['Wall Link', 'stowage-network'], ['Store Access', 'stowage-network'],
    ['Link region', 'stowage-network'], ['Store IO', 'stowage-network'], ['Stow matches', 'stowage-network'],
    ['Echo Drawer', 'stowage-shared'], ['Link Key', 'stowage-shared'], ['Channels.bson', 'stowage-shared'],
    ['F05', 'stowage-shared'], ['N05', 'stowage-shared'], ['U06', 'stowage-automation'], ['U10', 'stowage-automation'],
    ['Advanced Hopper', 'stowage-automation'], ['Transfer settings', 'stowage-automation'], ['Pump fitting', 'stowage-automation'],
    ['B07', 'stowage-trades'], ['Portable Anvil', 'stowage-trades'], ['Portable Smithy', 'stowage-trades'],
    ['U07', 'stowage-processing'], ['Crafting Grid', 'stowage-processing'], ['Stonecutter', 'stowage-processing'],
    ['Pack missing', 'stowage-processing'], ['Keep grid', 'stowage-processing'], ['Add to list', 'stowage-processing'],
    ['Ore silver', 'stowage-heat'], ['Automatic Blast Furnace', 'stowage-heat'], ['Confirm repeat', 'stowage-heat'],
    ['U11', 'stowage-supply'], ['Operator-issued', 'stowage-supply'], ['Return seed to cargo', 'stowage-supply'],
    ['stowage.supply.survival', 'stowage-supply'], ['stowage.supply.creative', 'stowage-supply'],
    ['ItemPort.stockStamp()', 'stowage-api'], ['Processing.elapsed', 'stowage-api'], ['SupplySeed', 'stowage-api'],
    ['U03', 'stowage-services'], ['Advanced Feeding', 'stowage-services'], ['Consumables', 'stowage-services'],
    ['Poison myself', 'stowage-services'], ['Enable auto', 'stowage-services'], ['Stop other host', 'stowage-services'],
    ['Drawer pull', 'stowage-fronts'], ['Crouch and Use', 'stowage-fronts'], ['No figures', 'stowage-fronts'],
    ['Large grizzly', 'stowage-field-kit'], ['Natural stashes', 'stowage-field-kit'], ['1798597129259', 'stowage-field-kit'],
    ['FrontPanels', 'stowage-api'], ['stowageSurvey', 'stowage-api'], ['stowageCarriers', 'stowage-api'],
    ['Lattice relay', 'stowage-partners'], ['66bf52adf', 'stowage-partners'], ['bc76bc0c5', 'stowage-compatibility'],
    ['Stowage co-op', 'stowage-coop'], ['11 torches', 'stowage-coop'], ['Only cell 2', 'stowage-flow'],
    ['Pocket badges', 'stowage-pump-test'], ['PackGauges', 'stowage-api'], ['Signals Command Relay', 'stowage-partners'],
    ['Mixed liquids', 'stowage-flow'], ['Pause ports', 'stowage-liquids'], ['Resume ports', 'stowage-liquids'],
    ['64 previews', 'stowage-network'], ['Shared harvest', 'stowage-harvest'], ['stowageRoutes', 'stowage-api'],
    ['stowageLatticeInterop', 'stowage-api'], ['FluidContainers.register', 'stowage-api'], ['Lattice brine', 'stowage-compatibility'],
    ['Metered lens', 'stowage-interop'], ['PartnerChargeTests', 'stowage-interop'], ['Rechargeable.register', 'stowage-api'],
    ['Liquid XP', 'stowage-liquid-xp'], ['Balance XP with tank', 'stowage-liquid-xp'], ['ServiceDose', 'stowage-api'],
    ['Trial Lens', 'stowage-processing'], ['343 pearls', 'stowage-interop'], ['Interrupted save', 'stowage-shared'],
    ['U10 experience', 'stowage-experience'], ['Experience Pump', 'stowage-experience'], ['Balance to level', 'stowage-experience'],
    ['U08', 'stowage-reels'], ['Advanced Reel Player', 'stowage-reels'], ['Field Reel Rain', 'stowage-reels'],
    ['Rain on Canvas', 'stowage-reels'], ['Hearth Embers', 'stowage-reels'], ['Pebble Shore', 'stowage-reels'],
    ['Feeding recipe', 'stowage-recipes'], ['ExperienceProvider', 'stowage-api'], ['ReelMedia.register', 'stowage-api'],
    ['U04', 'stowage-intake'], ['U05', 'stowage-intake'], ['Review rule', 'stowage-intake'], ['Confirm deletion', 'stowage-intake'],
    ['Advanced Disposal', 'stowage-intake'], ['Compactor', 'stowage-intake'], ['Unpack one', 'stowage-intake'],
    ['Fibre Bale', 'stowage-intake'], ['Pressed Felt', 'stowage-intake'], ['Compactor recipe', 'stowage-recipes'],
    ['Compression', 'stowage-compression'], ['U06 Compression', 'stowage-compression'], ['Linked slots', 'stowage-compression'],
    ['Compression recipe', 'stowage-recipes'], ['Compression records', 'stowage-api'], ['Compression recipe ID', 'stowage-api'],
    ['Lattice counted stock', 'stowage-compatibility'], ['Lattice equal priority', 'stowage-compatibility'],
    ['Lattice Interface', 'stowage-compatibility'], ['Lattice Export Bus', 'stowage-compatibility'],
    ['Disposal.admit', 'stowage-api'], ['Compactor.after', 'stowage-api'], ['Stowage:Fibre', 'stowage-api'],
    ['MachineFeed', 'stowage-api'], ['StowageSeat', 'stowage-api'], ['Lattice autocrafting', 'stowage-compatibility'],
    ['Rechargeable.find', 'stowage-api'], ['FluidStore.gated', 'stowage-api'], ['stowage.network.recover', 'stowage-api'],
    ['StowagePack', 'stowage-api'], ['ProtectedHigh', 'stowage-api'],
    ['Transfer one stack', 'stowage-controls'],
    ['Stowage Drawer recipe', 'stowage-recipes'], ['Stowage Workbench', 'stowage-recipes'],
    ['Travel Trunk', 'stowage-stores'], ['Join chest', 'stowage-stores'], ['Packing Tape', 'stowage-stores'],
    ['Iron Limited Barrel 3', 'stowage-stores'], ['placed pack', 'stowage-controls'], ['Gold Kit', 'stowage-recipes'],
    ['Field Kit', 'stowage-stores'], ['Confirm conversion', 'stowage-stores'], ['native chest', 'stowage-stores'],
    ['Store Card', 'stowage-settings'], ['Use defaults', 'stowage-settings'], ['Remember search', 'stowage-settings'],
    ['Replace oldest', 'stowage-settings'], ['@stowage #tools kit', 'stowage-stores'], ['Sort by Tag', 'stowage-stores'],
    ['Finishing Bench', 'stowage-finishes'], ['Finishing Brush', 'stowage-finishes'], ['Mix dyes', 'stowage-finishes'],
    ['C02', 'stowage-settings'], ['S07', 'stowage-finishes'], ['StowageFinish', 'stowage-api'],
    ['StowagePreset', 'stowage-api'], ['StowagePreferences', 'stowage-api'], ['StowageConvert', 'stowage-api'],
    ['Delivery bench', 'stowage-partners'], ['Stock cable', 'stowage-partners'], ['Stowage Comparator', 'stowage-partners'],
    ['Three seeds', 'stowage-harvest'], ['Harvest return', 'stowage-harvest'], ['Lattice crops', 'stowage-harvest'],
    ['Missing provider', 'stowage-recovery'], ['Portable cases', 'stowage-recovery'], ['Stowage recovery', 'stowage-recovery'],
    ['Trial Bench', 'stowage-interop'], ['Trial:Brine', 'stowage-interop'], ['725 mB', 'stowage-interop'],
    ['stowageMigration', 'stowage-interop'], ['stowageInterop', 'stowage-interop'], ['Trial_Bag', 'stowage-interop'],
    ['FittingProviders.register', 'stowage-api'], ['MachinePermissions.register', 'stowage-api'], ['stowageBaseline', 'stowage-api'],
    ['Column Case', 'stowage-columns'], ['Pack drawer', 'stowage-columns'], ['Pack column', 'stowage-columns'],
    ['F03', 'stowage-finishes'], ['Barrel inlay', 'stowage-finishes'], ['Timber frames', 'stowage-finishes'],
    ['Prune missing links', 'stowage-network'], ['Clear orphan', 'stowage-network'], ['stowage.network.inspect', 'stowage-network'],
    ['getStockCount', 'stowage-glyph'], ['inventory#list', 'stowage-glyph'], ['Glyph stock alarm', 'stowage-glyph'],
    ['LOW 9', 'stowage-glyph'], ['stowageGlyphRestricted', 'stowage-glyph'], ['Peripherals.registerInventory', 'stowage-api'],
    ['FinishPresets.register', 'stowage-api'], ['StowageColumn', 'stowage-api'],
    ['Fluid Drawer', 'stowage-liquids'], ['Cistern', 'stowage-liquids'], ['Lock type', 'stowage-liquids'],
    ['FluidLookup.findAll', 'stowage-api'], ['StockView', 'stowage-api'], ['PortableStorage', 'stowage-api'],
    ['storage bus', 'stowage-compatibility'], ['Lattice priority', 'stowage-compatibility'],
    ['Stowage diagnostic results', 'stowage-compatibility'],
    ['Slots + moves', 'stowage-stores'], ['Skip in sort', 'stowage-stores'], ['Turn display', 'stowage-stores'],
    ['Fittings', 'stowage-fittings'], ['Advanced Pickup', 'stowage-fittings'], ['Input Filter', 'stowage-fittings'],
    ['Outer pack', 'stowage-fittings'], ['Nesting', 'stowage-fittings'], ['Nesting recipe', 'stowage-recipes'],
    ['Compacting Drawer 3', 'stowage-drawers'], ['Armoury', 'stowage-drawers'], ['Drawer Provider', 'stowage-drawers'],
    ['StowageFitting', 'stowage-api'], ['Compaction.register', 'stowage-api'], ['stockInputs', 'stowage-api'],
    ['checkMods', 'stowage-compatibility'], ['Lattice two-bus test', 'stowage-compatibility'],
    ['Lattice four-bus test', 'stowage-compatibility'], ['Lattice crafting CPU', 'stowage-compatibility'],
    ['Stowage Stock Links', 'stowage-compatibility'], ['ItemPort.stockSources()', 'stowage-api'],
    ['storageKey', 'stowage-api'], ['stock catalogue', 'stowage-api'],
  ]) {
    const result = search(query)[0]
    assert.equal(result.href, '#guide/' + id, query)
    assert.match(result.sub, /Unreleased/)
  }
  for (const key of ['S01', 'F01', 'B01', 'B02', 'N06']) {
    assert.equal(search(key)[0].href, key === 'N06' ? '#guide/stowage' : '#guide/stowage-controls')
    assert.ok(notes.includes(key))
  }
  for (const key of ['B08', 'B09', 'B10', 'U09']) {
    assert.equal(search(key)[0].href, key === 'U09' ? '#guide/stowage-stacks' : '#guide/stowage-field-kit')
    assert.ok(notes.includes(key))
  }
  for (const key of ['C03', 'N01', 'N02', 'N03', 'N04', 'B05', 'B06']) {
    assert.equal(search(key)[0].href, key.startsWith('B') ? '#guide/stowage-pack-tools' : '#guide/stowage-network')
    assert.ok(notes.includes(key), key)
  }
  for (const key of ['B03', 'U01', 'F04', 'F06', 'F07', 'F08']) {
    assert.equal(search(key)[0].href, key.startsWith('F') ? '#guide/stowage-drawers' : '#guide/stowage-fittings')
    assert.ok(notes.includes(key))
  }
  for (const key of ['S02', 'S03', 'S04', 'S05', 'S06', 'F02', 'C01']) {
    assert.equal(search(key)[0].href, ['S05', 'F02'].includes(key) ? '#guide/stowage-liquids' : '#guide/stowage-stores')
    assert.ok(notes.includes(key))
  }
})

test('all preview items are searchable and the workshop bill counts unambiguous recipes once', () => {
  const bench = article(byGuide.get('stowage-recipes'))
  const [crafts, other] = bench.split(/<h2>No (?:Workbench|primary) recipe<\/h2>/)
  const count = previewItems.flatMap(pathsFor).length
  const summary = recipeSummary(previewItems)
  assert.equal(new Set(previewItems.map(item => item.id)).size, previewItems.length)
  assert.ok(bench.includes(`${previewItems.length} items and ${summary}`))
  assert.ok(chapter.includes(`${previewItems.length} items and ${summary}`))
  assert.ok(readFileSync('README.md', 'utf8').includes(`${previewItems.length} unreleased items and ${count} recipes`))
  assert.ok(about().includes(previewItems.length + ' unreleased Stowage items'))
  assert.ok(about().includes(summary + '</a> are separate'))
  const totals = new Map()
  for (const item of previewItems) {
    const { id, name, description, maxStack } = item
    const paths = pathsFor(item)
    assert.equal(byItem.has(id), false, id)
    assert.equal(search(id)[0].href, '#guide/stowage-recipes')
    const section = paths.length ? crafts : other
    assert.ok(section.includes(esc(name)) && section.includes(esc(description)), id)
    assert.ok(section.includes('./stowage/' + id + '.png'), id)
    assert.ok(Number.isSafeInteger(maxStack) && maxStack > 0, id)
    assert.equal(readFileSync('data/stowage/' + id + '.png').readUInt32BE(0), 0x89504e47, id)
    if (!paths.length) assert.equal(item.output, undefined, id)
    for (const path of paths) {
      assert.ok(path.inputs.length && path.stations.length && path.output > 0, id)
      for (const [part, quantity] of [...path.inputs, ...(path.also ?? [])]) {
        assert.ok(Number.isSafeInteger(quantity) && quantity > 0, part)
        assert.equal(bench.includes('href="#item/' + part + '"'), byItem.has(part), part)
      }
    }
    if (paths.length === 1)
      for (const [part, quantity] of paths[0].inputs) totals.set(part, (totals.get(part) ?? 0) + quantity)
  }
  const bill = crafts.split('<ul>')[0]
  assert.deepEqual([...bill.matchAll(/<span>(\d+)× /g)].map(match => Number(match[1])), [...totals.values()])
})

test('workshop filters recompute the bill, including finished kits and upgrade-only packs', () => {
  const iron = stowageBills(previewItems, 'Iron Chest', 'StowageCabinet')
  assert.match(iron, /Showing 1 of .*8× .*2× .*1× Iron Kit.*Stowage_Iron_Chest/s)
  assert.doesNotMatch(iron, /Light Leather|Iron Bar|#item\/Stowage_/)
  const packs = stowageBills(previewItems, '', 'StowagePlacedPack')
  assert.match(packs, /Showing 6 of .*Stowage_Field_Pack.*No (?:Workbench|primary) recipe/s)
  assert.equal(packs.match(/Upgrade · In Move/g).length, 5)
  assert.doesNotMatch(packs, /Acquisition unconfirmed/)
  assert.equal(packs.match(/<li>/g).length, 6)
  const skip = stowageBills(previewItems, 'Stowage_Adamantite_Pack')
  assert.match(skip, /No (?:Workbench|primary) recipe.*Stowage_Adamantite_Pack.*Upgrade.*Adamantite Kit/s)
  assert.doesNotMatch(skip, /Direct ingredients/)
  assert.match(stowageBills(previewItems, 'stowage_drawer'), /Showing 1 of .*Stowage_Drawer/s)
  assert.match(stowageBills(previewItems, 'Iron Kit', 'StowageCistern'), /Showing 1 of .*Stowage_Iron_Cistern/s)
  assert.match(stowageBills(previewItems, 'Reinforced Tape'), /4× Reinforced Tape/)
  assert.match(stowageBills(previewItems, 'trunk', 'StowageCistern'), /No matches/)
})

test('each illustrated tier and compartment matches the imported capacity and recipe path', () => {
  const rows = new Map(previewItems.map(item => [item.id.slice('Stowage_'.length), item]))
  const stores = workshopTables['stowage-stores'].rows
  const liquids = workshopTables['stowage-liquids'].rows
  const packs = workshopTables['stowage-controls'].rows
  const blocks = previewItems.filter(item => ['StowageCabinet', 'StowageCistern'].includes(item.component))
  assert.equal(blocks.length, 66)
  assert.equal(blocks.filter(item => item.component === 'StowageCistern').length, 9)
  for (const [i, [tier, slots, limits]] of stores.entries()) {
    const fronts = limits.split(' / ')
    assert.ok(chapter.includes('| ' + [tier, slots, ...fronts].join(' | ') + ' |'))
    const [name, volume] = liquids[i]
    assert.equal(name, tier)
    assert.ok(chapter.includes('| ' + tier + ' | ' + volume + ' |'))
    const pack = rows.get(tier + '_Pack')
    assert.equal(pack.component, 'StowagePlacedPack')
    assert.equal(!!pack.inputs, tier === 'Field')
    assert.ok(pack.description.startsWith(packs[i][1] + ' slots and ' + packs[i][2] + ' socket'))
    const parts = [
      ['Chest', slots + ' slots'], ['Barrel', slots + ' slots'], ['Travel_Trunk', slots + ' slots'],
      ...fronts.map((count, n) => ['Limited_Barrel_' + (n + 1), count + ' stacks per compartment']),
      ['Cistern', volume + ' mB'],
    ]
    for (const [suffix, capacity] of parts) {
      const item = rows.get(tier + '_' + suffix)
      assert.equal(item.component, suffix === 'Cistern' ? 'StowageCistern' : 'StowageCabinet')
      assert.ok(item.description.startsWith(capacity), item.id)
      if (i) assert.deepEqual(item.inputs, [...rows.get('Field_' + suffix).inputs, ['Stowage_' + tier + '_Kit', 1]])
    }
  }
  for (const [i, count] of [32, 16, 10, 8].entries()) {
    const suffix = i ? '_' + (i + 1) : ''
    assert.ok(rows.get('Drawer' + suffix).description.startsWith(count + ' stacks per front'))
    if (i !== 2) assert.ok(rows.get('Fluid_Drawer' + suffix).description.startsWith(count + ',000 mB per reservoir'))
  }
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
    assert.match(text, /Confirm transfer.*second press.*Stock changed\. Preview again\..*Things changed\. No transfer made\. Review the refreshed preview\..*Both.*before confirming again/s)
    assert.match(text, /8 copper ore|eight copper ore|8 ore in the pack/)
  }
  const controls = article(byGuide.get('stowage-controls'))
  assert.match(controls, /Secondary.*27 slots.*54 slots.*Pickup.*newly added.*nine entries.*gold bar/s)
  assert.match(controls, /Store matching stacks.*32 normal stacks.*Lock sample.*six sides.*no inventory.*without a tag/s)
  assert.match(controls, /locked or remembered samples first.*existing matches.*Short supply/s)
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
  const [packTable] = chapter.match(/\| Pack \| Slots \| Sockets \|(?:\r?\n\|[^\n]+)+/)
  const markdown = packTable.matchAll(/^\| (\w+) \| (\d+) \| (\d+) \|\r?$/gm)
  assert.deepEqual(Array.from(markdown, row => row.slice(1)), tiers)
  for (const text of [controls, chapter]) {
    assert.match(text, /Secondary.*Chest.*armour slot.*zero damage resistance.*Utility Pack/s)
    assert.match(text, /Return Tag.*Primary.*held pack.*worn pack.*hotbar in slot order.*ordinary storage/s)
    assert.match(text, /Primary.*place it.*Use.*ordinary supplies in unprotected slots.*Lift pack into inventory.*one pack with its contents/s)
    assert.match(text, /Gold Kit.*skipping Copper and Iron.*higher tier.*fittings.*protected slots/s)
    assert.match(text, /Refill.*three torches on your hotbar.*16.*Refill matching hotbar stacks.*13 torches.*unprotected pack slots/s)
    assert.match(text, /each existing hotbar stack in slot order.*native stack limit.*Empty slots stay empty.*Restock/s)
  }
  for (const text of [article(byGuide.get('stowage-api')), notes]) {
    assert.match(text, /worn packs expose no block ports.*Stowage_Refill.*unprotected/s)
    assert.match(text, /StowagePack.*Version 1 Field and Iron.*version 2 on the next write.*ProtectedHigh.*1–64.*65–120/s)
  }
})

test('each tier has six dyed pack shells without additional recipes', () => {
  const shells = previewItems.filter(item => item.canvas)
  const colours = { Red: 'Madder', Yellow: 'Saffron', Blue: 'Indigo', Orange: 'Amber', Green: 'Fern', Violet: 'Heather' }
  assert.equal(shells.length, 36)
  const dyed = stowageBills(previewItems, '', 'canvas')
  assert.match(dyed, /Showing 36 of .*No Workbench recipe/s)
  assert.doesNotMatch(dyed, /Direct ingredients|Acquisition unconfirmed|Upgrade ·/)
  for (const [tier, slots, sockets] of workshopTables['stowage-controls'].rows) {
    for (const [colour, dye] of Object.entries(colours)) {
      const id = 'Stowage_' + tier + '_' + colour + '_Pack'
      const item = shells.find(row => row.id === id)
      assert.deepEqual(item.canvas, { base: 'Stowage_' + tier + '_Pack', colour })
      assert.equal(item.name, tier + ' ' + dye + ' Pack')
      assert.equal(item.component, 'StowagePlacedPack')
      assert.ok(item.description.startsWith(slots + ' slots and ' + sockets + ' socket'))
      assert.deepEqual(pathsFor(item), [])
      assert.equal(readFileSync('data/stowage/' + id.slice(8) + '.png').readUInt32BE(0), 0x89504e47)
    }
    assert.ok(dyed.includes('Dyed pack · Carry the ' + tier + ' Pack and choose Fittings → Canvas'))
  }
  const match = stowageBills(previewItems, 'Iron Fern Pack', 'canvas')
  assert.match(match, /Showing 1 of .*Stowage_Iron_Green_Pack.*Fittings → Canvas.*press Dye/s)
})

test('pack walkthroughs explain shortcuts, dyes, tool swaps and the cost of both units', () => {
  const equipment = article(byGuide.get('stowage-pack-tools'))
  assert.match(equipment, /Iron Amber Pack.*Iron Fern Pack.*Iron Heather Pack/s)
  for (const text of [chapter.split('### Open and equip a pack')[1].split('### Keep supplies')[0], equipment]) {
    assert.match(text, /press .*\bI\b.*held pack.*worn pack.*hotbar.*ordinary storage.*\bL\b.*first socket.*game controls/s)
    assert.match(text, /first three stacks.*Fittings → Canvas.*Dye.*Madder.*Saffron.*Indigo.*Amber.*Fern.*Heather.*Wash.*one Plant Fibre/s)
    assert.match(text, /Tool Selector.*Y.*gathering tool.*weapon.*right-click a tool.*Broken tools.*protected slots.*Output Filter.*Input Filter/s)
    assert.match(text, /last nine cargo slots.*protection.*36 usable slots.*before pausing or removing/s)
    assert.match(text, /bucket or canister.*Cargo slot 1.*Automatic.*Input.*Output.*Only a placed pack.*1,500 E.*Circuitry Electric Drill.*512 E.*988 E.*low-charge model/s)
    for (const value of ['8,000 mB', '32,000 mB', '100,000 E', '500,000 E', '1,024 E per transfer', '4,096 E per transfer'])
      assert.ok(text.includes(value), value)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /PackCanvas.*Stowage_Open_Pack.*Stowage_Toggle_Fitting.*Stowage_Select_Tool/s)
    assert.match(text, /PackUnit.*mounting UUID.*nine slots.*FluidLookup.*EnergyLookup.*Rechargeable\.find.*unchanged capacity.*exact increase/s)
    assert.match(text, /charge bands.*Circuitry_Electric_Drill.*Circuitry_Electric_Drill_Low/s)
  }
})

test('linked walls keep the same stock behind directional entrances and recheck the route', () => {
  const wall = article(byGuide.get('stowage-network'))
  for (const text of [chapter.split('### Link a storage wall')[1].split('### One stack')[0], wall]) {
    assert.match(text, /Store_Controller\.png.*Store_Connector\.png.*Wall_Link\.png/s)
    assert.match(text, /Select controller.*Discover connected.*one empty block.*Inspect.*eight seconds.*Use adjacent only/s)
    assert.match(text, /Wall Link.*15 blocks.*Fluid Drawer.*Fit range.*eight-block.*32 blocks.*Recover range/s)
    assert.match(text, /First corner.*Link region.*press again.*4,096 loaded blocks.*256 direct links/s)
    assert.match(text, /Store Input.*deliveries.*Store Output.*collection.*Store IO.*both.*Fluid Drawers.*cistern columns.*cannot widen/s)
    assert.match(text, /Store Access.*Bind held Return Tag here.*bound Return Tag.*within six blocks of the same entrance.*Stow held.*Stow matches.*Unlink region.*Allow discovery/s)
    assert.doesNotMatch(text, /Stowage access points and wider networks remain planned|Store Controller handles items/)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /Wall\.open.*placement UUIDs.*StowageHome.*discovery through an entrance.*stowage\.network\.recover/s)
    assert.match(text, /FluidLookup\.findAll.*Fluid Drawer.*FluidStore\.gated.*same fluid identity once/s)
    assert.match(text, /6ce1b3863.*Routes\.present.*cached path.*block identities, claims, connector gaps and face restrictions/s)
  }
})

test('store, fluid and author walkthroughs describe the same controls and port boundaries', () => {
  const stores = article(byGuide.get('stowage-stores'))
  const liquids = article(byGuide.get('stowage-liquids'))
  for (const text of [stores, chapter]) {
    assert.match(text, /Join chest.*joining boards.*brass studs.*Other half.*Split pair.*own stock/s)
    assert.match(text, /Turn.*oiled oak or smoked cedar.*Inset.*brass bung.*Flat.*boards/s)
    assert.match(text, /Clear search.*Sort by.*Count.*entire tray/s)
    assert.match(text, /Hide icon.*Show icon.*Stow like.*ordinary storage/s)
    assert.match(text, /Both ways.*Output only.*Input only.*Closed/s)
    assert.match(text, /Apply held kit.*two identical higher kits.*Pack up.*four seals.*27 occupied stacks/s)
    assert.match(text, /Travel Trunk.*Primary.*no tape/s)
  }
  for (const text of [liquids, chapter]) {
    assert.match(text, /same tier.*Pour into tank.*Fill held container.*bottom.*top.*10,000 mB.*2,000 mB.*1,000 mB/s)
    assert.match(text, /32,000 mB.*16,000 mB.*8,000 mB.*Select.*Lock type.*Unlock type/s)
    assert.match(text, /Probe.*signal reading.*count a column only once/s)
  }
  assert.match(liquids, /1 on south, up or down, 2 on east, 3 on north and 4 on west.*north wraps to 1 and west to 2/s)
  assert.match(chapter, /South, up or down \| 1 \| 1 \| 1.*East \| 1 \| 2 \| 2.*North \| 1 \| 1 \| 3.*West \| 1 \| 2 \| 4/s)
  for (const text of [article(byGuide.get('stowage-api')), notes]) {
    assert.match(text, /StockView\.read.*output-enabled Cabinet.*excludes placed packs and fluids/s)
    assert.match(text, /FluidLookup\.find.*east at 2.*north at 3.*west at 4.*FluidLookup\.findAll.*permitted channels/s)
    assert.match(text, /FluidLookup\.identity.*by reference.*original ports.*StowageLiquid/s)
  }
})

test('shared trays distinguish Link Keys, Echo frequencies, permissions and backups', () => {
  const shared = article(byGuide.get('stowage-shared'))
  for (const text of [chapter.split('### Share one inventory')[1].split('### One stack')[0], shared]) {
    assert.match(text, /Stowage_Link_Key\.png.*Echo_Drawer\.png.*Stowage_Linking_Tool\.png/s)
    assert.match(text, /empty chests.*sample locks.*slot plans.*tier and colour.*protected slots/s)
    assert.match(text, /Link Key.*Secondary.*New primary.*Copy code.*Join.*no capacity/s)
    assert.match(text, /Linking Tool.*Use.*Echo Drawer.*64 drawers.*across worlds.*same server.*controller selection separately/s)
    assert.match(text, /13 copper bars.*right-click.*12.*Next front.*32 native stacks.*Lift pack.*Secondary.*Detach before fitting/s)
    assert.match(text, /Only the owner.*Local permissions.*shell.*reference.*Clear tool.*Detach.*Reset channel.*Clear retired/s)
    assert.match(text, /Stop the server.*Channels\.bson.*all worlds and player data.*restore the matching set/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-network'))])
    assert.match(text, /Hiding fill also hides the bar.*Each front keeps.*Linking Tool or Link Key.*grid and permitted stock counts available.*grants no ownership/s)
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /StowageChannel.*StowageSeat.*pack UUID.*ChannelPackPort.*parcel identity/s)
    assert.match(text, /Channels\.commit.*rejected inventory payment.*roll back.*unreadable.*Stop the server.*Channels\.bson.*player data/s)
    assert.match(text, /storageKey.*different .*storageBase.*share one balance/s)
  }
})

test('timed transfers distinguish fitting directions, face filters, partial fills and loop checks', () => {
  const automation = article(byGuide.get('stowage-automation'))
  for (const text of [chapter.split('### Move supplies on a timer')[1].split('### Local stores')[0], automation]) {
    assert.match(text, /Stowage_Hopper\.png.*Field_Barrel\.png.*Stowage_Pump\.png/s)
    assert.match(text, /one item from above.*one down every 30 ticks.*outgoing batch before one incoming batch/s)
    assert.match(text, /Transfer settings.*Off.*Pull in.*Push out.*Advanced Hopper.*copper bar.*Common filters/s)
    assert.match(text, /Pump starts with all faces off.*different face.*1,000 mB.*250 mB.*500 mB.*750 mB.*filled container/s)
    assert.match(text, /Reservoir and a Pump.*Two 250 mB pulses.*Close all sides.*keeps the samples.*Clear face filter/s)
    for (const row of workshopTables['stowage-automation'].rows)
      for (const cell of row) assert.ok(text.includes(cell), cell)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /Pipeline.*MachineFeed.*permissions.*stockSources\(\).*stockInputs\(sample\).*Refuse overlap/s)
    assert.match(text, /fluid loops.*FluidLookup\.findAll.*identity or storage key.*smaller amount.*shortfall/s)
  }
})

test('timed and shared workshop trials keep the separate Lattice run reproducible and partial', () => {
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /172-item workshop.*isolated inventory checks.*resources.*previews byte for byte/s)
    assert.match(text, /Advanced Hopper moved four copper ore.*two torches.*250 mB.*750 mB.*two 250 mB pulses/s)
    assert.match(text, /strict seven-mod workshop at 33feae103.*restart.*seven JARs matched the playtest ZIP checksums.*loaded chest.*copied code.*12 copper bars.*Echo Drawer.*another world.*one balance of ten/s)
    assert.match(text, /Signals Hopper.*one copper bar.*Circuitry Item Filter.*Item Pipe.*two iron bars.*19 to 22/s)
    assert.match(text, /Glyph Terminal.*Link Port.*Store Access.*Rover.*stale preview.*21 bars.*fresh preview moved five once.*16/s)
    assert.match(text, /A03 · Bus direction.*five copper ore.*three iron bars.*Export Bus.*opposite direction/s)
    assert.match(text, /A04 · Autocrafting.*unpaid order.*one Copper Bar.*two Plant Fibre.*competing order failed.*Cancellation.*once.*restart.*one Blank Fitting/s)
    assert.match(text, /A07 · Lost access.*denied claim.*64 torches.*old handle stayed invalid.*A07 · Section boundary.*19 copper.*both bus directions.*old handle stayed invalid/s)
    const earlier = text.split('Earlier workshop and Lattice evidence')[1]
    assert.ok(earlier?.includes('25e6786d8'))
    assert.doesNotMatch(earlier, /362ac99d8|Four trials have partial evidence|A08 (?:passed|verified)/i)
  }
})

test('overlapping Lattice buses, crafting and compacting preserve one balance through restart', () => {
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /3324b9b9c.*follow-up at e25eb0903.*6ce1b3863.*strict Hytale 0\.8\.3.*restart.*partial evidence for A01–A08/s)
    assert.match(text, /A01 · Overlapping buses.*four buses.*drawer.*controller.*two linked Store Access.*powered terminal.*64 torches.*previewed 64.*96/s)
    assert.match(text, /32 per half.*two Echo Drawers.*one balance.*Field Barrel.*placed Iron Pack.*Removing the buses.*stock in place.*64 after reconnection and restart.*Armoury still needs testing/s)
    assert.match(text, /A04 · Competing Restock.*Return Tag.*1 out.*last Copper Bar.*crafting CPU.*through the controller.*paid order.*Restock.*0 out.*second confirmation left the pack empty.*restart.*one Blank Fitting/s)
    assert.match(text, /A05 · Compacting.*81 bars left one.*Nine withdrawals of nine.*second balance of 82.*one bar after reload/s)
    assert.doesNotMatch(text, /still needs 64 ore|Try nine withdrawals of nine/i)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))])
    assert.match(text, /feature\/stowage-lattice.*66cc27991.*\.\/gradlew checkMods selfTest -PkineticTest=stowageLattice/s)
})

test('the workshop includes the conversion and finishing recipes and keeps the finish examples out of item totals', () => {
  assert.deepEqual(stowageCounts, { items: 216, recipes: 172, stores: 57, liquids: 9, placeable: 110 })
  for (const text of [chapter, article(byGuide.get('stowage-recipes'))])
    assert.match(text, /216 items and 172 Workbench recipes.*place 110 items.*Finishing Bench/s)
  const table = stowageBills(previewItems, '', 'StowageFinishingTable')
  assert.match(table, /Showing 1 of 216.*Stowage_Finishing_Bench/s)
  for (const key of ['Field_Kit', 'Store_Card', 'Finishing_Bench', 'Finishing_Brush']) {
    const id = 'Stowage_' + key
    const row = previewItems.find(item => item.id === id)
    const recipe = chapter.split('\n').find(line => line.includes(id + '.png'))
    assert.ok(recipe && row.inputs.length, key)
    for (const [part, count] of row.inputs)
      assert.ok(recipe.toLowerCase().includes(count + ' ' + materials[part].toLowerCase().replace(/s$/, '')), id + ' ' + part)
    assert.ok(stowageBills(previewItems, id, key === 'Finishing_Bench' ? 'StowageFinishingTable' : 'tools').includes(id))
  }
  const shapes = ['Iron_Chest_JoinEast', 'Copper_Barrel_CedarFlat', 'Field_Limited_Barrel_3_Default']
  for (const shape of shapes) {
    for (const colours of ['Green_Blackwood', 'Blue_Yellow', 'Lightwood_Violet']) {
      const stem = shape + '_' + colours
      assert.ok(chapter.includes('data/stowage/' + stem + '.png'), stem)
      assert.ok(!previewItems.some(item => item.id.endsWith(stem)), stem)
    }
  }
})

test('tray rules and pocket moves apply to the selected physical tray', () => {
  for (const text of [chapter, article(byGuide.get('stowage-stores'))]) {
    assert.match(text, /28 characters.*Name.*Slots \+ moves.*Other half.*physical .*tape move/s)
    assert.match(text, /Reserve.*gold.*Remember.*teal.*Release.*Forget sample/s)
    assert.match(text, /Skip in sort.*red.*Include in sort.*Display slot.*Turn display.*quarter turn.*Remove display/s)
    assert.match(text, /Stow all.*Stow matching.*Take all.*Take matching.*whole selected tray.*hotbar, equipment, protected and incompatible/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-controls'))]) {
    assert.match(text, /locked or remembered samples first.*Filtered.*fitting rule/s)
    assert.doesNotMatch(text, /Packs cannot go inside|four different fittings|last five slots/i)
  }
})

test('the workshop keeps original art, distinct hardware groups and 99 hardware and material recipes', () => {
  const bench = article(byGuide.get('stowage-recipes'))
  const byId = new Map(previewItems.map(row => [row.id.slice('Stowage_'.length), row]))
  const checked = new Set()
  function recipe(id, inputs) {
    const item = byId.get(id)
    assert.ok(item && !checked.has(id), id)
    checked.add(id)
    const [path] = pathsFor(item)
    assert.equal(path.output, 1)
    assert.deepEqual(path.inputs, inputs, id)
    assert.equal(path.stations[0].id, 'Workbench')
    assert.ok(bench.includes('./stowage/' + item.id + '.png'))
  }
  const planks = n => ['Any_Wood_Planks', n]
  const bars = (metal, n) => ['Ingredient_Bar_' + metal, n]
  const blank = ['Stowage_Blank_Fitting', 1]
  const crystal = ['Ingredient_Crystal_Blue', 1]
  recipe('Compacting_Drawer_2', [planks(8), bars('Iron', 4), bars('Copper', 2)])
  recipe('Compacting_Drawer_3', [planks(8), bars('Iron', 6), bars('Copper', 3)])
  recipe('Armoury', [planks(12), bars('Iron', 8), ['Ingredient_Leather_Light', 4]])
  for (const metal of ['Copper', 'Iron', 'Gold']) {
    recipe(metal + '_Bundle', [bars(metal, 9)])
    recipe(metal + '_Crate', [['Stowage_' + metal + '_Bundle', 9]])
  }
  for (const [grade, metal, n] of [[8, 'Copper', 4], [16, 'Iron', 5], [24, 'Gold', 6], [32, 'Cobalt', 7]])
    recipe('Capacity_' + grade, [planks(3), bars(metal, n)])
  recipe('Capacity_Single', [planks(1), bars('Copper', 1)])
  recipe('Capacity_Max', [planks(3), bars('Adamantite', 8), ['Stowage_Obsidian', 2]])
  recipe('Obsidian', [['Rock_Basalt', 2], ['Rock_Volcanic', 2]])
  for (const [part, metal] of Object.entries({ Collector: 'Copper', Pusher: 'Iron', Puller: 'Gold', Signal: 'Cobalt',
    Overflow: 'Adamantite', Provider: 'Copper', Spring: 'Iron', Drip: 'Gold', Obsidian: 'Cobalt' })) {
    const cost = ['Provider', 'Spring', 'Drip', 'Obsidian'].includes(part) ? 3 : 2
    recipe('Drawer_' + part, [planks(cost), bars(metal, cost)])
  }
  recipe('Blank_Fitting', [bars('Copper', 1), ['Ingredient_Fibre', 2]])
  recipe('Input_Filter', [blank, ['Ingredient_Leather_Light', 1]])
  recipe('Output_Filter', [blank, bars('Iron', 1)])
  recipe('Nesting', [blank, ['Ingredient_Leather_Light', 4], bars('Gold', 2)])
  recipe('Magnet', [blank, bars('Iron', 3), crystal])
  recipe('Protection', [blank, bars('Iron', 3), ['Ingredient_Fire_Essence', 1]])
  for (const part of ['Pickup', 'Restock', 'Deposit', 'Refill', 'Input_Filter', 'Output_Filter', 'Magnet'])
    recipe('Advanced_' + part, [['Stowage_' + part, 1], bars('Gold', 1), crystal])
  recipe('Tool_Selector', [blank, bars('Iron', 2), ['Ingredient_Leather_Light', 2]])
  recipe('Reservoir', [blank, bars('Copper', 4), ['Ingredient_Crystal_Blue', 2]])
  recipe('Energy_Cell', [blank, bars('Iron', 4), ['Ingredient_Crystal_Blue', 3]])
  for (const [part, count] of [['Tool_Selector', 1], ['Reservoir', 4], ['Energy_Cell', 5]])
    recipe('Advanced_' + part, [['Stowage_' + part, 1], bars('Gold', count), ['Ingredient_Crystal_Blue', count]])
  for (const [part, wood, copper, iron] of [
    ['Linking_Tool', 2, 2, 1], ['Store_Connector', 3, 2, 1], ['Wall_Link', 4, 3, 1], ['Store_Input', 5, 4, 2],
    ['Store_Output', 6, 2, 2], ['Store_IO', 7, 3, 3], ['Store_Access', 8, 4, 3],
  ]) recipe(part, [planks(wood), bars('Copper', copper), bars('Iron', iron)])
  recipe('Range_Fitting', [bars('Copper', 4), bars('Iron', 2), bars('Gold', 1)])
  recipe('Link_Key', [planks(1), bars('Iron', 1), bars('Gold', 2)])
  recipe('Echo_Drawer', [['Stowage_Drawer', 1], bars('Gold', 2), bars('Copper', 6)])
  recipe('Hopper', [blank, bars('Iron', 4), bars('Copper', 1)])
  recipe('Pump', [blank, bars('Copper', 4), bars('Iron', 2)])
  recipe('Disposal', [blank, bars('Iron', 3), bars('Copper', 2)])
  recipe('Fibre_Bale', [['Ingredient_Fibre', 4]])
  recipe('Pressed_Felt', [['Stowage_Fibre_Bale', 4]])
  recipe('Compactor', [blank, ['Stowage_Pressed_Felt', 1], bars('Copper', 2)])
  recipe('Compression', [blank, bars('Iron', 2), ['Ingredient_Crystal_Blue', 2], ['Stowage_Fibre_Bale', 1]])
  for (const part of ['Hopper', 'Pump', 'Disposal', 'Compactor'])
    recipe('Advanced_' + part, [['Stowage_' + part, 1], bars('Gold', 1), crystal])
  recipe('Bedroll', [blank, ['Ingredient_Leather_Light', 2], ['Ingredient_Fibre', 8]])
  recipe('Creature_Carrier', [blank, bars('Iron', 3), ['Ingredient_Leather_Light', 3]])
  recipe('Advanced_Creature_Carrier', [['Stowage_Creature_Carrier', 1], bars('Gold', 4), ['Ingredient_Crystal_Blue', 3]])
  recipe('Stack_1_5', [blank, ['Ingredient_Fibre', 4]])
  recipe('Stack_2', [blank, bars('Copper', 3)])
  for (const [grade, base, metal, n] of [[3, 2, 'Iron', 2], [4, 2, 'Iron', 4], [8, 4, 'Gold', 4],
    [16, 8, 'Cobalt', 4], [32, 16, 'Adamantite', 4]])
    recipe('Stack_' + grade, [['Stowage_Stack_' + base, 1], bars(metal, n)])
  recipe('Stack_Extreme', [['Stowage_Stack_32', 1], ['Ingredient_Crystal_Blue', 8]])
  recipe('Stack_Divide_8', [blank, ['Stowage_Pressed_Felt', 1]])
  recipe('Stack_Divide_16', [['Stowage_Stack_Divide_8', 1], crystal])
  recipe('Stack_Divide_32', [['Stowage_Stack_Divide_16', 1], ['Ingredient_Crystal_Blue', 2]])
  recipe('Portable_Anvil', [blank, bars('Iron', 6), ['Ingredient_Leather_Light', 1]])
  recipe('Portable_Smithy', [blank, bars('Iron', 4), bars('Gold', 3), ['Ingredient_Leather_Light', 1]])
  recipe('Feeding', [blank, ['Ingredient_Leather_Light', 2], ['Ingredient_Fibre', 4]])
  recipe('Consumable', [blank, bars('Copper', 2), ['Potion_Empty', 1]])
  for (const part of ['Feeding', 'Consumable'])
    recipe('Advanced_' + part, [['Stowage_' + part, 1], bars('Gold', 2), crystal])
  recipe('Experience_Pump', [blank, bars('Copper', 3), ['Ingredient_Crystal_Blue', 2], bars('Gold', 2)])
  recipe('Reel_Player', [blank, bars('Copper', 3), crystal])
  recipe('Advanced_Reel_Player', [['Stowage_Reel_Player', 1], bars('Gold', 3), ['Ingredient_Crystal_Blue', 3]])
  for (const [title, material] of [['Rain', crystal], ['Hearth', planks(2)], ['Shore', bars('Iron', 1)]])
    recipe('Field_Reel_' + title, [['Ingredient_Fibre', 2], bars('Copper', 1), material])
  recipe('Crafting_Grid', [blank, ['Bench_WorkBench', 1], ['Ingredient_Leather_Light', 2]])
  recipe('Stonecutter', [blank, ['Bench_Builders', 1], bars('Iron', 3)])
  recipe('Furnace', [blank, ['Bench_Furnace', 1], bars('Copper', 2)])
  recipe('Smoker', [blank, ['Bench_Campfire', 1], bars('Iron', 2)])
  recipe('Blast_Furnace', [['Stowage_Furnace', 1], ...['Copper', 'Iron', 'Thorium', 'Cobalt'].map(m => bars(m, 5))])
  for (const part of ['Furnace', 'Smoker', 'Blast_Furnace'])
    recipe('Automatic_' + part, [['Stowage_' + part, 1], bars('Gold', 2), crystal])
  assert.equal(checked.size, 99)
  for (const [family, count] of [
    ['Pack and store fittings', 17], ['Drawer capacity', 6], ['Drawer utilities', 9], ['Compressed metals', 6],
    ['Pack tools, tanks and cells', 6], ['Wall links and ports', 8],
    ['Shared storage', 2], ['Transfer fittings', 4], ['Disposal and compaction', 7],
    ['Personal services', 5], ['Portable trades', 2], ['Field reels', 5],
    ['Camp and carriers', 3], ['Stack fittings', 11],
    ['Crafting and stonecutting', 2], ['Furnaces and smokers', 6], ['Private supply', 2],
  ]) {
    const html = stowageBills(previewItems, '', 'family:' + family)
    assert.equal(html.match(/<li>/g).length, count, family)
    assert.doesNotMatch(html, /#item\/Stowage_/)
  }
  for (const id of ['Stowage_Advanced_Magnet', 'Stowage_Magnet', 'Stowage_Protection']) {
    const item = previewItems.find(row => row.id === id)
    assert.ok(!item.guide.recipeOnly)
    assert.ok(stowageBills(previewItems, id).includes(esc(item.description)))
  }
  assert.match(bench, /Collect eligible nearby loose items/i)
  assert.match(bench, /Protect a dropped or placed pack/i)
})

for (const [page, family, size, costIndex, art] of [
  ['stowage-processing', 'Crafting and stonecutting', 2, 1, ['Crafting_Grid', 'Stonecutter']],
  ['stowage-heat', 'Furnaces and smokers', 6, 1, ['Furnace', 'Blast_Furnace', 'Smoker',
    'Automatic_Furnace', 'Automatic_Blast_Furnace', 'Automatic_Smoker']],
  ['stowage-intake', 'Disposal and compaction', 7, 1, ['Disposal', 'Compactor']],
  ['stowage-field-kit', 'Camp and carriers', 3, 1, ['Mat', 'Creature_Carrier', 'Advanced_Creature_Carrier']],
  ['stowage-stacks', 'Stack fittings', 11, 2, ['Stack_1_5', 'Stack_4', 'Stack_Divide_8']],
  ['stowage-services', 'Personal services', 5, 1, ['Feeding', 'Advanced_Feeding', 'Consumable', 'Advanced_Consumable']],
  ['stowage-trades', 'Portable trades', 2, 1, ['Portable_Anvil', 'Portable_Smithy']],
  ['stowage-reels', 'Field reels', 5, 1, ['Reel_Player', 'Advanced_Reel_Player', 'Field_Reel_Rain', 'Field_Reel_Hearth', 'Field_Reel_Shore']],
]) test(family + ' illustrations and costs match the workshop items in both guides', () => {
  const guide = article(byGuide.get(page))
  for (const render of art) {
    assert.ok(guide.includes('./stowage/' + render + '.png'))
    const png = readFileSync('data/stowage/' + render + '.png')
    assert.equal(png.readUInt32BE(16), 320)
    assert.equal(png.readUInt32BE(20), 320)
  }
  const items = previewItems.filter(row => row.guide?.family === family)
  const { rows } = workshopTables[page]
  assert.equal(rows.length, size)
  assert.deepEqual(rows.map(row => row[0]).sort(), items.map(item => item.name).sort())
  for (const row of rows) {
    const [name] = row
    const cost = row[costIndex]
    const { id, inputs, description } = items.find(item => item.name === name)
    const icon = ['stowage-intake', 'stowage-stacks'].includes(page) ? id : id.slice('Stowage_'.length)
    const line = chapter.split('\n').find(line => line.includes('/' + icon + '.png') && line.includes('**' + name + '**'))
    assert.ok(line?.includes('**' + name + '** | ' + row.slice(1).join(' | ') + ' |'), id)
    assert.ok(guide.includes(cost), id)
    if (page === 'stowage-stacks') {
      const hosts = { 'Stores and packs': 'Both', Packs: 'Packs', Stores: 'Stores' }
      assert.equal(row[1], hosts[description.split('.')[0]], id)
    }
    for (const [part, n] of inputs) {
      const label = materials[part] ?? previewItems.find(item => item.id === part)?.name ?? byItem.get(part)?.name
      assert.ok(cost.includes(n + (n === 1 && part === 'Ingredient_Crystal_Blue' ? ' unit of ' : ' ') + label), part)
    }
  }
})

test('camp uses a placed pack, while the creature and its receipt travel with the keeper', () => {
  assert.equal(previewItems.some(item => item.id === 'Stowage_Mat'), false)
  for (const text of [chapter, article(byGuide.get('stowage-field-kit'))]) {
    assert.match(text, /outer pack.*Field kit.*bottom right.*\bL\b.*first socket.*placed pack inspector.*stowed or deployed.*Move.*Secondary.*placed pack/s)
    assert.match(text, /north–south.*three blocks of headroom.*east or west.*Deploy bedroll.*respawn point stays unchanged/s)
    assert.match(text, /Fold bedroll.*sleeper blocks folding.*disconnect.*before removing the fitting, lifting the pack or breaking it/s)
    assert.match(text, /last nine cargo slots.*last 18.*nine more.*Reservoir or Energy Cell.*one usable slot.*Pausing keeps/s)
    assert.match(text, /Chicken.*Squirrel.*Spider_Cave.*Bear_Grizzly.*Lift the pack.*within five blocks.*Catch creature/s)
    assert.match(text, /capture world.*Release.*3 × 3.*height of three.*keeper or an authorised operator.*cannot go inside.*shared storage/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /StowageCampSleep.*StowageWilds.*world, position and serial.*single-use receipt.*same UUID.*retires/s)
    assert.match(text, /Carriers\/\*\.bson.*Channels\.bson.*world and player saves.*retirement records.*reconcile the matching saves/s)
  }
})

test('field kit templates, load, loot and recovery protect stock and identities', () => {
  for (const text of [chapter, article(byGuide.get('stowage-field-kit'))]) {
    assert.match(text, /four personal templates.*1–20 characters.*Save list \+ guards.*Apply template.*twice.*cancels the whole change/s)
    assert.match(text, /nested packs.*two keep full speed.*90%.*80%.*forwards, backwards and sideways.*sprint penalty applies only when moving forwards.*stop at four.*down to 50%/s)
    assert.match(text, /zone or portal stash.*1 in 32.*three Plant Fibre.*slot free.*1 in 128.*three Plant Fibre and a Bedroll.*drops once/s)
    assert.match(text, /stowage\.wilds\.recover.*Recover drop.*within five blocks.*original.*Rescue animal.*twice.*retired receipt/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))])
    assert.match(text, /StowagePlans.*four templates.*nine target samples.*protection mask.*child packs.*stowage\.wilds\.recover/s)
})

test('personal doses need local stock, live confirmation and explicit consent for automatic use', () => {
  for (const text of [chapter, article(byGuide.get('stowage-services'))]) {
    assert.match(text, /First eligible slot.*Preview.*Close to cancel.*Confirm.*stock, effects, costs and access.*new preview/s)
    assert.match(text, /physical tray or outer pack.*protected, reserved, remembered.*Compression slots.*joined half.*shared channel.*nested pack/s)
    assert.match(text, /missing health.*no default hunger.*50% or 75%.*95%.*Bread.*raw regeneration.*regeneration and a meat or fruit and vegetable buff/s)
    assert.match(text, /health below 50%.*stamina below 40%.*Poisoned.*75% and 95%.*70%.*Antidote.*stacked poison.*immunity/s)
    assert.match(text, /Lesser and small potions.*small empty bottle.*ordinary empty bottle.*cannot fit.*dose stays put/s)
    assert.match(text, /three-second delay.*15-second.*30 seconds.*two seconds.*even if interrupted.*blocks a native drink/s)
    assert.match(text, /Poison myself.*stowage\.services\.harmful.*glowing mushroom.*warning.*second deliberate click.*cannot run automatically/s)
    assert.match(text, /Enable auto.*Confirm auto.*Close the page.*all matching cargo.*once a second.*Adventure.*three blocks.*blocked lid.*automation sides open/s)
    assert.match(text, /one host per service.*Stop auto.*Stop other host.*cannot transfer consent/s)
  }
})

test('portable trades charge one donor or the full accessible recipe and respect pack tier', () => {
  for (const text of [chapter, article(byGuide.get('stowage-trades'))]) {
    assert.match(text, /outer pack, carried or placed.*Anvil.*Smithy.*Preview.*Confirm.*never run automatically/s)
    assert.match(text, /Iron 10%, Crude 20%, Rare 15% and Goblin 0%.*50 of its original 100.*95.*no gain costs nothing/s)
    assert.match(text, /1–28 characters.*One Plant Fibre.*right-click.*plain matching donor.*first eligible donor.*excess is lost/s)
    assert.match(text, /Copper → Iron → Thorium → Cobalt → Adamantite.*full crafting bill.*remaining durability fraction.*rounded down/s)
    assert.match(text, /tier 1.*Gold.*tier 2.*Cobalt and Adamantite.*tier 3.*Memories.*fixed item costs.*heat, fuel.*enchantments/s)
  }
})

test('experience requires one provider, exchanges one vessel and reconciles all points', () => {
  const page = article(byGuide.get('stowage-experience'))
  assert.ok(page.includes('./stowage/Experience_Pump.png'))
  assert.ok(page.includes('#guide/rootstock-scrolls'))
  assert.equal(byItem.has('Stowage_Experience_Pump'), false)
  for (const text of [chapter, page]) {
    for (const [mode] of workshopTables['stowage-experience'].rows) assert.ok(text.includes(mode))
    assert.match(text, /exactly one compatible XP provider.*No unique XP provider.*ordinary Pump.*fluids separately/s)
    assert.match(text, /0 to 999.*one vessel.*original slot.*locked Limited Barrel.*1,200 XP.*level 10.*160 XP.*1,040/s)
    assert.match(text, /Seven missing durability costs four XP.*156.*level 5.*55.*1,141.*level 3.*28 points.*27/s)
    assert.match(text, /stale balance.*denied access.*spends nothing.*original provider/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /StowageServices.*Food.*Drink.*Experience.*host, fitting and mode.*provider name/s)
    assert.match(text, /ExperienceProvider\.register.*shutdown.*ExperienceProvider\.current.*zero or several.*negative.*account/s)
    assert.match(text, /inspect.*fill.*mend.*without changing.*exchange.*expected balance.*world thread.*once, synchronously.*restore the old balance.*recursive/s)
  }
})

test('Field Reel controls preserve physical media and keep sound events in the game', () => {
  const page = article(byGuide.get('stowage-reels'))
  for (const text of [chapter, page]) {
    assert.match(text, /one physical reel.*up to twelve.*Skip.*Shuffle.*unprotected cargo.*Click a loaded reel/s)
    assert.match(text, /Play.*Pause.*Resume.*Restart.*Stop.*0\.6 seconds.*Repeat off.*Repeat all.*Repeat one/s)
    assert.match(text, /server restart.*Play.*ten blocks.*disconnecting.*Right-click.*input filter.*Empty the player/s)
    assert.match(text, /packets for two simulated players.*graphical client/s)
    assert.doesNotMatch(text, /<(audio|video|embed|iframe)\b|\.(ogg|wav|mp3)\b/i)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /ReelMedia\.register.*ReelMedia\.Recording.*42 characters.*1–1,024.*100–1,000 ms.*Duplicate registrations fail/s)
    assert.match(text, /eight events.*550 ms.*close\(\).*unload.*ejected.*unregistered.*Migrate/s)
  }
})

test('service and reel evidence distinguishes the solo and family runs from Lattice and client listening', () => {
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /205-item workshop at 8f92b2501.*strict checkMods.*0\.8\.3.*164 Workbench outputs.*seven-mod.*restart.*66cc27991.*192 items/s)
    assert.match(text, /B07 · Portable trades.*donor selection.*Foxglove.*Iron Sword.*U03 · Personal use.*protected serving.*Antidote.*claim change/s)
    assert.match(text, /U10 · Experience.*no provider.*no XP.*rejected commit.*1,141 XP.*28.*27.*four of the original 1,200.*seven durability/s)
    assert.match(text, /U08 · Private playback.*two simulated players.*listener.*Ejecting twice returned one.*ejected reel.*Real-client listening.*open/s)
  }
})

test('private supplies are searchable, operator-issued and separate from the Workbench bill', () => {
  const supplies = previewItems.filter(row => row.guide?.route === 'admin-only')
  assert.deepEqual(supplies.map(row => row.id), ['Stowage_Creative_Supply', 'Stowage_Infinite_Supply'])
  const html = article(byGuide.get('stowage-supply'))
  const cards = stowageBills(previewItems, 'operator-issued', 'family:Private supply')
  assert.match(cards, /Showing 2 of 216.*No Workbench recipe.*Creative Supply.*Operator-issued.*stowage\.supply\.creative.*Infinite Supply.*Operator-issued.*stowage\.supply\.survival/s)
  assert.doesNotMatch(cards, /Direct ingredients|Acquisition unconfirmed|#item\//)
  assert.match(stowageBills(previewItems, '', 'family:Private supply', 'Workbench'), /No matches/)
  for (const row of supplies) {
    assert.deepEqual(pathsFor(row), [])
    assert.equal(row.guide.evidence, 'mods/stowage/README.md#issue-a-private-supply')
    const key = row.id.slice(8)
    assert.ok(chapter.includes('/' + key + '.png') && html.includes('/' + key + '.png'))
    assert.equal(readFileSync('data/stowage/' + key + '.png').readUInt32BE(16), 320)
  }
  for (const text of [chapter, html]) {
    assert.match(text, /test server.*Neither has a Workbench recipe.*Stowage_Creative_Supply.*Stowage_Infinite_Supply.*economy review/s)
    assert.match(text, /Creative operator.*root permission.*stowage\.supply\.creative.*Adventure player.*stowage\.supply\.survival.*denied claim/s)
    assert.match(text, /one role.*nested pack.*two copper ore.*one real item.*Equipment, containers, fittings.*Take one.*Take stack.*up to 25/s)
    assert.match(text, /pipe can take the one loose ore.*seed and potential copies never count.*Return seed to cargo.*original once.*Breaking.*Revoking permission blocks/s)
  }
})

test('local recipes retain pins and pay for only one confirmed batch', () => {
  for (const text of [chapter, article(byGuide.get('stowage-processing'))]) {
    assert.match(text, /tier-one Workbench.*selected half.*shared channels.*nested packs.*bench builders.*nine cells.*Right-click.*clear its pin/s)
    assert.match(text, /Keep grid.*Clear grid.*paid heat.*four more oak trunks and three rocks.*Pack missing.*seven items.*hotbar samples stay put/s)
    assert.match(text, /Add to list.*Higher targets.*nine entries.*native stack.*Make once.*Confirm once.*Six oak trunks and three rocks.*stone brick stairs.*Rock_/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-heat'))]) {
    assert.match(text, /bar silver.*dust and crushed silver.*ore silver.*four seconds.*Right-click.*default charcoal.*Make once.*Confirm once/s)
    assert.match(text, /ten seconds and three sticks.*one charcoal.*two seconds.*seven seconds and two sticks.*one charcoal.*one second.*raw fish.*second fish/s)
    assert.match(text, /Burning charcoal earns no charcoal.*eight blocks.*held pack.*Repeat.*Confirm repeat.*unrestricted recipe.*both directions on every face/s)
    assert.match(text, /Pause.*preserves progress.*Stop.*without charging.*half-second.*2\.8 seconds.*three loaded seconds.*Unloading.*saved progress.*no offline catch-up/s)
  }
})

test('stock stamps guide observers while local processing, supply and live permissions govern actual transfers', () => {
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /87aece213.*ItemPort\.stockStamp\(\).*world thread.*items and fluids.*null result.*poll.*equality.*endpoint/s)
    assert.match(text, /immutable opaque.*preview leaves it unchanged.*membership change.*dynamic\(\).*normal interval.*compares equal/s)
    assert.match(text, /neither reserves stock nor grants access.*permissions, filters and power.*shared channels and liquid routes/s)
    assert.match(text, /WorkOrder.*owner and original host.*Processing\.elapsed.*milliseconds.*nine ingredients.*six deterministic products.*ten return slots.*ten minutes/s)
    assert.match(text, /CraftRecipeEvent\.Pre.*before payment.*CraftRecipeEvent\.Post.*Repeat.*no player events.*no crafting XP.*SupplySeed.*Recheck the grant.*Never expose a seed/s)
  }
})

test('supply and processing evidence stays separate from the corrected combined network experiment', () => {
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /207-item build at 1ace148dc.*seed.*only the other.*one copy.*25.*revoked permission.*denied claim/s)
    assert.match(text, /215-item build at 340a7821c.*isolated inventory checks.*strict checkMods.*0\.8\.3.*172 Workbench outputs.*restart.*silver ore/s)
    assert.match(text, /section unloaded.*three unspent sticks.*one Copper Bar and one charcoal.*Physical clients.*open/s)
    assert.match(text, /eight-mod build at 25e6786d8.*205 Stowage items.*87aece213.*4b724e0d8.*restart.*corrected pipe/s)
    assert.match(text, /A05 · Linked Compression.*82 bars.*81.*64 unrelated torches.*A07 · Section boundary.*19 copper.*Queries left it asleep/s)
    assert.match(text, /A08 · Competing requests.*Return Tag.*pipe.*Lua Rover.*CPU.*one store.*64.*pipe at 256.*all three sizes.*never paid twice.*refunded only/s)
    assert.match(text, /1, 64 and 256 stores.*720 changes.*120 idle.*120 edits.*65,831 BSON bytes.*32 member checks.*none after reload.*empty world.*remain open/s)
    assert.doesNotMatch(text, /Compression fitting still needs a Lattice trial|A08 · Still open|Rover at 256/)
  }
})

test('stack limits preserve native withdrawals and enforce port direction', () => {
  for (const text of [chapter, article(byGuide.get('stowage-stacks'))]) {
    assert.match(text, /joined chest.*own fitting.*Limited Barrel fronts stay separate.*carried and placed packs/s)
    assert.match(text, /×1\.5 holds 37.*×3 holds 75.*÷8 holds three.*unique items stay single.*2,147,483,647.*Limited Barrel front/s)
    assert.match(text, /ordinary pipe.*one native stack.*Right-click for one.*97 copper ore.*25, leaving 72.*×2.*50.*leave 71/s)
    assert.match(text, /Store Input accepts deliveries only.*Store Output allows withdrawals only.*Store IO allows both.*protected slots.*counted request/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /visitStock.*long.*bulkStock.*one-item sample.*int.*2,147,483,647.*insertStock.*extractStock/s)
    assert.match(text, /Stowage_Stack_.*1_5.*Divide_32.*StackSpace.*Scaled.*stockSources\(\).*stockInputs\(sample\)/s)
    assert.match(text, /input view cannot extract.*output view cannot insert.*unprotected.*Output Filter.*Input Filter.*native stack/s)
  }
})

test('the strict workshop repeat and separate Lattice build retain their own evidence', () => {
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /192-item workshop at 28aecb123.*strict checkMods.*seven-mod.*restart.*0\.8\.3.*151 Workbench outputs/s)
    assert.match(text, /B08 · Camp.*visitor.*restart.*B09 · Carrier.*same Chicken UUID once.*copied shell.*Spider.*through restart/s)
    assert.match(text, /B10 · Travel.*fifth pickup failed.*deliberately.*did not measure discovery rates/s)
    assert.match(text, /U09 · Barrel.*97 copper ore.*25 and left 72.*×2 and pause.*71.*2,147,483,647.*2,147,483,718.*restart.*2,147,483,647 once left 71/s)
    assert.match(text, /U09 · Placed pack.*×1\.5.*protected.*90 ore.*took 45.*took 25.*20 survived restart/s)
    assert.match(text, /Advanced Compactor previewed nine Copper Bars.*19.*nine loose bars.*ten in the barrel.*fresh preview moved nothing/s)
    assert.match(text, /b1528a205.*178-item Stowage build.*restart.*66cc27991.*192-item workshop/s)
    assert.doesNotMatch(text, /packing-list behaviour is still under test|keep packing-list supplies separate/i)
  }
})

test('Compression spends a single balance in the clicked form and releases only empty groups', () => {
  const guide = article(byGuide.get('stowage-compression'))
  const section = chapter.split('### Link slots with Compression')[1].split('### Move supplies on a timer')[0]
  assert.ok(search('U06').some(result => result.href === '#guide/stowage-compression'))
  for (const render of ['Compression', 'Copper_Bundle', 'Copper_Crate']) {
    const png = readFileSync('data/stowage/' + render + '.png')
    assert.equal(png.readUInt32BE(16), 320)
    assert.equal(png.readUInt32BE(20), 320)
    for (const text of [section, guide]) assert.ok(text.includes('stowage/' + render + '.png'))
  }
  const { rows } = workshopTables['stowage-compression']
  let balance = 19 + 9 * 9
  assert.equal(rows.length, 4)
  for (const [i, [action, spent, left]] of rows.entries()) {
    assert.equal(Number(spent), [0, 81, 9, 1][i])
    balance -= Number(spent)
    assert.equal(Number(left), balance)
    assert.ok(section.includes('| ' + [action, spent, left].join(' | ') + ' |'))
    assert.ok(guide.includes(action))
  }
  assert.equal(balance, 9)
  for (const text of [section, guide]) {
    assert.match(text, /Tinkering.*1 Blank Fitting, 2 Iron Bars, 2 Blue Crystal Shards and 1 Fibre Bale/s)
    assert.match(text, /ordinary barrel or placed Travel Trunk.*Remove any Compactor.*Packs, Limited Barrels and drawers/s)
    assert.match(text, /19 Copper Bars.*nine Copper Bundles.*third empty.*reservations, remembered samples, sort exclusions and displays/s)
    assert.match(text, /Fittings.*select its socket.*first cargo slot.*100 bars, 11 bundles or one crate.*99 bars.*11 bundles or one crate.*sample with a tooltip/s)
    assert.match(text, /all 100 bars, click the crate.*right-click the bundle.*right-click the bar.*91 bars.*nine bars or one bundle/s)
    assert.match(text, /Fibre Bales.*two consecutive.*four to one.*Pressed Felt.*three slots.*cross a page.*one group per recipe/s)
    assert.match(text, /2,147,483,647 base items.*any matching form.*only the base items.*any linked slot.*before pausing or removing.*restore the original recipe/s)
  }
  for (const page of ['stowage-recipes', 'stowage-intake', 'stowage-automation', 'stowage-drawers'])
    assert.ok(article(byGuide.get(page)).includes('#guide/stowage-compression'), page)
})

test('Compression preserves recipe prices, reports base stock and freezes missing or changed chains', () => {
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /U06 uses.*Stowage_Compression.*First.*Recipe.*Forms.*Ratios.*Balance.*disjoint.*clears the physical stacks/s)
    assert.match(text, /slot limit.*long.*2,147,483,647.*plain forms.*extra data separate.*ordered forms or ratios.*freeze.*four to two.*four of nine/s)
    assert.match(text, /stockInputs\(sample\).*insertStock.*Eight Copper Bundles add 72 bars.*stockSources\(\).*visitStock.*extractStock.*base form only/s)
    assert.match(text, /Compacting Drawer.*base units recoverable.*Compression group.*original recipe restored/s)
  }
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /U06 · Compression.*193-item workshop at 1417ffc78.*strict checkMods.*0\.8\.3.*152 Workbench outputs.*conflicting Compactor.*could not be removed/s)
    assert.match(text, /nine bars.*preview added nothing.*eight bundles.*81 bars.*no separate crate.*restart.*82 previewed 81 and took 81 once.*returned zero/s)
  }
})

test('Lattice counted stock, equal priority and a blocked export belong to the earlier 192-item workshop', () => {
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /66cc27991 passed strict Hytale 0\.8\.3.*restart.*192-item workshop.*25e6786d8.*205 Stowage items.*Compression/s)
    assert.match(text, /direct Armoury bus.*Iron Pickaxe.*23 durability.*overlapping routes/s)
    assert.match(text, /A01 · Counted stock.*placed Iron Pack.*Extreme Stack.*9,001 copper ore.*stayed empty.*accepted all 9,001.*showed 25.*previewed all 9,001.*restart.*9,001.*zero/s)
    assert.match(text, /A02 · Equal priority.*locked drawer.*empty cell.*refused iron.*first copper ore.*797 more.*existing match.*cell stayed empty/s)
    assert.match(text, /A03 · Full destination.*675 copper ore.*Three more waited.*673 left two.*Export Bus.*once.*five in the barrel.*Interface.*own network.*12 previewed only 11/s)
    assert.doesNotMatch(text, /yet to repeat the counted stack tests|192-item workshop still needs separate network tests/)
  }
})

test('disposal needs a fresh review and compaction leaves real stacks and remainders', () => {
  const section = chapter.split('### Disposal and compaction')[1].split('### Link slots with Compression')[0]
  for (const text of [section, article(byGuide.get('stowage-intake'))]) {
    assert.match(text, /16 Plant Fibre.*first Compactor.*Field Barrel.*Fittings.*Move/s)
    assert.match(text, /start disarmed.*Exact stack.*allow list.*Deny.*Default.*In stock.*filled buckets/s)
    assert.match(text, /Deletion settings.*Manual.*Collector.*Pickup or Magnet.*Overflow only.*Discard all matches.*Existing stock stays put/s)
    assert.match(text, /Review rule.*mode, sources, samples.*Cancel.*Confirm deletion.*cannot be recovered.*Disable both.*fresh review/s)
    assert.match(text, /Discarded 1.*Stored 0.*other six.*Bulk commands, Return Tags, pipes and network ports bypass deletion/s)
    assert.match(text, /Compaction settings.*On hand deposit.*On automation.*Manual only.*Compact now.*Common filters/s)
    assert.match(text, /17 Plant Fibre.*four Fibre Bales.*Unpack one.*three bales and five Fibre.*Allow 4 bales to felt.*starts off/s)
    assert.match(text, /Disable felt.*cannot be unpacked.*nine Copper, Iron or Gold Bars.*nine bundles.*19 Copper Bars.*two bundles.*one loose bar/s)
    assert.match(text, /Custom item data.*protected pack slots.*reserved, fixed or remembered/s)
    assert.match(text, /Gold Pack.*Advanced Compactor.*nine Copper Bars.*19 bars.*Both.*nine loose bars.*barrel keeps ten.*second confirmation moves nothing.*bypass compaction and disposal/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-drawers'))])
    assert.match(text, /two-front press.*Plant Fibre and Fibre Bales at four to one.*Compactor/s)
})

test('author notes and server evidence distinguish local intake from simulated or committed port transfers', () => {
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /U04 stores.*Manual.*Collector.*Whole.*Armed.*Bin.*socket and exact fitting data.*Mounting.*clears/s)
    assert.match(text, /Disposal\.admit.*receipt.*free capacity.*ItemPort.*Bulk commands, Return Tags and network transfers/s)
    assert.match(text, /U05 stores.*Hand.*Automatic.*Felt.*Press.*Compactor\.after.*on a copy.*inputs intact/s)
    assert.match(text, /steps of four.*Compaction\.register.*steps of nine.*Stowage:Fibre.*one-way option/s)
    assert.match(text, /Pack\.restock.*skips protected slots, compaction and disposal.*nine loose bars on repeat/s)
  }
  for (const text of [chapter, notes, article(byGuide.get('stowage-compatibility')), article(byGuide.get('stowage-api'))]) {
    assert.match(text, /178-item workshop at d5723129e.*isolated inventory checks.*strict checkMods.*seven-mod run through restart.*0\.8\.3.*Lattice.*separate build/s)
    assert.match(text, /U04 · Reviewed disposal.*cancelled.*one of seven.*other six.*three torches survived restart/s)
    assert.match(text, /U05 · Compactor.*preview left the barrel empty.*17 Plant Fibre.*Pressed Felt.*19 Copper Bars.*both bundles.*survived restart/s)
  }
})

test('pack and store fittings distinguish directional filters, samples and child safety', () => {
  const fittings = article(byGuide.get('stowage-fittings'))
  for (const text of [chapter, fittings]) {
    assert.match(text, /Stowage_Input_Filter\.png.*Stowage_Advanced_Pickup\.png.*Stowage_Nesting\.png/s)
    assert.match(text, /Blank Fitting.*Input Filter.*Output Filter.*Gold Bar.*Blue Crystal Shards/s)
    assert.match(text, /32 characters.*Rename.*Right-click a socket.*1, 1, 2, 3, 4 or 5.*Secondary.*Pause.*Enable/s)
    assert.match(text, /Basic.*4.*Default, Exact stack, Item type, In stock.*Advanced.*9.*Category, Source mod, Item data, Durability and Shared tag/s)
    assert.match(text, /empty Allow list blocks everything.*empty Deny list allows everything.*Restore default filter/s)
    assert.match(text, /Input Filter.*Pickup and Restock.*Output Filter.*Deposit and Refill/s)
    assert.match(text, /Nesting.*four Light Leather.*two Gold Bars.*Right-click.*Outer pack.*Pick up in parent first.*Pick up in child first/s)
    assert.match(text, /outer Input Filter.*own enabled Pickup.*slot order.*protected child slots.*one level.*duplicate identities.*pausing or removing Nesting/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /StowageFitting.*first four of nine sample slots.*Input Filter.*Output Filter/s)
    assert.match(text, /Stowage_Nesting.*repeated UUIDs.*grandchildren.*changed outer stack.*replacing the original outer stack/s)
  }
})

test('drawer examples explain the shared balance, capacity limits and explicit manual actions', () => {
  for (const text of [chapter, article(byGuide.get('stowage-drawers'))]) {
    assert.match(text, /Compacting_Drawer_2\.png.*Compacting_Drawer_3\.png.*Armoury\.png/s)
    assert.match(text, /Compacting Drawer 2.*8.*4 Iron Bars and 2 Copper Bars.*Compacting Drawer 3.*8.*6 Iron Bars and 3 Copper Bars.*Armoury.*12.*8 Iron Bars and 4 Light Leather/s)
    assert.match(text, /82 bars.*nine bundles.*one crate.*81 bars.*one bar.*Pipes and controllers see base units.*32 native stacks/s)
    assert.match(text, /4,096 unstackable.*condition and item data.*pocket moves skip equipment/s)
    assert.match(text, /Fit held capacity upgrade.*four capacity sockets.*presses have three.*×8.*×16.*×24.*×32.*2,147,483,647.*1,000 mB/s)
    assert.match(text, /Fit held utility.*paused.*30, 100 or 10 server ticks.*Run once.*16 items or 250 mB/s)
    assert.match(text, /Collector.*16 loose items.*Signal.*one front.*Spring.*250 mB of water/s)
    assert.match(text, /Drip.*25 mB of lava.*water.*lava opposite/s)
    assert.match(text, /Overflow.*Discard surplus.*Confirm discard.*150 ticks.*held stack.*Provider.*Creative mode.*Supply stack.*manual/is)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /visitStock.*stockInputs.*bulkStock.*insertStock.*extractStock/s)
    assert.match(text, /Compaction\.register.*Compaction\.Recipe/)
    assert.match(text, /2 to 64.*unload.*base units/s)
  }
})

test('tray selectors stay literal alongside catalogue item links', () => {
  const example = '@stowage #tools kit'
  assert.deepEqual(guideItemIds('~@source~ ~' + example + '~ @Infinite_Probe'), ['Infinite_Probe'])
  const stores = article(byGuide.get('stowage-stores'))
  assert.ok(stores.includes('<kbd>' + example + '</kbd>'))
  for (const text of [chapter, stores]) {
    assert.match(text, /Find.*@source.*#tag.*@stowage #tools kit.*Every term must match the same stack/s)
    assert.match(text, /Sort by.*Name, Source, Count and Tag.*first tag key alphabetically.*category or subcategory/s)
  }
})

test('conversion, personal settings and paid finishes agree across the walkthroughs', () => {
  for (const text of [chapter, article(byGuide.get('stowage-stores'))]) {
    assert.match(text, /Field Kit.*single-block Hytale furniture chest.*27 slots|single-block Hytale furniture chest.*27 slots.*Field Kit/s)
    assert.match(text, /slots 1 and 3.*Secondary.*Chest.*Barrel.*Confirm conversion.*one kit.*facing.*gap in slot 2.*exact variant/is)
    assert.match(text, /open chest window.*unopened loot.*extra components.*unsafe cargo.*denied access or placement.*refunded kit.*reopen the preview/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-settings'))]) {
    assert.match(text, /Settings.*1–24 characters.*Sort by.*Name.*Source.*Count.*Tag.*entire tray for everyone/s)
    assert.match(text, /Take into.*Inventory first.*Hotbar first.*manual withdrawals.*Remember search.*Remember open tab.*Controls.*Transfers/s)
    assert.match(text, /Use here.*override.*new ID.*Set my default/s)
    assert.match(text, /Use defaults.*clear/i)
    assert.match(text, /64 store records.*Use here.*name of the oldest preset.*Replace oldest.*Back.*cancel/s)
    assert.match(text, /Write card.*Replace preset.*Read card.*Use here.*Set my default.*history, inventory, store ID and permissions stay private/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-finishes'))]) {
    assert.match(text, /Mix dyes.*Indigo.*Saffron.*Fern.*Trim.*Blackwood.*Save to brush.*free/s)
    assert.match(text, /Secondary.*two changed surfaces.*one common blue flower, one common yellow flower and one Blackwood plank/s)
    assert.match(text, /Apply finish.*Matching surfaces are free.*both halves.*two blue flowers, two yellow flowers and two Blackwood planks/is)
    assert.match(text, /Linked stores.*Controller only.*Refresh/s)
    assert.match(text, /Wash both.*two fibre/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /StowageConvert.*Furniture_\*_Chest_Small.*1–27 slots.*placement.*slot indices/s)
    assert.match(text, /StowagePreferences.*64 records.*root store UUID.*StowagePreset.*version 1.*Name.*Order.*Options/s)
    assert.match(text, /Replace oldest.*oldest store ID.*Name, Source, Count or Tag/s)
    assert.match(text, /StowageFinishingTable.*no .*ItemPort.*StowageFinish.*identity.*stock/s)
  }
})

test('two tape recipes pay for sealed groups without adding an empty Column Case recipe', () => {
  const group = previewItems.filter(item => item.guide?.family === 'Tape and Column Cases')
  const get = key => group.find(item => item.id === 'Stowage_' + key)
  const item = get('Column_Case')
  assert.equal(group.length, 3)
  assert.deepEqual(pathsFor(item), [])
  assert.equal(item.maxStack, 1)
  assert.equal(item.guide.route, 'packing')
  assert.match(stowageBills(previewItems, item.id), /Showing 1 of 216.*No Workbench recipe.*Pack a liquid store.*Pack column.*Pack drawer/s)
  const [plain, strong] = [get('Packing_Tape'), get('Reinforced_Tape')].map(tape => pathsFor(tape)[0])
  assert.deepEqual(plain.inputs, [['Ingredient_Fibre', 3], ['Ingredient_Leather_Light', 1]])
  assert.deepEqual(strong.inputs, [['Ingredient_Fibre', 6], ['Ingredient_Bar_Iron', 1], ['Ingredient_Leather_Light', 2]])
  assert.deepEqual([plain.output, strong.output], [1, 4])
  for (const text of [chapter, article(byGuide.get('stowage-columns'))]) {
    assert.match(text, /19,555 mB.*30 characters.*Rename.*same kind per section.*Pack column.*six blocks.*Confirm packing/s)
    assert.match(text, /Pack drawer.*one tape.*four channels.*type lock.*Secondary.*solid support.*Refresh preview.*Deploy.*spend the case once/s)
    assert.match(text, /pipe can invalidate.*refunds the tape.*512 sections.*before payment/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /ColumnCase\.read.*StowageColumn.*Turns.*Sections.*8,589,934,588 mB.*StowageDeployColumn/s)
    assert.match(text, /identical deposit.*expires.*fresh identities.*null face.*intersection.*six faces/s)
  }
})

test('six extra conversions, paid surfaces and inspection preserve physical access rules', () => {
  for (const text of [chapter, article(byGuide.get('stowage-stores'))])
    assert.match(text, /four Christmas chests.*red dotted.*Epic Dungeon Chest.*stolen Goblin Chest.*clearance/s)
  for (const text of [chapter, article(byGuide.get('stowage-finishes'))]) {
    assert.match(text, /Timber frames.*eleven plank families.*two matching planks.*Barrel inlay.*Reverse all.*128 patterns.*two Blackwood planks/s)
    assert.match(text, /Whole column.*This section.*89 finish states.*linked cisterns.*same column twice costs once.*physical section/s)
    assert.match(text, /Add-ons.*Save to brush.*free.*one plain matching ingredient.*changed surface.*old preview expires/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-network'))]) {
    assert.match(text, /Counts.*Samples.*Locks.*Tiers.*Upgrades.*Fill.*hidden label.*eight seconds.*stowage\.network\.inspect/s)
    assert.match(text, /Prune missing links.*Clear orphan.*Claims still apply.*isolated/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    for (const id of ['Christmas_Chest_Small_Green', 'Christmas_Chest_Small_Red', 'Christmas_Chest_Small_RedDotted',
      'Christmas_Chest_Small_White', 'Dungeon_Chest_Epic', 'Goblin_ChestStolen_Small'])
      assert.match(text, new RegExp('Furniture_' + id + '\\b'))
    assert.match(text, /Finish\.barrel.*0 to 127.*FinishPresets\.register.*1–128 exact block item IDs.*one plain item per changed surface.*stale quote/s)
  }
})

test('the Glyph alarm and paged variant reader are identical to the two copyable Lua examples', () => {
  const page = article(byGuide.get('stowage-glyph'))
  const snippets = [...chapter.matchAll(/\x60{3}lua\r?\n([\s\S]*?)\r?\n\x60{3}/g)].map(m => m[1].replaceAll('\r', ''))
  assert.equal(stowageGlyphExamples.length, 2)
  assert.deepEqual(snippets, [...stowageGlyphExamples, ...stowageSignalExample].map(p => p.code))
  assert.equal(page.match(/data-copy-lua/g).length, 2)
  for (const { code } of stowageGlyphExamples) assert.ok(page.includes(esc(code)))
  for (const text of [chapter, page]) {
    assert.match(text, /Data Cable.*Display.*inventory_….*peripheral\.wrap.*LOW 9.*OFFLINE.*row\.nbt.*Slot 1.*pushItems.*pullItems.*tanks\(\)/s)
    assert.match(text, /disables generic listing or item detail.*withholds the catalogue/s)
  }
  for (const text of [notes, article(byGuide.get('stowage-api'))]) {
    assert.match(text, /Peripherals\.registerInventory.*inventory#list.*inventory#getItemDetail.*stowageGlyphRestricted.*disabledGenericMethods=inventory#list/s)
    assert.match(text, /getStockPage.*16 rows.*1–32.*hasMore.*getStockCount.*row\.nbt.*itemVariant.*StockView.*private supply seeds/s)
    assert.match(text, /catalogue is read-only.*getItemDetail\(1\).*pushItems.*pullItems.*returned amount/s)
  }
})

test('the Glyph workshop and both Lattice builds retain their own restart evidence', () => {
  for (const text of [chapter, article(byGuide.get('stowage-compatibility'))]) {
    assert.match(text, /396889fd1.*strict checkMods.*0\.8\.3.*172 Workbench outputs.*seven tested JARs.*8,589,934,588 mB.*315 mB/s)
    assert.match(text, /04b238a72.*five companions.*restricted Glyph.*both boots.*three variants.*LOW 9.*1,750 mB.*retained wrapper/s)
    assert.match(text, /215-item Lattice trial.*b4869ee39.*340a7821c.*extended A04 and A05/s)
    assert.match(text, /216-item Lattice repeat.*9f5583bba.*396889fd1.*4b724e0d8.*restart.*eight tested JARs.*separate playtest ZIP.*28b66017c.*through restart/s)
    assert.match(text, /A04 · Cooking returns.*one dough and one empty tankard.*A05 · Private supply.*seed.*675 copper.*zero.*675 survived restart/s)
  }
})

test('local Stowage chapter links, heading anchors and offline guide routes resolve', () => {
  const files = new Map([['Stowage.md', chapter], ['Stowage-API.md', notes], ['README.md', readFileSync('README.md', 'utf8')]])
  files.set('Stowage-Coverage.md', readFileSync('Stowage-Coverage.md', 'utf8'))
  for (const [name, text] of files) {
    for (const [, url] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (name === 'README.md' && !/stowage/i.test(url)) continue
      if (url.startsWith('https://')) continue
      const [path, anchor] = url.split('#')
      if (path === 'http://127.0.0.1:4173/') {
        const mod = { 'guide/rootstock-scrolls': 'rootstock', 'guide/glyph-display': 'glyph' }[anchor] ?? 'stowage'
        assert.equal(byGuide.get(anchor.slice('guide/'.length))?.mod, mod, url)
        continue
      }
      const target = files.get(path || name) ?? readFileSync(path, 'utf8')
      if (anchor) {
        // GitHub drops the colon in the launcher name when forming the heading anchor.
        const headings = [...target.matchAll(/^#+ (.+)$/gm)].map(match => match[1].toLowerCase().replaceAll(':', '').replaceAll(' ', '-'))
        assert.ok(headings.includes(anchor), name + ' → ' + url)
      }
    }
  }
})

test('the default build, standard workshop, two-bus trial and earlier diagnostic worlds are distinct on both surfaces', () => {
  const compatibility = article(byGuide.get('stowage-compatibility'))
  const author = article(byGuide.get('stowage-api'))
  for (const text of [chapter, compatibility, notes, author]) {
    assert.doesNotMatch(text, /\b\d[\d,]* (?:isolated inventory )?checks (?:on Hytale|before shutdown|passed|after restart)/)
    assert.match(text, /default .*build.*isolated inventory checks.*0\.8\.3.*test items/is)
    assert.match(text, /pack slot edits.*protected slots.*metadata.*once across overlapping/s)
    assert.match(text, /every upgrade path.*slots 64, 65 and 120/s)
    assert.match(text, /Automatic transfers skip upgrade kits.*missing saved contents.*stays unavailable/s)
    assert.match(text, /diagnostic.*0\.8\.3.*0\.7\.7 assets/is)
    assert.match(text, /separate disposable void worlds/)
    assert.match(text, /Infinite API and Stowage ran conversion, personal settings and finishing together through a restart.*All seven development mods also ran these trials/s)
    assert.match(text, /All six kits converted loaded small chests.*exact variants survived.*Changed stock, a nested bag and denied placement/s)
    assert.match(text, /active viewer refused conversion.*denied placement after payment.*kit returned to its hotbar slot.*exact item variant returned to its original chest slot/s)
    assert.match(text, /Two simulated players opened the same store.*previewed a shared Store Card.*search stayed private/s)
    assert.match(text, /both halves of a joined chest.*charged for the barrel and drawer.*saved brush.*moved drawer.*lock and nine items/s)
    assert.match(text, /Both setups placed and reopened all 63 blocks in the tested build.*inventories and fluid cells after restart/s)
    assert.match(text, /card survived restart.*combined source, category and name search.*sorting by tag/is)
    assert.match(text, /plain neighbour.*separate finishes, stock and join.*Copper upgrade and restart/s)
    assert.match(text, /joined pair upgraded to Cobalt.*cedar barrel.*taped three-front barrel.*Travel Trunk/s)
    assert.match(text, /worn Copper Pack to Adamantite.*Refill.*3 to 16 torches.*65 and 120 stayed protected.*closed its old pipe.*Field Pack.*seven torches.*restart/s)
    assert.match(text, /8,000 mB below and 3,000 mB above.*19,000 mB.*Channel 3.*250 mB.*18,750 mB.*fourth channel.*refused lava/s)
    assert.match(text, /Standard .*checkMods.*passed.*matching 0\.8\.3 assets.*111 Workbench outputs.*after reload/s)
    assert.match(text, /seven JARs supplied for the playtest.*strict 0\.8\.3 workshop and reload.*pack and store fitting tests/s)
    assert.match(text, /standalone storage wall test.*matching 0\.8\.3.*after restart.*19 copper bars.*560 mB.*refused extraction/s)
    assert.match(text, /9b45ce5aa.*isolated checks.*full build and strict checkMods passed.*0\.8\.3/s)
    assert.match(text, /seven JARs matched the playtest ZIP checksums.*seven-mod workshop passed before and after restart.*Physical clients.*remain open/s)
    assert.match(text, /I05 · Drill charging.*Gold Fern Pack.*1,500 E.*Circuitry Electric Drill.*slot 2.*512 E.*low-charge model.*988 E.*1,024 E/s)
    assert.match(text, /Withdrawing permission.*existing liquid and energy ports.*Lifting.*restart.*1,750 mB.*only from below.*988 E.*input only/s)
    assert.match(text, /simulated opening the pack, selecting a tool and toggling a fitting.*paused.*stone.*pickaxe.*right-click.*hatchet.*durability.*hotbar slot/s)
    assert.doesNotMatch(text, /real charging trial remains open|preceded dedicated pack utility tests/i)
    assert.match(text, /combined build 3324b9b9c.*Lattice 0\.1\.0 at 4b724e0d8.*seven 0\.9\.0 JARs from 9b45ce5aa.*0\.8\.3.*partial evidence for A01–A08/s)
    assert.match(text, /Lattice 0\.1\.0 at 4b724e0d8.*7 copper ore.*4 in a chest.*displayed 18.*extracting 14.*stockSources\(\).*both readings were 11 before and after reload.*preview left the ore in place/s)
    assert.match(text, /A02 · Priority.*760 copper ore.*40 of 48.*eight from the cell and two from the drawer.*798.*cell was empty/s)
    assert.match(text, /A05 · Compacting.*82 bars.*no extra bundles or crates.*81 bars left one after reload/s)
    assert.match(text, /A06 · Fluids.*250 mB of a 1,000 mB offer.*7,750 to 8,000 mB.*750 mB.*24,000 mB of lava.*9,000 mB stored and 7,000 mB free/s)
    assert.doesNotMatch(text, /still fails even without mods|blocked until a Lattice build|Lattice storage bus remain proposals/i)
    assert.match(text, /simulated inserts refused.*Glyph Field Case.*Circuitry Carry Case.*Kinetic Toolbox/is)
    assert.match(text, /simulated players used the menus.*Pickup collected.*ordinary storage.*confirmed .*Both.*refused.*stale .*Restock.*confirmation/s)
    assert.match(text, /Glyph Rover took one copper ore from the drawer.*Circuitry Item Pipe returned it/)
    assert.match(text, /both diagnostic setups.*restocked torches from a native chest.*refused access through its closed face/s)
    assert.match(text, /open face.*eight copper ore.*accepted only three.*same pack kept the other five/s)
    assert.match(text, /switched off the Rover before saving/)
    assert.match(text, /I08 · Active Rover.*one Copper Bar at shutdown.*Eight remained.*two in the barrel.*delivered the bar once.*eleven bars/s)
    assert.doesNotMatch(text, /reload with the Rover active remains unverified/i)
    assert.match(text, /graphical clients.*native Field Case window.*longer multiplayer runs.*live claims.*sustained network load/is)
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

test('the pack trial links to the released drill while Stowage stays in the preview', () => {
  for (const id of ['stowage-pack-tools', 'stowage-compatibility', 'stowage-api'])
    assert.match(article(byGuide.get(id)), /href="#item\/Circuitry_Electric_Drill">Circuitry Electric Drill<\/a>/)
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

test('Kinetic counts overlapping live sources once in the diagnostic and later parcel run', () => {
  const author = article(byGuide.get('stowage-api'))
  for (const text of [notes, author]) {
    assert.match(text, /development API adds .*ItemPort\.stockSources\(\).*default returns the port itself/s)
    assert.match(text, /live withdrawal view per backing store.*face, permissions, filters and lifetime checks/s)
    assert.match(text, /returned views.*storageBase.*Omit the parent total.*selected view.*next operation/s)
  }
  for (const text of [chapter, article(byGuide.get('stowage-compatibility')), notes, author]) {
    assert.match(text, /Kinetic Stock Links.*0\.8\.3 diagnostic world.*controller.*drawer directly/is)
    assert.match(text, /7 copper ore in the drawer and 4 in the chest as 11.*all-or-nothing order for 12 moved nothing/s)
    assert.match(text, /order for 11 emptied both stores once.*later family test.*real parcel/s)
  }
})

test('compatibility reports the evidence and build for each server check on both surfaces', () => {
  const rows = stowageChecks.flatMap(table => table.rows)
  const expected = [
    ...Array.from({ length: 10 }, (_, i) => 'I' + String(i + 1).padStart(2, '0')),
    ...Array.from({ length: 8 }, (_, i) => 'A0' + (i + 1)),
  ]
  assert.deepEqual(rows.map(([name]) => name.slice(0, 3)), expected)
  const html = article(byGuide.get('stowage-compatibility'))
  assert.match(html, /stowage\.svg.*Planned test with 64 ore.*Glyph_Field_Case.*Circuitry_Carry_Case/s)
  assert.match(html, /worn, carried and placed packs.*chest pairs.*liquid stores.*storage wall.*access points.*Planned network test/s)
  assert.match(html, /Planned network test.*four-bus test used torches.*separate Glyph low-stock alert.*64 ore.*below 80/s)
  for (const [name, outcome, versions, status] of rows) {
    assert.ok(html.includes(name) && html.includes(esc(outcome)), name)
    assert.ok(html.includes(esc(versions)) && html.includes(esc(status)), name)
    assert.equal(search(name.slice(0, 3))[0].href, '#guide/stowage-compatibility')
  }
  for (const text of [html, chapter]) {
    assert.match(text, /Verified covers the stated headless result.*Limited.*next check.*physical client support/s)
    assert.doesNotMatch(text, /All 18 integration checks remain open|I04 remains open|A01 remains open|None<\/td><td>Planned/i)
  }
  const checks = [...chapter.matchAll(/^\| ([IA]\d\d) \|[^|]+\|[^|]+\| (.+?) \| (.+?) \|$/gm)]
  assert.deepEqual(checks.map(match => match.slice(1)), rows.map(([name, , versions, status]) => [name.slice(0, 3), versions, status]))
  assert.match(chapter, /\(Stowage-API\.md\).*\(src\/stowage\.svg\).*18 checks/s)
  assert.match(notes, /0\.9\.0.*Proposed catalogue extension/s)
})
