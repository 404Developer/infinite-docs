import stowageItems from '../data/stowage.json' with { type: 'json' }

export function workshopGroup(item) {
  return item.component ?? (item.placeable ? 'blocks' : 'tools')
}

export function workshopCounts(rows) {
  return {
    items: rows.length,
    recipes: rows.filter(item => item.inputs).length,
    stores: rows.filter(item => item.component === 'StowageCabinet').length,
    liquids: rows.filter(item => item.component === 'StowageCistern').length,
    placeable: rows.filter(item => workshopGroup(item) !== 'tools').length,
  }
}

export const stowageCounts = workshopCounts(stowageItems)

// Keep previous diagnostic results separate from the current workshop catalogue.
const conversionTrial = 'All six kits converted loaded small chests. Empty slots and exact variants survived the restart. Changed stock, a nested bag and denied placement each stopped conversion. A native chest with an active viewer refused conversion. When a claim denied placement after payment, the kit returned to its hotbar slot and the exact item variant returned to its original chest slot.'
const settingsTrial = 'Two simulated players opened the same store with different settings. The first took torches into the hotbar. The second previewed a shared Store Card with Read card and kept their own settings until applying it. The first player’s search stayed private.'
const finishTrial = 'With Infinite API and Stowage, the brush finished both halves of a joined chest. Linked stores skipped the matching halves and charged for the barrel and drawer. A separate pass finished the controller. After restart the saved brush kept both colours and the moved drawer kept its finish, lock and nine items.'
const diagnosticResults = 'The tests ran in separate disposable void worlds. Infinite API and Stowage ran conversion, personal settings and finishing together through a restart. An earlier run with all seven development mods also covered the six kits and two viewers sharing a card.'
const workshopTrial = 'Earlier runs checked the inventories and fluid cells of the placed packs and stores after restart. A joined pair upgraded to Cobalt and kept both trays. A turned cedar barrel retained its flat top and port mode. A taped three-front barrel kept separate stock and locks. A broken Travel Trunk returned its contents once.'
const packTrial = 'A simulated player upgraded a worn Copper Pack to Adamantite and used Refill to take a hotbar stack from 3 to 16 torches. Slots 65 and 120 stayed protected after restart. Lifting the placed pack closed its old pipe connection. The testers broke a Field Pack and placed it again. It still held seven torches after restart.'
const liquidTrial = 'Removing the middle of three Field Cisterns left 8,000 mB below and 3,000 mB above. Replacing it restored all 19,000 mB of water. Channel 3 of a Fluid Drawer accepted only 250 mB of an offered 1,000 mB. The column retained 18,750 mB after restart. The drained fourth channel kept its water lock and refused lava.'
const kineticTrial = 'In the 0.8.3 diagnostic world, one link read the Store Controller and another read its Drawer directly. The network counted 7 copper ore in the drawer and 4 in the chest as 11. An all-or-nothing order for 12 moved nothing. An order for 11 emptied both stores once. I04 remains open for the full Kinetic trial. Lattice remains unverified.'
const externalTransfers = 'In both diagnostic setups, the Return Tag restocked torches from a native chest. An external test provider refused access through its closed face. The open face offered space for eight copper ore but accepted only three. The same pack kept the other five.'

export const materials = {
  Any_Wood_Planks: 'Wood planks',
  Ingredient_Fibre: 'Plant Fibre',
  Ingredient_Stick: 'Stick',
  Ingredient_Leather_Light: 'Light Leather',
  Ingredient_Bar_Copper: 'Copper Bar',
  Ingredient_Bar_Iron: 'Iron Bar',
  Ingredient_Bar_Gold: 'Gold Bar',
  Ingredient_Bar_Cobalt: 'Cobalt Bar',
  Ingredient_Bar_Adamantite: 'Adamantite Bar',
}

// Pack and cabinet capacities diverge at Adamantite. Divided capacities are per front.
const tiers = [
  // Tier, pack slots, pack sockets, general slots, limited barrel stacks, cistern mB
  ['Field', 27, 1, 27, '32 / 16 / 10 / 8', '8,000'],
  ['Copper', 45, 1, 45, '53 / 27 / 17 / 13', '12,000'],
  ['Iron', 54, 2, 54, '64 / 32 / 20 / 16', '16,000'],
  ['Gold', 81, 3, 81, '96 / 48 / 30 / 24', '32,000'],
  ['Cobalt', 108, 5, 108, '128 / 64 / 40 / 32', '64,000'],
  ['Adamantite', 120, 7, 132, '160 / 80 / 50 / 40', '128,000'],
]

