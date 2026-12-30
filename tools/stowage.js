// Keep this unreleased snapshot separate from the item and recipe catalogues.
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, isAbsolute, join } from 'node:path'
import { pathsFor, recipeSummary, withGuide } from '../src/stowage-paths.js'
import { addRecipes } from './stowage-recipes.js'
import { frontExamples, frontReading } from '../src/stowage-readouts.js'

const repo = process.argv.slice(2).find(arg => arg !== '--check') ?? '../infinite-mods'
const root = join(repo, 'mods/stowage/src/main/resources')
const dir = join(root, 'Server/Item/Items')
const english = join(root, 'Server/Languages/en-US')
const previews = join(repo, 'build/stowage/previews')
const renders = new Set(readdirSync(previews))
const check = process.argv.includes('--check')

function paths(folder, extension) {
  return readdirSync(folder, { recursive: true }).filter(file => file.endsWith(extension)).sort()
}

// Hytale prefixes keys with the language filename. A name and its description
// can come from different files, even when two files share the same short keys.
const labels = new Map()
for (const file of paths(english, '.lang')) {
  const namespace = basename(file, '.lang')
  for (const line of readFileSync(join(english, file), 'utf8').split(/\r?\n/)) {
    const entry = /^([\w.-]+)\s*=\s*(.*)$/.exec(line.trim())
    if (!entry) continue
    const key = namespace + '.' + entry[1]
    assert.ok(!labels.has(key), 'Duplicate English translation ' + key + ' in ' + file)
    labels.set(key, entry[2])
  }
}

const definitions = new Map()
for (const file of paths(dir, '.json')) {
  const id = basename(file, '.json')
  assert.match(id, /^Stowage_[\w-]+$/, file)
  assert.ok(!definitions.has(id), 'Duplicate Stowage item ' + id + ' in ' + file)
  definitions.set(id, join(dir, file))
}

// Keep the illustrated first trip in reading order. Discover additional
// definitions separately so new families need no entry in this list.
const layout = ['Field_Chest', 'Drawer', 'Store_Controller']
// Selected fittings need full-size renders even when they have no block form.
const illustrated = new Set([...layout, 'Disposal', 'Compactor', 'Bedroll', 'Creature_Carrier', 'Advanced_Creature_Carrier',
  'Stack_1_5', 'Stack_4', 'Stack_Divide_8', 'Compression', 'Copper_Bundle', 'Copper_Crate',
  'Feeding', 'Advanced_Feeding', 'Consumable', 'Advanced_Consumable', 'Experience_Pump',
  'Portable_Anvil', 'Portable_Smithy', 'Reel_Player', 'Advanced_Reel_Player',
  'Field_Reel_Rain', 'Field_Reel_Hearth', 'Field_Reel_Shore', 'Creative_Supply', 'Infinite_Supply',
  'Crafting_Grid', 'Stonecutter', 'Furnace', 'Smoker', 'Blast_Furnace',
  'Automatic_Furnace', 'Automatic_Smoker', 'Automatic_Blast_Furnace', 'Packing_Tape', 'Column_Case'])
const grades = ['Field', 'Copper', 'Iron', 'Gold', 'Cobalt', 'Adamantite']
// PackCanvas.SWATCHES defines these six changes of shell. Keep the translated
// display name (e.g. Indigo) separate from the colour in the asset ID (Blue).
const canvasColours = ['Red', 'Yellow', 'Blue', 'Orange', 'Green', 'Violet']
const firstTrip = [...layout, 'Field_Pack', 'Iron_Kit', 'Return_Tag', 'Pickup', 'Deposit', 'Restock', 'Iron_Pack']
  .map(key => 'Stowage_' + key)
for (const id of firstTrip) assert.ok(definitions.has(id), 'Missing first-trip item ' + id)
const additional = [...definitions.keys()].filter(id => !firstTrip.includes(id)).sort()

const files = new Map()
const recipes = []
function image(file, source) {
  const bytes = readFileSync(source)
  assert.equal(bytes.readUInt32BE(0), 0x89504e47, source)
  assert.equal(bytes.subarray(-8, -4).toString('ascii'), 'IEND', source)
  assert.ok(!files.has('data/stowage/' + file), 'Duplicate Stowage image ' + file)
  files.set('data/stowage/' + file, bytes)
}

