import { glyphChapter } from './glyph.js'
import { glyphPrograms } from './glyph-programs.js'
import { glyphItems, glyphRecipes, withGlyph } from './glyph-catalog.js'
import coreItems from '../data/items.json' with { type: 'json' }
import coreRecipes from '../data/recipes.json' with { type: 'json' }
import release from '../data/release.json' with { type: 'json' }
import coreCoverage from '../data/coverage.json' with { type: 'json' }
import { guides } from './guides.js'
import { rootstockChapter } from './rootstock.js'
import { rootstockItems, rootstockRecipes, withRootstock } from './rootstock-catalog.js'
import materials from '../data/rootstock-materials.json' with { type: 'json' }

export const items = [...coreItems, ...rootstockItems, ...glyphItems]
export const recipes = [...coreRecipes, ...rootstockRecipes, ...glyphRecipes]
export const coverage = withGlyph(withRootstock(coreCoverage))
export { guides, release }

export const mods = {
  kinetic: { name: 'Kinetic', intro: 'Rotation, moving machines, belts and railways.', start: 'rotation' },
  circuitry: { name: 'Circuitry', intro: 'Electric power, processing and automation.', start: 'energy' },
  signals: { name: 'Signals', intro: 'Wiring, logic gates and machine controls.', start: 'signals' },
  rootstock: rootstockChapter,
  glyph: glyphChapter,
  api: { name: 'Infinite API', intro: 'Shared tools, measurements and connections.', start: 'controls' },
}
// Guide-only topics have no entries in the mod, item or recipe directories.
export const guideTopics = ['general', ...Object.keys(mods), 'stowage']
export const modName = (mod) =>
  mods[mod]?.name || ({ general: 'Getting started', stowage: 'Stowage · Unreleased', base: 'Ingredients', fluid: 'Fluids' }[mod] ?? mod)
export const number = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 3 })
const normalize = (s) => s.replaceAll('_', ' ').replace(/([a-z])([A-Z])/g, '$1 $2')
export function label(id) {
  if (id === 'Any_Wood_Planks') return 'Any wood planks'
  if (id.startsWith('Any_')) return 'Any ' + label(id.slice(4))
  return normalize(
    id
      .replace(/^\*(Container_Bucket|Deco_Tankard)_State_Filled_Water$/, 'Water_$1')
      .replace(/(?:Container_|Deco_)/, '')
      .replace(/^Ore_([^_]+)_(.+)/, '$1_Ore_in_$2')
      .replace(/^Ore_(\w+)/, '$1_Ore')
      .replace(
        /^(?:Fluid|Ingredient|Rock|Wood|Cloth_Block|Bench|Soil|Plant_Crop|Plant_Fruit|Plant|Food|Furniture)_/,
        '',
      )
      .replace(/_Item$/, '')
      .replace(
        /^(Crystal|Bar|Leather|Bolt|Wool|Seeds|Petals|Pie|Berries|Hide|Stud|Rubble|Metal)_(.+)$/,
        '$2_$1',
      )
      .replace(/_Half$/, '_Slab')
      .replace(/^(\w+)_Light_Wool$/, 'Light_$1_Wool'),
  )
}
export const isFluid = (id) => id.startsWith('Fluid_')
export const isPart = (id) => /^(Kinetic|Circuitry|Signals|Glyph|Infinite|(?:Plant_(?:Seeds|Crop)_)?Rootstock)_/.test(id)
export const norm = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
export function matches(haystack, query) {
  return norm(query)
    .split(' ')
    .every((word) => haystack.includes(word))
}

