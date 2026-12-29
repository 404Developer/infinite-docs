// Curated against the pinned workshop. A definition alone is never evidence of play.
export const workshopRevision = 'f6bb252270903f70959fa2bae8c540d63b0b7d8e'
export const guideRevision = 'e0b21fbb0b56109d7ace10a7f284b599d7ee01fe'

function family(section, rows) {
  return rows.map(([id, name, next, now, page]) => ({
    section, id, name, next, now, guide: page && 'stowage-' + page,
    status: now ? 'Playable in part' : 'Planned',
  }))
}

// ID, player-facing name, next check, optional working example and walkthrough.
export const gameplay = [
  ...family('Stores', [
    ['S01', 'Chests and pairs', 'Try two real viewers and automation on both halves.', 'Join, split and upgrade a pair with both trays intact.', 'stores'],
    ['S02', 'Barrels', 'Check faces, labels and rotation on a client.', 'Turn an oak or cedar barrel under a shelf. A flat head survives restart.', 'stores'],
    ['S03', 'Divided barrels', 'Craft each tier and aim at each front on a client.', 'One to four fronts have separate samples, counts and locks.', 'stores'],
    ['S04', 'Travel Trunk', 'Try other bags in both directions and check indirect loops.', 'Carry a loaded trunk, place it for pipes and break it to recover the cargo.', 'stores'],
    ['S05', 'Cisterns', 'Restart during pumping and move a whole column.', 'Split and rejoin 19,000 mB across three sections.', 'liquids'],
    ['S06', 'Tier kits and packing', 'Craft all grades and test other plain containers.', 'Six kits convert closed small chests. Tape moves a loaded store.', 'stores'],
    ['S07', 'Finishing Bench and Brush', 'Check seven barrel regions, framing and wider networks.', 'Mix, wash and pay for changed body and trim surfaces on local stores.', 'finishes'],
  ]),
  ...family('Controls', [
    ['C01', 'Inventory screen', 'Reserve slots, exclude them from sorting and test bulk transfers both ways.', 'Search by name, ID, source or tag and sort a tray four ways.', 'stores'],
    ['C02', 'Preferences and presets', 'Reconnect a real player and check saved settings and translated labels.', 'Two viewers kept separate settings and previewed a shared Store Card.', 'settings'],
    ['C03', 'Tools and inspection', 'Reveal hidden details with a tool and restrict operator recovery.', 'Choose sample icons, counts and fill indicators. A lock grants no ownership.', 'stores'],
  ]),
  ...family('Drawers and cabinets', [
    ['F01', 'Item drawers', 'Try front targeting and the remaining transfer and display modes.', 'Each front remembers a locked sample even at zero stock.', 'stores'],
    ['F02', 'Fluid drawers', 'Test more canisters, pipe providers and reloads during flow.', 'Select one, two or four cells. A drained lock refuses another fluid.', 'liquids'],
    ['F03', 'Framed variants', 'Match wood and trim on drawers, controllers and access points in every orientation.'],
    ['F04', 'Compacting drawers', 'Withdraw 81 of 82 base units as one block. Reject ambiguous conversion cycles.'],
    ['F05', 'Echo Drawer', 'Pair two endpoints, guard channel changes and reconnect across worlds.'],
    ['F06', 'Armoury Cabinet', 'Check eligible unstackable tools, wear and names through external ports.'],
    ['F07', 'Capacity fittings', 'Check socket limits, multipliers, reductions and fluid capacity together.'],
    ['F08', 'Utility fittings', 'Try collection, push and pull, signals, overflow and generators against a full destination.'],
  ]),
  ...family('Packs', [
    ['B01', 'Field Pack', 'Check armour conflicts, appearance, dyes and controls on a client.', 'Carry, wear, place and lift six pack tiers. Skip grades with a higher kit.', 'controls'],
    ['B02', 'Deposit, Restock and Refill', 'Check advanced filters and transfer limits.', 'Stow surplus, collect a shortfall or refill an existing hotbar stack.', 'controls'],
    ['B03', 'Nesting', 'Test one fitted child, opening and returning, filters and loop rejection. Current packs refuse nesting.'],
    ['B04', 'Dropped pack protection', 'Test fire, destruction and despawning separately from slot protection and death rules.'],
    ['B05', 'Tool selection', 'Test automatic tool choice, filters and manual swaps without losing durability.'],
    ['B06', 'Reservoir and cell', 'Trade slots for fluid or energy and check charging, pumping and capacity changes.'],
    ['B07', 'Portable trades', 'Try anvil repairs, renaming and smithing with valid costs and recipes.'],
    ['B08', 'Bedroll', 'Check safe sleeping, waking and recovery after a disconnect.'],
    ['B09', 'Creature carrier', 'Check ownership, exclusions, reserved space and safe release.'],
    ['B10', 'Discovery and management', 'Check loot and drops, carrying limits, slowdown, templates and inspection.'],
  ]),
  ...family('Upgrades', [
    ['U01', 'Fitting sockets', 'Test store sockets, toggles, conflicts and safe removal during work.', 'Install and remove four distinct pack fittings through Move.', 'controls'],
    ['U02', 'Pickup, magnets and filters', 'Try ranged collection, advanced filters and placed behaviour.', 'Pickup collects matching additions to ordinary storage while the screen is closed.', 'controls'],
    ['U03', 'Feeding and consumables', 'Test automatic use, effects, cooldowns and container returns.'],
    ['U04', 'Filtered disposal', 'Check overflow and manual insertion rules. Keep Return Tag surplus safe.'],
    ['U05', 'Automatic compaction', 'Try four and nine inputs and require explicit consent for irreversible recipes.'],
    ['U06', 'Compression and hoppers', 'Try a shared balance across slots, reject conflicts and check directional hopper filters.'],
    ['U07', 'Crafting and processing', 'Check crafting, stonecutting, smelting, smoking and blasting through a restart.'],
    ['U08', 'Audio player', 'Check slot limits, play, skip, shuffle and repeat with authorised test media.'],
    ['U09', 'Stack size', 'Check store and pack multipliers, reductions, rounding and normal withdrawals.'],
    ['U10', 'Pumps and experience', 'Test both flow directions, level targets, filters and repairs where supported.'],
    ['U11', 'Infinite supply', 'Check operator permissions. Survival supply awaits an approved economy.'],
  ]),
  ...family('Controllers and links', [
    ['N01', 'Connected stores', 'Test longer links, gaps and unloaded boundaries.', 'A controller checks six touching sides and includes the accessible half of a pair.', 'stores'],
    ['N02', 'Marked drawers', 'Link one drawer or a region, test range and refuse two owners.'],
    ['N03', 'Ports and access points', 'Test remote access blocks, disconnection and filtered feeds.', 'Set input, output, both ways or closed on a world face.', 'stores'],
    ['N04', 'Routing', 'Check reservations, remembered slots and tie-breaking across wider routes.', 'Pack Stow favours locked samples, then existing matches.', 'controls'],
    ['N05', 'Shared stores', 'Pair empty stores, reset a link and remove one view without losing shared stock.'],
    ['N06', 'Return Tag', 'Race a craft reservation and a Rover for the same stock.', 'Preview Stow, Restock or Both. Repeated and stale confirmations move nothing.', 'controls'],
  ]),
]

