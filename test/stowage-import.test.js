import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { byItem } from '../src/catalog.js'
import { workshopCounts } from '../src/stowage.js'
import { pathsFor, recipeSummary, withGuide } from '../src/stowage-paths.js'
import { stowageBench, stowageBills } from '../src/stowage-workshop.js'

// Exercise the CLI in a private workspace. No mod checkout or generated art is
// needed, and synthetic definitions never enter the guide's snapshot.
function workshop(t) {
  const cache = resolve('.cache')
  mkdirSync(cache, { recursive: true })
  const cwd = mkdtempSync(join(cache, 'stowage-test-'))
  t.after(() => {
    assert.equal(dirname(cwd), cache)
    rmSync(cwd, { recursive: true, force: true })
  })
  const root = join(cwd, 'mods/stowage/src/main/resources')
  const icon = readFileSync('data/stowage/Stowage_Drawer.png')
  const render = readFileSync('data/stowage/Drawer.png')
  const lang = join(root, 'Server/Languages/en-US')
  const definitions = join(root, 'Server/Item/Items/Infinite')
  const output = file => readFileSync(join(cwd, 'data', file))
  const run = (...args) => spawnSync(process.execPath, [resolve('tools/stowage.js'), '.', ...args], { cwd, encoding: 'utf8' })
  function write(path, data) {
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, data)
  }
  function model(key) {
    const base = 'Blocks/Infinite/Stowage/' + key
    write(join(root, 'Common', base + '.blockymodel'), '{}')
    write(join(root, 'Common', base + '.png'), render)
    return { CustomModel: base + '.blockymodel', CustomModelTexture: [{ Texture: base + '.png' }] }
  }
  function define(key, { folder = '', store = false, liquid = false, craft = true, overrides } = {}) {
    const id = 'Stowage_' + key
    const item = {
      TranslationProperties: { Name: 'stowage.items.' + id + '.name', Description: 'stowage.items.' + id + '.description' },
      Icon: 'Icons/ItemsGenerated/' + id + '.png',
      MaxStack: store ? 64 : 1,
    }
    const pack = key.endsWith('_Pack')
    if (store || liquid || pack) {
      const component = liquid ? 'StowageCistern' : pack ? 'StowagePlacedPack' : 'StowageCabinet'
      item.Tags = { Infinite: [liquid ? 'FluidPort' : 'ItemPort'] }
      item.BlockType = {
        ...model(key),
        BlockEntity: { Components: { [component]: { Kind: id } } },
        Interactions: { Use: { Interactions: [{ Page: { Id: liquid ? 'StowageCistern' : 'StowageStore' } }] } },
      }
      if (key.endsWith('_Chest')) item.BlockType.State = { Definitions: {
        JoinEast: model(key + '_JoinEast'), JoinWest: model(key + '_JoinWest'),
      } }
      if (key.endsWith('_Barrel')) item.BlockType.State = { Definitions: {
        Flat: model(key + '_Flat'), Cedar: model(key + '_Cedar'), CedarFlat: model(key + '_CedarFlat'),
      } }
      write(join(cwd, 'build/stowage/previews', key + '.png'), render)
    }
    if (pack) {
      item.Tags.Infinite.push('PortableStorage')
      item.Armor = { ArmorSlot: 'Chest', BaseDamageResistance: 0 }
    }
    if (pack || key === 'Return_Tag') {
      item.Interactions = {
        Primary: { Interactions: [{ Type: pack ? 'PlaceBlock' : 'StowageOpenPack' }] },
        Secondary: { Interactions: [{ Type: pack ? 'StowageOpenPack' : 'StowageUseTag' }] },
      }
    }
    if (craft) item.Recipe = {
      Input: [{ ResourceTypeId: 'Wood_Planks', Quantity: 2 }],
      OutputQuantity: 1,
      BenchRequirement: [{ Type: 'Crafting', Id: 'Workbench', Categories: ['Workbench_Tinkering'] }],
    }
    write(join(root, 'Common', item.Icon), icon)
    const path = join(definitions, folder, id + '.json')
    write(path, JSON.stringify({ ...item, ...overrides }))
    return path
  }
  const stores = ['Drawer', 'Field_Chest', 'Store_Controller']
  const keys = [...stores, 'Field_Pack', 'Iron_Kit', 'Return_Tag', 'Pickup', 'Deposit', 'Restock', 'Iron_Pack']
  for (const key of keys) define(key, { store: stores.includes(key), craft: key !== 'Iron_Pack' })
  write(join(lang, 'stowage.lang'), keys.map(key =>
    `items.Stowage_${key}.name = ${key}\nitems.Stowage_${key}.description = Example`).join('\n'))
  return { define, model, write, lang, run, output, render, cwd }
}