// A state can share its model with the base block and override just the texture.
// Verify every declared resource, without making states into items or recipes.
const verifiedAssets = new Set()
function checkAsset(path, extension, label) {
  assert.ok(typeof path === 'string' && path.endsWith(extension) &&
    !isAbsolute(path) && !path.split(/[\\/]/).includes('..'), label + ' invalid ' + extension + ' reference')
  if (verifiedAssets.has(path)) return
  assert.ok(existsSync(join(root, 'Common', path)), label + ' missing ' + path)
  verifiedAssets.add(path)
}

function checkVisuals(block, label) {
  if (block.CustomModel !== undefined) checkAsset(block.CustomModel, '.blockymodel', label)
  if (block.CustomModelAnimation !== undefined) checkAsset(block.CustomModelAnimation, '.blockyanim', label)
  if (block.CustomModelTexture !== undefined) {
    assert.ok(Array.isArray(block.CustomModelTexture) && block.CustomModelTexture.length, label + ' missing textures')
    for (const entry of block.CustomModelTexture) checkAsset(entry?.Texture, '.png', label)
  }
}

// Existing packs and stores have required appearances as well as optional states.
function checkModel(block, key, model = key) {
  const folder = 'Blocks/Infinite/Stowage/'
  assert.equal(block?.CustomModel, folder + model + '.blockymodel', key + ' block model')
  assert.equal(block.CustomModelTexture?.[0]?.Texture, folder + key + '.png', key + ' block texture')
}

// The Drawer hosts the world's numeric labels as block states. Validate the
// whole alphabet, but only copy the original tiles used by the guide.
function checkReadouts(states) {
  const folder = 'Blocks/Infinite/Stowage/Readout/'
  const examples = new Set(frontExamples.flatMap(row => frontReading(row).tiles))
  for (const [group, start, end] of [['Digit', 0, 9], ['Pair', 0, 99], ['Level', 0, 8], ['Lock', 0, 0], ['Fitted', 1, 5]]) {
    for (let n = start; n <= end; n++) {
      const name = group === 'Lock' ? group : group + n
      const state = states['Read' + name]
      assert.equal(state?.CustomModel, folder + group + '.blockymodel', name + ' readout model')
      const texture = folder + name + '.png'
      assert.equal(state.CustomModelTexture?.[0]?.Texture, texture, name + ' readout texture')
      if (examples.delete(name)) image('Read' + name + '.png', join(root, 'Common', texture))
    }
  }
  assert.equal(examples.size, 0, 'Missing a front illustration')
}

