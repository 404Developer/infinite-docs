// Import the Rootstock release independently of the other mod snapshots.
import assert from 'node:assert/strict'
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import variants from '../data/variants.json' with { type: 'json' }

const dir = join(process.argv[2] || '../infinite-mods', 'mods/rootstock/src/main/resources/Rootstock')
const read = name => readFileSync(join(dir, name + '.tsv'), 'utf8').trimEnd().split(/\r?\n/).map(line => line.split('\t'))
const hidden = new Set(variants.map(([, id]) => id))
// These native states are usable Produce results. Inputs and seed materials still exclude variants.
const filledBuckets = new Set(['*Container_Bucket_State_Filled_Water', '*Container_Bucket_State_Filled_Milk'])
const strings = new Map(readFileSync(join(dir, '../Server/Languages/en-US/rootstock.lang'), 'utf8')
  .split(/\r?\n/).filter(line => line.startsWith('items.')).map(line => {
    // Only the first separator divides the key from a tooltip that may include a formula.
    const separator = line.indexOf(' = ')
    assert.ok(separator > 0, 'Malformed Rootstock item translation ' + line)
    return [line.slice(0, separator), line.slice(separator + 3)]
  }))
const itemDir = join(dir, '../Server/Item/Items')
const files = readdirSync(itemDir, { recursive: true }).filter(path => path.endsWith('.json')).sort()
const items = {}
const workbench = new Map()
for (const file of files) {
  const id = basename(file, '.json')
  assert.match(id, /^(?:Plant_(?:Seeds|Crop)_)?Rootstock_\w+$/)
  const name = strings.get('items.' + id + '.name')
  const hint = strings.get('items.' + id + '.description')
  assert.ok(name && hint, 'Missing English name or hint for ' + id)
  // Crop blocks also have Technical quality. Only variants such as temporary Frosted Ice are hidden.
  const { Variant, Recipe } = JSON.parse(readFileSync(join(itemDir, file), 'utf8'))
  if (id === 'Rootstock_Field_Guide') {
    // The original Workbench route is an item recipe outside the Grafting Bench TSV.
    assert.equal(Recipe.OutputQuantity, 1)
    assert.ok(Recipe.BenchRequirement.some(row => row.Id === 'Workbench' && row.Categories.includes('Workbench_Tinkering')))
    workbench.set(id, Recipe.Input.map(({ ItemId, Quantity }) => [ItemId, Quantity]))
  }
  if (Variant) hidden.add(id)
  else items[id] = [name, hint]
}
assert.equal(files.length * 2, strings.size, 'Stale English entries')
const crops = new Map(read('Crops').map(([name, tier, material, role, souls, extraction]) => [
  'Plant_Seeds_Rootstock_' + name, { name, tier: +tier, material, role, souls: +souls, extraction: +extraction },
]))
const recipes = read('Recipes')
const extracts = recipes.filter(row => row[0] === 'Soul_Extractor')
// Souls.PASSIVE defines which dagger earns the bonus. The crop tier doesn't determine it.
const passive = new Set(['Pig', 'Chicken', 'Cow', 'Sheep', 'Jellyfish', 'Fish', 'Frog', 'Crab', 'Armadillo', 'Bat', 'Rabbit', 'Turtle', 'Squid'])
const bases = new Map(read('Gear'))
const augments = new Map(read('Augments').map(([name, tier, slots]) => ['Rootstock_' + name + '_Augment', { tier: +tier, slots }]))
// Grafts checks both the six weapon actions and the two soul enchantments against the held item.
const restrictedSpells = new Set([
  'Infinity', 'Multishot', 'Quick_Charge', 'Loyalty', 'Riptide', 'Lunge', 'Mystical_Enlightenment', 'Soul_Siphoning',
].map(name => 'Rootstock_' + name + '_Scroll'))
const scrolls = new Map(read('Enchantments').map(([name, cap, slots]) => ['Rootstock_' + name + '_Scroll', { cap: +cap, slots }]))
// RecordPlayer assigns comparator levels 1–15 in album order, then starts again at 1.
const records = new Map(read('Records').map(([id], index) => [id, 1 + index % 15]))
const groups = {
  Seeds: [], Produce: [], Craft: [], Refine: [], Pack: [], Gear: [], Augments: [], Awaken: [],
  Enchanter: [], Ore_Infuser: [], Furnace: [], Seed_Reprocessor: [], Soul_Extractor: [], Soulium_Spawner: [],
}