test('drawer states validate every readout but only illustrate the selected examples', t => {
  const { cwd, define, write, run, output, render } = workshop(t)
  const path = define('Drawer', { store: true })
  const item = JSON.parse(readFileSync(path))
  const common = join(cwd, 'mods/stowage/src/main/resources/Common')
  const states = {}
  const folder = 'Blocks/Infinite/Stowage/Readout/'
  for (const [shape, count] of [['Digit', 10], ['Pair', 100], ['Level', 9], ['Lock', 1], ['Fitted', 5]]) {
    const model = folder + shape + '.blockymodel'
    write(join(common, model), '{}')
    for (let i = 0; i < count; i++) {
      const name = shape + (count === 1 ? '' : i + Number(shape === 'Fitted'))
      const texture = folder + name + '.png'
      write(join(common, texture), render)
      states['Read' + name] = { CustomModel: model, CustomModelTexture: [{ Texture: texture }] }
    }
  }
  item.BlockType.State = { Definitions: states }
  write(path, JSON.stringify(item))
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  assert.equal(JSON.parse(output('stowage.json')).length, 10)
  assert.deepEqual(output('stowage/ReadLevel8.png'), render)
  assert.throws(() => output('stowage/ReadPair99.png'), { code: 'ENOENT' })
  assert.equal(run('--check').status, 0)
  // A compact state uses the same model and texture as the original definition.
  for (const [state, visual] of Object.entries(states))
    visual.State = { Definitions: { [state]: '*Stowage_Drawer_State_Definitions_' + state } }
  write(path, JSON.stringify(item))
  const compact = run('--check')
  assert.equal(compact.status, 0, compact.stderr)

  delete states.ReadPair99
  write(path, JSON.stringify(item))
  assert.match(run('--check').stderr, /Pair99 readout model/)
})

test('a Column Case requires its original art, single sealed group and Secondary deployment preview', t => {
  const { define, write, lang, run, output, render, cwd } = workshop(t)
  write(join(lang, 'cases.lang'), 'name = Column Case\ndetail = One sealed group')
  write(join(cwd, 'data/stowage-guide.json'), JSON.stringify({
    Stowage_Column_Case: { route: 'packing', detail: 'Pack column', evidence: 'fixture' },
  }))
  const deploy = { Interactions: [{ Type: 'StowageDeployColumn' }] }
  function defineCase(overrides = {}, craft = false) {
    define('Column_Case', { craft, overrides: {
      TranslationProperties: { Name: 'cases.name', Description: 'cases.detail' },
      Interactions: { Secondary: deploy }, ...overrides,
    } })
  }
  defineCase()
  assert.match(run().stderr, /Column_Case\.png/)
  write(join(cwd, 'build/stowage/previews/Column_Case.png'), render)
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  assert.deepEqual(output('stowage/Column_Case.png'), render)
  assert.deepEqual(workshopCounts(JSON.parse(output('stowage.json'))), { items: 11, recipes: 9, stores: 3, liquids: 0, placeable: 5 })
  assert.equal(run('--check').status, 0)
  defineCase({ MaxStack: 2 })
  assert.match(run().stderr, /single sealed group/)
  defineCase({ Interactions: { Primary: deploy } })
  assert.match(run().stderr, /deployment preview/)
  defineCase({}, true)
  assert.match(run().stderr, /Review acquisition after recipe change/)
})

test('illustrated fittings retain both sizes without becoming placeable or importing unrelated previews', t => {
  const { define, write, lang, run, output, render, cwd } = workshop(t)
  const keys = ['Disposal', 'Compactor', 'Compression', 'Copper_Bundle', 'Copper_Crate']
  write(join(lang, 'intake.lang'), keys.map(key => key + ' = ' + key).join('\n'))
  for (const key of keys) {
    const label = 'intake.' + key
    define(key, { overrides: { TranslationProperties: { Name: label, Description: label } } })
  }
  const previews = join(cwd, 'build/stowage/previews')
  write(join(previews, 'Unrelated.png'), render)
  assert.match(run().stderr, /Compactor\.png|Disposal\.png/)
  for (const key of keys) write(join(previews, key + '.png'), render)
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const rows = JSON.parse(output('stowage.json'))
  assert.deepEqual(workshopCounts(rows), { items: 15, recipes: 14, stores: 3, liquids: 0, placeable: 5 })
  for (const key of keys) {
    assert.deepEqual(output('stowage/' + key + '.png'), render)
    assert.deepEqual(output('stowage/Stowage_' + key + '.png'), readFileSync('data/stowage/Stowage_Drawer.png'))
  }
  assert.throws(() => output('stowage/Unrelated.png'), { code: 'ENOENT' })
  assert.equal(run('--check').status, 0)
})

test('the Bedroll has two renders, one recipe and a camp interaction independent of storage', t => {
  const { define, model, write, lang, run, output, render, cwd } = workshop(t)
  write(join(lang, 'stowagewilds.lang'), 'roll = Bedroll\nuse = Deploy the mat')
  const file = define('Bedroll', { overrides: {
    TranslationProperties: { Name: 'stowagewilds.roll', Description: 'stowagewilds.use' },
    Interactions: { Secondary: { Interactions: [{ Type: 'StowageUseFitting' }] } },
    BlockType: {
      ...model('Bedroll'), BlockEntity: { Components: { StowageCamp: {} } },
      Interactions: { Use: { Interactions: [{ Type: 'StowageCampSleep' }] } },
    },
  } })
  for (const name of ['Bedroll', 'Mat']) write(join(cwd, 'build/stowage/previews', name + '.png'), render)
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.deepEqual(workshopCounts(JSON.parse(output('stowage.json'))),
    { items: 11, recipes: 10, stores: 3, liquids: 0, placeable: 6 })
  assert.deepEqual(output('stowage/Mat.png'), render)
  const item = JSON.parse(readFileSync(file, 'utf8'))
  delete item.BlockType.BlockEntity.Components.StowageCamp
  write(file, JSON.stringify(item))
  assert.match(run('--check').stderr, /independent camp component/)
})

