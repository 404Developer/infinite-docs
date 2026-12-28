// Project the same bills used by the calculators into the shared item and recipe directories.
import groups from '../data/rootstock.json' with { type: 'json' }
import tips from '../data/rootstock-items.json' with { type: 'json' }
import { optionalItems, outsidePack, rootstockChapter } from './rootstock.js'

export const technical = [['rootstock', 'Rootstock_Frosted_Ice']]
const bench = 'Rootstock_Grafting_Bench'
const machines = new Set(['Furnace', 'Seed_Reprocessor', 'Ore_Infuser', 'Soul_Extractor', 'Soulium_Spawner', 'Enchanter'])
const stations = new Set([...machines].map(page => 'Rootstock_' + page))
const stationFor = page => machines.has(page) ? 'Rootstock_' + page : bench

function category(id) {
  if (id.startsWith('Plant_Seeds_')) return 'Seeds'
  if (id.startsWith('Plant_Crop_')) return 'Crops'
  if (id.endsWith('_Essence')) return 'Essences'
  if (id.endsWith('_Augment')) return 'Augments'
  if (id.endsWith('_Scroll')) return 'Scrolls'
  if (id.endsWith('_Record') || id === 'Rootstock_Record_Player') return 'Records'
  if (id.endsWith('_Soul_Jar')) return 'Soul jars'
  if (/_(Helm|Cuirass|Gauntlets|Greaves)$/.test(id)) return 'Armour'
  if (/_(Sword|Dagger|Spear|Bow|Crossbow|Staff)$/.test(id)) return 'Weapons'
  if (/_(Pickaxe|Axe|Shovel|Hoe|Scythe|Sickle|Shears|Fishing_Rod|Watering_Can|Field_Guide)$/.test(id)) return 'Tools'
  if (stations.has(id) || id === bench || /_(Harvester|Tinkering_Table|Growth_Accelerator)$/.test(id)) return 'Machines'
  if (/_(Block|Farmland|Stairs|Slab|Bricks|Wall|Glass)$/.test(id)) return 'Building'
  return 'Materials'
}

export const rootstockItems = Object.entries(tips).map(([id, [name, description]]) => ({
  id, name, description, category: category(id), mod: 'rootstock', version: rootstockChapter.version,
  optionalMod: optionalItems.get(id),
}))

// A spawner's output field points to a jar or seed for lookup. It spawns a creature.
function creature(row) {
  if (!row.spawn) return
  if (row.spawn === 'Finch_Green') return 'Greenfinch'
  if (row.spawn === 'Shark_Hammerhead') return 'Hammerhead Shark'
  return tips[row.output][0].replace(/ Soul Jar$/, '')
}

function ingredients(row) {
  return row.inputs.map(([id, amount]) => {
    if (row.anyHoe && id === 'Tool_Hoe_Crude') return ['Any_Working_Hoe', 1]
    if (row.anyTrunk && id === 'Wood_Oak_Trunk') return ['Any_Wood_Trunk', amount]
    // Show enough drops to finish a whole jar, rounding up for the last cycle.
    if (row.units && id !== 'Rootstock_Soul_Jar') amount *= Math.ceil(row.souls * 20 / row.units)
    return [id, amount]
  })
}

export const rootstockRecipes = Object.entries(groups).flatMap(([page, rows]) => {
  const station = stationFor(page)
  const seen = new Map()
  return rows.map(row => {
    const stem = ('rootstock-' + page + '-' + row.output.replace('Rootstock_', '')).replaceAll('_', '-').replaceAll('*', '').toLowerCase()
    const index = (seen.get(stem) || 0) + 1
    seen.set(stem, index)
    const output = row.spawn ? [] : [[row.output, row.count]]
    if (row.canisters) output.push(['Infinite_Canister', row.canisters])
    return {
      id: index === 1 ? stem : stem + '-' + index,
      mod: 'rootstock', station, page, bill: row, tier: row.tier,
      input: ingredients(row), output, spawn: creature(row),
      labels: [
        station === bench && page, row.requires && 'Needs ' + row.requires,
        outsidePack(row.requires) && 'Outside pack 0.0.10',
        row.cap && 'Level 1 scroll', row.units && 'Full jar', row.kind && row.tier < 6 && 'From base',
        row.crystal && (row.crystal === 'master' ? 'Master crystal' : 'Infusion crystal'),
        row.tier === 6 && 'Awakening Core',
      ].filter(Boolean),
    }
  })
})

export function withRootstock(core) {
  const count = rootstockItems.length
  return {
    ...core,
    modules: { ...core.modules, rootstock: {
      definitions: count + technical.length, items: count, states: technical.length, inline: 0, files: 0,
    } },
    playerItems: core.playerItems + count,
    icons: core.icons + count,
    stateVariants: core.stateVariants + technical.length,
    additionalRecipes: { ...core.additionalRecipes, rootstock: rootstockRecipes.length },
    recipes: core.recipes + rootstockRecipes.length,
  }
}
