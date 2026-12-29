import stowageItems from '../data/stowage.json' with { type: 'json' }

export const stowageCounts = {
  items: stowageItems.length,
  recipes: stowageItems.filter(item => item.inputs).length,
}

const inventoryChecks = 67
const kineticTrial = 'In the 0.8.3 diagnostic world, one link read the Store Controller and another read its Drawer directly. The network counted 7 copper ore in the drawer and 4 in the chest as 11. An all-or-nothing order for 12 moved nothing. An order for 11 emptied both stores once. I04 remains open for the full Kinetic trial. Lattice remains unverified.'
const externalTransfers = 'In both diagnostic setups, the Return Tag restocked torches from a native chest. An external test provider refused access through its closed face. The open face offered space for eight copper ore but accepted only three. The same pack kept the other five.'

export const materials = {
  Any_Wood_Planks: 'Wood planks',
  Ingredient_Fibre: 'Plant Fibre',
  Ingredient_Leather_Light: 'Light Leather',
  Ingredient_Bar_Copper: 'Copper Bar',
  Ingredient_Bar_Iron: 'Iron Bar',
}

export const packTiers = {
  caption: 'Pack capacity and fittings',
  className: 'stowageTiers',
  headers: ['Pack', 'Slots', 'Sockets'],
  rows: [
    ['Field', 27, 1],
    ['Copper', 45, 1],
    ['Iron', 54, 2],
    ['Gold', 81, 3],
    ['Cobalt', 108, 5],
    ['Adamantite', 120, 7],
  ],
}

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
    ['I04 · Kinetic', 'Feed a drawer through a chute and funnel. Repeat the overlapping Stock Links order with matching assets. Test a vault and a moving build. Moving the store must preserve the goods or stop safely.'],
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
    'Stowage · Your first trip home',
    'Unreleased development build. A diagnostic world reproduced this Return Tag trip with real game items. Strict server validation and trials with real players remain open.',
    '',
    `
Set up the workshop|[Pack 0.0.10](#guide/setup) contains neither Stowage nor Lattice. For the development example, use the [Workbench recipes](#guide/stowage-recipes). Put a *Drawer* and a *Field Chest* against different faces of a *Store Controller*. Each must touch it directly. Leave the other sides clear.
Leave room for 40 ore|Open the Drawer with *Use* (normally ~F~). Put in copper ore and choose *Lock sample*. Fill its 32 stacks, then take out 40 ore in total. Check the count with the @Infinite_Probe. At 25 per stack that leaves 760 of 800. Put 16 torches and no copper in the chest so only the drawer can take copper.
Pack for the return|Select the *Field Pack* on the hotbar and use *Secondary*. In *Move*, click supplies to load 48 copper ore. The diagnostic trip used *25 + 23*. If your stack limit differs, split the 48 to fit. Add three matching torches and an iron pickaxe. Select *Protect* and click the pickaxe slot. Look for a gold bar.
Set the reserve|Choose *Set list*, click the torches and select *16*. Leave copper off the list. Switch back to *Move* and click an *Iron Kit* in your inventory. If you fitted Pickup, click its socket to remove it. Fit *Deposit* and *Restock* in the Iron Pack’s two sockets. [See pack and store controls](#guide/stowage-controls).
Bind the tag|Keep the Iron Pack on your hotbar or in ordinary storage and leave the Chest slot free of other packs. Hold the *Return Tag*, press *Use* on the controller and choose *Bind held Return Tag here*. Stay within six blocks of the centre. The tag gives no remote access.
Read the preview|Choose *Both*. Nothing moves yet. Expect *40 in* (↓ to the drawer) and *13 out* (↑ into the pack). The eight excess ore should say *Store full*. The pickaxe stays put and can show *Equipment or fitting* even in a protected slot. The lower arrows page through five lines at a time.
Confirm once|Choose *Confirm transfer*. Expect eight copper ore, 16 torches and the pickaxe in the pack. The drawer should be full and the chest should have three torches left. The screen previews what remains. With unchanged stock a second press moves nothing.
!Stale preview?|Another player might take torches after your preview. A change of pack, held tag or accessible stores can also trigger *Stock changed. Preview again.* A stale confirmation moves nothing. If you see *Things changed. No transfer made.*, choose *Both* again and check the new quantities. If you lose access or move out of reach, return and reopen the controller. See [diagnostic results and open trials](#guide/stowage-compatibility).`,
    { aliases: ['Stowage', 'Return Tag', 'Store Controller', 'Stowage first trip', 'stale preview', 'N06'] },
  )

  guide(
    'stowage-recipes',
    'Stowage Workbench recipes',
    `Unreleased. This illustrated snapshot covers ${stowageCounts.items} items and ${stowageCounts.recipes} Workbench recipes. Start with the Field Pack and upgrade it in place.`,
    '',
    `
In-place upgrade|Keep the Iron Kit in ordinary storage or on the hotbar. Hold a Field Pack, use *Secondary*, choose *Move* and click the kit once. This consumes the kit and upgrades the same pack. Its cargo, protection, packing list and fitting carry over. For the [six pack tiers and Refill](#guide/stowage-controls), see the latest workshop walkthrough.
!Looking in the launcher?|These items are outside pack 0.0.10 and its item and recipe counts. Return to [your first trip](#guide/stowage) or [check the controls](#guide/stowage-controls).`,
    { aliases: ['Stowage recipes', 'Stowage Workbench', 'Iron Kit', 'Iron Pack', ...Object.values(materials).map(name => 'Stowage ' + name),
      ...stowageItems.flatMap(item => [item.id, item.name + ' recipe', 'Stowage ' + item.name + ' recipe', item.description,
        ...(item.inputs ?? []).map(([id]) => id)])] },
  )

  guide(
    'stowage-controls',
    'Stowage pack and store controls',
    'Unreleased. Wear a pack, upgrade it without unpacking and keep your hotbar supplied. The first trip uses an Iron Pack so you can fit Deposit and Restock together.',
    '',
    `
Open or wear a pack|Hold a pack and press *Secondary* to open it. To wear one, move it to the *Chest* armour slot in your inventory. Every tier gives *zero damage resistance* and takes the place of chest armour or a Utility Pack.
Choose the right pack|Hold a [Return Tag](#guide/stowage) and press *Primary* to open the selected pack. Stowage checks the held pack first, then the worn pack, then the hotbar in slot order, then ordinary storage. With the tag in hand, your worn pack comes first. To inspect a different pack, hold that pack and press *Secondary*.
Upgrade in place|Start with a [Field Pack](#guide/stowage-recipes). Make a kit at *Workbench → Tinkering* with four bars of the target metal and two Light Leather. Open the pack, choose *Move* and click the kit in your inventory. One Gold Kit takes a Field Pack straight to Gold, skipping Copper and Iron. Only a higher tier works. Cargo, fittings, list and protected slots stay with the pack.
Load supplies|The Field Pack has 27 slots and one socket. The Iron Pack has 54 slots and two sockets. Older Field and Iron Packs keep their protected slots when you first edit them. The upper arrows switch between pages of up to 27 slots. In *Move*, click to transfer as much of a stack as fits or right-click for one. Packs cannot go inside each other.
Fit Pickup for the trip|In *Move*, click a fitting in your inventory to install it. Click an occupied socket to recover it with space free. Each fitting can go in only once. *Pickup* looks for an exact variant already in the pack or on its list. With custom screens closed, it tries to move only the newly added amount from ordinary storage. It skips hotbar additions and existing supplies. Pickup can collect more than the target.
Choose the packing list|Use *Set list* and click an eligible stack in the pack, inventory or hotbar to copy its quantity. There are nine entries, each up to one native stack. Select an entry and use *-1*, *+1*, *16*, *Max* or *Clear*. Right-click the entry to remove it. *Protect* toggles a gold bar on a pack slot, even an empty one. Automatic transfers skip that slot. Its contents still count towards the target. Manual moves remain possible.
Refill your hotbar|Make *Refill* at *Workbench → Tinkering* with 2 Copper Bars and 2 Plant Fibre. If Pickup fills your only socket, remove it first. Fit Refill, put three torches on your hotbar, keep matching torches in the pack and set the torch target to *16*. Press *Refill matching hotbar stacks* in the pack. Up to 13 torches move from unprotected pack slots to the hotbar. Press again at 16 and that stack stays put.
Check the limits|Refill checks each existing hotbar stack. Unlisted supplies top up to their native stack limit. Empty slots stay empty. To bring supplies into the pack from a store, use *Restock*. Armour, weapons, tools, items with durability, fittings, upgrade kits and Return Tags are ineligible for the packing list and automatic transfers.
Use a Field Chest|Open the block with *Use* (normally ~F~). Click to move a stack or right-click for one. A single chest has 27 slots. *Store matching stacks* immediately moves eligible supplies from ordinary storage that match its contents. It skips the hotbar and pack.
Mark a Drawer|Each Drawer takes 32 normal stacks of one exact variant. Use the upper arrows for the last five slots. *Lock sample* remembers the contents at zero. For an empty drawer, hold the sample first. The lock takes no item and grants no ownership. *Unlock sample* releases the lock. The front sample shrinks at zero. Check precise counts on the page or with the @Infinite_Probe.
Check the six sides|The Store Controller has no inventory. It checks the four horizontal neighbours, the block above and the block below for accessible Stowage chests and drawers. Diagonals, chains and other controllers do not extend its reach. The summary counts linked stores and unavailable sides. Its grid shows the chosen pack for review. Open a store directly to move stacks by hand.
Choose a transfer|A Field Chest or Drawer can preview a pack transfer on its own without a tag. At a controller, hold the bound tag. *Stow* needs Deposit and keeps the listed reserve. It tries locked samples first, then existing matches. It leaves unassigned space alone unless the store already matches. *Restock* needs Restock and fills only shortages. *Both* needs both fittings. Review before confirming.
Transfer one stack|Hold the Return Tag and use *Secondary* on a permitted face of a compatible inventory outside Stowage. Stay within six blocks. This uses the face you clicked and keeps the controller binding. With *Deposit*, click an unprotected pack stack to stow surplus where the face offers a match and has room. With *Restock*, click a packing list entry. Check the amount and choose *Confirm transfer* once. Select again for another stack or if you see *The offer changed. Preview again.* If collection changes mid-transfer, check your inventory and the ground nearby.
!Why did supplies stay behind?|*No matching store* means you may need to seed a chest or lock a drawer. *Protected* marks supplies that cannot move automatically. *Pack full* calls for room in unprotected slots. *Short supply* means the stores cannot meet the target. See [compatibility and future features](#guide/stowage-compatibility).`,
    { aliases: [...packTiers.rows.map(([tier]) => tier + ' Pack'), 'worn pack', 'wear a pack', 'Refill', 'hotbar refill',
      'Drawer', 'Field Chest', 'Stowage controls', 'Pickup', 'Deposit', 'Restock', 'packing list', 'Lock sample', 'Transfer one stack', 'S01', 'F01', 'B01', 'B02', 'C01', 'U01', 'U02', 'N01', 'N03', 'N04'] },
  )

  guide(
    'stowage-compatibility',
    'Stowage compatibility',
    'Unreleased. All 18 integration checks are open. The network diagram shows proposed connections beyond the six adjacent sides.',
    '',
    `
First trip build|The default build passed ${inventoryChecks} isolated inventory checks on Hytale 0.8.3 with test items. They covered pack slot edits, protected slots, item metadata and counting the same store only once across overlapping views. Automatic transfers skip Iron Kits. A store with missing saved contents stays unavailable.
Six pack tiers|Separate inventory checks covered every upgrade path and protection in slots 64, 65 and 120. See the [mod author notes](#guide/stowage-api) for the save format. Equipping and opening a worn pack still need a client trial.
How were the worlds tested?|The diagnostic runs used disposable void worlds on a 0.8.3 server with installed 0.7.7 assets. Only those runs allowed asset errors. Strict server validation still fails even without mods. It needs matching assets.
Infinite API and Stowage|The [Return Tag trip](#guide/stowage) used real game items. The drawer took 40 of 48 copper ore, the pack went from 3 to 16 torches and the protected pickaxe stayed put. A second press, a stale preview and a simulated claim denial moved nothing. The quantities, tag binding and protected slot survived restart. A separate empty drawer kept its locked sample.
All seven development mods|The controller accepted one each of [Kinetic Cogwheel](#item/Kinetic_Cogwheel), [Circuitry Core Silicon](#item/Circuitry_Core_Silicon), [Signals Lever](#item/Signals_Lever), [Rootstock Imperium Ingot](#item/Rootstock_Imperium_Ingot) and [Glyph Paper](#item/Glyph_Paper). All five survived the restart. Each came out of the Field Chest exactly once. Simulated inserts refused the [Glyph Field Case](#item/Glyph_Field_Case), [Circuitry Carry Case](#item/Circuitry_Carry_Case) and brown Kinetic Toolbox as nested storage.
Competing previews|Two simulated players used the menus. The first loaded 25 copper ore and fitted Pickup. With the pack closed, Pickup collected the next 23 matching ore from ordinary storage. Both players previewed the same torch supply. The first confirmed *Both* and took 13 torches. The controller refused the second player’s stale *Restock* confirmation.
Kinetic Stock Links|${kineticTrial}
Other inventories|${externalTransfers}
Scripted automation|A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it. The testers switched off the Rover before saving. An earlier run with its startup program enabled gave an inconsistent stock count on reload.
What still needs testing?|Real clients, multiplayer, full pipe and Rover trials, crafting and Lattice still need testing. A reload with the Rover active remains unverified. That trial needs to count items in transit.
What is in the pack?|[Pack 0.0.10](#guide/setup) ships Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](#mod/glyph) at 0.9.0. Neither Stowage nor Lattice is included. The [pack walkthrough](#guide/stowage-controls) covers worn and carried packs. Trials with placed packs, chest pairs, access points, wider networks and the Travel Trunk remain open. Glyph’s @Glyph_Field_Case and Circuitry’s @Circuitry_Carry_Case are separate items.
Proposed network|Lattice is the Applied Energistics 2 (AE2) project for Hytale. A storage bus would expose permitted stock for crafting. An independent Glyph Link Port could let a Terminal warn on a [Display](#guide/glyph-display) below 80 ore. Reading the same drawer twice should still show 64. Neither connection has been verified.
Proposed priority|In trial A02 a network cell would accept the eight ore that remain in your pack in the local example. Lattice would give the drawer wall priority, then send the surplus to the cell. Stowage would choose the matching drawer. For missing stock, check local access, the sample, available space and loaded neighbours before investigating network power or crafting reservations.
!How to read the results|*Planned* means the trial is open. *Test double only* means a simulation exercised the interface. *Verified* needs a real pairing at the listed versions. *Limited* records a tested restriction. *Blocked* means an obstacle prevents the trial. See the [author notes](#guide/stowage-api) for the current ports.`,
    { aliases: ['storage bus', 'Lattice priority', 'Travel Trunk', 'drawer wall', 'Stowage diagnostic results', 'Stowage Stock Links', ...stowageChecks.flatMap(table => table.rows.map(([name, target]) => name + ' ' + target))] },
  )

  guide(
    'stowage-api',
    'Stowage for mod authors',
    'Infinite API 0.9.0 provides sided transfers. The Stowage implementation is unreleased. A full stock catalogue remains a proposal.',
    '',
    `
Use the existing port|Implement ItemPorts on your component and call ItemLookup.registerComponent(type) during setup, or use ItemLookup.registerProvider for an adapter. On the owning world thread call ItemLookup.find with the current face. A null result means no port. See the [0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md).
What Stowage exposes|The development plugin registers the Field Chest, Drawer and Store Controller through a Cabinet component. The controller resolves only loaded, permitted stores on the six adjacent faces. It skips other controllers and duplicate store IDs. A whole-block lookup checks every side when MachinePermissions is registered. Automation uses a null actor.
Preview a transfer|Use outputsOnly() for a generic pull. Simulate first. Stowage checks canInsertAll in order on copies. Ordinary inserts prefer locked samples, then matches, then eligible free space. Pack Stow stops after matches. Check previewInsertFrom before withdrawing. It refuses overlapping Stowage groups. Recheck before committing and account for actual quantities.
Compare views|Compare storageKey by equality in one world. Stowage keys describe sets of store IDs. Two unequal groups can still overlap. For a single member, storageBase and the ParcelHandlers.registerStorage callback refer to that store. For a larger group they refer to the controller. Avoid adding individual and aggregate counts together.
Live stock sources|The development API adds ItemPort.stockSources(). Use matching development builds of Infinite API, Kinetic and Circuitry. The default returns the port itself. A Stowage controller returns one live withdrawal view per backing store. Preserve the original face, permissions, filters and lifetime checks on every view, including through a pass-through filter.
Count each store once|Count only the returned views. Use each view’s storageBase to count a physical store once within the world. Omit the parent total. Withdraw through the selected view and query again for the next operation.
Offer one stack|[Secondary with a Return Tag](#guide/stowage-controls) uses the hit face of another inventory. Both the block base and storageBase must be at that position. Without a block entity, use a key that distinguishes replacements. Deposit also checks for a matching output. The page rechecks identity, permissions and the exact offer before transferring.
Select a pack|All [six pack tiers](#guide/stowage-controls) can occupy the native Chest armour slot. Selection checks the held pack, worn pack, hotbar and ordinary storage in order. Carried and worn packs expose no block ports. Stowage_Refill tops up existing hotbar stacks on request from unprotected, exact matches in the pack. Each stack stops at its list target or, for an unlisted variant, its native stack limit.
Preserve pack metadata|The item ID determines capacity. A higher kit can skip tiers while preserving the StowagePack UUID, cargo, fittings, nine packing list entries and slot protection. Automatic transfers skip every tier of kit. Version 1 Field and Iron packs migrate to version 2 on the next write. The two 64-bit fields Protected and ProtectedHigh cover slots 1–64 and 65–120 respectively, counting from one. Bit zero of ProtectedHigh marks slot 65. Preserve unreadable metadata.
Prevent nesting|All six packs use the PortableStorage tag under Infinite. Use it for bags with a custom save format. In development, Containers.holdsItems recognises tagged bags even when empty. The tag grants no access to their contents. Released API 0.9.0 checks native container capacity only.
Read a Stowage snapshot|The development class StockView.read(world, pos, face, actor) returns a read-only snapshot or null. Combine views in the same world by member ID. Each member has a revision, slot count and balances by exact item variant. Re-read before use. A snapshot grants no right to transfer or reserve stock.
Read the hardware|Stowage registers item fullness with SignalReadings and summaries with the Probe. The generic Glyph inventory sees the next output of a port-only block. Full listings, fluids and energy are outside this slice. For other providers, compare FluidLookup.identity by reference and transfer through the original ports.
First trip build|The default gradlew build passed ${inventoryChecks} isolated inventory checks on Hytale 0.8.3 with test items. They covered pack slot edits, protected slots, item metadata and counting a store once across overlapping StockView snapshots. Automatic transfers skip Iron Kits and Return Tags. Neither can be a packing list target. A store with missing saved contents or a newer save format stays unavailable. Separate inventory checks covered every upgrade path and protection in slots 64, 65 and 120.
What the server checked|In [diagnostic worlds](#guide/stowage-compatibility) on a 0.8.3 server with 0.7.7 assets, a simulated claim denial hid the drawer from StockView and blocked the old port. A competing pull invalidated the preview. Replacing a chest invalidated its old port. With all seven development mods, five real partner items survived the restart and came out of the chest exactly once each. Simulated inserts refused the Glyph Field Case, Circuitry Carry Case and brown Kinetic Toolbox.
Competing previews|Two simulated players used the menus. Pickup collected the matching copper from ordinary storage. Once the first player confirmed *Both*, the controller refused the second player’s stale *Restock* confirmation. A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it.
Kinetic Stock Links|${kineticTrial}
Partial transfers|${externalTransfers} Account for the quantity the port actually accepts.
!Validation still open|Strict checkMods still fails even without mods. Repeat with matching assets. The testers switched off the Rover before saving. A reload with the Rover active remains unverified. Include items in transit when checking the totals. Real clients, multiplayer, full pipe and Rover trials, crafting and Lattice remain open.
!Proposed catalogue|The optional interface still needs agreement with Lattice. It would page through permitted variants and fluids by persistent member ID. Keep visible, extractable and reserved amounts separate from capacity. Recheck caller, face, claim and revision before committing. Reject stale or repeated transfers. Refresh changed pages and release watchers on disconnect. See the [open trials](#guide/stowage-compatibility).`,
    { aliases: ['Stowage API', 'StowagePack', 'ProtectedHigh', 'ItemPort', 'storageKey', 'stockSources', 'ItemPort.stockSources()', 'StockView', 'PortableStorage', 'stock catalogue'] },
  )
}
