# Stowage checklist · Unreleased

[Field Guide](Stowage.md) · [Search the checklist](http://127.0.0.1:4173/#guide/stowage-coverage) · [Compatibility](Stowage.md#compatibility) · [For mod authors](Stowage-API.md)

**This guide covers playable examples from 44 of 45 gameplay groups. All 18 integration trials remain open.** Pack 0.0.10 includes neither Stowage nor Lattice.

Choose a section or find a code such as **F04**. A link opens the closest walkthrough. **Playable in part** covers only the example shown. **Planned** means the full check still needs evidence here. The development branch may contain further work.

[Stores](#stores) · [Controls](#controls) · [Drawers and cabinets](#drawers-and-cabinets) · [Packs](#packs) · [Upgrades](#upgrades) · [Controllers and links](#controllers-and-links) · [Partner trials](#partner-trials) · [Lattice](#lattice)

**Server tested.** Standard checkMods, the solo workshop and the seven playtest JARs passed with matching 0.8.3 assets at 5c390b148. The standalone storage wall test at 9b45ce5aa passed through restart. Its strict seven-mod run passed after reload. An Electric Drill took 512 E and left 988 E. The shortcuts were simulated. At 33feae103 the strict two-mod and seven-mod runs covered timed transfers and shared balances through restart. All seven JARs matched the playtest ZIP checksums. At d5723129e the build, isolated inventory checks, strict checkMods and seven-mod trials for Disposal and the Compactor passed with matching 0.8.3 assets, including a restart. At 28aecb123 the strict seven-mod workshop checked 151 Workbench outputs, the field kit and stack limits through restart on Hytale 0.8.3. At 1417ffc78 the strict 0.8.3 workshop checked 152 Workbench outputs and consecutive Compression slots through restart. At 8f92b2501 the solo and seven-mod workshops passed through restart with 164 Workbench outputs. Strict checkMods and the build passed on 0.8.3. The Reel Player tests checked packets for two simulated players. Listening on a graphical client remains open. At 1ace148dc the 207-item workshop tested operator-issued supplies. At 340a7821c the 215-item build passed strict checkMods and isolated inventory checks on matching 0.8.3. The solo and seven-mod workshops checked 172 Workbench outputs and processing across restart. At 04b238a72 the Glyph catalogue and powered Rover were tested across restart. The five companions also ran separately. The integrated 216-item workshop at 396889fd1 passed strict 0.8.3 checks, solo and seven-mod tests through restart. All seven tested JARs matched the playtest ZIP. Earlier diagnostics used server 0.8.3 with 0.7.7 assets.

**Under test.** Lattice 0.1.0 at 4b724e0d8 ran separately with the seven 0.9.0 JARs from 9b45ce5aa in combined build 3324b9b9c. The follow-up at e25eb0903 included the network changes from 6ce1b3863 and passed strict Hytale 0.8.3 server tests through restart. The repeat at b1528a205 used 178 Stowage items. Combined build 66cc27991 passed strict 0.8.3 tests through restart with the 192-item workshop. The separate eight-mod run at 25e6786d8 used 205 Stowage items from 87aece213. It checked Compression, section reloads and the corrected four-way race in a disposable 0.8.3 world. The 215-item build at b4869ee39 passed the eight-mod run through restart, including cooking returns, both supplies and disposal. The separate eight-mod build at 9f5583bba repeated the trial through restart with the 216-item workshop at 396889fd1. All eight tested JARs matched the playtest ZIP. A01–A08 have partial evidence. Physical clients, longer runs on populated servers and full partner trials remain open.

Workshop source and previous guide · [mods 396889fd1](https://github.com/404Developer/infinite-mods/blob/396889fd1109287175b06228110e5995065ee5f7/docs/stowage/development.md) and [guide 38bbcc5](https://github.com/404Developer/infinite-docs/tree/38bbcc5f0519c015fb42b3fd7a8fb455717e6fb2). See the [full plan](https://github.com/404Developer/infinite-mods/blob/396889fd1109287175b06228110e5995065ee5f7/docs/stowage/coverage.md), [registered variants](https://github.com/404Developer/infinite-mods/blob/396889fd1109287175b06228110e5995065ee5f7/docs/stowage/variants.md) and [partner tests](https://github.com/404Developer/infinite-mods/blob/396889fd1109287175b06228110e5995065ee5f7/docs/stowage/compatibility.md).

## Stores

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| S01 · [Chests and pairs](Stowage.md#local-stores) | Playable in part | Join, split and upgrade a pair with both trays intact. | Try two real viewers and automation on both halves. |
| S02 · [Barrels](Stowage.md#local-stores) | Playable in part | Turn an oak or cedar barrel under a shelf. A flat head survives restart. | Check faces, labels and rotation on a client. |
| S03 · [Divided barrels](Stowage.md#local-stores) | Playable in part | One to four fronts have separate samples, counts and locks. | Craft each tier and aim at each front on a client. |
| S04 · [Travel Trunk](Stowage.md#local-stores) | Playable in part | Carry a loaded trunk, place it for pipes and break it to recover the cargo. | Try other bags in both directions and check indirect loops. |
| S05 · [Cisterns](Stowage.md#move-a-column-intact) | Playable in part | Split and rejoin 19,000 mB. Pack 19,555 mB in a Column Case for three matching tapes and deploy once on a solid support. | Test active pumping through restart and real client placement. |
| S06 · [Tier kits and packing](Stowage.md#convert-a-small-chest) | Playable in part | All six kits convert eligible small chests. Four Christmas variants, the Epic Dungeon Chest and the small stolen Goblin Chest kept stock through restart. | Check other native containers and late cancellations in a populated world. |
| S07 · [Finishing Bench and Brush](Stowage.md#finish-a-store) | Playable in part | Pay only for changed surfaces or barrel regions. A linked quote counts each section once. Closing a paid preset expires the quote. | Check client previews, mixed builds and more third-party ingredients. |

## Controls

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| C01 · [Inventory screen](Stowage.md#slots-and-pocket-moves) | Playable in part | Reserve, remember, exclude from sorting or display a slot. Move matching pocket supplies in either direction. | Try a filtered view with two players, then reconnect and check the display. |
| C02 · [Preferences and presets](Stowage.md#personal-settings-and-store-cards) | Playable in part | Two viewers kept separate settings and previewed a shared Store Card. | Reconnect a real player and check saved settings and translated labels. |
| C03 · [Tools and inspection](Stowage.md#link-a-storage-wall) | Playable in part | Six label switches leave stock access unchanged. Inspect shows operators an ID and revision. Recovery respected claims and kept the orphan isolated. | Try larger interrupted moves with a live claim provider. |

## Drawers and cabinets

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| F01 · [Item drawers](Stowage.md#local-stores) | Playable in part | Each front remembers a locked sample even at zero stock. | Try front targeting and the remaining transfer and display modes. |
| F02 · [Fluid drawers](Stowage.md#move-a-column-intact) | Playable in part | One tape packs every channel with its type lock and fittings. Four Max cells retained 8,589,934,588 mB in one case. | Test more canisters, pipe providers and reloads during flow. |
| F03 · [Framed variants](Stowage.md#finish-a-store) | Playable in part | Choose eleven timbers for frames, or seven barrel regions for 128 patterns. The server tested all six cistern tiers and network blocks. | Inspect every orientation and finish in a graphical client. |
| F04 · [Compacting drawers](Stowage.md#compacting-drawers-and-armoury) | Playable in part | Two or three fronts share one balance. One crate from 82 bars leaves one bar. | Change a registered chain and recover the base units. Test competing requests. |
| F05 · [Echo Drawer](Stowage.md#share-one-inventory) | Playable in part | A Linking Tool copies a private frequency. A drawer moved between worlds shared one balance of ten after restart. | Test all 64 views, concurrent edits and recovery from a failed save. |
| F06 · [Armoury](Stowage.md#compacting-drawers-and-armoury) | Playable in part | Store up to 4,096 individual unstackable tools, weapons or armour pieces. | Try outside equipment, named variants and simultaneous pulls. |
| F07 · [Capacity fittings](Stowage.md#drawer-capacity-and-utilities) | Playable in part | Multiply drawer capacity, install Max or limit each cell with Single. Excess stock blocks removal. | Try every combination with full compartments and repeat across reload. |
| F08 · [Utility fittings](Stowage.md#drawer-capacity-and-utilities) | Playable in part | Use a separate utility socket for transfers, signals, collection, generation or manual disposal and Creative supply. | Test rates, full destinations and permissions with partner ports across reload. |

## Packs

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| B01 · [Field Pack](Stowage.md#pack-and-store-controls) | Playable in part | Carry, wear, place and lift six pack tiers. Dye or wash the canvas and keep the colour through an upgrade. | Check armour conflicts, appearance, dyes and controls on a client. |
| B02 · [Deposit, Restock and Refill](Stowage.md#pack-and-store-controls) | Playable in part | Filter surplus, collect a shortfall or refill an existing hotbar stack. | Check transfer limits with simultaneous filters and a real client. |
| B03 · [Nesting](Stowage.md#nest-a-pack) | Playable in part | Open a child pack, return with Outer pack and choose parent or child first for Pickup. | Test child edits across disconnects, other bags and simultaneous pickups. |
| B04 · Dropped pack protection | Planned | — | Test fire, destruction and despawning separately from slot protection and death rules. |
| B05 · [Tool selection](Stowage.md#select-a-tool) | Playable in part | With simulated keys and a live stone target, Y selected a pickaxe over a hatchet. Right-click swapped back without changing durability. | Check weapon choice, filters and shortcuts with a physical client. |
| B06 · [Reservoir and cell](Stowage.md#fit-a-reservoir-or-cell) | Playable in part | A Reservoir and an Energy Cell each cost nine slots. After the drill took 512 E, 988 E and 1,750 mB of water survived restart with the port settings. | Try continuous pumping, automatic service and more rechargeable items. |
| B07 · [Portable trades](Stowage.md#portable-anvil-and-smithy) | Playable in part | The Anvil repaired, combined and renamed gear. The Smithy spent the recipe materials and preserved the name Foxglove on an Iron Sword. | Check donor selection and smithy access with other equipment on a real client. |
| B08 · [Bedroll](Stowage.md#camp-with-a-bedroll) | Playable in part | Deploy a two-block mat beside a placed pack. Use it at night and fold before lifting. A visitor disconnected and the mat was free again. | Check the sleeping pose and exit on real clients and in multiplayer. |
| B09 · [Creature carrier](Stowage.md#carry-a-creature) | Playable in part | The keeper released the original Chicken once. The basic carrier refused a Spider. The advanced carrier kept it through restart. | Try other eligible roles, add-on equipment and interrupted recovery on a copied save. |
| B10 · [Discovery and management](Stowage.md#manage-lists-and-load) | Playable in part | Save four personal templates. Four carried packs gave 80% speed. Stowage refused a fifth pickup and checked operator recovery against claims. | Check movement with other modifiers and measure stash and scout finds in fresh worlds. |

## Upgrades

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| U01 · [Fitting sockets](Stowage.md#fittings-and-filters) | Playable in part | Install, pause and reorder fittings on packs and individual trays. Each role fits once. | Try all hosts and conflicts and remove a fitting during work. |
| U02 · [Pickup, magnets and filters](Stowage.md#fittings-and-filters) | Playable in part | Basic filters hold four samples, advanced filters nine. Input and output rules are separate. | Check ranged collection and placed behaviour separately. |
| U03 · [Feeding and consumables](Stowage.md#feeding-and-consumables) | Playable in part | Protected food stayed put. Apple pie gave two buffs. No bottle space blocked a potion. A claim stopped automatic feeding. Antidote cleared poison and granted immunity. | Check other foods and effects, client warnings and revoking consent after restart. |
| U04 · [Filtered disposal](Stowage.md#review-a-disposal-rule) | Playable in part | Review an allow list before enabling deletion for direct deposits or collectors. A manual deposit discarded one copper ore. A port stored the other six through restart. | Check third-party items, translated warnings and real clients. |
| U05 · [Automatic compaction](Stowage.md#compact-a-tray) | Playable in part | A Compactor packs four Fibre per bale. The advanced fitting also bundles nine bars at a time. The barrel turned 17 Fibre into four bales and one loose Fibre. Felt is irreversible and opt-in. Restock kept nine loose bars with an Advanced Compactor. | Test add-on recipes, real clients and combined fittings. Check other packing-list targets. |
| U06 · [Compression and hoppers](Stowage.md#link-slots-with-compression) | Playable in part | Compression linked 19 bars and nine bundles as 100 bars. A crate, bundle and bar left nine. Eight more bundles brought the balance to 81 through restart. An Advanced Hopper moved four copper ore between barrels and left two torches behind. | Test other Compression recipes through a partner network and run long Hopper transfers. |
| U07 · [Crafting and processing](Stowage.md#keep-a-recipe-and-pack-the-costs) | Playable in part | Pin oak in the Crafting Grid and pack seven missing items. The Stonecutter checked cancellation. Furnaces and Smokers keep heat. A loaded job finished once after restart with a Copper Bar and one charcoal. | Check the physical client, add-on recipes and any provider that awards crafting XP. |
| U08 · [Audio player](Stowage.md#listen-to-a-field-reel) | Playable in part | Reel Players hold one or twelve reels. Only the listener received sound packets in a two-player simulation. Ejecting twice returned one reel. The loaded reel stayed out of automation after restart. | Listen on real clients and try partner media. Check range, timing and controls. |
| U09 · [Stack size](Stowage.md#change-the-stack-limit) | Playable in part | Eleven stack fittings change per-slot limits. A barrel kept 2,147,483,718 ore through restart. A placed pack accepted 90, supplied 45 by count and 25 by pipe, leaving 20. | Check client counts, mixed builds and competing requests from partner networks. |
| U10 · [Pumps and experience](Stowage.md#store-experience-and-mend-gear) | Playable in part | A Pump relayed 250 mB through a barrel. A placed pack received 500 mB in two pulses. Without a provider no XP appeared. With Rootstock the Experience Pump accounted for 1,200 points including four spent on Mending. | Try continuous pumping, liquid XP and alternative progression providers. |
| U11 · [Infinite supply](Stowage.md#issue-a-private-supply) | Playable in part | Two operator-issued fittings use separate Creative and Adventure grants. A controller could take one of two copper ore. The seed stayed private. Revoking access stopped copies on an open page. | Try a real permission provider and client. The survival recipe awaits an economy review. |

## Controllers and links

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| N01 · [Connected stores](Stowage.md#link-a-storage-wall) | Playable in part | Start with six touching sides. Discover connected stores, bridge a gap with a Store Connector or start a group with a Wall Link. | Repeat discovery under load and across unloaded boundaries. |
| N02 · [Marked drawers](Stowage.md#link-a-storage-wall) | Playable in part | Mark one drawer or confirm a region with the Linking Tool. Range fittings add eight blocks each. Another controller must wait for unlinking. | Test the maximum radius and stale regions with concurrent edits. |
| N03 · [Ports and access points](Stowage.md#choose-a-wall-entrance) | Playable in part | Store Input and Store Output enforce direction. Store IO allows both ways and Store Access opens a local panel. | Test filtered pipes, buses and disconnection while running. |
| N04 · [Routing](Stowage.md#choose-a-wall-entrance) | Playable in part | Stow held can use free space. Stow matches leaves unfamiliar supplies in your pockets. A locked drawer takes priority. | Check reservations and tie-breaking across wider routes. |
| N05 · [Shared stores](Stowage.md#share-one-inventory) | Playable in part | A Link Key pairs two matching stores. A carried pack and its placed partner both showed 12 after reload. | Repeat resets and test recovery with consistent world and player backups. |
| N06 · [Return Tag](Stowage.md#your-first-trip-home) | Playable in part | Preview Stow, Restock or Both. A Rover and a crafting CPU each invalidated a preview. A separate four-way trial counted the last bar once. | Try longer repeated races with players on a populated server. |

## Partner trials

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| I01 · [API and Stowage](Stowage.md#compatibility) | Server tested | The 5c390b148 solo workshop checked 111 Workbench outputs. The 9b45ce5aa storage wall test preserved the routes, 19 copper bars and 560 mB after reload. | With just these two mods enabled, make, fill, dye, upgrade, pack and reopen each type of store. |
| I02 · [Hytale and other mods](Stowage.md#compatibility) | Diagnostic only | A native chest restocked torches. A test provider accepted three of eight copper. | Try a chest, a furnace and an independent mod’s ports. Rotate, close and replace the block. Old connections must stop working. |
| I03 · [Custom content](Stowage.md#compatibility) | Diagnostic only | Five companion items kept their data through a restart. | Keep two variants of an item distinct, preserve a named fluid and check filters, recipes, finishes and fittings from add-ons. |
| I04 · [Kinetic](Stowage.md#compatibility) | Diagnostic only | Two overlapping Stock Links counted eleven copper once and refused an order for twelve. | Feed a drawer through a chute and funnel. Repeat the overlapping Stock Links order with matching assets. Test a vault and a moving build. Moving the store must preserve the goods or stop safely. |
| I05 · [Circuitry](Stowage.md#compatibility) | Under test | At 9b45ce5aa a Circuitry Electric Drill took 512 E from 1,500 E. The pack retained 988 E after reload. At 33feae103 an Item Filter and Item Pipe sent two copper bars and left two iron bars. | Try two liquids through filtered ducts. Charge a cell through a permitted face, compare Probe and Machine Reader readings, then test the Utility Pack and Carry Case. |
| I06 · [Signals](Stowage.md#compatibility) | Under test | A Signals Hopper delivered one copper bar to the locked drawer alongside the Circuitry pipe. | Check the Comparator and each output face at three fill levels. Change one bundled channel in isolation. |
| I07 · [Rootstock](Stowage.md#compatibility) | Diagnostic only | An Imperium Ingot survived restart and came out once. | Sort essence and return the requested seeds. Check the 117 pack crops and Glyph Paper and Ink recipes separately from the seven Lattice crops. |
| I08 · [Glyph](Stowage.md#compatibility) | Under test | A Terminal read Store Access through a Link Port. A Rover invalidated Restock. It was switched off before saving in that run. At 04b238a72 a Display showed LOW 9. A powered Rover delivered one bar once after restart. Restricted listing hid the catalogue. | Try multiple controllers, a real client and longer moves with claims. |
| I09 · [Portable stores](Stowage.md#compatibility) | Diagnostic only | Simulated inserts refused the Field Case, Carry Case and Toolbox. | Try both cases, a Travel Trunk, packs and other bags in both directions. Reject loops and keep carried contents private. |
| I10 · [Server rules](Stowage.md#compatibility) | Diagnostic only | A simulated claim denied access. A late placement veto refunded the kit. | Check claims, equipment and recipe viewers. Remove and restore an optional mod on a copied save without losing item data. |

## Lattice

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| A01 · [Shared views](Stowage.md#compatibility) | Under test | Two buses initially displayed 18 and previewed 14 for 7 + 4 ore. The Lattice fix gave 11 for both before and after reload. Four buses on a drawer, its controller and two Store Access blocks showed and previewed 64 torches once. The same held for a joined chest, Echo pair, barrel and placed pack after reconnection and restart. A direct Armoury bus saw one worn pickaxe. A fitted Iron Pack supplied 9,001 copper ore once after reload despite a native limit of 25. | Test overlapping Armoury routes and compare tools before and after removing the bus. |
| A02 · [Priority](Stowage.md#compatibility) | Under test | Of 48 copper ore, the drawer took 40 and the cell eight. Withdrawing ten emptied the cell and left 798 in the drawer. At equal priority the empty locked drawer took one ore, then 797 more as an existing match. The cell stayed empty. | Try equal priorities with remembered slots and multiple competing stores. |
| A03 · [Bus direction](Stowage.md#compatibility) | Under test | A filtered Import Bus moved five copper ore and left three iron bars. An Export Bus delivered five. One-way buses refused the reverse direction. A full barrel kept 675 and three waited in the cell. Draining 673 allowed one delivery, leaving five. A same-network Interface showed 11 and previewed 11 of 12. | Repeat a blocked export across restart and check multiple Interfaces. |
| A04 · [Autocrafting](Stowage.md#compatibility) | Under test | An unpaid order waited. A paid order reserved one Copper Bar and two Plant Fibre. A competing order failed. Cancellation returned inputs once. A new order made one Blank Fitting across restart. The crafting CPU took the last bar through the controller. Restock refreshed from 1 out to 0 out and a second confirmation left the pack empty. A cooking order delivered dough and an empty tankard to the drive. | Interrupt more recipes with by-products and test alternate output routes. |
| A05 · [Compacting](Stowage.md#compatibility) | Under test | The network counted a crate and a bar as 82 bars. Withdrawing 81 left one. Nine withdrawals of nine from a second balance of 82 also left one after reload. Linked Compression slots quoted 82 bars. Paying 81 left one and 64 independent torches. Both supply seeds stayed hidden. A Disposal barrel held 675 and refused the next copper in preview and payment. | Repeat with shared routes, different private supply permissions and add-on forms. |
| A06 · [Fluids](Stowage.md#compatibility) | Under test | Water accepted 250 of 1,000 mB. The source retained 750 mB and 24,000 mB of lava stayed separate. Two buses saw one column with 9,000 mB stored and 7,000 mB free. | Repeat through different faces and during disconnection. |
| A07 · [Lost access](Stowage.md#compatibility) | Under test | A claim hid stock. Power loss or bus removal left 64 torches locally. A replacement restored access and the old handle stayed invalid. After restart a section unload closed both bus directions. Only explicitly loading it restored the 19 copper. | Unlink a member during a transfer and repeat with changing permissions. |
| A08 · [Competing requests](Stowage.md#compatibility) | Under test | At 25e6786d8 a pipe, Lua Rover, Return Tag and CPU raced for one bar at 1, 64 and 256 stores. With the pipe first it won at all three sizes. The bus saw all 720 changes across restart. The test compared tick times with an empty control world. | Repeat races and profile longer runs on populated servers with claims and deep routes. |

## Record a trial

Record the check ID, item or recipe path, both build revisions, server and asset versions, client or simulation, and any access restrictions. Give the steps, expected and observed quantities before and after restart, and a log or screenshot. Record remaining gaps even when a step passes.

For shared storage, count each backing store once. Repeat a confirmation, change permissions during the preview and check for missing or duplicated items. For large networks, compare idle and busy runs at 1, 64 and 256 stores.

Maintainers can [refresh this checklist](README.md#refresh-from-the-mod-project) after reviewing new evidence.
