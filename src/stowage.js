// Add the versions of both builds and the result to a row when evidence arrives.
function checks(caption, rows) {
  return {
    caption,
    className: 'stowageChecks',
    headers: ['Check', 'What to test', 'Tested versions', 'Status'],
    rows: rows.map(([name, target, versions = 'None', status = 'Planned']) => [name, target, versions, status]),
  }
}

export const stowageChecks = [
  checks('Pack and third-party mods', [
    ['I01 · API and Stowage', 'With just these two mods enabled, make, fill, dye, upgrade, pack and reopen each type of store.'],
    ['I02 · Hytale and other mods', 'Try a chest, a furnace and an independent mod’s ports. Rotate, close and replace the block. Old connections must stop working.'],
    ['I03 · Custom content', 'Keep two variants of an item distinct, preserve a named fluid and check filters, recipes, finishes and fittings from add-ons.'],
    ['I04 · Kinetic', 'Feed a drawer through a funnel. Two overlapping Stock Links should fulfil one parcel request once. Moving the store must preserve the goods or stop safely.'],
    ['I05 · Circuitry', 'Route items and two liquids, charge a cell through the permitted face and compare the Probe with the Machine Reader.'],
    ['I06 · Signals', 'Check a Hopper, a Comparator and each output face at three fill levels. Change one bundled channel in isolation.'],
    ['I07 · Rootstock', 'Sort essence and return the requested seeds. Check the 117 pack crops and Glyph Paper and Ink recipes separately from the seven Lattice crops.'],
    ['I08 · Glyph', 'Use a Link Port to read variants and fluids, show low stock on a Display and try a Rover transfer. Denied and self-transfers must move nothing.'],
    ['I09 · Portable stores', 'Try both cases, a Travel Trunk, packs and other bags in both directions. Reject loops and keep carried contents private.'],
    ['I10 · Server rules', 'Check claims, equipment and recipe viewers. Remove and restore an optional mod on a copied save without losing item data.'],
  ]),
  checks('Lattice · optional network', [
    ['A01 · Shared views', 'Read 64 ore through a drawer, its controller and two access points. Count 64 once. Disconnect every bus and find all 64 in the drawer.'],
    ['A02 · Priority', 'Offer 48 copper ore to a preferred drawer with 40 spaces and an empty cell. Take ten back. The cell should supply eight and the drawer two.'],
    ['A03 · Bus direction', 'Mount without draining, then import and export through filtered faces. Refuse loops, forbidden directions and full destinations.'],
    ['A04 · Autocrafting', 'Reserve ingredients across a drawer and a cell. Cancel or interrupt a job and restart. Account for inputs, output and by-products once.'],
    ['A05 · Compacting', 'From 82 base units, withdraw one block worth 81 or nine pieces worth nine each. Both routes should leave one unit.'],
    ['A06 · Fluids', 'Select water when lava comes first. With 250 mB free, move 250 of 1,000 mB. Leave 750 mB at source and count each tank once.'],
    ['A07 · Lost access', 'Cut power, unlink, revoke permission, unload or replace a store. Reject stale transfers and check local access and balances after a restart.'],
    ['A08 · Competing requests', 'Race a Return Tag, pipe, Glyph script and crafting job for the last stack. At most one can take it. Measure idle and busy walls of 1, 64 and 256 stores.'],
  ]),
]