for (const [page, tier, output, count, special, ingredients] of recipes) {
  assert.ok(Object.hasOwn(groups, page), page)
  if (!['Gear', 'Soul_Extractor', 'Soulium_Spawner'].includes(page))
    assert.ok(!special || (page === 'Enchanter' && special === 'spell') ||
      (page === 'Refine' && special === 'crystal') ||
      (page === 'Craft' && ['dagger', 'smith', 'till'].includes(special)) ||
      (['Craft', 'Augments'].includes(page) && special === 'empty_canister'), 'Check special handling for ' + output)
  assert.ok(Number.isInteger(+count) && +count > 0 && Number.isInteger(+tier))
  const inputs = ingredients.split(',').map(pair => {
    const [id, qty] = pair.split(':')
    assert.ok(id && Number.isInteger(+qty) && +qty > 0, pair)
    return [id, +qty]
  })
  const crop = crops.get(output)
  if (output === 'Rootstock_Soul_Jar')
    assert.ok(!inputs.some(([id]) => id.endsWith('_Soul_Jar')), 'Empty Soul Jar is a tray action. Refresh Recipes.tsv before importing.')
  if (page === 'Seeds') assert.equal(crop?.tier, +tier, output)
  if (page === 'Gear' && +tier === 1) assert.equal(inputs[0][0], bases.get(special), output)
  if (page === 'Augments') assert.equal(augments.get(output)?.tier, +tier, output)
  const ids = inputs.map(([id]) => id)
  if (page !== 'Produce' || !filledBuckets.has(output)) ids.unshift(crop?.material || output)
  const variant = ids.find(id => hidden.has(id))
  if (variant) {
    console.log('Skipping', page, output, 'because', variant, 'is an internal variant.')
    continue
  }
  // Catalog.Bill.active checks the input seed's crop for a reprocessing job.
  const material = page === 'Seed_Reprocessor' ? crops.get(inputs[0][0]).material : null
  const provider = [material, ...ids].find(id => /^(Kinetic|Circuitry|Lattice|Signals|Glyph)_/.test(id))?.split('_')[0]
  const entry = { output, count: +count, inputs }
  if (workbench.has(output)) {
    assert.equal(+count, 1, output)
    entry.workbench = workbench.get(output)
  }
  if (page === 'Produce' && output.endsWith('_Record')) {
    assert.ok(records.has(output), output)
    entry.comparator = records.get(output)
  }
  if (page === 'Enchanter') {
    const spec = scrolls.get(output)
    assert.ok(spec?.cap && spec.slots, output)
    assert.equal(special, 'spell', output)
    assert.equal(+count, 1, output)
    assert.deepEqual(inputs.slice(1).map(([id]) => id), ['Rootstock_Experience_Essence', 'Rootstock_Blank_Book'], output)
    assert.equal(inputs[2][1], 1, output)
    Object.assign(entry, spec)
    if (restrictedSpells.has(output)) {
      assert.match(items[output][1], /^Requires a .+? · Max level /, output)
      entry.rootstockOnly = true
    }
  }
  if (page === 'Soulium_Spawner' && special.startsWith('spawn:')) {
    entry.spawn = special.slice('spawn:'.length)
  } else if (page === 'Soul_Extractor' || page === 'Soulium_Spawner') {
    const creature = output.match(/^Rootstock_(\w+)_Soul_Jar$/)[1]
    const type = crops.get('Plant_Seeds_Rootstock_' + creature)
    assert.ok(type?.role, output)
    if (page === 'Soul_Extractor') {
      // Keep the raw per-cycle bill. Excess charge does not transfer between jars.
      entry.units = +special.match(/^extract:(\d+)$/)[1]
      entry.souls = type.souls
      entry.role = type.role
      assert.ok(entry.units && entry.souls, output)
    } else {
      assert.equal(special, 'spawn')
      entry.spawn = type.role
    }
  }
  if (crop?.role) {
    // Extraction is measured in twentieths of a soul. Check the actual machine bill as well.
    const jar = 'Rootstock_' + crop.name + '_Soul_Jar'
    const jars = inputs.find(([id]) => id === jar)?.[1]
    assert.ok(jars && crop.souls > 0 && crop.extraction > 0, output)
    const sources = extracts.filter(row => row[2] === jar).map(([, , , , effect, inputs]) => {
      const [, units] = effect.match(/^extract:(\d+)$/)
      const [, material] = inputs.match(/^Rootstock_Soul_Jar:1,(\w+):1$/)
      assert.ok(+units > 0, jar)
      if (material === crop.material) assert.equal(+units, crop.extraction, jar)
      return [material, Math.ceil(20 * crop.souls / +units)]
    })
    assert.ok(sources.some(([id]) => id === crop.material), jar)
    const dagger = passive.has(crop.name) ? 'Passive' : 'Hostile'
    entry.jar = { jars, souls: crop.souls, sources, dagger, role: crop.role }
  }
  // Essence conversions show the crop. Recipes starting with a blank skull or record show the finished item.
  if ((page === 'Produce' && (!items[output] || inputs[0][0].endsWith('_Essence'))) ||
      (page === 'Ore_Infuser' && !items[output])) {
    const essence = inputs.map(([id]) => id.match(/^Rootstock_(\w+)_Essence$/)).find(Boolean)
    assert.ok(essence && items['Plant_Crop_Rootstock_' + essence[1] + '_Block'], output)
    entry.crop = essence[1]
  }
  if (+tier) entry.tier = +tier
  if (page === 'Gear') entry.kind = special
  if (special === 'crystal') entry.crystal = output.endsWith('_Block') ? 'master' : 'either'
  // Only these two recipes use oak as a representative for the whole trunk family.
  if (output === 'Plant_Seeds_Rootstock_Wood' || output === 'Rootstock_Record_Player') {
    assert.ok(ids.includes('Wood_Oak_Trunk'), output)
    entry.anyTrunk = true
  }
  if (special === 'smith') {
    assert.match(output, /^Rootstock_Adamantite_(Sickle|Scythe)$/)
    assert.deepEqual(inputs, [[output.replace('_Adamantite_', '_Diamond_'), 1], ['Rootstock_Netherite_Ingot', 1], ['Rootstock_Upgrade_Base', 1]], output)
  }
  if (special === 'dagger' || special === 'smith') entry.preserve = true
  if (special === 'till') {
    // The catalog uses a Crude Hoe as a placeholder for one use of any working hoe.
    assert.equal(+count, 1, output)
    assert.deepEqual(inputs[0], ['Soil_Dirt', 1], output)
    assert.deepEqual(inputs.at(-1), ['Tool_Hoe_Crude', 1], output)
    entry.anyHoe = true
  }
  if (special === 'empty_canister') {
    entry.canisters = inputs.reduce((sum, [id, qty]) => sum + (id.startsWith('Infinite_Canister_') ? qty : 0), 0)
    assert.ok(entry.canisters, output)
  }
  if (provider) entry.requires = provider
  if (page === 'Augments') entry.slots = augments.get(output).slots
  groups[page].push(entry)
}

