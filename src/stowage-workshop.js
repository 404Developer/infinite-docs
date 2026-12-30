import { byItem, label, matches, norm } from './catalog.js'
import { materials, stowageItems as items, workshopGroup } from './stowage.js'
import { pathsFor, routeLabels, tinkering } from './stowage-paths.js'
import { esc, link, list } from './ui.js'
import { frontExamples, frontReading } from './stowage-readouts.js'

const layouts = {
  stowage: {
    stores: [['Drawer', 'Room for 40 ore'], ['Store_Controller', 'Hold the Return Tag'], ['Field_Chest', '16 torches']],
    caption: 'Example layout. Place all three blocks in a row with no gaps. The controller can also reach stores directly above or below it.',
  },
  'stowage-controls': {
    stores: [['Field_Pack', 'One socket'], ['Iron_Pack', 'Deposit + Restock'], ['Gold_Pack', 'Add Refill']],
    caption: 'Use one kit to reach any higher tier. You can go straight from Field to Gold.',
  },
  'stowage-protection': {
    stores: [
      ['Stowage_Protection', 'Guard the pack', 'Protection'],
      ['Stowage_Pickup', 'Match nearby drops', 'Pickup'],
      ['Stowage_Advanced_Magnet', 'Reach eight blocks', 'Advanced Magnet'],
    ],
    caption: 'Protection works on the pack itself. Use Pickup for matching supplies and a Magnet for a longer reach.',
  },
  'stowage-pack-tools': {
    stores: [['Iron_Orange_Pack', 'Red + yellow'], ['Iron_Green_Pack', 'Blue + yellow'], ['Iron_Violet_Pack', 'Red + blue']],
    caption: 'Use one common flower of each colour. All three Iron packs start with 54 slots and two sockets.',
  },
  'stowage-pump-test': {
    stores: [
      ['Stowage_Reservoir', 'Bucket in slot 3', 'Reservoir'],
      ['Stowage_Energy_Cell', 'Drill in slot 5', 'Energy Cell'],
      ['Stowage_Pump', 'Pull from above', 'Pump'],
    ],
    caption: 'These standard fittings leave 63 of the Gold Pack’s 81 cargo slots. Lift the pack before connecting it somewhere else.',
  },
  'stowage-field-kit': {
    stores: [['Mat', 'Use at night', 'Deployed Bedroll'], ['Creature_Carrier', '9 cargo slots'], ['Advanced_Creature_Carrier', '18 cargo slots']],
    caption: 'Place the pack to deploy the Bedroll. Lift the pack to catch or release a creature. Each fitting takes one socket.',
  },
  'stowage-stacks': {
    stores: [['Stack_1_5', '37 ore'], ['Stack_4', '100 ore'], ['Stack_Divide_8', '3 ore']],
    caption: 'Capacity per slot for copper ore with a normal limit of 25. A regular pipe still takes at most 25 at a time.',
  },
  'stowage-network': {
    stores: [['Store_Controller', 'Select controller'], ['Store_Connector', 'Bridge a gap'], ['Wall_Link', 'Link a separate group']],
    caption: 'Use a connector to cross one empty block in a straight line. Mark a Wall Link with the Linking Tool to start a separate group.',
  },
  'stowage-shared': {
    stores: [['Stowage_Link_Key', 'Pair two stores'], ['Echo_Drawer', 'One shared front'], ['Stowage_Linking_Tool', 'Copy a frequency']],
    caption: 'Use the Link Key for a matching pair. For Echo Drawers use the Linking Tool. Every view shows the same stock.',
  },
  'stowage-intake': {
    stores: [['Disposal', 'Starts disarmed'], ['Field_Barrel', 'One socket'], ['Compactor', 'Four Fibre per bale']],
    caption: 'Try one fitting at a time in a fresh Field Barrel. A Compactor keeps the results in the tray. Disposal can destroy incoming items permanently.',
  },
  'stowage-compression': {
    stores: [['Compression', 'One socket'], ['Copper_Bundle', '9 bars'], ['Copper_Crate', '81 bars']],
    caption: 'Each bundle costs nine bars and each crate costs nine bundles. The three slots draw on the same stock.',
  },
  'stowage-services': {
    stores: [
      ['Feeding', 'Food'],
      ['Advanced_Feeding', 'More conditions'],
      ['Consumable', 'Potions'],
      ['Advanced_Consumable', 'More thresholds'],
    ],
    caption: 'The basic fittings take four samples each. The advanced versions take nine. Each pair shares a socket role.',
  },
  'stowage-trades': {
    stores: [
      ['Portable_Anvil', 'Repair or rename'],
      ['Iron_Pack', 'Two sockets'],
      ['Portable_Smithy', 'Upgrade gear'],
    ],
    caption: 'An Iron Pack has space for both fittings. Keep the equipment, kit and materials in the same pack.',
  },
  'stowage-experience': {
    stores: [
      ['Experience_Pump', 'Set a target'],
      ['Field_Pack', '1,141 XP in cargo'],
      ['Iron_Barrel', '28 XP in cargo'],
    ],
    caption: 'In the Rootstock trial each store held a capsule. The player kept 27 XP and spent four on repairs.',
  },
  'stowage-liquid-xp': {
    stores: [
      ['Stowage_Experience_Pump', 'Choose the target', 'Experience Pump'],
      ['Iron_Barrel', 'Fit the pump here', 'Iron Barrel'],
      ['Field_Cistern', 'Place underneath', 'Field Cistern'],
    ],
    caption: 'Keep the barrel’s bottom and the cistern’s top open to the transfer. A carried pack uses its own Reservoir.',
  },
  'stowage-reels': {
    stores: [
      ['Reel_Player', 'One reel'],
      ['Advanced_Reel_Player', 'Up to 12 reels'],
      ['Field_Reel_Rain', 'Rain on Canvas'],
      ['Field_Reel_Hearth', 'Hearth Embers'],
      ['Field_Reel_Shore', 'Pebble Shore'],
    ],
    caption: 'The two players take the same reels. The name on the reel can differ from the title shown during playback.',
  },
  'stowage-processing': {
    stores: [
      ['Crafting_Grid', 'Keep the oak sample'],
      ['Field_Pack', 'Start with two trunks'],
      ['Stonecutter', 'Cut stone instead'],
    ],
    caption: 'A Field Pack has one socket. Fit the Crafting Grid for the oak example. Swap it for the Stonecutter to try a stone recipe.',
  },
  'stowage-heat': {
    stores: [
      ['Furnace', 'Smelt once'],
      ['Smoker', 'Cook once'],
      ['Blast_Furnace', 'Smelt ore once'],
      ['Automatic_Furnace', 'Repeat smelting'],
      ['Automatic_Smoker', 'Repeat cooking'],
      ['Automatic_Blast_Furnace', 'Repeat ore batches'],
    ],
    caption: 'Choose one version per role. Each automatic fitting also offers a single batch. The Furnace block is an ingredient in the basic Furnace fitting.',
  },
  'stowage-supply': {
    stores: [
      ['Creative_Supply', 'Creative operator'],
      ['Field_Barrel', 'One physical seed'],
      ['Infinite_Supply', 'Adventure grant'],
    ],
    caption: 'Fit one supply in the barrel. A second player needs their own permission, even with the same barrel open.',
  },
  'stowage-automation': {
    stores: [['Stowage_Hopper', 'Move items'], ['Field_Barrel', 'Fit the middle store'], ['Stowage_Pump', 'Move liquid']],
    caption: 'Use a Hopper between two item stores or a Pump between two tanks. Choose the world faces in Transfer settings.',
  },
  'stowage-stores': {
    stores: [['Iron_Chest', 'Join a pair'], ['Iron_Limited_Barrel_3', '20 stacks per front'], ['Iron_Travel_Trunk', 'Carry 54 slots']],
    caption: 'Three Iron stores. Join two chests for 108 slots, separate three supplies in a barrel or take a trunk with you.',
  },
  'stowage-fittings': {
    stores: [['Stowage_Input_Filter', 'Check incoming items'], ['Stowage_Advanced_Pickup', 'Nine sample spaces'], ['Stowage_Nesting', 'One level of packs']],
    caption: 'Choose a fitting for each job. A basic fitting and its advanced version share one role.',
  },
  'stowage-drawers': {
    stores: [['Compacting_Drawer_2', 'Bars and bundles'], ['Compacting_Drawer_3', 'Add crates'], ['Armoury', '4,096 individual pieces']],
    caption: 'Choose two fronts for Fibre and bales or three for bars, bundles and crates. The Armoury keeps equipment separate.',
  },
  'stowage-fronts': {
    stores: [['Drawer_4', 'Aim at a pull', 'Drawer'], ['Field_Limited_Barrel_3', 'Try the wood', 'Barrel'], ['Fluid_Drawer_4', 'Open a cell', 'Fluid Drawer']],
    caption: 'Crouch and Use the pull for one item or the surrounding wood for a stack. Fluid transfers use the menu.',
  },
  'stowage-flow': {
    stores: [
      ['Fluid_Drawer_2', 'Two liquids', 'Source drawer'],
      ['Fluid_Drawer_2', 'Lock both cells', 'Receiving drawer'],
      ['Stowage_Drawer_Puller', 'Optional intake', 'Drawer Puller'],
    ],
    caption: 'A pipe can pull from both cells. Use a Drawer Puller for a separate test with a neighbouring tank.',
  },
  'stowage-columns': {
    stores: [
      ['Field_Cistern', 'Three sections'],
      ['Packing_Tape', 'Three matching rolls'],
      ['Column_Case', 'One sealed case'],
    ],
    caption: 'Three Field Cisterns hold 24,000 mB. Pack all three together. Each keeps its liquid and its place in the column.',
  },
  'stowage-glyph': {
    stores: [
      ['Drawer', '7 Copper Bars'],
      ['Store_Controller', '11 available'],
      ['Field_Chest', '4 Copper Bars'],
    ],
    caption: 'Place the drawer and chest against the controller. The figure shows the two stock sources. Connect the controller to a Link Port on a free side.',
  },
  'stowage-partners': {
    stores: [
      ['Kinetic_Item_Vault', 'Five stay behind', 'Item Vault', 'icons'],
      ['Kinetic_Filtered_Funnel', 'Four by duct', 'Filtered Funnel', 'icons'],
      ['Drawer', 'Seven in all'],
    ],
    caption: 'Feed the drawer from the side by funnel and from above by chute. The five bars left in the vault have different item data.',
  },
  'stowage-harvest': {
    stores: [
      ['Drawer', 'Essence only'],
      ['Store_Controller', 'Bind the tag'],
      ['Field_Chest', 'Five seeds'],
    ],
    caption: 'Place the controller between a locked drawer and a chest. Keep the seeds in the chest and lock the drawer to the matching essence.',
  },
  'stowage-recovery': {
    stores: [
      ['Glyph_Field_Case', '27 native slots', 'Field Case', 'glyph'],
      ['Circuitry_Carry_Case', 'Four marked bars', 'Carry Case', 'icons'],
      ['Column_Case', '409 mB sealed'],
    ],
    caption: 'Carry each filled container separately. The figures show the individual test loads. A sealed case has no world port.',
  },
  'stowage-interop': {
    stores: [
      ['Field_Barrel', 'Two variants'],
      ['Fluid_Drawer', '725 mB of brine'],
      ['Gold_Green_Pack', '370 E stored'],
    ],
    caption: 'Stowage receivers after the Trial exchanges. Brine stays in a separate drawer. The pack has a Reservoir, an Energy Cell and the test filter.',
  },
  'stowage-coop': {
    stores: [
      ['Field_Chest', 'Share one tray', 'Field Chest'],
      ['Iron_Blue_Pack', 'Check the view', 'Dyed Iron Pack'],
      ['Field_Limited_Barrel_2', 'Check both fronts', 'Divided barrel'],
    ],
    caption: 'Start with the chest. Save the pack and barrel for the final visual check.',
  },
  'stowage-liquids': {
    stores: [['Field_Cistern', '8,000 mB'], ['Fluid_Drawer_2', '2 × 16,000 mB'], ['Fluid_Drawer_4', '4 × 8,000 mB']],
    caption: 'Stack matching cisterns for one liquid. Choose a Fluid Drawer for independent reservoirs.',
  },
}