export default function stowage(guide) {
  guide(
    'stowage',
    'Stowage preview',
    'The planned Return Tag would help you unpack after a trip. Pack 0.0.10 contains neither Stowage nor Lattice.',
    '',
    `
What you can use today|[Pack 0.0.10](#guide/setup) includes Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](#mod/glyph) at 0.9.0 for Hytale 0.8.x. Glyph’s @Glyph_Field_Case and Circuitry’s @Circuitry_Carry_Case are separate from the proposed *Travel Trunk*.
One trip home|The plan is to sort a *Field Pack* into chests, barrels and drawers. You would use a *Return Tag* in person at a *Store Controller* or its access point to preview and confirm the transfer. *Stow* would put away surplus, *Restock* would fill shortages and *Both* would reserve the supplies on your list before moving anything.
What would stay in the pack?|Suppose you have 48 copper ore and the matching drawer has room for 40. Stowing would leave eight in the pack. With three torches and a target of 16, restocking would take 13 from a stocked chest. A protected pickaxe would stay put. Confirming the same list again should move nothing if the stores are unchanged.
Two ways to read a drawer|A controller would list goods stored in the wall. Lattice, the Applied Energistics 2 (AE2) project for Hytale, would use a storage bus for network access. Separately, a Glyph Terminal could use a Link Port to show *64 copper ore* on a [Display](#guide/glyph-display) and warn when the count falls below 80.
!Still to test|Wearing a pack, selecting a drawer compartment, checking claims, keeping one balance across links and upgrading a save all need trials. The [compatibility table](#guide/stowage-compatibility) tracks the open checks. Mod authors can [compare the current ports with the proposed catalogue](#guide/stowage-api).`,
    { aliases: ['Stowage', 'Return Tag', 'Field Pack', 'Store Controller', 'Travel Trunk', 'drawer wall'] },
  )

  guide(
    'stowage-compatibility',
    'Stowage compatibility',
    'All 18 checks are open. The table shows what each integration should do. No tested pairings have been recorded.',
    '',
    `
Which builds are available?|[Pack 0.0.10](#guide/setup) ships Infinite 0.9.0, including Glyph. Stowage would require the matching API. Lattice is the optional Hytale AE2 project. Neither Stowage nor Lattice ships in this pack.
How to read the results|*Planned* means the trial is open. *Test double only* means a simulation exercised the interface. *Verified* needs a real pairing at the listed versions. *Limited* records a tested restriction. *Blocked* means an obstacle prevents the trial.
Where would extra copper go?|A [Return Tag](#guide/stowage) deposit would leave excess ore in the pack. In the network trial, Lattice would give the wall priority and send any surplus to a cell. Stowage would choose a matching drawer within the wall.
!Stock missing in a trial?|Check local access first. A locked sample can mark an empty drawer. Check the link, loaded area, face, filter and claim, then network power and any crafting reservations. Refresh the count after reconnecting. A disconnected drawer should still hold its goods.`,
    { aliases: ['storage bus', 'Lattice priority', ...stowageChecks.flatMap(table => table.rows.map(([name, target]) => name + ' ' + target))] },
  )

  guide(
    'stowage-api',
    'Stowage for mod authors',
    'Infinite API 0.9.0 provides sided transfers. The proposed stock catalogue for Stowage and Lattice is unreleased.',
    '',
    `
Register an item port in 0.9.0|Implement ItemPorts on a block component and call ItemLookup.registerComponent(type) during setup. For an adapter, use ItemLookup.registerProvider. On the world thread, call ItemLookup.find with the actual face after rotation. A null result means no port. A null side requests the whole block and must still respect access rules.
Preview a transfer|Use outputsOnly() for a generic pull. Simulate without changing stock. Use canInsertAll for an ordered batch where supported and previewInsertFrom when withdrawing changes the space available. Recheck before committing, use the actual amount moved and account for any remainder.
Recognise the same store|Pass the resolved base to storageKey and compare keys by equality within one world. Views of a single tray need equal keys. Independent trays need distinct keys even at one storageBase. For shared freight, the callback passed to ParcelHandlers.registerStorage must return the same live object at each position. Close the registration on shutdown.
Connect liquids and energy|Register FluidPorts with FluidLookup.registerComponent. Offer a preferred fluidPort and list all accessible reservoirs with fluidPorts. Use FluidLookup.findAll and compare FluidLookup.identity by reference. Transfer through the original ports in mB. Register EnergyStorage through EnergyLookup. See the [0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md).
What a port can tell Glyph|For a machine exposing only an ItemPort, Glyph’s generic inventory lists the next output. A searchable drawer wall would need a separate stock list. Glyph’s existing Peripherals.register hook could expose a read-only view. Close it on unload.
!Proposed catalogue|No catalogue calls ship in 0.9.0. The proposal would page through permitted variants and fluids by persistent store and compartment ID. Count overlapping views once. Separate visible stock, extractable amounts, reservations and free space. Check the caller, face, claim and revision again before committing. Reject stale or repeated transfers. Refresh changed pages and release watchers on disconnect. See the [open trials](#guide/stowage-compatibility).`,
    { aliases: ['Stowage API', 'ItemPort', 'storageKey', 'stock catalogue'] },
  )
}