assert.equal(groups.Seeds.length, crops.size)
assert.equal(groups.Augments.length, augments.size)
assert.equal(groups.Enchanter.length, scrolls.size)
// Multiple recipes can tint the same record with either coloured clay or pigment.
assert.equal(new Set(groups.Produce.filter(row => row.comparator).map(row => row.output)).size, records.size)
for (const [page, group] of Object.entries(groups)) {
  assert.ok(group.length, page)
  console.log(page, group.length)
}
mkdirSync('data/rootstock', { recursive: true })
const itemIds = Object.keys(items)
for (const id of itemIds) {
  copyFileSync(join(dir, '../Common/Icons/ItemsGenerated', id + '.png'), 'data/rootstock/' + id + '.png')
}
console.log('Item tips', itemIds.length)
writeFileSync('data/rootstock-items.json', '{\n' + Object.entries(items).map(([id, pair]) =>
  '  "' + id + '": ' + JSON.stringify(pair),
).join(',\n') + '\n}\n')
// Model previews are supplied separately from the mod's inventory icons.
if (process.argv[3]) {
  for (const [source, target] of Object.entries({
    RootstockField: 'Field',
    DiamondGrowth: 'Diamond_Growth',
    AmethystField: 'Amethyst_Field',
    CreatureField: 'Creature_Field',
    MobCrops: 'Mob_Crops',
    HytaleCrops: 'Hytale_Crops',
    ArmorProgression: 'Armor_Progression',
    ToolProgression: 'Tool_Progression',
    Diamond: 'Ripe_Diamond',
    Gold: 'Ripe_Gold',
    Amethyst: 'Ripe_Amethyst',
  })) copyFileSync(join(process.argv[3], source + '.png'), 'data/rootstock/Rootstock_' + target + '.png')
}
writeFileSync('data/rootstock.json', '{\n' + Object.entries(groups).map(([key, rows]) =>
  '  "' + key + '": [\n' + rows.map(row => '    ' + JSON.stringify(row)).join(',\n') + '\n  ]',
).join(',\n') + '\n}\n')
