// Pin the workshop and the preceding guide. Only reviewed examples count here.
export const workshopRevision = '396889fd1109287175b06228110e5995065ee5f7'
export const guideRevision = '38bbcc5f0519c015fb42b3fd7a8fb455717e6fb2'

export const workshopEvidence = 'Standard checkMods, the solo workshop and the seven playtest JARs passed with matching 0.8.3 assets at 5c390b148. The standalone storage wall test at 9b45ce5aa passed through restart. Its strict seven-mod run passed after reload. An Electric Drill took 512 E and left 988 E. The shortcuts were simulated. At 33feae103 the strict two-mod and seven-mod runs covered timed transfers and shared balances through restart. All seven JARs matched the playtest ZIP checksums. At d5723129e the build, isolated inventory checks, strict checkMods and seven-mod trials for Disposal and the Compactor passed with matching 0.8.3 assets, including a restart. At 28aecb123 the strict seven-mod workshop checked 151 Workbench outputs, the field kit and stack limits through restart on Hytale 0.8.3. At 1417ffc78 the strict 0.8.3 workshop checked 152 Workbench outputs and consecutive Compression slots through restart. At 8f92b2501 the solo and seven-mod workshops passed through restart with 164 Workbench outputs. Strict checkMods and the build passed on 0.8.3. The Reel Player tests checked packets for two simulated players. Listening on a graphical client remains open. At 1ace148dc the 207-item workshop tested operator-issued supplies. At 340a7821c the 215-item build passed strict checkMods and isolated inventory checks on matching 0.8.3. The solo and seven-mod workshops checked 172 Workbench outputs and processing across restart. At 04b238a72 the Glyph catalogue and powered Rover were tested across restart. The five companions also ran separately. The integrated 216-item workshop at 396889fd1 passed strict 0.8.3 checks, solo and seven-mod tests through restart. All seven tested JARs matched the playtest ZIP. Earlier diagnostics used server 0.8.3 with 0.7.7 assets.'
export const latticeEvidence = 'Lattice 0.1.0 at 4b724e0d8 ran separately with the seven 0.9.0 JARs from 9b45ce5aa in combined build 3324b9b9c. The follow-up at e25eb0903 included the network changes from 6ce1b3863 and passed strict Hytale 0.8.3 server tests through restart. The repeat at b1528a205 used 178 Stowage items. Combined build 66cc27991 passed strict 0.8.3 tests through restart with the 192-item workshop. The separate eight-mod run at 25e6786d8 used 205 Stowage items from 87aece213. It checked Compression, section reloads and the corrected four-way race in a disposable 0.8.3 world. The 215-item build at b4869ee39 passed the eight-mod run through restart, including cooking returns, both supplies and disposal. The separate eight-mod build at 9f5583bba repeated the trial through restart with the 216-item workshop at 396889fd1. All eight tested JARs matched the playtest ZIP. A01–A08 have partial evidence. Physical clients, longer runs on populated servers and full partner trials remain open.'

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
    ['S05', 'Cisterns', 'Test active pumping through restart and real client placement.', 'Split and rejoin 19,000 mB. Pack 19,555 mB in a Column Case for three matching tapes and deploy once on a solid support.', 'columns'],
    ['S06', 'Tier kits and packing', 'Check other native containers and late cancellations in a populated world.', 'All six kits convert eligible small chests. Four Christmas variants, the Epic Dungeon Chest and the small stolen Goblin Chest kept stock through restart.', 'stores'],
    ['S07', 'Finishing Bench and Brush', 'Check client previews, mixed builds and more third-party ingredients.', 'Pay only for changed surfaces or barrel regions. A linked quote counts each section once. Closing a paid preset expires the quote.', 'finishes'],
  ]),
  ...family('Controls', [
    ['C01', 'Inventory screen', 'Try a filtered view with two players, then reconnect and check the display.', 'Reserve, remember, exclude from sorting or display a slot. Move matching pocket supplies in either direction.', 'stores'],
    ['C02', 'Preferences and presets', 'Reconnect a real player and check saved settings and translated labels.', 'Two viewers kept separate settings and previewed a shared Store Card.', 'settings'],
    ['C03', 'Tools and inspection', 'Try larger interrupted moves with a live claim provider.', 'Six label switches leave stock access unchanged. Inspect shows operators an ID and revision. Recovery respected claims and kept the orphan isolated.', 'network'],
  ]),
  ...family('Drawers and cabinets', [
    ['F01', 'Item drawers', 'Try front targeting and the remaining transfer and display modes.', 'Each front remembers a locked sample even at zero stock.', 'stores'],
    ['F02', 'Fluid drawers', 'Test more canisters, pipe providers and reloads during flow.', 'One tape packs every channel with its type lock and fittings. Four Max cells retained 8,589,934,588 mB in one case.', 'columns'],
    ['F03', 'Framed variants', 'Inspect every orientation and finish in a graphical client.', 'Choose eleven timbers for frames, or seven barrel regions for 128 patterns. The server tested all six cistern tiers and network blocks.', 'finishes'],
    ['F04', 'Compacting drawers', 'Change a registered chain and recover the base units. Test competing requests.', 'Two or three fronts share one balance. One crate from 82 bars leaves one bar.', 'drawers'],
    ['F05', 'Echo Drawer', 'Test all 64 views, concurrent edits and recovery from a failed save.', 'A Linking Tool copies a private frequency. A drawer moved between worlds shared one balance of ten after restart.', 'shared'],
    ['F06', 'Armoury', 'Try outside equipment, named variants and simultaneous pulls.', 'Store up to 4,096 individual unstackable tools, weapons or armour pieces.', 'drawers'],
    ['F07', 'Capacity fittings', 'Try every combination with full compartments and repeat across reload.', 'Multiply drawer capacity, install Max or limit each cell with Single. Excess stock blocks removal.', 'drawers'],
    ['F08', 'Utility fittings', 'Test rates, full destinations and permissions with partner ports across reload.', 'Use a separate utility socket for transfers, signals, collection, generation or manual disposal and Creative supply.', 'drawers'],
  ]),
  ...family('Packs', [
    ['B01', 'Field Pack', 'Check armour conflicts, appearance, dyes and controls on a client.', 'Carry, wear, place and lift six pack tiers. Dye or wash the canvas and keep the colour through an upgrade.', 'controls'],
    ['B02', 'Deposit, Restock and Refill', 'Check transfer limits with simultaneous filters and a real client.', 'Filter surplus, collect a shortfall or refill an existing hotbar stack.', 'controls'],
    ['B03', 'Nesting', 'Test child edits across disconnects, other bags and simultaneous pickups.', 'Open a child pack, return with Outer pack and choose parent or child first for Pickup.', 'fittings'],
    ['B04', 'Dropped pack protection', 'Test fire, destruction and despawning separately from slot protection and death rules.'],
    ['B05', 'Tool selection', 'Check weapon choice, filters and shortcuts with a physical client.', 'With simulated keys and a live stone target, Y selected a pickaxe over a hatchet. Right-click swapped back without changing durability.', 'pack-tools'],
    ['B06', 'Reservoir and cell', 'Try continuous pumping, automatic service and more rechargeable items.', 'A Reservoir and an Energy Cell each cost nine slots. After the drill took 512 E, 988 E and 1,750 mB of water survived restart with the port settings.', 'pack-tools'],
    ['B07', 'Portable trades', 'Check donor selection and smithy access with other equipment on a real client.', 'The Anvil repaired, combined and renamed gear. The Smithy spent the recipe materials and preserved the name Foxglove on an Iron Sword.', 'trades'],
    ['B08', 'Bedroll', 'Check the sleeping pose and exit on real clients and in multiplayer.', 'Deploy a two-block mat beside a placed pack. Use it at night and fold before lifting. A visitor disconnected and the mat was free again.', 'field-kit'],
    ['B09', 'Creature carrier', 'Try other eligible roles, add-on equipment and interrupted recovery on a copied save.', 'The keeper released the original Chicken once. The basic carrier refused a Spider. The advanced carrier kept it through restart.', 'field-kit'],
    ['B10', 'Discovery and management', 'Check movement with other modifiers and measure stash and scout finds in fresh worlds.', 'Save four personal templates. Four carried packs gave 80% speed. Stowage refused a fifth pickup and checked operator recovery against claims.', 'field-kit'],
  ]),
  ...family('Upgrades', [
    ['U01', 'Fitting sockets', 'Try all hosts and conflicts and remove a fitting during work.', 'Install, pause and reorder fittings on packs and individual trays. Each role fits once.', 'fittings'],
    ['U02', 'Pickup, magnets and filters', 'Check ranged collection and placed behaviour separately.', 'Basic filters hold four samples, advanced filters nine. Input and output rules are separate.', 'fittings'],
    ['U03', 'Feeding and consumables', 'Check other foods and effects, client warnings and revoking consent after restart.', 'Protected food stayed put. Apple pie gave two buffs. No bottle space blocked a potion. A claim stopped automatic feeding. Antidote cleared poison and granted immunity.', 'services'],
    ['U04', 'Filtered disposal', 'Check third-party items, translated warnings and real clients.', 'Review an allow list before enabling deletion for direct deposits or collectors. A manual deposit discarded one copper ore. A port stored the other six through restart.', 'intake'],
    ['U05', 'Automatic compaction', 'Test add-on recipes, real clients and combined fittings. Check other packing-list targets.', 'A Compactor packs four Fibre per bale. The advanced fitting also bundles nine bars at a time. The barrel turned 17 Fibre into four bales and one loose Fibre. Felt is irreversible and opt-in. Restock kept nine loose bars with an Advanced Compactor.', 'intake'],
    ['U06', 'Compression and hoppers', 'Test other Compression recipes through a partner network and run long Hopper transfers.', 'Compression linked 19 bars and nine bundles as 100 bars. A crate, bundle and bar left nine. Eight more bundles brought the balance to 81 through restart. An Advanced Hopper moved four copper ore between barrels and left two torches behind.', 'compression'],
    ['U07', 'Crafting and processing', 'Check the physical client, add-on recipes and any provider that awards crafting XP.', 'Pin oak in the Crafting Grid and pack seven missing items. The Stonecutter checked cancellation. Furnaces and Smokers keep heat. A loaded job finished once after restart with a Copper Bar and one charcoal.', 'processing'],
    ['U08', 'Audio player', 'Listen on real clients and try partner media. Check range, timing and controls.', 'Reel Players hold one or twelve reels. Only the listener received sound packets in a two-player simulation. Ejecting twice returned one reel. The loaded reel stayed out of automation after restart.', 'reels'],
    ['U09', 'Stack size', 'Check client counts, mixed builds and competing requests from partner networks.', 'Eleven stack fittings change per-slot limits. A barrel kept 2,147,483,718 ore through restart. A placed pack accepted 90, supplied 45 by count and 25 by pipe, leaving 20.', 'stacks'],
    ['U10', 'Pumps and experience', 'Try continuous pumping, liquid XP and alternative progression providers.', 'A Pump relayed 250 mB through a barrel. A placed pack received 500 mB in two pulses. Without a provider no XP appeared. With Rootstock the Experience Pump accounted for 1,200 points including four spent on Mending.', 'experience'],
    ['U11', 'Infinite supply', 'Try a real permission provider and client. The survival recipe awaits an economy review.', 'Two operator-issued fittings use separate Creative and Adventure grants. A controller could take one of two copper ore. The seed stayed private. Revoking access stopped copies on an open page.', 'supply'],
  ]),
  ...family('Controllers and links', [
    ['N01', 'Connected stores', 'Repeat discovery under load and across unloaded boundaries.', 'Start with six touching sides. Discover connected stores, bridge a gap with a Store Connector or start a group with a Wall Link.', 'network'],
    ['N02', 'Marked drawers', 'Test the maximum radius and stale regions with concurrent edits.', 'Mark one drawer or confirm a region with the Linking Tool. Range fittings add eight blocks each. Another controller must wait for unlinking.', 'network'],
    ['N03', 'Ports and access points', 'Test filtered pipes, buses and disconnection while running.', 'Store Input and Store Output enforce direction. Store IO allows both ways and Store Access opens a local panel.', 'network'],
    ['N04', 'Routing', 'Check reservations and tie-breaking across wider routes.', 'Stow held can use free space. Stow matches leaves unfamiliar supplies in your pockets. A locked drawer takes priority.', 'network'],
    ['N05', 'Shared stores', 'Repeat resets and test recovery with consistent world and player backups.', 'A Link Key pairs two matching stores. A carried pack and its placed partner both showed 12 after reload.', 'shared'],
    ['N06', 'Return Tag', 'Try longer repeated races with players on a populated server.', 'Preview Stow, Restock or Both. A Rover and a crafting CPU each invalidated a preview. A separate four-way trial counted the last bar once.', 'controls'],
  ]),
]

