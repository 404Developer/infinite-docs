import items from '../data/stowage.json' with { type: 'json' }
import { byItem, label, matches, norm } from './catalog.js'
import { materials, workshopGroup } from './stowage.js'
import { esc, link, list } from './ui.js'

const layouts = {
  stowage: {
    stores: [['Drawer', 'Room for 40 ore'], ['Store_Controller', 'Hold the Return Tag'], ['Field_Chest', '16 torches']],
    caption: 'Example layout. Place all three blocks in a row with no gaps. The controller can also reach stores directly above or below it.',
  },
  'stowage-controls': {
    stores: [['Field_Pack', 'One socket'], ['Iron_Pack', 'Deposit + Restock'], ['Gold_Pack', 'Add Refill']],
    caption: 'Use one kit to reach any higher tier. You can go straight from Field to Gold.',
  },
  'stowage-stores': {
    stores: [['Iron_Chest', 'Join a pair'], ['Iron_Limited_Barrel_3', '20 stacks per front'], ['Iron_Travel_Trunk', 'Carry 54 slots']],
    caption: 'Three Iron stores. Join two chests for 108 slots, separate three supplies in a barrel or take a trunk with you.',
  },
  'stowage-liquids': {
    stores: [['Field_Cistern', '8,000 mB'], ['Fluid_Drawer_2', '2 × 16,000 mB'], ['Fluid_Drawer_4', '4 × 8,000 mB']],
    caption: 'Stack matching cisterns for one liquid. Choose a Fluid Drawer for independent reservoirs.',
  },
}

export function stowageLayout(id) {
  const { stores, caption } = layouts[id]
  return `<figure class="stowageSetup">
    <div>${list(stores, ([id, detail]) => `<div>
      <img src="./stowage/${id}.png" alt="" width="320" height="320">
      <strong>${id.replaceAll('_', ' ')}</strong><small>${detail}</small>
    </div>`)}</div>
    <figcaption>${esc(caption)}</figcaption>
  </figure>`
}

// These are the paired body and trim samples rendered by the mod's art generator.
const designs = [
  ['Green_Blackwood', 'Fern and Blackwood', 'one common blue flower, one common yellow flower and one Blackwood plank'],
  ['Blue_Yellow', 'Indigo and Saffron', 'one common blue flower and one common yellow flower'],
  ['Lightwood_Violet', 'Lightwood and Heather', 'one Lightwood plank, one common red flower and one common blue flower'],
]
const samples = [
  ['Iron_Chest_JoinEast', 'Iron Chest', 'One joined half'],
  ['Copper_Barrel_CedarFlat', 'Copper Barrel', 'Flat cedar head'],
  ['Field_Limited_Barrel_3_Default', 'Field Limited Barrel', 'Three fronts'],
]

function comparison([key, colours, cost]) {
  return `<figure class="stowageSetup">
    <div>${list(samples, ([shape, name, detail]) => `<div>
      <img src="./stowage/${shape}_${key}.png" alt="${name} in ${colours}" width="320" height="320">
      <strong>${name}</strong><small>${detail}</small>
    </div>`)}</div>
    <figcaption>For <strong>${colours}</strong> on one fresh store, bring ${cost}. Double these amounts for a fresh pair.</figcaption>
  </figure>`
}

export function stowageFinishes() {
  return `<section data-stowage-finishes>
    <div class="stowageExample">
      <img src="./stowage/Finishing_Bench.png" alt="Finishing Bench with paint pots and a brush" width="112" height="112">
      <label>Compare body and trim<select>${list(designs,
        ([key, colours]) => `<option value="${key}">${colours}</option>`)}</select></label>
    </div>
    <div role="status">${comparison(designs[0])}</div>
  </section>`
}

export function updateStowageFinishes(panel) {
  const design = designs[panel.querySelector('select').selectedIndex]
  panel.querySelector('[role="status"]').innerHTML = comparison(design)
}

export function stowagePreset() {
  return `<aside class="stowageExample">
    <img src="./stowage/Stowage_Store_Card.png" alt="Store Card" width="80" height="80">
    <div><strong>Example preset · Trail kit</strong>
      <p>Sort by Source, take into Hotbar first and remember both search and tab.
      A friend can copy these choices without seeing your search for torches.</p></div>
  </aside>`
}

const families = {
  StowageCabinet: 'Item stores',
  StowageCistern: 'Liquid stores',
  StowagePlacedPack: 'Packs',
  StowageFinishingTable: 'Finishing benches',
  blocks: 'Other blocks',
  tools: 'Tools and fittings',
}

export function stowageBills(rows, query = '', family = '') {
  const names = new Map(rows.map(item => [item.id, item.name]))
  const nameOf = id => names.get(id) ?? materials[id] ?? byItem.get(id)?.name ?? label(id)
  const exactId = rows.find(row => row.id.toLowerCase() === query.trim().toLowerCase())?.id
  const shown = rows.filter(item => {
    if (family && workshopGroup(item) !== family) return false
    const { id, name, inputs } = item
    if (exactId) return id === exactId
    const parts = inputs?.map(([part]) => nameOf(part)) ?? []
    return matches(norm([id, name, ...parts].join(' ')), query)
  })
  const totals = new Map()
  for (const { inputs } of shown)
    for (const [id, count] of inputs ?? []) totals.set(id, (totals.get(id) ?? 0) + count)

  function ingredients(entries) {
    return list(entries, ([id, count]) => {
      // Only existing catalogue entries have item pages. Never create a reference
      // item for a development dependency just to display its name.
      const known = byItem.get(id)
      const name = esc(nameOf(id))
      return `<span>${count}× ${known ? link('#item/' + id, name) : name}</span>`
    })
  }
  function part({ id, name, description, inputs, output }) {
    return `<li><img src="./stowage/${id}.png" width="54" height="54" alt=""><div>
      <strong>${output ? output + '× ' : ''}${esc(name)}</strong><small>${esc(id)}</small>
      ${inputs ? '<p class="stowageInputs">' + ingredients(inputs) + '</p>' : ''}
      <p>${esc(description)}</p></div></li>`
  }
  const crafts = shown.filter(item => item.inputs)
  const other = shown.filter(item => !item.inputs)
  return `<p role="status">${shown.length ? 'Showing ' + shown.length + ' of ' + rows.length + ' items.' : 'No matches. Try a different item, ingredient or group.'}</p>
    ${crafts.length ? `<p>Direct ingredients for one batch of each recipe shown. Count kits as finished parts.</p>
      <p class="stowageInputs">${ingredients([...totals])}</p>
      <ul>${list(crafts, part)}</ul>` : ''}
    ${other.length ? '<h2>No Workbench recipe</h2><ul>' + list(other, part) + '</ul>' : ''}`
}

export function stowageBench(rows = items) {
  const groups = new Set(rows.map(workshopGroup))
  return `<section class="stowageBench" data-stowage-bench>
    <h2>Workbench → Tinkering</h2>
    <div class="benchInputs">
      <label>Workshop group<select><option value="">All items</option>${list(Object.entries(families).filter(([id]) => groups.has(id)),
        ([id, name]) => `<option value="${id}">${name}</option>`)}</select></label>
      <label>Find an item or ingredient<input type="search" placeholder="Try Cistern"></label>
    </div>
    <div data-bills>${stowageBills(rows)}</div>
  </section>`
}

export function updateStowageBench(panel) {
  panel.querySelector('[data-bills]').innerHTML = stowageBills(items, panel.querySelector('input').value, panel.querySelector('select').value)
}
