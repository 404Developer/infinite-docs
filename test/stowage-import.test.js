import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { byItem } from '../src/catalog.js'
import { stowageBench } from '../src/stowage-workshop.js'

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
  return { define, write, lang, run, output, render, cwd }
}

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

test('joined chest, barrel finish and placed pack models are required without adding recipes', t => {
  const { define, write, lang, run, output } = workshop(t)
  write(join(lang, 'extra.lang'), 'name = Test Barrel\ndescription = Example')
  const barrel = define('Test_Barrel', { store: true, overrides: {
    TranslationProperties: { Name: 'extra.name', Description: 'extra.description' },
  } })
  const chest = define('Field_Chest', { store: true })
  const pack = define('Field_Pack')
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  const rows = JSON.parse(output('stowage.json'))
  assert.equal(rows.filter(row => row.id.startsWith('Stowage_Test_Barrel')).length, 1)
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
  define('Test_Pack', { folder: 'duplicate' })
  assert.match(run().stderr, /Duplicate Stowage item Stowage_Test_Pack/)
  assert.deepEqual(output('stowage.json'), original)
})