function readItem(id) {
  const key = id.slice('Stowage_'.length)
  const grade = grades.find(tier => key.startsWith(tier + '_'))
  const kind = grade && key.slice(grade.length + 1)
  const colour = canvasColours.find(shade => kind === shade + '_Pack')
  const basePack = colour && grade + '_Pack'
  const item = JSON.parse(readFileSync(definitions.get(id), 'utf8').replace(/^\uFEFF/, ''))
  const refs = item.TranslationProperties
  const name = labels.get(refs?.Name)
  const description = labels.get(refs?.Description)
  assert.ok(name, id + ' missing English name ' + refs?.Name)
  assert.ok(description, id + ' missing English description ' + refs?.Description)
  if (firstTrip.includes(id)) {
    assert.ok(refs.Name.endsWith('.items.' + id + '.name'), id + ' unexpected name key')
    assert.ok(refs.Description.endsWith('.items.' + id + '.description'), id + ' unexpected description key')
  }
  assert.ok(Number.isSafeInteger(item.MaxStack) && item.MaxStack > 0, id + ' invalid stack limit')
  checkAsset(item.Icon, '.png', id + ' icon')
  image(id + '.png', join(root, 'Common', item.Icon))
  if (item.Model !== undefined) checkAsset(item.Model, '.blockymodel', id)
  if (item.Texture !== undefined) checkAsset(item.Texture, '.png', id)
  if (colour) {
    assert.ok(definitions.has('Stowage_' + basePack), id + ' missing natural pack')
    assert.equal(item.MaxStack, 1, id + ' canvas stack size')
    assert.equal(item.Model, 'Items/Infinite/Stowage/' + basePack + '.blockymodel', id + ' worn model')
    assert.equal(item.Texture, 'Items/Infinite/Stowage/' + key + '.png', id + ' canvas texture')
  }
  const block = item.BlockType
  const components = block?.BlockEntity?.Components
  const types = ['StowageCabinet', 'StowageCistern', 'StowagePlacedPack'].filter(type => components?.[type])
  const page = block?.Interactions?.Use?.Interactions?.[0]?.Page?.Id
  const finishing = components?.StowageFinishingTable
  if (key === 'Finishing_Bench' || finishing || page === 'StowageFinishing') {
    assert.ok(finishing && types.length === 0, id + ' needs a separate StowageFinishingTable component')
    assert.equal(page, 'StowageFinishing', id + ' finishing menu')
    checkModel(block, key)
  }
  // A workbench may have its own menu or component and no storage port. Keep
  // storage checks mandatory even if a store loses its component during generation.
  // NetworkNode uses the cabinet component too. Access opens the normal
  // tray, while passive links have a setup page and no item transfer port.
  const passiveLink = key === 'Store_Connector' || key === 'Wall_Link'
  const networkPage = passiveLink || ['Store_Input', 'Store_Output', 'Store_IO'].includes(key)
  const node = networkPage || key === 'Store_Access'
  const storage = layout.includes(key) || node || /^(Chest|Barrel|Limited_Barrel_\d+|Cistern|Travel_Trunk|Pack)$/.test(kind)
    || /^(Fluid_)?Drawer(_\d+)?$/.test(key) || page === 'StowageStore' || page === 'StowageCistern'
  if (types.length || storage || colour) {
    assert.equal(types.length, 1, id + ' needs one recognised storage component')
    const type = types[0]
    assert.equal(components[type].Kind, id, id + ' mismatched block kind')
    if (node) assert.equal(type, 'StowageCabinet', id + ' network component')
    const liquid = type === 'StowageCistern'
    const tag = liquid ? 'FluidPort' : 'ItemPort'
    assert.equal(page, networkPage ? 'StowageNetwork' : liquid ? 'StowageCistern' : 'StowageStore', id + ' menu')
    if (passiveLink) assert.ok(!item.Tags?.Infinite?.includes(tag), id + ' unexpected ' + tag)
    else assert.ok(item.Tags?.Infinite?.includes(tag), id + ' missing ' + tag)
    const states = key.endsWith('_Chest') ? ['JoinEast', 'JoinWest']
      : key.endsWith('_Barrel') ? ['Flat', 'Cedar', 'CedarFlat'] : []
    if (states.length || kind === 'Pack') checkModel(block, key)
    if (colour) checkModel(block, key, basePack)
    for (const state of states) checkModel(block.State?.Definitions?.[state], key + '_' + state)
  }
  if (block) {
    checkVisuals(block, id)
    const appearances = block.State?.Definitions ?? {}
    if (key === 'Drawer' && Object.keys(appearances).some(name => name.startsWith('Read')))
      checkReadouts(appearances)
    // Compact states point back to themselves through a child State.Definitions.
    // Read each visual once from the block, without following those references.
    for (const [state, visual] of Object.entries(appearances)) {
      checkVisuals(visual, id + ' state ' + state)
      // The art generator renders selected finishes as <item>_<shape>_<body>_<trim>.
      if (state.includes('_Finish_')) {
        const file = key + '_' + state.replace('_Finish_', '_') + '.png'
        if (renders.has(file)) image(file, join(previews, file))
      }
    }
  }
  const render = key + '.png'
  if (illustrated.has(key) || (block && renders.has(render))) image(render, join(previews, render))
  const primary = item.Interactions?.Primary?.Interactions?.[0]?.Type
  const secondary = item.Interactions?.Secondary?.Interactions?.[0]?.Type
  if (key === 'Bedroll') {
    assert.ok(components?.StowageCamp && !types.length, id + ' needs an independent camp component')
    assert.equal(secondary, 'StowageUseFitting', id)
    assert.equal(block.Interactions?.Use?.Interactions?.[0]?.Type, 'StowageCampSleep', id + ' mat interaction')
    checkModel(block, key)
    // The deployed mat is another appearance of this fitting, with no item or recipe of its own.
    image('Mat.png', join(previews, 'Mat.png'))
  }
  if (kind === 'Pack' || colour || types[0] === 'StowagePlacedPack' || secondary === 'StowageOpenPack') {
    assert.equal(secondary, 'StowageOpenPack', id)
    assert.ok(item.Tags?.Infinite?.includes('PortableStorage'), id + ' missing PortableStorage')
    assert.equal(item.Armor?.ArmorSlot, 'Chest', id)
    assert.equal(item.Armor.BaseDamageResistance, 0, id)
    assert.equal(types[0], 'StowagePlacedPack', id)
    assert.equal(primary, 'PlaceBlock', id)
  }
  if (kind === 'Travel_Trunk' || primary === 'StowageOpenTrunk') {
    assert.equal(types[0], 'StowageCabinet', id)
    assert.ok(item.Tags?.Infinite?.includes('PortableStorage'), id + ' missing PortableStorage')
    assert.equal(primary, 'StowageOpenTrunk', id)
  }
  if (key === 'Return_Tag') {
    assert.equal(primary, 'StowageOpenPack', id)
    assert.equal(secondary, 'StowageUseTag', id)
  }
  if (definitions.has('Stowage_Field_Kit') && kind === 'Kit')
    assert.equal(secondary, 'StowageConvert', id + ' conversion interaction')
  if (key === 'Finishing_Brush') assert.equal(secondary, 'StowageUseBrush', id + ' brush interaction')
  if (key === 'Column_Case') {
    assert.equal(secondary, 'StowageDeployColumn', id + ' deployment preview')
    assert.equal(item.MaxStack, 1, id + ' must hold a single sealed group')
    assert.ok(!block, id + ' must deploy through the preview')
  }

  const row = { id, name, description, maxStack: item.MaxStack }
  if (colour) row.canvas = { base: 'Stowage_' + basePack, colour }
  if (types.length) row.component = types[0]
  else if (finishing) row.component = 'StowageFinishingTable'
  else if (block) row.placeable = true
  const recipe = item.Recipe
  const inline = recipe === undefined ? [] : Array.isArray(recipe) ? [...recipe] : [recipe]
  if (item.Recipes !== undefined) {
    assert.ok(Array.isArray(item.Recipes) && item.Recipes.length, id + ' invalid Recipes')
    inline.push(...item.Recipes)
  }
  if (Array.isArray(recipe)) assert.ok(recipe.length, id + ' empty Recipe')
  if (firstTrip.includes(id) && key !== 'Iron_Pack') {
    assert.equal(inline[0]?.OutputQuantity, 1, id + ' first-trip recipe')
    assert.deepEqual(inline[0].BenchRequirement,
      [{ Type: 'Crafting', Id: 'Workbench', Categories: ['Workbench_Tinkering'] }], id + ' first-trip bench')
  }
  inline.forEach((recipe, i) => recipes.push({ key: id + '#' + (i + 1), owner: id, recipe }))
  return row
}