// Diagnostic observations do not close a versioned partner trial.
export const trials = [
  ['I01', 'API and Stowage', 'With just these two mods enabled, make, fill, dye, upgrade, pack and reopen each type of store.', 'The 5c390b148 solo workshop checked 111 Workbench outputs. The 9b45ce5aa storage wall test preserved the routes, 19 copper bars and 560 mB after reload.', 'Server tested'],
  ['I02', 'Hytale and other mods', 'Try a chest, a furnace and an independent mod’s ports. Rotate, close and replace the block. Old connections must stop working.', 'A native chest restocked torches. A test provider accepted three of eight copper.'],
  ['I03', 'Custom content', 'Keep two variants of an item distinct, preserve a named fluid and check filters, recipes, finishes and fittings from add-ons.', 'Five companion items kept their data through a restart.'],
  ['I04', 'Kinetic', 'Feed a drawer through a chute and funnel. Repeat the overlapping Stock Links order with matching assets. Test a vault and a moving build. Moving the store must preserve the goods or stop safely.', 'Two overlapping Stock Links counted eleven copper once and refused an order for twelve.'],
  ['I05', 'Circuitry', 'Try two liquids through filtered ducts. Charge a cell through a permitted face, compare Probe and Machine Reader readings, then test the Utility Pack and Carry Case.', 'At 9b45ce5aa a Circuitry Electric Drill took 512 E from 1,500 E. The pack retained 988 E after reload. At 33feae103 an Item Filter and Item Pipe sent two copper bars and left two iron bars.', 'Under test'],
  ['I06', 'Signals', 'Check the Comparator and each output face at three fill levels. Change one bundled channel in isolation.', 'A Signals Hopper delivered one copper bar to the locked drawer alongside the Circuitry pipe.', 'Under test'],
  ['I07', 'Rootstock', 'Sort essence and return the requested seeds. Check the 117 pack crops and Glyph Paper and Ink recipes separately from the seven Lattice crops.', 'An Imperium Ingot survived restart and came out once.'],
  ['I08', 'Glyph', 'Try multiple controllers, a real client and longer moves with claims.', 'A Terminal read Store Access through a Link Port. A Rover invalidated Restock. It was switched off before saving in that run. At 04b238a72 a Display showed LOW 9. A powered Rover delivered one bar once after restart. Restricted listing hid the catalogue.', 'Under test'],
  ['I09', 'Portable stores', 'Try both cases, a Travel Trunk, packs and other bags in both directions. Reject loops and keep carried contents private.', 'Simulated inserts refused the Field Case, Carry Case and Toolbox.'],
  ['I10', 'Server rules', 'Check claims, equipment and recipe viewers. Remove and restore an optional mod on a copied save without losing item data.', 'A simulated claim denied access. A late placement veto refunded the kit.'],
  ['A01', 'Shared views', 'Test overlapping Armoury routes and compare tools before and after removing the bus.', 'Two buses initially displayed 18 and previewed 14 for 7 + 4 ore. The Lattice fix gave 11 for both before and after reload. Four buses on a drawer, its controller and two Store Access blocks showed and previewed 64 torches once. The same held for a joined chest, Echo pair, barrel and placed pack after reconnection and restart. A direct Armoury bus saw one worn pickaxe. A fitted Iron Pack supplied 9,001 copper ore once after reload despite a native limit of 25.', 'Under test'],
  ['A02', 'Priority', 'Try equal priorities with remembered slots and multiple competing stores.', 'Of 48 copper ore, the drawer took 40 and the cell eight. Withdrawing ten emptied the cell and left 798 in the drawer. At equal priority the empty locked drawer took one ore, then 797 more as an existing match. The cell stayed empty.', 'Under test'],
  ['A03', 'Bus direction', 'Repeat a blocked export across restart and check multiple Interfaces.', 'A filtered Import Bus moved five copper ore and left three iron bars. An Export Bus delivered five. One-way buses refused the reverse direction. A full barrel kept 675 and three waited in the cell. Draining 673 allowed one delivery, leaving five. A same-network Interface showed 11 and previewed 11 of 12.', 'Under test'],
  ['A04', 'Autocrafting', 'Interrupt more recipes with by-products and test alternate output routes.', 'An unpaid order waited. A paid order reserved one Copper Bar and two Plant Fibre. A competing order failed. Cancellation returned inputs once. A new order made one Blank Fitting across restart. The crafting CPU took the last bar through the controller. Restock refreshed from 1 out to 0 out and a second confirmation left the pack empty. A cooking order delivered dough and an empty tankard to the drive.', 'Under test'],
  ['A05', 'Compacting', 'Repeat with shared routes, different private supply permissions and add-on forms.', 'The network counted a crate and a bar as 82 bars. Withdrawing 81 left one. Nine withdrawals of nine from a second balance of 82 also left one after reload. Linked Compression slots quoted 82 bars. Paying 81 left one and 64 independent torches. Both supply seeds stayed hidden. A Disposal barrel held 675 and refused the next copper in preview and payment.', 'Under test'],
  ['A06', 'Fluids', 'Repeat through different faces and during disconnection.', 'Water accepted 250 of 1,000 mB. The source retained 750 mB and 24,000 mB of lava stayed separate. Two buses saw one column with 9,000 mB stored and 7,000 mB free.', 'Under test'],
  ['A07', 'Lost access', 'Unlink a member during a transfer and repeat with changing permissions.', 'A claim hid stock. Power loss or bus removal left 64 torches locally. A replacement restored access and the old handle stayed invalid. After restart a section unload closed both bus directions. Only explicitly loading it restored the 19 copper.', 'Under test'],
  ['A08', 'Competing requests', 'Repeat races and profile longer runs on populated servers with claims and deep routes.', 'At 25e6786d8 a pipe, Lua Rover, Return Tag and CPU raced for one bar at 1, 64 and 256 stores. With the pipe first it won at all three sizes. The bus saw all 720 changes across restart. The test compared tick times with an empty control world.', 'Under test'],
].map(([id, name, next, now, stage]) => {
  const lattice = id.startsWith('A')
  return {
    id, name, next, now, guide: 'stowage-compatibility',
    section: lattice ? 'Lattice' : 'Partner trials',
    status: stage ?? (now ? 'Diagnostic only' : 'Planned'),
    versions: 'None', result: stage ? 'Under test' : 'Planned',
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

export const coverageSummary = `This guide covers playable examples from ${gameplay.filter(row => row.now).length} of ${gameplay.length} gameplay groups. All ${trials.length} integration trials remain open.`
