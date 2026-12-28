// Read only the mod project's English labels, item definitions and machine rules.
// Never inspect an installation of the game. Keep the exported schema player-facing.
import { mkdirSync, readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { extras, byproducts } from './machines.js'

const root = process.argv[2] || '../infinite-mods'
const text = (p) => readFileSync(join(root, p), 'utf8').replace(/^\uFEFF/, '')
const java = (mod, file) =>
  text('mods/' + mod + '/src/main/java/com/hytaleinfinite/' + mod + '/' + file + '.java')
const files = (p, ext) =>
  existsSync(join(root, p))
    ? readdirSync(join(root, p), { recursive: true })
        .filter((x) => x.endsWith(ext))
        .sort()
        .map((x) => join(p, x))
    : []
const save = (name, value) => writeFileSync('data/' + name + '.json', JSON.stringify(value, null, 2) + '\n')
const rows = (name, values) =>
  writeFileSync(
    'data/' + name + '.json',
    '[\n' + values.map((v) => '  ' + JSON.stringify(v)).join(',\n') + '\n]\n',
  )
const modules = [
  'api',
  ...readdirSync(join(root, 'mods'), { withFileTypes: true })
    .filter((f) => ['kinetic', 'circuitry', 'signals'].includes(f.name) && f.isDirectory() && existsSync(join(root, 'mods', f.name, 'src/main/resources/Server/Item')))
    .map((f) => f.name)
    .sort(),
]

// The reference tag can also be supplied when preparing a new release comparison.
if (process.argv[3] || !existsSync('data/release.json')) {
  const tag = process.argv[3] || 'v0.4.0'
  assert.match(tag, /^v\d+\.\d+\.\d+$/)
  const paths = execFileSync('git', ['ls-tree', '-r', '--name-only', tag], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16e6,
  })
  save('release', {
    tag,
    items: paths
      .split(/\r?\n/)
      .filter((p) => /^(api|mods)\//.test(p) && p.includes('/Server/Item/Items/') && p.endsWith('.json'))
      .map((p) => basename(p, '.json'))
      .sort(),
  })
}

mkdirSync('data/icons', { recursive: true })
let icons = 0
const names = {},
  items = [],
  recipes = [],
  states = [],
  totals = {}
const separates = byproducts(java)
const slug = (mod, id) =>
  mod +
  '-' +
  id
    .replace(/^[A-Z][a-z]+_/, '')
    .replaceAll('_', '-')
    .toLowerCase()
const put = (mod, id, recipe) => recipes.push({ id: slug(mod, id), mod, ...recipe })
function stack(v) {
  const { Millibuckets, Chance, ...other } = v.Metadata || {}
  assert.deepEqual(other, {})
  if (Millibuckets) {
    assert.match(v.ItemId, /^Infinite_Canister_/)
    return [v.ItemId.replace('Infinite_Canister_', 'Fluid_'), Millibuckets]
  }
  const row = [v.ItemId || 'Any_' + v.ResourceTypeId, v.Quantity ?? 1]
  return Chance !== undefined ? [...row, Chance] : row
}
function processRecipe(mod, id, r, inline) {
  const { Input, Output, OutputQuantity, PrimaryOutput, TimeSeconds, BenchRequirement, ...extra } = r
  assert.deepEqual(extra, {})
  if (PrimaryOutput) assert.deepEqual(PrimaryOutput, Output[0])
  const [bench, second] = BenchRequirement
  if (second) assert.ok(BenchRequirement.length === 2 && second.Id === 'Circuitry_Packing')
  const input = Input.map(stack),
    output = Output?.map(stack) ?? [[id, OutputQuantity ?? 1]]
  if (bench.Id === 'Circuitry_Washing') input.push(['Fluid_Water', 1000])
  if (separates.has(id)) {
    output.push(separates.get(id))
    separates.delete(id)
  }
  put(mod, (inline ? 'make_' : 'process_') + id, {
    station: bench.Id,
    input,
    output,
    seconds: TimeSeconds,
    tier: bench.RequiredTierLevel,
    labels: bench.Categories?.map((x) => x.replace(/^(Workbench|Signals)_/, '')),
    packing: second ? true : undefined,
  })
}
function specs(c) {
  const values = {}
  const rot = c.InfiniteKinetic
  if (rot?.Impact) values['Load per RPM'] = rot.Impact + ' SU'
  if (rot?.Capacity) values['Supply per RPM'] = rot.Capacity + ' SU'
  const speed = c.KineticWaterWheel?.Speed || c.KineticHandCrank?.Speed || c.InfiniteKineticSource?.Speed
  if (speed) values['Drive speed'] = speed + ' RPM'
  const power = c.CircuitryMachine || c.CircuitryGenerator || c.CircuitryBattery
  if (power?.EnergyPerTick)
    values[c.CircuitryGenerator ? 'Generation' : 'Base draw'] = power.EnergyPerTick + ' E/tick'
  if (power?.Capacity) values['Energy buffer'] = power.Capacity.toLocaleString('en-US') + ' E'
  if (power?.MaxTransfer) values['Transfer limit'] = power.MaxTransfer.toLocaleString('en-US') + ' E'
  if (power?.InputSlots) values['Input slots'] = power.InputSlots
  if (power?.OutputSlots) values['Output slots'] = power.OutputSlots
  if (Object.keys(values).length) return values
}
for (const mod of modules) {
  const path = (mod === 'api' ? 'api' : 'mods/' + mod) + '/src/main/resources/Server/'
  const input = files(path + 'Item/Items', '.json')
  const processes = files(path + 'Item/Recipes', '.json')
  let inline = 0,
    visible = 0
  for (const lang of files(path + 'Languages/en-US', '.lang')) {
    for (const line of text(lang).split(/\r?\n/)) {
      const entry = line.match(/^\s*([\w.]+)\s*=\s*(.+?)\s*$/)
      if (entry) names[basename(lang, '.lang') + '.' + entry[1]] = entry[2]
    }
  }
  for (const file of input) {
    const id = basename(file, '.json'),
      def = JSON.parse(text(file))
    if (def.Recipe) {
      inline++
      processRecipe(mod, id, def.Recipe, true)
    }
    // Packages exist in inventories but are produced by the delivery system.
    if (!def.Categories?.length && !def.Recipe && !/^Kinetic_(Large_)?Package$/.test(id)) {
      states.push([mod, id])
      continue
    }
    visible++
    assert.match(id, /^\w+$/)
    // Only the mods' original inventory icons. No game files or rendered variants.
    assert.equal(def.Icon, 'Icons/ItemsGenerated/' + id + '.png', id)
    const icon = readFileSync(join(root, path, '../Common', def.Icon))
    assert.equal(icon.subarray(1, 4).toString(), 'PNG')
    writeFileSync('data/icons/' + id + '.png', icon)
    icons++
    const { Name, Description } = def.TranslationProperties ?? {}
    const block = def.BlockType
    const components = block?.BlockEntity?.Components ?? {}
    const assembly = components.InfiniteAssembly
    const keys = [
      block?.Interactions?.Use && 'Use',
      def.Interactions?.Primary && 'Primary',
      def.Interactions?.Secondary && 'Secondary',
    ].filter(Boolean)
    items.push({
      id,
      mod,
      name: names[Name],
      description: names[Description] || names[Name?.replace(/\.name$/, '.description')],
      category: def.Categories?.[0]?.split('.').at(-1) || 'Logistics',
      stack: def.MaxStack,
      hint: names[block?.InteractionHint],
      actions: keys.length ? keys : undefined,
      stats: specs(components),
      assembly: assembly && { parts: assembly.Key, layers: assembly.Layers },
    })
  }
  for (const file of processes) processRecipe(mod, basename(file, '.json'), JSON.parse(text(file)), false)
  totals[mod] = {
    definitions: input.length,
    items: visible,
    states: input.length - visible,
    inline,
    files: processes.length,
  }
}
const parsed = recipes.length
extras(java, put, items)
const ids = new Set(items.map((i) => i.id))
const unresolved = new Set(
  recipes
    .flatMap((r) => r.input.concat(r.output))
    .map(([id]) => id)
    .filter((id) => /^(Infinite|Kinetic|Circuitry|Signals)_/.test(id) && !ids.has(id)),
)
const missing = items.filter((i) => !i.name).map((i) => i.id)
const byStation = {}
for (const { station } of recipes.slice(parsed)) byStation[station] = (byStation[station] || 0) + 1
const audit = {
  modules: totals,
  playerItems: items.length,
  icons,
  stateVariants: states.length,
  fileRecipes: parsed,
  additionalRecipes: byStation,
  recipes: recipes.length,
  multiblocks: items.filter((i) => i.assembly).length,
  controls: items.filter((i) => i.actions).length,
  missingNames: missing,
  missingItems: [...unresolved],
  missingSeparations: [...separates.keys()],
}
assert.equal(ids.size, items.length, 'Duplicate items')
assert.equal(new Set(recipes.map((r) => r.id)).size, recipes.length, 'Duplicate recipes')
rows('items', items)
rows('recipes', recipes)
rows('variants', states)
save('coverage', audit)
console.log(audit)
if (missing.length || unresolved.size || separates.size) process.exitCode = 1
