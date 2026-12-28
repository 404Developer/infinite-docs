import stowageItems from '../data/stowage.json' with { type: 'json' }

export const materials = {
  Any_Wood_Planks: 'Wood planks',
  Ingredient_Fibre: 'Plant Fibre',
  Ingredient_Leather_Light: 'Light Leather',
  Ingredient_Bar_Copper: 'Copper Bar',
  Ingredient_Bar_Iron: 'Iron Bar',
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
    'Stowage · Your first trip home',
    'Unreleased development build. Try a Return Tag with a nearly full copper drawer. These steps follow the source and still need a client and full server trial.',
    '',
    `
Set up the workshop|[Pack 0.0.10](#guide/setup) contains neither Stowage nor Lattice. For the development example, use the [nine Workbench recipes](#guide/stowage-recipes). Put a *Drawer* and a *Field Chest* against different faces of a *Store Controller*. Each must touch it directly. Leave the other sides clear.
Leave room for 40 ore|Open the Drawer with *Use* (normally ~F~). Put in copper ore and choose *Lock sample*. Fill its 32 stacks, then take out 40 ore in total. Check the count with the @Infinite_Probe. At the test limit of 25 per stack that leaves 760 of 800. Put 16 torches and no copper in the chest so only the drawer can take copper.
Pack for the return|Select the *Field Pack* on the hotbar and use *Secondary*. In *Move*, click supplies to load them. Split 48 copper ore across stacks up to the item limit. The test example uses *25 + 23*. Check the limit in your world. Add three matching torches and an iron pickaxe. Select *Protect* and click the pickaxe slot. Look for a gold bar.
Set the reserve|Choose *Set list*, click the torches and select *16*. Leave copper off the list. Switch back to *Move* and click an *Iron Kit* in your inventory. If you fitted Pickup, click its socket to remove it. Fit *Deposit* and *Restock* in the Iron Pack’s two sockets. [See pack and store controls](#guide/stowage-controls).
Bind the tag|Keep the Iron Pack in your hotbar or ordinary storage. Carry just one pack for this trial. Hold the *Return Tag*, use the controller and choose *Bind held Return Tag here*. Stay within six blocks of the centre. The tag gives no remote access.
Read the preview|Choose *Both*. Nothing moves yet. Expect *40 in* (↓ to the drawer) and *13 out* (↑ into the pack). The eight excess ore should say *Store full*. The pickaxe stays put and can show *Equipment or fitting* even in a protected slot. The lower arrows page through five lines at a time.
Confirm once|Choose *Confirm transfer*. Expect eight copper ore, 16 torches and the pickaxe in the pack. The drawer should be full and the chest should have three torches left. The screen previews what remains. With unchanged stock a second press moves nothing.
!Stale preview?|Another player might take torches after your preview. A change of pack, held tag or accessible stores can also trigger *Stock changed. Preview again.* A stale confirmation moves nothing. If you see *Things changed. No transfer made.*, choose *Both* again and check the new quantities. If you lose access or move out of reach, return and reopen the controller.`,
    { aliases: ['Stowage', 'Return Tag', 'Store Controller', 'Stowage first trip', 'stale preview', 'N06'] },
  )

  guide(
    'stowage-recipes',
    'Stowage Workbench recipes',
    'Unreleased. Nine Workbench crafts make one item each. The tenth item, the Iron Pack, comes from upgrading a Field Pack in place.',
    '',
    `
Upgrade without unpacking|Keep the Iron Kit in ordinary storage or on the hotbar. Hold a Field Pack, use *Secondary*, choose *Move* and click the kit once. This consumes the kit and upgrades the same pack. Its cargo, protection, packing list and fitting carry over. An Iron Pack cannot take another kit.
!Looking in the launcher?|These ten items are outside pack 0.0.10 and its item and recipe counts. Return to [your first trip](#guide/stowage) or [check the controls](#guide/stowage-controls).`,
    { aliases: ['Stowage recipes', 'Stowage Workbench', 'Iron Kit', 'Iron Pack', ...Object.values(materials).map(name => 'Stowage ' + name),
      ...stowageItems.flatMap(item => [item.id, item.name + ' recipe', 'Stowage ' + item.name + ' recipe', item.description,
        ...(item.inputs ?? []).map(([id]) => id)])] },
  )

  guide(
    'stowage-controls',
    'Stowage pack and store controls',
    'Unreleased. Open a carried pack, change fittings, set targets and check which stores the controller can reach.',
    '',
    `
Open a pack|Select a pack on your hotbar and use *Secondary*. Keep the same pack selected. The Field Pack has 27 slots and one socket. The [Iron Pack](#guide/stowage-recipes) has 54 slots and two sockets. The upper arrows switch between pages of 27 slots. In *Move*, click to transfer as much of a stack as fits or right-click for one. Use clicks here instead of dragging.
Fit Pickup for the trip|In *Move*, click a fitting in your inventory to install it. Click an occupied socket to recover it with space free. Each fitting can go in only once. *Pickup* looks for an exact variant already in the pack or on its list. With custom screens closed, it tries to move only the newly added amount from ordinary storage. It skips hotbar additions and existing supplies. Pickup can collect more than the target.
Choose the packing list|Use *Set list* and click an eligible stack in the pack, inventory or hotbar to copy its quantity. There are nine entries, each up to one native stack. Select an entry and use *-1*, *+1*, *16*, *Max* or *Clear*. Right-click the entry to remove it. *Protect* toggles a gold bar on a pack slot, even an empty one. Automatic transfers skip that slot. Its contents still count towards the target. Manual moves remain possible.
Choose the right pack|The held pack wins. Otherwise the first pack in hotbar order comes before one in ordinary storage. The [Return Tag](#guide/stowage) occupies your hand at a controller. Keep other packs elsewhere if the wrong list appears. Packs cannot go inside each other. Armour, weapons, tools and items with durability stay out of automatic transfers.
Use a Field Chest|Open the block with *Use* (normally ~F~). Click to move a stack or right-click for one. A single chest has 27 slots. *Store matching stacks* immediately moves eligible supplies from ordinary storage that match its contents. It skips the hotbar and pack.
Mark a Drawer|Each Drawer takes 32 normal stacks of one exact variant. Use the upper arrows for the last five slots. *Lock sample* remembers the contents at zero. For an empty drawer, hold the sample first. The lock takes no item and grants no ownership. *Unlock sample* releases the lock. The front sample shrinks at zero. Check precise counts on the page or with the @Infinite_Probe.
Check the six sides|The Store Controller has no inventory. It checks the four horizontal neighbours, the block above and the block below for accessible Stowage chests and drawers. Diagonals, chains and other controllers do not extend its reach. The summary counts linked stores and unavailable sides. Its grid shows the chosen pack for review. Open a store directly to move stacks by hand.
Choose a transfer|A Field Chest or Drawer can preview a pack transfer on its own without a tag. At a controller, hold the bound tag. *Stow* needs Deposit and keeps the listed reserve. It tries locked samples first, then existing matches. It leaves unassigned space alone unless the store already matches. *Restock* needs Restock and fills only shortages. *Both* needs both fittings. Review before confirming.
Transfer one stack|Hold the Return Tag and use *Secondary* on a permitted face of a compatible inventory outside Stowage. Stay within six blocks. This uses the face you clicked and keeps the controller binding. With *Deposit*, click an unprotected pack stack to stow surplus where the face offers a match and has room. With *Restock*, click a packing list entry. Check the amount and choose *Confirm transfer* once. Select again for another stack or if you see *The offer changed. Preview again.* If collection changes mid-transfer, check your inventory and the ground nearby.
!Why did supplies stay behind?|*No matching store* means you may need to seed a chest or lock a drawer. *Protected* marks supplies that cannot move automatically. *Pack full* calls for room in unprotected slots. *Short supply* means the stores cannot meet the target. See [compatibility and future features](#guide/stowage-compatibility).`,
    { aliases: ['Field Pack', 'Drawer', 'Field Chest', 'Stowage controls', 'Pickup', 'Deposit', 'Restock', 'packing list', 'Lock sample', 'Transfer one stack', 'S01', 'F01', 'B01', 'B02', 'C01', 'U01', 'U02', 'N01', 'N03', 'N04'] },
  )

  guide(
    'stowage-compatibility',
    'Stowage compatibility',
    'Unreleased. All 18 integration checks are open. The network diagram shows proposed connections beyond the six adjacent sides.',
    '',
    `
What has been checked?|64 isolated inventory checks passed with test items against Hytale 0.8.3. Two diagnostic worlds exercised the [Return Tag trip](#guide/stowage) and restart. With all seven development jars loaded, two simulated players tried to confirm competing previews. A Glyph Rover took one copper ore and a Circuitry Item Pipe returned it. Individual items from five other mods went in through the controller and came back out through the chest.
What still needs testing?|Both runs allowed validation errors from older 0.7.7 assets. Full server validation needs matching assets. Real clients, multiplayer and the partner trials below remain open.
What is in the pack?|[Pack 0.0.10](#guide/setup) ships Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](#mod/glyph) at 0.9.0. Neither Stowage nor Lattice is included. The development code covers carried packs and [local stores](#guide/stowage-controls). Worn or placed packs, chest pairs, access points, wider networks and the Travel Trunk are future work. Glyph’s @Glyph_Field_Case and Circuitry’s @Circuitry_Carry_Case are separate items.
Proposed network|Lattice is the Applied Energistics 2 (AE2) project for Hytale. A storage bus would expose permitted stock for crafting. An independent Glyph Link Port could let a Terminal warn on a [Display](#guide/glyph-display) below 80 ore. Reading the same drawer twice should still show 64. Neither connection has been verified.
Proposed priority|In trial A02 a network cell would accept the eight ore that remain in your pack in the local example. Lattice would give the drawer wall priority, then send the surplus to the cell. Stowage would choose the matching drawer. For missing stock, check local access, the sample, available space and loaded neighbours before investigating network power or crafting reservations.
!How to read the results|*Planned* means the trial is open. *Test double only* means a simulation exercised the interface. *Verified* needs a real pairing at the listed versions. *Limited* records a tested restriction. *Blocked* means an obstacle prevents the trial. See the [author notes](#guide/stowage-api) for the current ports.`,
    { aliases: ['storage bus', 'Lattice priority', 'Travel Trunk', 'drawer wall', ...stowageChecks.flatMap(table => table.rows.map(([name, target]) => name + ' ' + target))] },
  )

  guide(
    'stowage-api',
    'Stowage for mod authors',
    'Infinite API 0.9.0 provides sided transfers. The Stowage implementation is unreleased. A full stock catalogue remains a proposal.',
    '',
    `
Use the existing port|Implement ItemPorts on your component and call ItemLookup.registerComponent(type) during setup, or use ItemLookup.registerProvider for an adapter. On the owning world thread call ItemLookup.find with the current face. A null result means no port. See the [0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md).
What Stowage exposes|The development plugin registers the Field Chest, Drawer and Store Controller through a Cabinet component. The controller resolves only loaded, permitted stores on the six adjacent faces. It skips other controllers and duplicate store IDs. A whole-block lookup checks every side when MachinePermissions is registered. Automation uses a null actor. Carried packs expose no block ports.
Preview a transfer|Use outputsOnly() for a generic pull. Simulate first. Stowage checks canInsertAll in order on copies. Ordinary inserts prefer locked samples, then matches, then eligible free space. Pack Stow stops after matches. Check previewInsertFrom before withdrawing. It refuses overlapping Stowage groups. Recheck before committing and account for actual quantities.
Compare views|Compare storageKey by equality in one world. Stowage keys describe sets of store IDs. Two unequal groups can still overlap. For a single member, storageBase and the ParcelHandlers.registerStorage callback refer to that store. For a larger group they refer to the controller. Avoid adding individual and aggregate counts together.
Offer one stack|[Secondary with a Return Tag](#guide/stowage-controls) uses the hit face of another inventory. Both the block base and storageBase must be at that position. Without a block entity, use a key that distinguishes replacements. Deposit also checks for a matching output. The page rechecks identity, permissions and the exact offer before transferring.
Prevent nesting|Both packs use the PortableStorage tag under Infinite. Use it for bags with a custom save format. In development, Containers.holdsItems recognises tagged bags even when empty. The tag grants no access to their contents. Released API 0.9.0 checks native container capacity only.
Read a Stowage snapshot|The development class StockView.read(world, pos, face, actor) returns a read-only snapshot or null. Combine views in the same world by member ID. Each member has a revision, slot count and balances by exact item variant. Re-read before use. A snapshot grants no right to transfer or reserve stock.
Read the hardware|Stowage registers item fullness with SignalReadings and summaries with the Probe. The generic Glyph inventory sees the next output of a port-only block. Full listings, fluids and energy are outside this slice. For other providers, compare FluidLookup.identity by reference and transfer through the original ports.
!Proposed catalogue|The optional interface still needs agreement with Lattice. It would page through permitted variants and fluids by persistent member ID. Keep visible, extractable and reserved amounts separate from capacity. Recheck caller, face, claim and revision before committing. Reject stale or repeated transfers. Refresh changed pages and release watchers on disconnect. See the [open trials](#guide/stowage-compatibility).`,
    { aliases: ['Stowage API', 'ItemPort', 'storageKey', 'StockView', 'PortableStorage', 'stock catalogue'] },
  )
}