const stationNames = {
  Workbench: 'Workbench',
  Farmingbench: 'Farmer’s Workbench',
  Cookingbench: 'Chef’s Stove',
  Furnace: 'Furnace',
  Kinetic_Liquid_Mixing: 'Mixer · fluids',
  Kinetic_Compacting: 'Press · compacting',
  Kinetic_Crushing: 'Crushing Wheels',
  Kinetic_Washing: 'Fan · washing',
  Kinetic_Smoking: 'Fan · smoking',
  Kinetic_Blasting: 'Fan · blasting',
  Kinetic_Haunting: 'Fan · haunting',
  Circuitry_Washing: 'Centrifuge · washing',
  Signals_Soldering: 'Soldering Bench',
}
const equipment = {
  Kinetic_Liquid_Mixing: ['Kinetic_Mixer', 'Kinetic_Basin'],
  Kinetic_Mixer: ['Kinetic_Mixer', 'Kinetic_Basin'],
  Kinetic_Compacting: ['Kinetic_Press', 'Kinetic_Basin'],
  Kinetic_Crushing: ['Kinetic_Crushing_Wheel'],
  Kinetic_Washing: ['Kinetic_Fan', 'Kinetic_Mist_Screen'],
  Kinetic_Smoking: ['Kinetic_Fan', 'Kinetic_Ember_Screen'],
  Kinetic_Blasting: ['Kinetic_Fan', 'Kinetic_Kiln_Screen'],
  Kinetic_Haunting: ['Kinetic_Fan', 'Kinetic_Veil_Brazier'],
  Circuitry_Washing: ['Circuitry_Centrifuge', 'Circuitry_Fluid_Attachment'],
  Signals_Soldering: ['Signals_Soldering_Bench'],
  Furnace: ['Circuitry_Powered_Furnace'],
  Workbench: [],
  Farmingbench: [],
  Cookingbench: [],
}
export const equipmentFor = (station) => equipment[station] ?? [station]
export const stationName = (id) => stationNames[id] || getItem(id).name
export const byItem = new Map(items.map((x) => [x.id, x]))
export const byRecipe = new Map(recipes.map((r) => [r.id, r]))
export const byGuide = new Map(guides.map((g) => [g.id, g]))
export function getItem(id) {
  if (!byItem.has(id)) {
    const mod = isFluid(id) ? 'fluid' : 'base'
    byItem.set(id, {
      id,
      name: materials[id] ?? label(id),
      category: mod === 'fluid' ? 'Fluid' : id.startsWith('Any_') ? 'Resource group' : 'Ingredient',
      mod,
      reference: true,
    })
  }
  return byItem.get(id)
}
const sortNames = (a, b) => a.name.localeCompare(b.name, 'en')
for (const i of items) {
  i.name ??= label(i.id.substring(i.id.indexOf('_') + 1))
  i.preview = !i.version && !release.items.includes(i.id)
  i.hint = i.hint?.replaceAll('[{key}]', 'F')
  const key = i.id.substring(i.id.indexOf('_') + 1)
  i.guides = guides.filter((g) => g.mod === i.mod && g.pattern.test(key))
  if (i.mod === 'glyph') {
    const first = i.guide || (key.endsWith('Disk') ? 'glyph-colours' : undefined)
    if (first) i.guides.sort((a, b) => Number(b.id === first) - Number(a.id === first))
  }
  if (i.mod === 'rootstock') {
    if (i.category === 'Crops') i.guides = [byGuide.get('rootstock-growing')]
    if (i.category === 'Seeds') i.guides.push(byGuide.get('rootstock-growing'))
    if (!i.guides.length) i.guides.push(byGuide.get('rootstock-recipes'))
  }
  if (i.assembly) {
    const { layers, parts } = i.assembly
    i.kit = Object.entries(parts).map(([letter, id]) => [id, layers.flat().join('').split(letter).length - 1])
    for (const [id] of i.kit) (getItem(id).builtInto ??= []).push(i)
  }
}
items.sort(sortNames)
// Show a shared recipe once, with alternate machines that accept it in play.
const crushed = new Set(recipes.filter((r) => r.station === 'Kinetic_Crushing').map((r) => r.input[0][0]))
const blasted = new Set(recipes.filter((r) => r.station === 'Kinetic_Blasting').map((r) => r.input[0][0]))
function alternative(r) {
  if (r.id.startsWith('kinetic-process-kinetic-stripping-'))
    return ['Kinetic_Deployer', 'Put a working hatchet in the hand to strip this trunk over a Depot.']
  if (r.station === 'Cookingbench' && r.input.filter(([id]) => id !== 'Any_Fuel').length >= 2)
    return [
      'Kinetic_Mixer',
      r.input.some(([id]) => id === 'Any_Fuel')
        ? 'Supply heat below the Basin instead of adding fuel to the mix.'
        : 'Put all food ingredients in the Basin under a powered Mixer.',
    ]
  if (r.station === 'Furnace' && !blasted.has(r.input[0][0]))
    return ['Kinetic_Blasting', 'Use a Fan through a Kiln Screen. Test one batch before sending a full stack.']
  if (r.station === 'Kinetic_Millstone' && !crushed.has(r.input[0][0]))
    return [
      'Kinetic_Crushing',
      'Without a dedicated crushing recipe, the wheels can also use this milling recipe.',
    ]
}
for (const recipe of recipes) {
  const { input, output, station } = recipe
  for (const id of new Set(input.map((x) => x[0]))) (getItem(id).uses ??= []).push(recipe)
  for (const id of new Set(output.map((x) => x[0]))) (getItem(id).makes ??= []).push(recipe)
  for (const id of equipmentFor(station)) (getItem(id).processes ??= []).push(recipe)
  const alt = alternative(recipe)
  if (alt) {
    recipe.alternate = alt[0]
    recipe.alternativeText = alt[1]
    for (const id of equipmentFor(alt[0])) (getItem(id).processes ??= []).push(recipe)
  }
  recipe.name = recipe.spawn ? 'Spawn ' + recipe.spawn : output.map(([id]) => getItem(id).name).join(' + ')
  recipe.text = norm(
    [
      recipe.name,
      stationName(station),
      alt ? stationName(alt[0]) : '',
      recipe.mod,
      recipe.labels?.join(' '),
      ...input.map(([id]) => getItem(id).name),
      recipe.id,
    ].join(' '),
  )
}
recipes.sort(sortNames)
export const allItems = Array.from(byItem.values()).sort(sortNames)
export const stations = Array.from(new Set(recipes.map((x) => x.station))).sort((a, b) =>
  stationName(a).localeCompare(stationName(b), 'en'),
)
for (const i of allItems) {
  i.text = norm(
    [i.name, i.mod, i.id, i.category, i.description, i.hint, i.guides?.map((g) => g.title).join(' ')].join(' '),
  )
}
for (const g of guides) {
  g.items = items.filter((i) => i.guides.includes(g))
  if (g.id === mods[g.mod]?.start && mods[g.mod].version) g.aliases.push(mods[g.mod].name)
  g.aliases = g.aliases.map(norm)
  g.text = norm([g.title, g.mod, g.summary, g.body, ...g.aliases].join(' '))
  for (const { title, setup, code, result } of glyphPrograms[g.id] ?? [])
    g.text += ' ' + norm([title, setup, code, result].join(' '))
}
for (const [id, m] of Object.entries(mods)) {
  m.items = items.filter((i) => i.mod === id)
  m.recipes = recipes.filter((r) => r.mod === id)
  m.guides = guides.filter((g) => g.mod === id)
}
export function summary(i) {
  if (i.description) return i.description
  const first = i.makes?.[0],
    use = i.uses?.[0]
  if (i.mod === 'fluid')
    return 'Pump or pipe this liquid between compatible ports. The amounts below are in millibuckets. One full canister holds 1,000 mB.'
  if (i.id.startsWith('Any_'))
    return 'Use any material in this resource group. Check that the crafting slot accepts your choice before gathering a full batch.'
  if (i.reference)
    return 'This material appears in Infinite recipes. Check your world’s crafting menu for other sources and uses.'
  if (first || use)
    return [
      first ? 'Make this with the ' + stationName(first.station) + '.' : '',
      use
        ? 'Use it to produce ' + getItem(use.output[0][0]).name + ' at the ' + stationName(use.station) + '.'
        : '',
    ]
      .join(' ')
      .trim()
  return i.guides[0]?.summary || i.name
}

export function search(query) {
  const q = norm(query)
  if (!q) return []
  function rank(list, title, path, sub) {
    return list
      .filter((x) => matches(x.text, q))
      .map((x) => {
        const name = norm(title(x))
        const score =
          path === 'item' && query.includes('_') && norm(x.id) === q ? 60 : x.aliases?.includes(q) ? 55 : name === q ? 50 : name.startsWith(q) ? 30 : name.includes(q) ? 24 : matches(name, q) ? 20 : 0
        return { title: title(x), sub: sub(x), href: '#' + path + '/' + x.id, score, mod: x.mod, type: path }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 7)
  }
  const a = rank(
    allItems,
    (x) => x.name,
    'item',
    (x) => modName(x.mod) + ' · ' + x.category,
  )
  const b = rank(
    guides,
    (x) => x.title,
    'guide',
    (g) => modName(g.mod) + (mods[g.mod]?.version ? ' ' + mods[g.mod].version : '') + ' guide',
  )
  const c = rank(
    recipes,
    (x) => x.name,
    'recipe',
    (r) => stationName(r.station) + ' recipe',
  )
  return [...a, ...b, ...c].sort((a, b) => b.score - a.score).slice(0, 10)
}