// Diagnostic observations do not close a versioned partner trial.
export const trials = [
  ['I01', 'API and Stowage', 'With just these two mods enabled, make, fill, dye, upgrade, pack and reopen each type of store.', 'Both setups placed and reopened every workshop block, including the bench.'],
  ['I02', 'Hytale and other mods', 'Try a chest, a furnace and an independent mod’s ports. Rotate, close and replace the block. Old connections must stop working.', 'A native chest restocked torches. A test provider accepted three of eight copper.'],
  ['I03', 'Custom content', 'Keep two variants of an item distinct, preserve a named fluid and check filters, recipes, finishes and fittings from add-ons.', 'Five companion items kept their data through a restart.'],
  ['I04', 'Kinetic', 'Feed a drawer through a chute and funnel. Repeat the overlapping Stock Links order with matching assets. Test a vault and a moving build. Moving the store must preserve the goods or stop safely.', 'Two overlapping Stock Links counted eleven copper once and refused an order for twelve.'],
  ['I05', 'Circuitry', 'Route items and two liquids, charge a cell through the permitted face and compare the Probe with the Machine Reader.', 'An Item Pipe returned the copper taken by the Rover.'],
  ['I06', 'Signals', 'Check a Hopper, a Comparator and each output face at three fill levels. Change one bundled channel in isolation.', 'A Signals Lever went in through the controller and came out once.'],
  ['I07', 'Rootstock', 'Sort essence and return the requested seeds. Check the 117 pack crops and Glyph Paper and Ink recipes separately from the seven Lattice crops.', 'An Imperium Ingot survived restart and came out once.'],
  ['I08', 'Glyph', 'Use a Link Port to read variants and fluids, show low stock on a Display and try a Rover transfer. Denied and self-transfers must move nothing.', 'A Rover took one copper. It was switched off before saving. Reload with it active remains open.'],
  ['I09', 'Portable stores', 'Try both cases, a Travel Trunk, packs and other bags in both directions. Reject loops and keep carried contents private.', 'Simulated inserts refused the Field Case, Carry Case and Toolbox.'],
  ['I10', 'Server rules', 'Check claims, equipment and recipe viewers. Remove and restore an optional mod on a copied save without losing item data.', 'A simulated claim denied access. A late placement veto refunded the kit.'],
  ['A01', 'Shared views', 'Read 64 ore through a drawer, its controller and two access points. Count 64 once. Disconnect every bus and find all 64 in the drawer.'],
  ['A02', 'Priority', 'Offer 48 copper ore to a preferred drawer with 40 spaces and an empty cell. Take ten back. The cell should supply eight and the drawer two.'],
  ['A03', 'Bus direction', 'Mount without draining, then import and export through filtered faces. Refuse loops, forbidden directions and full destinations.'],
  ['A04', 'Autocrafting', 'Reserve ingredients across a drawer and a cell. Cancel or interrupt a job and restart. Account for inputs, output and by-products once.'],
  ['A05', 'Compacting', 'From 82 base units, withdraw one block worth 81 or nine pieces worth nine each. Both routes should leave one unit.'],
  ['A06', 'Fluids', 'Select water when lava comes first. With 250 mB free, move 250 of 1,000 mB. Leave 750 mB at source and count each tank once.'],
  ['A07', 'Lost access', 'Cut power, unlink, revoke permission, unload or replace a store. Reject stale transfers and check local access and balances after a restart.'],
  ['A08', 'Competing requests', 'Race a Return Tag, pipe, Glyph script and crafting job for the last stack. At most one can take it. Measure idle and busy walls of 1, 64 and 256 stores.'],
].map(([id, name, next, now]) => {
  const lattice = id.startsWith('A')
  return {
    id, name, next, now, guide: 'stowage-compatibility',
    section: lattice ? 'Lattice' : 'Partner trials',
    status: lattice ? 'Blocked' : 'Diagnostic only',
    versions: 'None', result: lattice ? 'Blocked' : 'Planned',
  }
})

export const coverageRows = [...gameplay, ...trials]

export function bySection(rows) {
  const groups = new Map()
  for (const row of rows) {
    if (!groups.has(row.section)) groups.set(row.section, [])
    groups.get(row.section).push(row)
  }
  return groups
}

export const coverageSummary = `${gameplay.filter(row => row.now).length} of ${gameplay.length} gameplay groups have playable parts. All ${trials.length} integration trials remain open.`