test('new families, language namespaces and multiple non-recipe entries round-trip without catalogue links', t => {
  const { define, write, lang, run, output, render, cwd } = workshop(t)
  write(join(lang, 'extra.lang'), '\uFEFFtitle = Test & Store\r\npack = Test Pack\r\n')
  write(join(lang, 'help.lang'), 'title = Detail = <stock>\npack = Test upgrade')
  const store = { Name: 'extra.title', Description: 'help.title' }
  const pack = { Name: 'extra.pack', Description: 'help.pack' }
  define('Test_Store_2', { folder: 'stores', store: true, overrides: { TranslationProperties: store } })
  define('Test_Pack', { folder: 'packs', craft: false, overrides: { TranslationProperties: pack } })
  const file = define('Test_Part', { folder: 'parts', overrides: { TranslationProperties: store, MaxStack: 16 } })
  const item = JSON.parse(readFileSync(file, 'utf8'))
  item.Recipe.Input = [{ ItemId: 'Stowage_Test_Pack', Quantity: 1 }, { ResourceTypeId: 'Test_Wood', Quantity: 3 }]
  item.Recipe.OutputQuantity = 2
  write(file, JSON.stringify(item))

  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const checked = run('--check')
  assert.equal(checked.status, 0, checked.stderr)
  const rows = JSON.parse(output('stowage.json'))
  const extra = rows.filter(row => row.id.startsWith('Stowage_Test_'))
  assert.deepEqual(extra.map(row => row.id), ['Stowage_Test_Pack', 'Stowage_Test_Part', 'Stowage_Test_Store_2'])
  assert.deepEqual(extra.map(row => row.maxStack), [1, 16, 64])
  assert.ok(!('inputs' in extra[0]))
  assert.equal(extra[1].output, 2)
  assert.deepEqual(extra[1].inputs, [['Stowage_Test_Pack', 1], ['Any_Test_Wood', 3]])
  assert.equal(extra[2].description, 'Detail = <stock>')
  assert.deepEqual(output('stowage/Test_Store_2.png'), render)
  const html = stowageBench(rows)
  assert.match(html, /2× Test &amp; Store.*Detail = &lt;stock&gt;/s)
  assert.match(html, /1× Test Pack.*3× Any Test Wood/s)
  assert.match(html, /No Workbench recipe.*Stowage_Iron_Pack.*Stowage_Test_Pack/s)
  assert.doesNotMatch(html, /#item\/(?:Stowage_|Any_Test_Wood)|undefined/)
  assert.equal(byItem.has('Any_Test_Wood'), false)
  assert.equal(byItem.has('Stowage_Test_Pack'), false)

  const original = output('stowage.json')
  write(join(lang, 'help.lang'), 'title = Changed\npack = Test upgrade')
  assert.match(run('--check').stderr, /snapshot has changed at data\/stowage.json/)
  assert.deepEqual(output('stowage.json'), original)
  write(join(lang, 'help.lang'), 'title = Detail = <stock>\npack = Test upgrade')
  const image = join(cwd, 'data/stowage/Stowage_Test_Pack.png')
  const originalIcon = readFileSync(image)
  write(image, render)
  assert.match(run('--check').stderr, /snapshot has changed at data\/stowage\/Stowage_Test_Pack.png/)
  assert.deepEqual(readFileSync(image), render)
  write(image, originalIcon)
  write(join(cwd, 'data/stowage/Unused.png'), render)
  assert.match(run('--check').stderr, /unused Stowage image Unused.png/)
})

test('a mixed batch keeps two grades distinct from their accessories even when names and IDs overlap', t => {
  const { define, lang, write, run, output } = workshop(t)
  const reviewed = {}
  // Synthetic items only. Shared translation keys and ID prefixes must stay local to each family.
  for (const [family, count] of [['Parts', 7], ['Devices', 2], ['Accessories', 3]]) {
    const keys = []
    for (let i = 1; i <= count; i++) {
      const key = 'Test_' + (family === 'Parts' ? 'Part' : family === 'Devices' ? 'Device' : 'Device_1_Card') + '_' + i
      const name = family === 'Devices' ? 'Sample device' : family + ' ' + i
      keys.push('name' + i + ' = ' + name, 'detail' + i + ' = ' + family + ' version ' + i)
      define(key, { folder: family, craft: family !== 'Accessories' || i === 1, overrides: {
        TranslationProperties: { Name: family + '.name' + i, Description: family + '.detail' + i },
      } })
      reviewed['Stowage_' + key] = { family }
    }
    write(join(lang, family + '.lang'), keys.join('\n'))
  }
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const rows = withGuide(JSON.parse(output('stowage.json')), reviewed)
  const added = rows.filter(item => item.guide)
  assert.equal(added.length, 12)
  assert.equal(added.flatMap(pathsFor).length, 10)
  const exact = stowageBills(rows, 'stowage_test_device_1')
  assert.match(exact, /Showing 1 of 22.*Sample device.*Devices version 1/s)
  assert.doesNotMatch(exact, /Device_1_Card|Devices version 2/)
  const cards = stowageBills(rows, '', 'family:Accessories')
  assert.match(cards, /Showing 3 of 22.*Accessories 1.*No Workbench recipe.*Accessories 2.*Accessories 3/s)
  assert.doesNotMatch(cards, /#item\/Stowage_|Operator-issued|Loot|Upgrade/)
  assert.match(stowageBills(rows, '', 'family:Accessories', 'Workbench'), /Showing 1 of 22/)
  assert.ok(added.every(({ id }) => !byItem.has(id)))

  // A pair of operator-issued items must remain searchable without adding recipes or costs.
  const confirmed = { ...reviewed }
  for (const item of added.filter(item => !pathsFor(item).length))
    confirmed[item.id] = { family: 'Test supplies', route: 'admin-only', detail: 'Requires a grant', evidence: 'fixture' }
  const checked = withGuide(JSON.parse(output('stowage.json')), confirmed)
  const supplies = stowageBills(checked, '', 'family:Test supplies')
  assert.match(supplies, /Showing 2 of 22.*No Workbench recipe.*Operator-issued.*Requires a grant.*Operator-issued.*Requires a grant/s)
  assert.doesNotMatch(supplies, /Direct ingredients|#item\/Stowage_/)
  assert.match(stowageBills(checked, '', 'family:Test supplies', 'Workbench'), /No matches/)
  assert.equal(workshopCounts(checked).recipes, workshopCounts(rows).recipes)
  assert.equal(run('--check').status, 0)
})

test('a separate bench, tool and card can use their own language files and visual states', t => {
  const { define, model, write, lang, run, output, render, cwd } = workshop(t)
  write(join(lang, 'workshop', 'titles.lang'), 'bench = Test Bench\nbrush = Test Brush\ncard = Test Card')
  write(join(lang, 'workshop', 'tips.lang'), 'bench = A & B\nbrush = Use <sample>\ncard = Example')
  const names = key => ({ Name: 'titles.' + key, Description: 'tips.' + key })
  const paint = model('swatches/Test')
  const block = {
    ...model('Test_Bench'),
    BlockEntity: { Components: { TestStation: {} } },
    Interactions: { Use: { Interactions: [{ Page: { Id: 'TestMenu' } }] } },
    State: { Definitions: {
      Working: { Light: { Color: '#375' } },
      Painted: { CustomModelTexture: paint.CustomModelTexture },
      Open: model('Test_Bench_Open'),
    } },
  }
  const bench = define('Test_Bench', { folder: 'finish', overrides: {
    TranslationProperties: names('bench'), BlockType: block,
  } })
  write(join(cwd, 'build/stowage/previews/Test_Bench.png'), render)
  const brush = model('Test_Brush')
  define('Test_Brush', { folder: 'finish', overrides: {
    TranslationProperties: names('brush'), Model: brush.CustomModel, Texture: brush.CustomModelTexture[0].Texture,
  } })
  define('Test_Card', { overrides: {
    TranslationProperties: names('card'),
    Recipe: {
      Input: [{ ItemId: 'Stowage_Test_Brush' }, { ResourceTypeId: 'Wood_Planks', Quantity: 2 }],
      BenchRequirement: [{ Type: 'Crafting', Id: 'Workbench', Categories: ['Workbench_Tinkering'] }],
    },
  } })
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  assert.equal(run('--check').status, 0)
  const snapshot = output('stowage.json')
  const rows = JSON.parse(snapshot)
  assert.deepEqual(workshopCounts(rows), { items: 13, recipes: 12, stores: 3, liquids: 0, placeable: 6 })
  assert.deepEqual(output('stowage/Test_Bench.png'), render)
  assert.match(stowageBench(rows), /<option value="blocks">Other blocks<\/option>/)
  assert.match(stowageBills(rows, '', 'blocks'), /Showing 1 of 13.*Test Bench.*A &amp; B/s)
  const tools = stowageBills(rows, 'Test Brush', 'tools')
  assert.match(tools, /Showing 2 of 13.*Use &lt;sample&gt;.*Test Card.*1× Test Brush/s)
  assert.doesNotMatch(tools, /#item\/Stowage_|Test Bench/)

  const item = JSON.parse(readFileSync(bench, 'utf8'))
  item.BlockType.State.Definitions.Painted.CustomModelTexture.push({ Texture: 'Blocks/missing.png' })
  write(bench, JSON.stringify(item))
  assert.match(run().stderr, /Test_Bench state Painted missing Blocks\/missing.png/)
  assert.deepEqual(output('stowage.json'), snapshot)
  delete item.BlockType.BlockEntity
  delete item.BlockType.State.Definitions.Painted
  write(bench, JSON.stringify(item))
  assert.equal(run('--check').status, 0, 'a stateless menu needs no inventory component')
})

test('the finishing bench has a menu of its own and the brush stays with the tools', t => {
  const { define, model, write, lang, run, output } = workshop(t)
  write(join(lang, 'finish.lang'), 'bench = Test station\nbrush = Test brush\nhint = Example')
  const block = {
    ...model('Finishing_Bench'),
    BlockEntity: { Components: { StowageFinishingTable: {} } },
    Interactions: { Use: { Interactions: [{ Page: { Id: 'StowageFinishing' } }] } },
  }
  const bench = define('Finishing_Bench', { overrides: {
    TranslationProperties: { Name: 'finish.bench', Description: 'finish.hint' }, BlockType: block,
  } })
  const brush = define('Finishing_Brush', { overrides: {
    TranslationProperties: { Name: 'finish.brush', Description: 'finish.hint' },
    Interactions: { Secondary: { Interactions: [{ Type: 'StowageUseBrush' }] } },
  } })
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const rows = JSON.parse(output('stowage.json'))
  assert.deepEqual(workshopCounts(rows), { items: 12, recipes: 11, stores: 3, liquids: 0, placeable: 6 })
  assert.match(stowageBench(rows), /<option value="StowageFinishingTable">Finishing benches<\/option>/)
  assert.match(stowageBills(rows, '', 'StowageFinishingTable'), /Showing 1 of 12.*Test station/s)
  assert.match(stowageBills(rows, 'Test brush', 'tools'), /Showing 1 of 12.*Test brush/s)
  for (const [file, property, expected] of [
    [bench, 'BlockEntity', /needs a separate StowageFinishingTable component/],
    [bench, 'Interactions', /finishing menu/],
    [brush, 'Interactions', /brush interaction/],
  ]) {
    const original = readFileSync(file)
    const item = JSON.parse(original)
    delete (item.BlockType ?? item)[property]
    write(file, JSON.stringify(item))
    assert.match(run('--check').stderr, expected)
    write(file, original)
  }
})

test('conversion kits keep separate recipes and require matching secondary interactions', t => {
  const { define, write, lang, run, output } = workshop(t)
  write(join(lang, 'kits.lang'), 'name = Test Kit\ndescription = Example')
  const Interactions = { Secondary: { Interactions: [{ Type: 'StowageConvert' }] } }
  define('Field_Kit', { overrides: {
    TranslationProperties: { Name: 'kits.name', Description: 'kits.description' }, Interactions,
  } })
  assert.match(run().stderr, /Stowage_Iron_Kit conversion interaction/)
  define('Iron_Kit', { overrides: { Interactions } })
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const kits = JSON.parse(output('stowage.json')).filter(row => row.id.endsWith('_Kit'))
  assert.deepEqual(kits.map(row => row.id), ['Stowage_Iron_Kit', 'Stowage_Field_Kit'])
  assert.ok(kits.every(row => row.inputs && !row.component && !row.placeable))
})

test('joined chest, barrel finish and placed pack models are required without adding recipes', t => {
  const { define, model, write, lang, run, output, render, cwd } = workshop(t)
  write(join(lang, 'extra.lang'), 'name = Test Barrel\ndescription = Example')
  const barrel = define('Test_Barrel', { store: true, overrides: {
    TranslationProperties: { Name: 'extra.name', Description: 'extra.description' },
  } })
  const chest = define('Field_Chest', { store: true })
  const item = JSON.parse(readFileSync(chest))
  const states = item.BlockType.State.Definitions
  const swatch = model('swatches/Red_Blue')
  states.Default_Finish_Red_Blue = { CustomModelTexture: swatch.CustomModelTexture }
  states.JoinEast_Finish_Red_Blue = { ...states.JoinEast, ...states.Default_Finish_Red_Blue }
  write(chest, JSON.stringify(item))
  const previews = join(cwd, 'build/stowage/previews')
  write(join(previews, 'Field_Chest_JoinEast_Red_Blue.png'), render)
  write(join(previews, 'Field_Chest_JoinWest_Red_Blue.png'), render)
  const pack = define('Field_Pack')
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  const rows = JSON.parse(output('stowage.json'))
  assert.deepEqual(workshopCounts(rows), { items: 11, recipes: 10, stores: 4, liquids: 0, placeable: 6 })
  assert.equal(rows.filter(row => row.id.startsWith('Stowage_Test_Barrel')).length, 1)
  assert.deepEqual(output('stowage/Field_Chest_JoinEast_Red_Blue.png'), render)
  assert.throws(() => output('stowage/Field_Chest_JoinWest_Red_Blue.png'), { code: 'ENOENT' })
  assert.equal(run('--check').status, 0)
  for (const [path, state, expected] of [
    [chest, 'JoinWest', /Field_Chest_JoinWest block model/],
    [barrel, 'CedarFlat', /Test_Barrel_CedarFlat block model/],
    [pack, null, /Field_Pack block model/],
  ]) {
    const original = readFileSync(path)
    const item = JSON.parse(original.toString())
    if (state) delete item.BlockType.State.Definitions[state]
    else delete item.BlockType.CustomModel
    write(path, JSON.stringify(item))
    assert.match(run('--check').stderr, expected)
    write(path, original)
  }
  states.JoinEast_Finish_Red_Blue.CustomModel = 'Blocks/missing.blockymodel'
  write(chest, JSON.stringify(item))
  assert.match(run('--check').stderr, /Field_Chest state JoinEast_Finish_Red_Blue missing Blocks\/missing.blockymodel/)
})

test('liquid stores require their own component, port tag and menu', t => {
  const { define, write, lang, run, output } = workshop(t)
  write(join(lang, 'tank.lang'), 'name = Test Tank\ndescription = Example')
  const path = define('Test_Tank', { liquid: true, overrides: {
    TranslationProperties: { Name: 'tank.name', Description: 'tank.description' },
  } })
  assert.equal(run().status, 0)
  const rows = JSON.parse(output('stowage.json'))
  assert.equal(rows.find(i => i.id === 'Stowage_Test_Tank').component, 'StowageCistern')
  const item = JSON.parse(readFileSync(path, 'utf8'))
  write(path, JSON.stringify({ ...item, Tags: { Infinite: ['ItemPort'] } }))
  assert.match(run().stderr, /missing FluidPort/)
  item.BlockType.Interactions.Use.Interactions[0].Page.Id = 'StowageStore'
  write(path, JSON.stringify(item))
  assert.match(run().stderr, /StowageCistern/)
  item.BlockType.BlockEntity.Components.StowageCistern.Kind = 'Stowage_Other'
  write(path, JSON.stringify(item))
  assert.match(run().stderr, /mismatched block kind/)
  delete item.BlockType.BlockEntity
  item.BlockType.Interactions.Use.Interactions[0].Page.Id = 'StowageCistern'
  write(path, JSON.stringify(item))
  assert.match(run().stderr, /needs one recognised storage component/)
})

test('ambiguous or incomplete inputs fail before overwriting the snapshot', t => {
  const { define, write, lang, run, output } = workshop(t)
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const original = output('stowage.json')
  const ref = { Name: 'extra.name', Description: 'extra.description' }
  const file = define('Test_Pack', { craft: false, overrides: { TranslationProperties: ref } })
  write(join(lang, 'extra.lang'), 'name = A')
  assert.match(run().stderr, /missing English description extra.description/)
  write(join(lang, 'extra.lang'), 'name = A\nname = B\ndescription = Example')
  assert.match(run().stderr, /Duplicate English translation extra.name/)
  write(join(lang, 'extra.lang'), 'name = A\ndescription = Example')
  const item = JSON.parse(readFileSync(file, 'utf8'))
  write(file, JSON.stringify({ ...item, Tags: { Infinite: ['ItemPort'] } }))
  assert.match(run().stderr, /missing PortableStorage/)
  write(file, JSON.stringify({ ...item, Armor: { ArmorSlot: 'Chest', BaseDamageResistance: 1 } }))
  assert.match(run().stderr, /Stowage_Test_Pack/)
  write(file, JSON.stringify({ ...item, Recipe: {} }))
  assert.match(run().stderr, /unsupported bench/)
  const craft = define('Test_Pack', { overrides: { TranslationProperties: ref } })
  const recipe = JSON.parse(readFileSync(craft, 'utf8'))
  recipe.Recipe.Input = [{ ItemId: 'Stowage_Unknown', Quantity: 1 }]
  write(file, JSON.stringify(recipe))
  assert.match(run().stderr, /unknown ingredient Stowage_Unknown/)
  recipe.Recipe.Input = [{ ItemId: 'Ingredient_Fibre', Quantity: 0 }]
  write(file, JSON.stringify(recipe))
  assert.match(run().stderr, /invalid ingredient/)
  recipe.Recipe.Input = [{ ItemId: 'Ingredient_Fibre' }]
  recipe.Recipe.Output = [{ ItemId: 'Stowage_Test_Pack', Quantity: 2 }]
  write(file, JSON.stringify(recipe))
  assert.match(run().stderr, /conflicting output quantities/)
  define('Test_Pack', { folder: 'duplicate' })
  assert.match(run().stderr, /Duplicate Stowage item Stowage_Test_Pack/)
  assert.deepEqual(output('stowage.json'), original)
})

test('alternative recipes, shared artwork and station requirements round-trip without double billing', t => {
  const { define, write, output, lang, run, render, cwd } = workshop(t)
  const root = join(cwd, 'mods/stowage/src/main/resources')
  const recipes = join(root, 'Server/Item/Recipes/More')
  write(join(lang, 'addons', 'forms.lang'), 'part = Sample fitting\nother = Offcut')
  write(join(lang, 'tips.lang'), 'note = Test description')
  write(join(root, 'Common/Icons/Samples/Handmade.png'), render)
  const names = key => ({ Name: 'forms.' + key, Description: 'tips.note' })
  const alternative = {
    Input: [{ ItemId: 'Ingredient_Fibre', Quantity: 7 }],
    OutputQuantity: 2,
    BenchRequirement: [
      { Type: 'Crafting', Id: 'Test_Lathe', Categories: ['Test_Lathe_Forms'], RequiredTierLevel: 2 },
      { Type: 'Crafting', Id: 'Test_Table' },
    ],
  }
  define('Test_Kit', { folder: 'forms', overrides: {
    TranslationProperties: names('part'), Icon: 'Icons/Samples/Handmade.png', Recipes: [alternative],
  } })
  define('Test_Offcut', { craft: false, overrides: { TranslationProperties: names('other') } })
  const process = {
    Input: [{ ItemId: 'Ingredient_Bar_Copper', Quantity: 5 }],
    PrimaryOutput: { ItemId: 'Stowage_Test_Kit', Quantity: 4 },
    Output: [{ ItemId: 'Stowage_Test_Kit', Quantity: 4 }, { ItemId: 'Stowage_Test_Offcut' }],
    BenchRequirement: [{ Type: 'Processing', Id: 'Test_Kiln' }], TimeSeconds: 1.5,
  }
  const recipe = join(recipes, 'nested', 'Bake_Fitting.json')
  write(recipe, '\uFEFF' + JSON.stringify(process))
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(run('--check').status, 0)
  const snapshot = output('stowage.json')
  const rows = JSON.parse(snapshot)
  const part = rows.find(item => item.id === 'Stowage_Test_Kit')
  assert.deepEqual(output('stowage/Stowage_Test_Kit.png'), render)
  assert.deepEqual(pathsFor(part).map(path => path.output), [1, 2, 4])
  assert.deepEqual(pathsFor(part).map(path => path.stations.length), [1, 2, 1])
  assert.equal(workshopCounts(rows).recipes, 12)
  assert.equal(recipeSummary(rows), '12 recipes')
  assert.match(stowageBench(rows), /Recipes by station.*data-station.*Test Kiln/s)
  const all = stowageBills(rows, part.id)
  assert.match(all, /Showing 1 of 12.*Option 1.*Workbench.*Option 2.*Test Lathe.*Forms.*Tier 2.*Test Table.*Option 3.*Test Kiln.*1.5 s.*Also produces.*Offcut/s)
  assert.doesNotMatch(all, /Direct ingredients|#item\/Stowage_/)
  assert.match(stowageBills(rows, 'Bake_Fitting'), /Showing 1 of 12/)
  assert.match(stowageBills(rows, 'Stowage_Test_Offcut'), /No primary recipe.*By-product of Sample fitting/s)
  assert.match(stowageBills(rows, part.id, '', 'Test_Kiln'), /Direct ingredients.*5× .*Copper Bar.*4× Sample fitting/s)
  for (const station of ['Test_Table', 'Test_Lathe']) {
    const single = stowageBills(rows, part.id, '', station)
    assert.match(single, /Direct ingredients.*7× .*Plant Fibre.*2× Sample fitting/s)
    assert.doesNotMatch(single, /Copper Bar|14×|Option 2/)
  }
  const duplicate = join(recipes, 'Bake_Fitting.json')
  for (const [patch, message] of [
    [{ PrimaryOutput: { ItemId: 'Stowage_Test_Offcut' } }, /mismatched primary output/],
    [{ Output: [{ ItemId: 'Stowage_Unknown' }] }, /unknown output/],
    [{ Output: [process.Output[0], { ...process.Output[1], Chance: 0.1 }] }, /unsupported recipe field Chance/],
    [{ Input: [{ ...process.Input[0], Metadata: { Colour: 'red' } }] }, /unsupported recipe field Metadata/],
    [{ Output: [], PrimaryOutput: undefined }, /missing recipe output/],
    [{ BenchRequirement: [{ Type: 'Crafting', Id: '' }] }, /invalid station/],
  ]) {
    write(recipe, JSON.stringify({ ...process, ...patch }))
    assert.match(run().stderr, message)
    assert.deepEqual(output('stowage.json'), snapshot)
  }
  write(recipe, JSON.stringify(process))
  write(duplicate, JSON.stringify(process))
  assert.match(run('--check').stderr, /Duplicate Stowage recipe/)
})

test('six translated canvas colours per tier share the natural model and add no recipes', t => {
  const { cwd, define, run, write, output, lang, render } = workshop(t)
  const common = join(cwd, 'mods/stowage/src/main/resources/Common')
  const grades = ['Field', 'Copper', 'Iron', 'Gold', 'Cobalt', 'Adamantite']
  const shades = { Red: 'Madder', Yellow: 'Saffron', Blue: 'Indigo', Orange: 'Amber', Green: 'Fern', Violet: 'Heather' }
  const lines = []
  const natural = []
  const files = new Map()
  for (const tier of grades) {
    const base = tier + '_Pack'
    const model = 'Items/Infinite/Stowage/' + base + '.blockymodel'
    write(join(common, model), '{}')
    if (!['Field', 'Iron'].includes(tier)) {
      define(base, { craft: false })
      natural.push('items.Stowage_' + base + '.name = ' + tier + ' Pack', 'items.Stowage_' + base + '.description = Natural')
    }
    for (const [colour, name] of Object.entries(shades)) {
      const key = tier + '_' + colour + '_Pack'
      const ref = 'items.Stowage_' + key
      lines.push(ref + '.name = ' + tier + ' ' + name + ' Pack', ref + '.description = Dyed canvas')
      const file = define(key, { craft: false })
      const item = JSON.parse(readFileSync(file))
      item.Model = model
      item.Texture = 'Items/Infinite/Stowage/' + key + '.png'
      write(join(common, item.Texture), render)
      item.BlockType.CustomModel = 'Blocks/Infinite/Stowage/' + base + '.blockymodel'
      item.TranslationProperties = { Name: 'stowagecanvas.' + ref + '.name', Description: 'stowagecanvas.' + ref + '.description' }
      files.set(key, file)
      write(file, JSON.stringify(item))
    }
  }
  write(join(lang, 'stowage.lang'), readFileSync(join(lang, 'stowage.lang'), 'utf8') + '\n' + natural.join('\n'))
  write(join(lang, 'stowagecanvas.lang'), lines.join('\n'))
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(run('--check').status, 0)
  const snapshot = output('stowage.json')
  const rows = JSON.parse(snapshot)
  assert.equal(rows.filter(item => item.canvas).length, 36)
  assert.deepEqual(workshopCounts(rows), { items: 50, recipes: 9, stores: 3, liquids: 0, placeable: 45 })
  const html = stowageBills(rows, '', 'canvas')
  assert.ok(stowageBench(rows).includes('<option value="canvas">Dyed packs</option>'))
  assert.match(html, /Showing 36 of 50.*Carry the Copper Pack.*Fittings → Canvas.*press Dye/s)
  assert.doesNotMatch(html, /Direct ingredients|Acquisition unconfirmed|Upgrade ·|#item\/Stowage_/)
  assert.match(stowageBills(rows, '', 'StowagePlacedPack'), /Showing 6 of 50/)
  for (const tier of grades) {
    for (const [colour, name] of Object.entries(shades)) {
      const key = tier + '_' + colour + '_Pack'
      const item = rows.find(row => row.id === 'Stowage_' + key)
      assert.equal(item.name, tier + ' ' + name + ' Pack')
      assert.deepEqual(item.canvas, { base: 'Stowage_' + tier + '_Pack', colour })
      assert.deepEqual(pathsFor(item), [])
      assert.equal(item.component, 'StowagePlacedPack')
      assert.ok(html.includes(item.name))
      assert.deepEqual(output('stowage/' + key + '.png'), render)
      assert.equal(byItem.has(item.id), false)
    }
  }
  assert.match(stowageBills(rows, 'Indigo', 'canvas'), /Showing 6 of 50/)
  assert.match(stowageBills(rows, 'Stowage_Field_Blue_Pack'), /Showing 1 of 50.*Field Indigo Pack/s)
  assert.throws(() => withGuide(rows, { Stowage_Field_Blue_Pack: { route: 'loot', detail: 'test', evidence: 'test' } }),
    /Conflicting canvas acquisition/)
  const file = files.get('Field_Blue_Pack')
  const original = JSON.parse(readFileSync(file))
  for (const [change, error] of [
    [item => { item.MaxStack = 2 }, /canvas stack size/],
    [item => { item.Model = 'Items/Infinite/Stowage/Iron_Pack.blockymodel' }, /worn model/],
    [item => { item.Texture = 'Items/Infinite/Stowage/Field_Red_Pack.png' }, /canvas texture/],
    [item => { item.BlockType.CustomModel = 'Blocks/Infinite/Stowage/Iron_Pack.blockymodel' }, /block model/],
    [item => { delete item.BlockType }, /recognised storage component/],
    [item => { item.Recipe = { Input: [{ ItemId: 'Ingredient_Fibre' }], BenchRequirement: [{ Type: 'Crafting', Id: 'Workbench' }] } },
      /Review canvas acquisition/],
  ]) {
    const item = structuredClone(original)
    change(item)
    write(file, JSON.stringify(item))
    assert.match(run().stderr, error)
    assert.deepEqual(output('stowage.json'), snapshot)
  }
})

test('network definitions alongside packs keep passive links distinct from transfer ports', t => {
  const { define, run, write, lang, output } = workshop(t)
  write(join(lang, 'links.lang'), 'name = Item\ndescription = Example')
  const files = new Map()
  for (const key of ['Store_Access', 'Store_Connector', 'Wall_Link', 'Store_Input', 'Store_Output', 'Store_IO']) {
    const file = define(key, { store: true, overrides: { TranslationProperties: { Name: 'links.name', Description: 'links.description' } } })
    const item = JSON.parse(readFileSync(file))
    if (key !== 'Store_Access') item.BlockType.Interactions.Use.Interactions[0].Page.Id = 'StowageNetwork'
    if (['Store_Connector', 'Wall_Link'].includes(key)) delete item.Tags
    write(file, JSON.stringify(item))
    files.set(key, file)
  }
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  const snapshot = output('stowage.json')
  assert.deepEqual(workshopCounts(JSON.parse(snapshot)), { items: 16, recipes: 15, stores: 9, liquids: 0, placeable: 11 })
  for (const [key, change, error] of [
    ['Store_Access', item => { item.BlockType.Interactions.Use.Interactions[0].Page.Id = 'StowageNetwork' }, /Store_Access menu/],
    ['Store_Connector', item => { item.Tags = { Infinite: ['ItemPort'] } }, /unexpected ItemPort/],
    ['Store_Output', item => { delete item.Tags }, /missing ItemPort/],
    ['Store_Input', item => { item.BlockType.Interactions.Use.Interactions[0].Page.Id = 'StowageStore' }, /Store_Input menu/],
  ]) {
    const file = files.get(key)
    const previous = readFileSync(file)
    const item = JSON.parse(previous)
    change(item)
    write(file, JSON.stringify(item))
    assert.match(run().stderr, error)
    assert.deepEqual(output('stowage.json'), snapshot)
    write(file, previous)
  }
})

test('only reviewed acquisition paths can label non-recipe items or create new workshop families', t => {
  const { define, write, output, lang, run, cwd } = workshop(t)
  const guide = {}
  const routes = ['upgrade', 'loot', 'admin-only']
  write(join(lang, 'example.lang'), 'name = Example\ndescription = Sample')
  // A new item with a familiar suffix can still be an ordinary tool.
  define('Example_Pack', { overrides: {
    BlockType: undefined, Armor: undefined, Tags: undefined, Interactions: undefined,
    TranslationProperties: { Name: 'example.name', Description: 'example.description' },
  } })
  for (const [i, route] of [...routes, null].entries()) {
    const key = 'Example_' + i
    define(key, { craft: false, overrides: { TranslationProperties: { Name: 'example.name', Description: 'example.description' } } })
    if (route) guide['Stowage_' + key] = { route, family: 'Samples & tools', detail: 'Use <example>', evidence: 'fixture' }
  }
  const path = join(cwd, 'data/stowage-guide.json')
  write(path, JSON.stringify(guide))
  const imported = run()
  assert.equal(imported.status, 0, imported.stderr)
  const snapshot = output('stowage.json')
  const rows = withGuide(JSON.parse(snapshot), guide)
  assert.match(stowageBills(rows, 'Stowage_Example_Pack', 'tools'), /Showing 1 of 15.*Direct ingredients/s)
  const family = stowageBills(rows, '', 'family:Samples & tools')
  assert.match(stowageBench(rows), /Samples &amp; tools/)
  assert.match(family, /Showing 3 of 15.*Upgrade.*Loot.*Operator-issued.*Use &lt;example&gt;/s)
  assert.doesNotMatch(family, /Direct ingredients|<example>|#item\/Stowage_/)
  const unknown = stowageBills(rows, 'Stowage_Example_3')
  assert.match(unknown, /Acquisition unconfirmed/)
  assert.doesNotMatch(unknown, /Upgrade|Loot|Operator-issued/)
  for (const [id, data, message] of [
    ['Stowage_Unknown', guide.Stowage_Example_0, /Unknown Stowage guide item/],
    ['Stowage_Example_3', { route: 'loot' }, /Invalid family or acquisition/],
    ['Stowage_Example_3', { ...guide.Stowage_Example_0, route: 'guess' }, /Invalid family or acquisition/],
    ['Stowage_Field_Pack', guide.Stowage_Example_0, /Review acquisition after recipe change/],
  ]) {
    write(path, JSON.stringify({ ...guide, [id]: data }))
    assert.match(run().stderr, message)
    assert.deepEqual(output('stowage.json'), snapshot)
  }
})