export const workshopTables = {
  'stowage-controls': {
    caption: 'Pack capacity and fittings', className: 'stowageTiers',
    headers: ['Pack', 'Slots', 'Sockets'],
    rows: tiers.map(([tier, slots, sockets]) => [tier, slots, sockets]),
  },
  'stowage-stores': {
    caption: 'Storage by tier', className: 'stowageTiers',
    headers: ['Tier', 'General slots', 'Stacks per front for 1 / 2 / 3 / 4 fronts'],
    rows: tiers.map(([tier, , , slots, limits]) => [tier, slots, limits]),
  },
  'stowage-liquids': {
    caption: 'Cistern capacity', className: 'stowageTiers',
    headers: ['Tier', 'mB per section'],
    rows: tiers.map(([tier, , , , , volume]) => [tier, volume]),
  },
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
    `Unreleased. The workshop covers ${stowageCounts.items} items and ${stowageCounts.recipes} Workbench recipes. You can place ${stowageCounts.placeable} items, including the Finishing Bench, six packs, ${stowageCounts.stores} item stores and controllers, and ${stowageCounts.liquids} liquid stores.`,
    '',
    `
In-place upgrade|Only the Field Pack has a recipe. Keep an Iron Kit in ordinary storage or on the hotbar. Hold the Field Pack, use *Secondary*, choose *Move* and click the kit once. This consumes the kit and upgrades the same pack. The five higher [pack tiers](#guide/stowage-controls) all use this method.
Make a higher tier store|Use the Field recipe with one kit of the target metal to make a new chest, barrel, Limited Barrel, Travel Trunk or cistern. Each metal kit takes four bars and two Light Leather. To keep stock in an existing [item store](#guide/stowage-stores), use *Apply held kit*. [Cisterns](#guide/stowage-liquids) have their own screen.
Convert a native chest|All six kits can [convert a small chest](#guide/stowage-stores). The *Field Kit* takes four wood planks and two Plant Fibre. It works only for conversion. The five metal kits also upgrade lower tiers in place.
Outfit the workshop|Use a [Store Card](#guide/stowage-settings) to share personal preferences. Make a [Finishing Bench and Brush](#guide/stowage-finishes) to change the body and trim of a store. The bill below covers crafting. Check the cost of applying colours at the store.
!Looking in the launcher?|These items are outside pack 0.0.10 and its item and recipe counts. Return to [your first trip](#guide/stowage) or [check the controls](#guide/stowage-controls).`,
    { aliases: ['Stowage recipes', 'Stowage Workbench', ...tiers.slice(1).map(([tier]) => tier + ' Kit'), ...Object.values(materials).map(name => 'Stowage ' + name),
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
Put a pack down|With the pack itself in hand, press *Primary* to place it. Press *Use* to open the placed pack. Pipes can move only ordinary supplies in unprotected slots through permitted faces. Leave inventory space, choose *Lift pack into inventory* and upgrade it after lifting. Breaking it returns one pack with its contents.
Upgrade in place|Start with a [Field Pack](#guide/stowage-recipes). Make a kit at *Workbench → Tinkering* with four bars of the target metal and two Light Leather. Open the pack, choose *Move* and click the kit in your inventory. One Gold Kit takes a Field Pack straight to Gold, skipping Copper and Iron. Only a higher tier works. Cargo, fittings, list and protected slots stay with the pack.
Load supplies|The Field Pack has 27 slots and one socket. The Iron Pack has 54 slots and two sockets. Older Field and Iron Packs keep their protected slots when you first edit them. The upper arrows switch between pages of up to 27 slots. In *Move*, click to transfer as much of a stack as fits or right-click for one. Packs cannot go inside each other.
Fit Pickup for the trip|In *Move*, click a fitting in your inventory to install it. Click an occupied socket to recover it with space free. There are four different fittings, each usable once, even with seven sockets. *Pickup* looks for an exact variant already in the pack or on its list. With custom screens closed, it tries to move only the newly added amount from ordinary storage. It skips hotbar additions and existing supplies. Pickup can collect more than the target.
Choose the packing list|Use *Set list* and click an eligible stack in the pack, inventory or hotbar to copy its quantity. There are nine entries, each up to one native stack. Select an entry and use *-1*, *+1*, *16*, *Max* or *Clear*. Right-click the entry to remove it. *Protect* toggles a gold bar on a pack slot, even an empty one. Automatic transfers skip that slot. Its contents still count towards the target. Manual moves remain possible.
Refill your hotbar|Make *Refill* at *Workbench → Tinkering* with 2 Copper Bars and 2 Plant Fibre. If Pickup fills your only socket, remove it first. Fit Refill, put three torches on your hotbar, keep matching torches in the pack and set the torch target to *16*. Press *Refill matching hotbar stacks* in the pack. Up to 13 torches move from unprotected pack slots to the hotbar. Press again at 16 and that stack stays put.
Check the limits|Refill checks each existing hotbar stack in slot order. Two stacks with the same target can each reach it if you have enough supplies. Unlisted supplies top up to their native stack limit. Empty slots stay empty. To bring supplies into the pack from a store, use *Restock*. Armour, weapons, tools, items with durability, fittings, tape, upgrade kits and Return Tags are ineligible for the packing list and automatic transfers.
Use a Field Chest|Open the block with *Use* (normally ~F~). Click to move a stack or right-click for one. A single chest has 27 slots. *Store matching stacks* immediately moves eligible supplies from ordinary storage that match its contents. It skips the hotbar and pack.
Mark a Drawer|Each Drawer takes 32 normal stacks of one exact variant. Use the upper arrows for the last five slots. *Lock sample* remembers the contents at zero. For an empty drawer, hold the sample first. The lock takes no item and grants no ownership. *Unlock sample* releases the lock. The front sample shrinks at zero. Check precise counts on the page or with the @Infinite_Probe.
Check the six sides|The Store Controller has no inventory. It checks the four horizontal neighbours, the block above and the block below for accessible [item stores](#guide/stowage-stores). A joined chest can bring in its other half. Each store counts once. Chains, placed packs, [liquid stores](#guide/stowage-liquids) and other controllers do not extend its reach. The summary counts linked stores and unavailable sides. Its grid shows the chosen pack for review. Open a store directly to move stacks by hand.
Choose a transfer|A chest, barrel, placed trunk or item drawer can preview a pack transfer on its own without a tag. In *Controls*, choose *Transfers* to return to the preview. At a controller, hold the bound tag. *Stow* needs Deposit and keeps the listed reserve. It tries locked samples first, then existing matches. It leaves unassigned space alone unless the store already matches. *Restock* needs Restock and fills only shortages. *Both* needs both fittings. Review before confirming.
Transfer one stack|Hold the Return Tag and use *Secondary* on a permitted face of a compatible inventory outside Stowage. Stay within six blocks. This uses the face you clicked and keeps the controller binding. With *Deposit*, click an unprotected pack stack to stow surplus where the face offers a match and has room. With *Restock*, click a packing list entry. Check the amount and choose *Confirm transfer* once. Select again for another stack or if you see *The offer changed. Preview again.* If collection changes mid-transfer, check your inventory and the ground nearby.
!Why did supplies stay behind?|*No matching store* means you may need to seed a chest or lock a drawer. *Protected* marks supplies that cannot move automatically. *Pack full* calls for room in unprotected slots. *Short supply* means the stores cannot meet the target. See [compatibility and future features](#guide/stowage-compatibility).`,
    { aliases: [...tiers.map(([tier]) => tier + ' Pack'), 'worn pack', 'wear a pack', 'placed pack', 'Lift pack', 'Refill', 'hotbar refill',
      'Drawer', 'Field Chest', 'Stowage controls', 'Pickup', 'Deposit', 'Restock', 'packing list', 'Lock sample', 'Transfer one stack', 'S01', 'F01', 'B01', 'B02', 'C01', 'U01', 'U02', 'N01', 'N03', 'N04'] },
  )

  guide(
    'stowage-stores',
    'Stowage chests, barrels, drawers and trunks',
    'Unreleased. Convert a small Hytale chest or expand an existing store. General slots apply to one chest, ordinary barrel or Travel Trunk. For a Limited Barrel, read the figure for its number of fronts. Each front holds one exact item variant.',
    '',
    `
Start with a chest|Leave the space above the lid clear. Press *Use* to open it. Click a stack to move as much as fits or right-click for one. Select *Controls* to manage this store and *Transfers* to return to [pack transfers](#guide/stowage-controls).
Convert a small chest|Put supplies in slots 1 and 3 of a plain, single-block Hytale furniture chest with up to 27 slots. Leave slot 2 empty. Remove any bags and close every viewer’s window. Hold a *Field Kit* and press *Secondary* on the chest. All six kits work. The kit sets the destination tier.
Check the old slots|Choose *Chest* or *Barrel*. Check the contents and capacity, then select *Confirm conversion*. One kit replaces the old shell in place. Check the facing, the gap in slot 2 and each item’s exact variant. A Field Kit gives 27 slots. An Iron Kit gives 54.
If conversion stops|An open chest window, unopened loot, extra components, unsafe cargo and denied access or placement block conversion. If a claim blocks placement after payment, check your hotbar for the refunded kit and the chest for items in their original slots. If another player changes the stock, keep the kit and reopen the preview. To leave a compatible inventory in place, [transfer one stack with a Return Tag](#guide/stowage-controls).
Join two halves|Place two unpaired chests of the same tier side by side, facing the same way. Keep both lids clear. Choose *Join chest*. Look for joining boards, straps and brass studs at the seam. Choose *Other half* to switch trays. Manual moves affect the half on screen. A controller touching either can reach both. Choose *Split pair* with both halves loaded and accessible. Each keeps its own stock.
Find a stack|In a chest, ordinary barrel or placed trunk, open *Controls* and type in *Find*. Combine a name or item ID with ~@source~ for a mod or ID prefix and ~#tag~ for a tag or category. Try ~@stowage #tools kit~ to find Stowage kits. Every term must match the same stack. Case makes no difference. Use *Clear search* to restore the full tray.
Sort the tray|Cycle *Sort by* through Name, Source, Count and Tag, then press *Sort*. This rearranges the entire tray, including items outside the search. Count puts larger stacks first. Tag uses the first tag key alphabetically, then falls back to category or subcategory. Enter a label and choose *Name* to rename the store. Save your preferred order in [personal settings](#guide/stowage-settings).
Fit a barrel under a shelf|An ordinary barrel opens under a solid block. Choose *Turn* to cycle the top through up, north, east, south and west. Toggle *Oak* or *Cedar* for oiled oak or smoked cedar. *Inset* gives the head a brass bung. *Flat* covers it with boards.
Divide your stock|An item Drawer has one, two, three or four fronts with *32, 16, 10 or 8* native stacks per front respectively. A Limited Barrel uses the tier table above. For example, an Iron Limited Barrel 3 gives each of three variants 20 stacks. Aim at a front and press *Use*, or choose a numbered *Front* or sample icon in Controls. Multi-front stores open in Controls by default.
Keep a sample|Put in a stack or hold a sample for an empty front. Choose *Lock* to remember that variant at zero. *Unlock* frees an empty front. Use *Hide icon* or *Show icon* and cycle the readout between count, fill, both and no figures. A small sample at zero holds no stock. Each front has its own settings.
Put matches away|Choose *Stow like* to move matching supplies from ordinary storage into the selected half or front. Your hotbar and pack stay put. The Transfers screen calls this *Store matching stacks* on general stores. On divided stores it offers *Lock sample* or *Unlock sample* instead.
Set a port|Choose a world face. Cycle *Port* through Both ways, Output only, Input only and Closed. This sets automation on that face. The controller also checks the connected store’s face. Manual access still depends on permissions. Test a pipe on the intended side before filling the line.
Upgrade without unloading|Hold one higher [tier kit](#guide/stowage-recipes) and choose *Apply held kit* on a chest, ordinary or Limited Barrel, or placed Travel Trunk. A joined pair needs two identical higher kits in hand. You can skip tiers. Item drawers and the controller have no kit upgrade.
Move a loaded store|Split a pair first. Hold *Packing Tape* or *Reinforced Tape*, then choose *Pack up*. One seal keeps stock, locks and colours with the item. The placed store gets a new ID. Reinforced Tape makes four seals per recipe. Place it to reopen. If it cannot be packed safely, take some stock out. Breaking an ordinary store with up to 27 occupied stacks drops loose cargo. Above 27 it tries to pack automatically. If that fails, the contents drop separately.
Take a Travel Trunk|Hold the trunk and press *Primary* to move stacks or single items. Place it to attach a pipe or apply a kit. *Pack up* uses no tape for a trunk. Breaking it normally keeps the contents inside. Keep other portable stores separate.
Add a finish|Use a [Finishing Brush](#guide/stowage-finishes) for a single drawer, both halves of a chest or a group of linked stores.
!Beyond item storage|Use [cisterns and Fluid Drawers](#guide/stowage-liquids) for liquids. Check [open trials](#guide/stowage-compatibility) before relying on a particular partner mod.`,
    { aliases: ['Travel Trunk', 'Limited Barrel', 'Stowage barrel', 'Join chest', 'Split pair', 'double chest', 'Other half',
      'Packing Tape', 'Reinforced Tape', 'Pack up', 'Apply held kit', 'Stow like', 'Hide icon', 'Stowage ports',
      '@stowage #tools kit', 'Find a stack', 'Stowage search', 'Sort by Tag',
      'Field Kit', 'native chest', 'convert a small chest', 'chest conversion', 'Confirm conversion',
      'S02', 'S03', 'S04', 'S06', 'C03', ...stowageItems.filter(i => i.component === 'StowageCabinet').map(i => i.name)] },
  )

  guide(
    'stowage-settings',
    'Stowage personal settings and Store Cards',
    'Unreleased. Two players can open the same chest with different searches and withdrawal preferences. A Store Card lets you share a preset.',
    '',
    `
Make a personal preset|Open an [item store or controller](#guide/stowage-stores). Choose *Settings* above your inventory. Give the preset a name of 1–24 characters, such as *Trail kit*.
Choose the order|Set *Sort by* to *Name*, *Source*, *Count* or *Tag*. Saving a preference leaves the tray alone. Pressing *Sort* rearranges the entire tray for everyone, even if your search shows just one stack.
Choose where items go|Set *Take into* to *Inventory first* or *Hotbar first* for manual withdrawals. Try Hotbar first, leave a space beside your tools and take a stack of torches.
Pick up where you left off|Switch on *Remember search* to restore your own query. *Remember open tab* returns you to *Controls* or *Transfers*. Try saving a search for torches, closing the chest and opening it again.
Save for this store|Choose *Use here* to save your own override for this store ID. *Use defaults* clears it. Packing and placing a store gives it a new ID. Save the preset again at its new position.
Save for other stores|Choose *Set my default* to cover stores without an override. Existing overrides stay in place. You have 64 store records. Older search and tab history makes room for overrides first.
If every record holds an override|At a new store, choose *Use here*. Check the name of the oldest preset. Click the same button again, now labelled *Replace oldest*, to reuse its slot. Choose *Back* to cancel and keep the old override.
Share a Store Card|Hold a [Store Card](#guide/stowage-recipes) in Settings. Choose *Write card* to copy the name and options. If the card already holds a valid preset, choose *Replace preset* to confirm the overwrite.
Preview before applying|Pass the card to a friend. With it in hand they can choose *Read card* to preview the choices, then *Use here* or *Set my default* to apply them. Search and tab history, inventory, store ID and permissions stay private.
!Keep the store recognisable|Use the [Finishing Bench](#guide/stowage-finishes) for colours everyone can see. The finish stays with a packed store.`,
    { aliases: ['C02', 'Store Card', 'Store Cards', 'Stowage settings', 'personal settings', 'preset', 'Remember search',
      'Remember open tab', 'Hotbar first', 'Inventory first', 'Use here', 'Use defaults', 'Replace oldest', 'Set my default', 'Write card', 'Read card', 'Replace preset'] },
  )

  guide(
    'stowage-finishes',
    'Stowage Finishing Bench and Brush',
    'Unreleased. Design the body and trim separately. Save the design for free, then check the cost on a store before you spend anything.',
    '',
    `
Start with a brush|Make a [Finishing Bench and Finishing Brush](#guide/stowage-recipes). Place the bench, hold the brush and press *Use* on the bench. Each surface has nine choices, including *Original*.
Mix Fern and add trim|Choose *Body*, then *Mix dyes*. Select *Indigo* and *Saffron* to make *Fern*, or choose Fern directly. Select *Trim*, then *Blackwood*. Choose *Save to brush*. Finish a mix or choose *Cancel mix* before saving.
Check one drawer|With the saved brush in hand, press *Secondary* on a fresh item Drawer. Check the target, the two changed surfaces and the supplies. Fern and Blackwood cost one common blue flower, one common yellow flower and one Blackwood plank.
Apply once|Choose *Apply finish*. Payment uses plain materials from ordinary inventory and the hotbar. Put supplies there first. Matching surfaces are free. Applying the same finish again costs nothing.
Finish a pair|Both halves of a joined chest count. Starting from Original on both halves, the same design needs two blue flowers, two yellow flowers and two Blackwood planks. A claim on either half can stop the whole edit.
Choose a controller target|The preview starts on *Linked stores*. Check which [connected stores](#guide/stowage-stores) will change. Choose *Controller only* to paint the controller itself. Check the target again before paying. Placed packs and liquid stores stay outside this group.
Refresh after changes|If stock or membership changes, choose *Refresh* and check the new bill. If you change the held brush, reopen the preview. Check permissions and loaded neighbours if stores are unavailable.
Choose another colour|For each changed surface, *Lightwood* or *Blackwood* takes one matching plank. *Madder*, *Saffron* and *Indigo* take one common red, yellow or blue flower respectively. For *Amber* use red and yellow, for *Fern* blue and yellow, and for *Heather* red and blue.
Wash a finish|At the bench choose *Original* for one surface or *Wash both*, then *Save to brush*. Apply at the store for one Plant Fibre per changed surface. Washing both colours off the example drawer takes two fibre.
!Moving the drawer?|Use *Pack up* with tape. The finish, lock and contents travel together. Check [personal settings](#guide/stowage-settings) separately after placing it again.`,
    { aliases: ['S07', 'Finishing Bench', 'Finishing Brush', 'Stowage finishes', 'Stowage colours', 'Mix dyes', 'Save to brush',
      'Apply finish', 'Wash both', 'Controller only', 'Linked stores', 'Fern body', 'Blackwood trim'] },
  )

  guide(
    'stowage-liquids',
    'Stowage cisterns and Fluid Drawers',
    'Unreleased. Use a cistern column for a single liquid or separate different liquids in a Fluid Drawer. Connect to the liquid store directly. The Store Controller handles items.',
    '',
    `
Make a column|Stack [cisterns of the same tier](#guide/stowage-recipes) vertically, with no gaps. Each connected group holds one liquid. A different tier breaks the column. Incompatible liquids form separate groups. Empty sections between two different liquids join the lower group.
Pour or collect|Hold a compatible container and press *Use* on a section. Choose *Pour into tank* or *Fill held container* to exchange one container. Stay within six blocks. If the level changes, check the new amount before trying again. A pipe can connect to any section of a group.
Read the level|Cisterns fill from the bottom and draw from the top. Pour 10,000 mB into two empty Field Cisterns. The bottom holds 8,000 mB and the top holds 2,000 mB. Take 1,000 mB and the top has 1,000 mB left. Lift that section and it keeps its own 1,000 mB. The lower section still has 8,000 mB.
Choose a reservoir|Each Fluid Drawer holds 32,000 mB in total. Choose one reservoir of 32,000 mB, two of 16,000 mB or four of 8,000 mB. Press *Select* beside the channel before pouring or collecting. Each channel has a separate liquid and level.
Reserve a type|Pour some liquid first, then choose *Lock type*. The channel remembers it when drained and refuses other liquids. Use *Unlock type* to release the empty channel. A remembered type at zero supplies nothing.
Choose a pipe face|On a four-channel drawer, a single-port pipe uses channel 1 on south, up or down, 2 on east, 3 on north and 4 on west. These are world directions. With two channels, north wraps to 1 and west to 2. With one channel every face uses 1. A [multi-port connection](#guide/stowage-api) can see all permitted channels, starting with that face’s choice.
Check the total|Read the @Infinite_Probe for the liquid, level and capacity. The fluid signal reading combines the accessible volume and capacity. Each section reports its group, so count a column only once. [Partner trials](#guide/stowage-compatibility) remain open.`,
    { aliases: ['Cistern', 'Cisterns', 'Fluid Drawer', 'Fluid Drawers', 'Pour into tank', 'Fill held container', 'Lock type',
      'Stowage liquids', 'S05', 'F02', ...stowageItems.filter(i => i.component === 'StowageCistern').map(i => i.name)] },
  )

  guide(
    'stowage-compatibility',
    'Stowage compatibility',
    'Unreleased. All 18 integration checks are open. The network diagram shows proposed connections beyond the six adjacent sides.',
    '',
    `
Workshop build|The default build passed isolated inventory checks on Hytale 0.8.3 with test items and real inventory codecs. They covered pack slot edits, protected slots, item metadata and counting the same store only once across overlapping views. Automatic transfers skip upgrade kits. A store with missing saved contents stays unavailable.
Six pack tiers|Checks covered every upgrade path and protection in slots 64, 65 and 120. See the [mod author notes](#guide/stowage-api) for the save format. Equipping and opening a worn pack still need a physical client trial.
How were the worlds tested?|The diagnostic runs used a 0.8.3 server with installed 0.7.7 assets. Only those runs allowed asset errors. Strict server validation still fails even without mods. It needs matching assets.
Diagnostic results|${diagnosticResults}
Small chest conversions|${conversionTrial}
Personal settings|${settingsTrial}
Finishing and moving|${finishTrial}
Store trials|${workshopTrial}
Pack trials|${packTrial}
Liquid trials|${liquidTrial}
Infinite API and Stowage|The [Return Tag trip](#guide/stowage) used real game items. The drawer took 40 of 48 copper ore, the pack went from 3 to 16 torches and the protected pickaxe stayed put. A second press, a stale preview and a simulated claim denial moved nothing. The quantities, tag binding and protected slot survived restart. A separate empty drawer kept its locked sample.
All seven development mods|The controller accepted one each of [Kinetic Cogwheel](#item/Kinetic_Cogwheel), [Circuitry Core Silicon](#item/Circuitry_Core_Silicon), [Signals Lever](#item/Signals_Lever), [Rootstock Imperium Ingot](#item/Rootstock_Imperium_Ingot) and [Glyph Paper](#item/Glyph_Paper). All five survived the restart. Each came out of the Field Chest exactly once. Simulated inserts refused the [Glyph Field Case](#item/Glyph_Field_Case), [Circuitry Carry Case](#item/Circuitry_Carry_Case) and brown Kinetic Toolbox as nested storage.
Competing previews|Two simulated players used the menus. The first loaded 25 copper ore and fitted Pickup. With the pack closed, Pickup collected the next 23 matching ore from ordinary storage. Both players previewed the same torch supply. The first confirmed *Both* and took 13 torches. The controller refused the second player’s stale *Restock* confirmation.
Kinetic Stock Links|${kineticTrial}
Other inventories|${externalTransfers}
Scripted automation|A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it. The testers switched off the Rover before saving. An earlier run with its startup program enabled gave an inconsistent stock count on reload.
What still needs testing?|Real clients, multiplayer, full pipe and Rover trials, crafting and Lattice still need testing. A reload with the Rover active remains unverified. That trial needs to count items in transit.
What is in the pack?|[Pack 0.0.10](#guide/setup) ships Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](#mod/glyph) at 0.9.0. Neither Stowage nor Lattice is included. The unreleased workshop covers [worn, carried and placed packs](#guide/stowage-controls), [chest pairs, barrels and trunks](#guide/stowage-stores), [Store Cards](#guide/stowage-settings), [finishes](#guide/stowage-finishes) and [liquid stores](#guide/stowage-liquids). Glyph’s @Glyph_Field_Case and Circuitry’s @Circuitry_Carry_Case are separate items.
What is still planned?|Access points, wider networks and the Lattice storage bus remain proposals. Open workshop checks include client controls and labels, crafting, chest conversion on a matching client, finish colours and preset persistence for real players, equipment conflicts and appearance, more pipe and container types, active liquid flow across a restart and moving a whole column.
Proposed network|Lattice is the Applied Energistics 2 (AE2) project for Hytale. A storage bus would expose permitted stock for crafting. An independent Glyph Link Port could let a Terminal warn on a [Display](#guide/glyph-display) below 80 ore. Reading the same drawer twice should still show 64. Neither connection has been verified.
Proposed priority|In trial A02 a network cell would accept the eight ore that remain in your pack in the local example. Lattice would give the drawer wall priority, then send the surplus to the cell. Stowage would choose the matching drawer. For missing stock, check local access, the sample, available space and loaded neighbours before investigating network power or crafting reservations.
!How to read the results|*Planned* means the trial is open. *Test double only* means a simulation exercised the interface. *Verified* needs a real pairing at the listed versions. *Limited* records a tested restriction. *Blocked* means an obstacle prevents the trial. See the [author notes](#guide/stowage-api) for the current ports.`,
    { aliases: ['storage bus', 'Lattice priority', 'drawer wall', 'Stowage diagnostic results', 'Stowage Stock Links', ...stowageChecks.flatMap(table => table.rows.map(([name, target]) => name + ' ' + target))] },
  )

  guide(
    'stowage-api',
    'Stowage for mod authors',
    'Infinite API 0.9.0 provides sided transfers. The Stowage implementation is unreleased. A full stock catalogue remains a proposal.',
    '',
    `
Use the existing port|Implement ItemPorts on your component and call ItemLookup.registerComponent(type) during setup, or use ItemLookup.registerProvider for an adapter. On the owning world thread call ItemLookup.find with the current face. A null result means no port. See the [0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md).
What Stowage exposes|Cabinet covers [chests, barrels, Limited Barrels, placed trunks and item drawers](#guide/stowage-stores) plus the Store Controller. A controller checks its six adjacent faces and includes the accessible partner of a joined chest. It skips duplicate store IDs, other controllers, placed packs and liquid stores.
Replace a native chest|S06 uses StowageConvert on a single, closed Furniture_*_Chest_Small with 1–27 slots. Only native storage and block state components qualify. Recheck stock, orientation, access and placement at confirmation. An active viewer blocks conversion. After payment Stowage rechecks break and placement permissions before replacing the chest. One kit replaces the shell and preserves slot indices and exact item data. Discard old ports and resolve the new Cabinet. Use a [Return Tag](#guide/stowage-controls) for other compatible inventories.
Keep preferences personal|C02 stores StowagePreferences on the player. Each player has a default and up to 64 records keyed by the root store UUID. If all 64 hold overrides, *Replace oldest* rechecks the oldest store ID before replacing it. Packing and placing assigns a new ID. A [Store Card](#guide/stowage-settings) carries StowagePreset version 1 with Name, Order and Options. Order selects Name, Source, Count or Tag. History, stock, IDs and permissions stay off the card. Reading only previews the preset.
Preserve the finish|S07 uses StowageFinishingTable for the bench. It has no ItemPort. StowageFinish on the [brush](#guide/stowage-finishes) records the two surfaces. A cosmetic state shares the cabinet’s identity and stock. Recheck the whole route, revisions, permissions and brush before charging for changed surfaces, even if a member already matches. Re-query after moving the store.
Respect the route|Automation uses a null actor. Check the controller face, store face and any partner connection. The most restrictive combination applies. A whole-block lookup combines restrictions from all sides. MachinePermissions can deny access. A player’s manual menu ignores automation modes and still checks permissions.
Preview a transfer|Use outputsOnly() for a generic pull. Simulate first. Stowage checks canInsertAll in order on copies. Ordinary inserts prefer locked samples, then matches, then eligible free space. Pack Stow stops after matches. Check previewInsertFrom before withdrawing. It refuses overlapping Stowage groups. Recheck before committing and account for actual quantities.
Compare views|Compare storageKey by equality in one world. Cabinet keys describe sets of store IDs. Two unequal groups can still overlap. A controller with one member uses that member’s storageBase. A larger route keeps the controller position. ParcelHandlers.registerStorage uses the first physical member for a single store or a joined pair.
Live stock sources|The development API adds ItemPort.stockSources(). Use matching development builds of Infinite API, Kinetic and Circuitry. The default returns the port itself. A Stowage controller or joined chest returns one live withdrawal view per backing store that allows output. Preserve the original face, permissions, filters and lifetime checks on every view, including through a pass-through filter.
Count each store once|Count only the returned views. Use each view’s storageBase to count a physical store once within the world. Omit the parent total. Withdraw through the selected view and query again for the next operation.
Offer one stack|[Secondary with a Return Tag](#guide/stowage-controls) uses the hit face of another inventory. Both the block base and storageBase must be at that position. Without a block entity, use a key that distinguishes replacements. Deposit also checks for a matching output. The page rechecks identity, permissions and the exact offer before transferring.
Select a pack|All [six pack tiers](#guide/stowage-controls) can occupy the native Chest armour slot. Selection checks the held pack, worn pack, hotbar and ordinary storage in order. Carried and worn packs expose no block ports. Stowage_Refill tops up existing hotbar stacks on request from unprotected, exact matches in the pack. Each stack stops at its list target or, for an unlisted variant, its native stack limit.
Preserve pack metadata|The item ID determines capacity. A higher kit can skip tiers while preserving the StowagePack UUID, cargo, fittings, nine packing list entries and slot protection. Automatic transfers skip every tier of kit. Version 1 Field and Iron packs migrate to version 2 on the next write. The two 64-bit fields Protected and ProtectedHigh cover slots 1–64 and 65–120 respectively, counting from one. Bit zero of ProtectedHigh marks slot 65. Preserve unreadable metadata.
Use a placed pack|PlacedPack exposes a separate ItemPort while placed and permitted. It shares the pack item with the menu. Inserts and pulls skip protected slots and ineligible cargo. A packing list does not reserve stock against a pipe. Re-resolve the port after lifting or replacement.
Prevent nesting|Packs and Travel Trunks use the PortableStorage tag under Infinite. Use it for bags with a custom save format. In development, Containers.holdsItems recognises tagged bags even when empty and checks StowageStore metadata on packed item stores. The tag grants no access to their contents. Released API 0.9.0 checks native container capacity only.
Read a Stowage snapshot|StockView.read(world, pos, face, actor) returns a read-only snapshot of output-enabled Cabinet members or null. Combine views in the same world by member ID. Each member has a revision, slot count and balances by exact item variant. Re-read before use. A snapshot grants no right to transfer or reserve stock. It excludes placed packs and fluids.
Resolve a liquid|[Cisterns and Fluid Drawers](#guide/stowage-liquids) register FluidPorts. FluidLookup.find returns one channel. South, up, down or a null face starts at 1, east at 2, north at 3 and west at 4, wrapping for fewer channels. FluidLookup.findAll returns all permitted channels in that order from the preferred one. Check the fluid ID and simulate the amount, even if the channel looks empty. A lock can still reject the liquid.
Count a column once|Compare FluidLookup.identity by reference within the live group. Transfer through the original ports. Re-query after joins, splits or access changes. An invalid member can close the whole view. Only the lifted section’s own cells travel in StowageLiquid metadata.
Read the hardware|The Probe shows levels and SignalReadings supplies item or fluid fullness. A drawer’s fluid reading combines accessible reservoirs. The generic Glyph inventory sees the next output of a port-only block. A full shared catalogue, energy storage and a Lattice bus remain open.
Workshop build|The default gradlew build passed isolated inventory checks on Hytale 0.8.3 with test items and real inventory codecs. They covered pack slot edits, protected slots, item metadata and counting a store once across overlapping StockView snapshots. Automatic transfers skip upgrade kits and Return Tags. Neither can be a packing list target. A store with missing saved contents or a newer save format stays unavailable. Checks covered every upgrade path and protection in slots 64, 65 and 120.
What the server checked|In [diagnostic worlds](#guide/stowage-compatibility) on a 0.8.3 server with 0.7.7 assets, a simulated claim denial hid the drawer from StockView and blocked the old port. A competing pull invalidated the preview. Replacing a chest invalidated its old port. With all seven development mods, five real partner items survived the restart and came out of the chest exactly once each. Simulated inserts refused the Glyph Field Case, Circuitry Carry Case and brown Kinetic Toolbox.
Diagnostic results|${diagnosticResults}
Small chest conversions|${conversionTrial}
Personal settings|${settingsTrial}
Finishing and moving|${finishTrial}
Store trials|${workshopTrial}
Pack trials|${packTrial}
Liquid trials|${liquidTrial}
Competing previews|Two simulated players used the menus. Pickup collected the matching copper from ordinary storage. Once the first player confirmed *Both*, the controller refused the second player’s stale *Restock* confirmation. A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it.
Kinetic Stock Links|${kineticTrial}
Partial transfers|${externalTransfers} Account for the quantity the port actually accepts.
!Validation still open|Strict checkMods still fails even without mods. Repeat with matching assets. The testers switched off the Rover before saving. A reload with the Rover active remains unverified. Include items in transit when checking the totals. Real clients, multiplayer, full pipe and Rover trials, crafting and Lattice remain open.
!Proposed catalogue|The optional interface still needs agreement with Lattice. It would page through permitted variants and fluids by persistent member ID. Keep visible, extractable and reserved amounts separate from capacity. Recheck caller, face, claim and revision before committing. Reject stale or repeated transfers. Refresh changed pages and release watchers on disconnect. See the [open trials](#guide/stowage-compatibility).`,
    { aliases: ['StowageConvert', 'StowagePreferences', 'StowagePreset', 'StowageFinish', 'StowageFinishingTable', 'Stowage API', 'StowagePack', 'ProtectedHigh', 'ItemPort', 'storageKey', 'stockSources', 'ItemPort.stockSources()', 'StockView', 'PortableStorage', 'stock catalogue', 'FluidLookup.findAll', 'FluidLookup.identity', 'StowageLiquid', 'StowageStore'] },
  )
}