export function stowageLayout(id) {
  const { stores, caption } = layouts[id]
  return `<figure class="stowageSetup">
    <div data-count="${stores.length}">${list(stores, ([id, detail, title, folder = 'stowage']) => `<div>
      <img src="./${folder}/${id}.png" alt="" width="320" height="320">
      <strong>${esc(title ?? items.find(item => item.id === (id.startsWith('Stowage_') ? id : 'Stowage_' + id)).name)}</strong><small>${detail}</small>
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

// The front of each block model starts at the top left of its texture.
function labelTile(id) {
  const shape = id.replace(/\d+$/, '')
  return `<span class="frontTile tile${shape}"><img alt="" src="./stowage/Read${id}.png"></span>`
}

function drawerLabel(example) {
  const { amount, capacity, unit, lock, fitted } = example
  const { tiles, level } = frontReading(example)
  return `<div class="frontTiles" aria-hidden="true">${tiles.map(labelTile).join('')}</div>
    <strong>${amount.toLocaleString('en-GB')} of ${capacity.toLocaleString('en-GB')} ${unit}</strong>
    <span>${level} of 8 lit${lock ? ' · Locked' : ''}${fitted ? ' · Capacity 8 fitted' : ''}</span>`
}

export function stowageReadout() {
  return `<figure class="stowageMeters" data-stowage-readout>
    <label>Compare front labels<select>${list(frontExamples, row => `<option>${row.title}</option>`)}</select></label>
    <div class="drawerLabel" role="status">${drawerLabel(frontExamples[0])}</div>
    <figcaption>Guide illustration using the original display textures. Gold dots count fittings. The padlock marks a locked sample.</figcaption>
  </figure>`
}

export function updateStowageReadout(panel) {
  const example = frontExamples[panel.querySelector('select').selectedIndex]
  panel.querySelector('[role="status"]').innerHTML = drawerLabel(example)
}

// StowageMeters uses a separate placed Gold Pack with standard units.
const meterReadings = [
  ['First trace', 1, 1],
  ['Full reservoir', 8000, 1025],
  ['After restart', 6250, 512],
]

function gauge(name, value, capacity, unit) {
  const marks = value === 0 ? 0 : Math.max(1, Math.floor(10 * value / capacity))
  const lit = Array.from({ length: 10 }, (_, i) => i < marks ? '<i class="lit"></i>' : '<i></i>')
  return `<div><strong>${name}</strong><span>${value.toLocaleString('en-GB')} ${unit}</span>
    <span class="marks" aria-hidden="true">${lit.join('')}</span><small>${marks} of 10 lit</small></div>`
}

function meterLevels([, water, energy]) {
  return gauge('Reservoir', water, 8000, 'mB') + gauge('Energy Cell', energy, 100000, 'E')
}

export function stowageMeters() {
  return `<figure class="stowageMeters" data-stowage-meters>
    <label>Compare Gold Pack readings<select>${list(meterReadings, ([stage], i) =>
      `<option${i === meterReadings.length - 1 ? ' selected' : ''}>${stage}</option>`)}</select></label>
    <div class="packReadings">
      <img src="./stowage/Gold_Pack.png" width="112" height="112" alt="">
      <div role="status">${meterLevels(meterReadings.at(-1))}</div>
    </div>
    <figcaption>Guide illustration from a separate placed pack test. The standard Reservoir holds 8,000 mB and the Energy Cell holds 100,000 E.</figcaption>
  </figure>`
}

export function updateStowageMeters(panel) {
  const reading = meterReadings[panel.querySelector('select').selectedIndex]
  panel.querySelector('[role="status"]').innerHTML = meterLevels(reading)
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
  canvas: 'Dyed packs',
  StowageFinishingTable: 'Finishing benches',
  blocks: 'Other blocks',
  tools: 'Tools and fittings',
}

function stationName({ id, categories, tier }) {
  const tabs = categories.map(name => label(name.replace(id + '_', '')))
  return [label(id), ...tabs].join(' → ') + (tier === undefined ? '' : ' · Tier ' + tier)
}

function acquisition(item, nameOf) {
  if (item.canvas) return 'Dyed pack · Carry the ' + nameOf(item.canvas.base) + ' and choose Fittings → Canvas. Select the colour and press Dye.'
  if (item.byproductOf) return 'By-product of ' + item.byproductOf.map(nameOf).join(', ')
  const info = item.guide
  return info?.route ? routeLabels[info.route] + ' · ' + info.detail : 'Acquisition unconfirmed'
}

export function stowageBills(rows, query = '', family = '', station = '') {
  const names = new Map(rows.map(item => [item.id, item.name]))
  const nameOf = id => names.get(id) ?? materials[id] ?? byItem.get(id)?.name ?? label(id)
  const exactId = rows.find(row => row.id.toLowerCase() === query.trim().toLowerCase())?.id
  const crafts = [], other = []
  const totals = new Map()
  let alternatives = false
  for (const item of rows) {
    if (family && workshopGroup(item) !== family) continue
    const paths = pathsFor(item).filter(path => !station || path.stations.some(s => s.id === station))
    if (station && !paths.length) continue
    const route = paths.length ? '' : acquisition(item, nameOf)
    const terms = paths.flatMap(path => [path.key, ...path.stations.map(stationName),
      ...path.inputs.map(([id]) => nameOf(id)), ...(path.also ?? []).map(([id]) => nameOf(id))])
    if (exactId ? item.id !== exactId : !matches(norm([item.id, item.name, item.guide?.family, route, ...terms].join(' ')), query)) continue
    if (!paths.length) {
      other.push({ item, route })
      continue
    }
    crafts.push({ item, paths })
    // A recipe with two allowed stations is still one batch. An item with
    // alternative paths has no single bill until the selection narrows it down.
    if (paths.length !== 1) alternatives = true
    else for (const [id, count] of paths[0].inputs) totals.set(id, (totals.get(id) ?? 0) + count)
  }

  function ingredients(entries) {
    return list(entries, ([id, count]) => {
      const name = esc(nameOf(id))
      return `<span>${count}× ${byItem.has(id) ? link('#item/' + id, name) : name}</span>`
    })
  }

  function part({ item, paths, route }) {
    const { id, name, description } = item
    const quantity = paths?.length === 1 && paths[0].output > 1 ? paths[0].output + '× ' : ''
    return `<li><img src="./stowage/${id}.png" width="54" height="54" alt=""><div>
      <strong>${quantity}${esc(name)}</strong><small>${esc(id)}</small>
      ${route ? '<p>' + esc(route) + '</p>' : list(paths, (path, index) => {
        const title = paths.length > 1 ? 'Option ' + (index + 1) + ' · ' + path.output + '× ' + esc(name) + ' · ' : ''
        const where = path.stations.map(stationName).join(' or ')
        const time = path.seconds === undefined ? '' : ' · ' + path.seconds + ' s'
        return `${title || path.key ? '<p>' + title + esc(where) + time + '</p>' : ''}
          <p class="stowageInputs">${ingredients(path.inputs)}</p>
          ${path.also ? '<p class="stowageInputs">Also produces ' + ingredients(path.also) + '</p>' : ''}`
      })}
      <p>${esc(description)}</p></div></li>`
  }
  const shown = crafts.length + other.length
  const heading = rows.some(item => item.paths) ? 'No primary recipe' : 'No Workbench recipe'
  return `<p role="status">${shown ? 'Showing ' + shown + ' of ' + rows.length + ' items.' : 'No matches. Try a different item, ingredient or group.'}</p>
    ${alternatives ? '<p>Choose one option per item. Alternatives are excluded from the combined bill.</p>' : ''}
    ${totals.size ? `<p>Direct ingredients for one batch of each item with a single recipe shown. Count kits as finished parts.</p>
      <p class="stowageInputs">${ingredients([...totals])}</p>` : ''}
    ${crafts.length ? '<ul>' + list(crafts, part) + '</ul>' : ''}
    ${other.length ? '<h2>' + heading + '</h2><ul>' + list(other, part) + '</ul>' : ''}`
}

export function stowageBench(rows = items) {
  const groups = new Map(rows.map(item => {
    const id = workshopGroup(item)
    return [id, item.guide?.family ?? families[id] ?? label(id)]
  }))
  const stations = rows.flatMap(pathsFor).flatMap(path => path.stations)
  const ids = [...new Set(stations.map(s => s.id))]
  const standard = stations.every(s => s.id === tinkering.id && s.categories.join() === 'Workbench_Tinkering')
  return `<section class="stowageBench" data-stowage-bench>
    <h2>${standard ? 'Workbench → Tinkering' : 'Recipes by station'}</h2>
    <div class="benchInputs">
      <label>Workshop group<select data-family><option value="">All items</option>${list([...groups],
        ([id, name]) => `<option value="${esc(id)}">${esc(name)}</option>`)}</select></label>
      ${ids.length > 1 ? `<label>Station<select data-station><option value="">All stations</option>
        ${list(ids, id => `<option value="${esc(id)}">${esc(label(id))}</option>`)}</select></label>` : ''}
      <label>Find an item or ingredient<input type="search" placeholder="Try Cistern"></label>
    </div>
    <div data-bills>${stowageBills(rows)}</div>
  </section>`
}

export function updateStowageBench(panel) {
  panel.querySelector('[data-bills]').innerHTML = stowageBills(items, panel.querySelector('input').value,
    panel.querySelector('[data-family]').value, panel.querySelector('[data-station]')?.value)
}