const rows = [...firstTrip, ...additional].map(readItem)
const recipeDir = join(root, 'Server/Item/Recipes')
if (existsSync(recipeDir)) {
  for (const file of paths(recipeDir, '.json')) {
    const key = basename(file, '.json')
    assert.match(key, /^[\w.-]+$/, file)
    recipes.push({ key, recipe: JSON.parse(readFileSync(join(recipeDir, file), 'utf8').replace(/^\uFEFF/, '')) })
  }
}
addRecipes(rows, recipes)
for (const row of rows) {
  if (row.canvas) assert.ok(!pathsFor(row).length && !row.byproductOf, 'Review canvas acquisition for ' + row.id)
}
assert.equal(pathsFor(rows.find(row => row.id === 'Stowage_Iron_Pack')).length, 0, 'Review the in-place upgrade')
const guide = 'data/stowage-guide.json'
if (existsSync(guide)) withGuide(rows, JSON.parse(readFileSync(guide, 'utf8')))
files.set('data/stowage.json', Buffer.from('[\n' + rows.map(row => '  ' + JSON.stringify(row)).join(',\n') + '\n]\n'))

if (!check) mkdirSync('data/stowage', { recursive: true })
for (const [file, bytes] of files) {
  if (check) assert.ok(existsSync(file) && readFileSync(file).equals(bytes), 'Stowage snapshot has changed at ' + file)
  else writeFileSync(file, bytes)
}
if (check) {
  for (const file of paths('data/stowage', '.png'))
    assert.ok(files.has('data/stowage/' + file), 'Review unused Stowage image ' + file)
}
const other = rows.filter(row => !pathsFor(row).length)
console.log(`${check ? 'Checked' : 'Imported'} ${rows.length} Stowage items, ${recipeSummary(rows)}, ${other.length} without a primary recipe and ${files.size - 1} images.`)
