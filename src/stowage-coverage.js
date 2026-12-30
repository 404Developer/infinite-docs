// Pin the workshop and the preceding guide. Only reviewed examples count here.
export const workshopRevision = '7f4fb62752aeb47f9fcaeedc5657cc560c26213c'
export const guideRevision = 'f84dd6e132988f6ef586f7c90d4316a36ce31e17'

// Original release JARs only. Compared with the pinned self-test manifest.
export const baselineManifest = `e4ef05634e1c830b4c1c7a815eda7560fe3e814982496816ff14f8701df2abfa  Infinite-API-0.9.0.jar
e106a7677e79dfb0e243f0d7041b07110fdac0b9366b19440254c57a55bf0511  Infinite-Kinetic-0.9.0.jar
8d4bb493ad407eab7209d32514d43db08fdeb53e220c716425c3fdc74dc35758  Infinite-Circuitry-0.9.0.jar
d67b87d30b060d4f8969b90a690b9986b3724f91727b1cf9496bd7836d9973dd  Infinite-Signals-0.9.0.jar
5a33e567cb2e7095999228815e9edf17b42b1aa0790a7cda57a761a6e42fa188  Infinite-Rootstock-0.9.0.jar
b8ca8e69c86b7260b7771d652e125069144f6ffbf5de7895877ac68efc52abbd  Infinite-Glyph-0.9.0.jar`

export const workshopEvidence = 'Standard checkMods, the solo workshop and the seven playtest JARs passed with matching 0.8.3 assets at 5c390b148. The standalone storage wall test at 9b45ce5aa passed through restart. Its strict seven-mod run passed after reload. An Electric Drill took 512 E and left 988 E. The shortcuts were simulated. At 33feae103 the strict two-mod and seven-mod runs covered timed transfers and shared balances through restart. All seven JARs matched the playtest ZIP checksums. At d5723129e the build, isolated inventory checks, strict checkMods and seven-mod trials for Disposal and the Compactor passed with matching 0.8.3 assets, including a restart. At 28aecb123 the strict seven-mod workshop checked 151 Workbench outputs, the field kit and stack limits through restart on Hytale 0.8.3. At 1417ffc78 the strict 0.8.3 workshop checked 152 Workbench outputs and consecutive Compression slots through restart. At 8f92b2501 the solo and seven-mod workshops passed through restart with 164 Workbench outputs. Strict checkMods and the build passed on 0.8.3. The Reel Player tests checked packets for two simulated players. Listening on a graphical client remains open. At 1ace148dc the 207-item workshop tested operator-issued supplies. At 340a7821c the 215-item build passed strict checkMods and isolated inventory checks on matching 0.8.3. The solo and seven-mod workshops checked 172 Workbench outputs and processing across restart. At 04b238a72 the Glyph catalogue and powered Rover were tested across restart. The five companions also ran separately. The integrated 216-item workshop at 396889fd1 passed strict 0.8.3 checks, solo and seven-mod tests through restart. All seven tested JARs matched the playtest ZIP. The partner workshop at 957039c62 used matching 0.8.3 assets for the family, the independent Trial plug-in and the migration tests. At a96807f75 the solo, independent add-on and seven-mod workshops passed strict 0.8.3 tests through restart. The personal pack tests covered guarded drops, timed service slots and an interrupted creature release. The independent trial checked full Armoury contents and timed drawers through reload. At ac85405ec the standalone, seven-mod and independent Trial installations reopened on matching 0.8.3. They covered personal services, custom crafting and shared stock. A separate six-boot test restored a stopped backup after process interruption. At c8c18b197 the workshop, seven-mod run and independent add-on passed through restart with matching 0.8.3 assets. The default server regression suite passed 63,969 checks separately. At bc76bc0c5 two simulated viewers tested a 256-drawer wall. The carrier and terrain checks restored 14 animal UUIDs and all 709 surveyed containers on matching 0.8.3 files. At 76e94cec9 the strict seven-mod workshop passed through restart and the copied-save migration passed 16 boots. The version 2 recovery checks covered missing files and stale paid routes. The Infinite installer accepted the seven-mod preview at 7f4fb6275 and the separate eight-mod preview at 3ce83fdb0 offline. Server checks encoded and decoded 52 login asset packets per build. On Windows, Hytale: Infinite 0.1.0 imported the Stowage + Lattice preview and activated 8/8 mods in a new Hytale 0.8.3 world. Full client gameplay and live multiplayer checks remain open. Earlier diagnostics used server 0.8.3 with 0.7.7 assets.'
export const latticeEvidence = 'Lattice 0.1.0 at 4b724e0d8 ran separately with the seven 0.9.0 JARs from 9b45ce5aa in combined build 3324b9b9c. The follow-up at e25eb0903 included the network changes from 6ce1b3863 and passed strict Hytale 0.8.3 server tests through restart. The repeat at b1528a205 used 178 Stowage items. Combined build 66cc27991 passed strict 0.8.3 tests through restart with the 192-item workshop. The separate eight-mod run at 25e6786d8 used 205 Stowage items from 87aece213. It checked Compression, section reloads and the corrected four-way race in a disposable 0.8.3 world. The 215-item build at b4869ee39 passed the eight-mod run through restart, including cooking returns, both supplies and disposal. The separate eight-mod build at 9f5583bba repeated the trial through restart with the 216-item workshop at 396889fd1. All eight tested JARs matched the playtest ZIP. The extended network trial at 28b66017c checked Armoury routes through two Interfaces, remembered slots, a blocked export through restart, two liquid faces and seven optional crops. The eight-mod repeat at 918c8b774 used Stowage 957039c62 and passed strict 0.8.3 tests through restart. At f2c1db4e4 the same player JARs from 918c8b774, including Stowage 957039c62, handled a live unlink, relink and controller claim. Withdrawing three of seven left four on restart. The separate build at 114209113 with Stowage a96807f75 checked all eight scenarios. In 18 races each contender won at every size and all 1,800 edits were visible. At 804b7f212 the eight-mod run used ac85405ec. The independent add-on run at b61ab14de kept the same eight player JARs. It tested serials, maker filters, a changed recipe and registered brine. Combined build 66bf52adf reserves Lattice administration, reporting and monitoring for operators on the Command Relay. At 3d0541d00 the separate Trial recipe used four pearls per bundle and three bundles per casket. Each store retained 107 pearls after competing withdrawals and restart. Physical clients and longer runs on populated servers remain open.'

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
    ['S03', 'Divided barrels', 'Check the pull and wood on every tier and rotation with a client.', 'One to four fronts have separate samples, counts and locks. On a rotated Limited Barrel the pull took one and the wood took the balance.', 'fronts'],
    ['S04', 'Travel Trunk', 'Try other bags in both directions and check indirect loops.', 'Carry a loaded trunk, place it for pipes and break it to recover the cargo.', 'stores'],
    ['S05', 'Cisterns', 'Place and resume the column on a real client. Test other container providers.', 'Split and rejoin 19,000 mB. Pack 19,555 mB in a Column Case for three matching tapes and deploy once on a solid support. Pause ports kept a moving bank closed through deployment. A split Cobalt pair resumed at a combined 94,133 mB with its receiver.', 'columns'],
    ['S06', 'Tier kits and packing', 'Check other native containers and late cancellations in a populated world.', 'All six kits convert eligible small chests. Four Christmas variants, the Epic Dungeon Chest and the small stolen Goblin Chest kept stock through restart.', 'stores'],
    ['S07', 'Finishing Bench and Brush', 'Check client previews, mixed builds and more third-party ingredients.', 'Pay only for changed surfaces or barrel regions. A linked quote counts each section once. Closing a paid preset expires the quote.', 'finishes'],
  ]),
  ...family('Controls', [
    ['C01', 'Inventory screen', 'Try the 11-torch co-op check with two physical clients.', 'Reserve, remember, exclude from sorting or display a slot. Move matching pocket supplies in either direction. A delayed click left five replacement torches untouched until the filtered view updated.', 'stores'],
    ['C02', 'Preferences and presets', 'Reconnect a real player and check saved settings and translated labels.', 'Two viewers kept separate settings and previewed a shared Store Card. After reconnect and restart a saved search and tab returned. A new chest at the same position ignored the old override.', 'settings'],
    ['C03', 'Tools and inspection', 'Try larger interrupted moves with a live claim provider.', 'Six label switches leave stock access unchanged. Inspect shows operators an ID and revision. Recovery respected claims and kept the orphan isolated. Hiding four display categories left just the zero count on a Fluid Drawer.', 'network'],
  ]),
  ...family('Drawers and cabinets', [
    ['F01', 'Item drawers', 'Check hit alignment, occlusion and label readability with real clients.', 'Crouch and Use targets one item at the pull or a stack on the wood. A locked sample remained at zero. A claim hid the whole panel. Two simulated viewers saw 42 complete panels on a wall of 256 drawers.', 'fronts'],
    ['F02', 'Fluid drawers', 'Try additional pipe and canister providers with populated lines.', 'One tape packs every channel with its type lock and fittings. Four Max cells retained 8,589,934,588 mB in one case. Side and Only cell restricted inlets. A 269 mB partial pour left 1,278 mB in the carried tank. Aiming at cell four selected it. The locked cell showed zero after draining.', 'columns'],
    ['F03', 'Framed variants', 'Inspect every orientation and finish in a graphical client.', 'Choose eleven timbers for frames, or seven barrel regions for 128 patterns. The server tested all six cistern tiers and network blocks.', 'finishes'],
    ['F04', 'Compacting drawers', 'Try another provider and change its recipe during a paid order.', 'Two or three fronts share one balance. One crate from 82 bars leaves one bar. The separate Lattice trial at b61ab14de preserved 67 pearls through repricing. Two quotes paid 64 once after three were taken. At 3d0541d00 the three-form Trial drawer kept 107 pearls available as base units when the casket price changed.', 'drawers'],
    ['F05', 'Echo Drawer', 'Test longer transfers and host failures on disposable worlds.', 'A Linking Tool copies a private frequency. A drawer moved between worlds shared one balance of ten after restart. Eight concurrent edits to seven items through 64 Echo views settled once. After 256 two-world rounds and an abrupt process stop, both endpoints stayed quarantined across two starts. A separate file trial blocked retained ports in both worlds before payment.', 'shared'],
    ['F06', 'Armoury', 'Repeat with independent equipment mods and manual client selection.', 'All 4,096 named Harnesses kept their serial, wear and plate charge after restart. A 4,097th failed. A controller and a direct port could preview one serial but only one could take it.', 'drawers'],
    ['F07', 'Capacity fittings', 'Try changing an occupied rack from a physical client during a transfer.', 'Inventory checks filled and reloaded 2,575 ordered capacity combinations across nine layouts. Changes that would lose contents failed. Move all 15 capacity and utility fittings by hand. Old packing targets stay inert. Removing ×8 during intake left 8,000 mB in the cell and 2,200 mB above.', 'drawers'],
    ['F08', 'Utility fittings', 'Try longer runs with other machine providers and dynamic permissions.', 'A sealed Trial Bench stopped a Pusher. A Puller took five pearls at 539 of 544. Timed brine transfers filled gaps of 203 and 220 mB after restart. Spring and Drip kept both catalysts. A Signal gave 15 then 0 for different fronts. The controller stayed at 8. Pause ports also stopped the liquid fitting.', 'drawers'],
  ]),
  ...family('Packs', [
    ['B01', 'Field Pack', 'Inspect equipped shells, camera and dye changes on a client.', 'All 42 chest-slot definitions were checked. A worn pack kept its name and eleven bars through six dyes, washing and five upgrades. A breastplate blocked equipping it.', 'controls'],
    ['B02', 'Deposit, Restock and Refill', 'Test repeated confirmations with high latency on a real client.', 'With five fittings a full chest supplied seven copper and later took seven iron. Refill moved five copper onto two across two clicks.', 'controls'],
    ['B03', 'Nesting', 'Try simultaneous edits and reconnecting on physical clients.', 'With child first, two pickups took the child from two to eight bars. A disconnect during another child edit preserved thirteen bars and both outer packs.', 'fittings'],
    ['B04', 'Dropped pack protection', 'Test recovery and player feedback on a physical client. Check local death rules.', 'Active Protection blocked damage and expiry on a dropped pack. It kept seven bars through restart. A placed pack resisted fire and breaking and kept nine. Slot guards only restrict transfers.', 'protection'],
    ['B05', 'Tool selection', 'Check targeting and rebound controls with a physical client.', 'Y selected a pickaxe over a hatchet. A live Chicken target selected the matching sword in hotbar slot seven and skipped a protected copy.', 'pack-tools'],
    ['B06', 'Reservoir and cell', 'Check cyan and amber gauges, pocket alignment and competing units on physical clients.', 'A Reservoir and an Energy Cell each cost nine slots. The earlier drill took 512 E and left 988 E and 1,750 mB through restart. Separate slots 3 and 5 serviced a bucket and a drill. The pump left 2,750 mB. A separate placed pack showed 6,250 mB and 512 E after restart. Lifting removed both pocket badges. After a claim interrupted both services the metered lens reached 12,037 E with its serial intact.', 'pack-tools'],
    ['B07', 'Portable trades', 'Check donor selection and smithy access with other equipment on a real client.', 'The Anvil repaired, combined and renamed gear. The Smithy spent the recipe materials and preserved the name Foxglove on an Iron Sword.', 'trades'],
    ['B08', 'Bedroll', 'Check the sleeping pose and exit on real clients and in multiplayer.', 'Deploy a two-block mat beside a placed pack. Use it at night and fold before lifting. A visitor disconnected and the mat was free again.', 'field-kit'],
    ['B09', 'Creature carrier', 'Check targeting and release with clients. Try other equipment providers on a copied save.', 'The keeper released the original Chicken once. The basic carrier refused a Spider. The advanced carrier kept it through restart. An interrupted Pig release left one live creature and blocked replay. Capture failed for all 14 roles while they wore an add-on bag. Without it each animal returned once with its original UUID. A maximum-size grizzly stayed wild.', 'field-kit'],
    ['B10', 'Discovery and management', 'Measure natural scout populations and other biomes. Test movement with more player mods.', 'Save four personal templates. Four carried packs gave 80% speed. A fifth pickup failed. The load respected other speed bonuses. Two void-world surveys found four stash packs and nine scout drops. Two natural terrain surveys found 22 packs among 623 eligible stashes. All 709 containers kept their contents and IDs.', 'field-kit'],
  ]),
  ...family('Upgrades', [
    ['U01', 'Fitting sockets', 'Try other hosts and fitting conflicts during paid work.', 'Install, pause and reorder fittings. Grades of one role share a limit. An occupied carrier, a deployed Bedroll and filled units cannot be removed.', 'fittings'],
    ['U02', 'Pickup, magnets and filters', 'Try competing collectors with unrelated claims and mixed item types.', 'Basic filters hold four samples, advanced filters nine. Placed Pickup reaches 1.25 blocks. Magnets reach four or eight. At six blocks the advanced one took four bars only with permission.', 'protection'],
    ['U03', 'Feeding and consumables', 'Check other effects, native animations and client warnings.', 'Protected food stayed put. Apple pie gave two buffs. No bottle space blocked a potion. A claim stopped automatic feeding. Antidote cleared poison and granted immunity. Native drinks and fittings shared cooldowns. A Tonic returned a Cup. Revoked consent stayed off after login.', 'services'],
    ['U04', 'Filtered disposal', 'Check other third-party items, translated warnings and real clients.', 'Review an allow list before enabling deletion for direct deposits or collectors. A manual deposit discarded one copper ore. A port stored the other six through restart. Five excess pearls were destroyed. A marked pearl survived. Old rules naming drawer fittings disarm.', 'intake'],
    ['U05', 'Automatic compaction', 'Test further add-on recipes with combined fittings on real clients. Check other packing-list targets.', 'A Compactor packs four Fibre per bale. The advanced fitting also bundles nine bars at a time. The barrel turned 17 Fibre into four bales and one loose Fibre. Felt is irreversible and opt-in. Restock kept nine loose bars with an Advanced Compactor. Of 343 pearls, three remained loose. The timed Hopper replaced seven bundles after reload.', 'intake'],
    ['U06', 'Compression and hoppers', 'Try other recipes through a partner network and run longer Hopper transfers on a populated server.', 'Compression linked 19 bars and nine bundles as 100 bars. A crate, bundle and bar left nine. Eight more bundles brought the balance to 81 through restart. An Advanced Hopper moved four copper ore between barrels and left two torches behind. Trial ports exposed only base pearls and reopened with 134. Separately at 3d0541d00 the three-form barrel closed on repricing and reopened with 107 pearls. A Hopper delivered 2,048 pearls across restart.', 'compression'],
    ['U07', 'Crafting and processing', 'Check other add-on recipes and player rewards on a physical client.', 'Pin oak in the Crafting Grid and pack seven missing items. The Stonecutter checked cancellation. Furnaces and Smokers keep heat. A loaded job finished once after restart with a Copper Bar and one charcoal. A veto cost nothing. One Trial Lens earned 211 points once.', 'processing'],
    ['U08', 'Audio player', 'Listen on real clients. Check volume, timing and controls.', 'Reel Players hold one or twelve reels. Only the listener received sound packets in a two-player simulation. Ejecting twice returned one reel. The loaded reel stayed out of automation after restart. Replacing a partner recording stopped playback until Play.', 'reels'],
    ['U09', 'Stack size', 'Check client counts, mixed builds and competing requests from partner networks.', 'Eleven stack fittings change per-slot limits. A barrel kept 2,147,483,718 ore through restart. A placed pack accepted 90, supplied 45 by count and 25 by pipe, leaving 20.', 'stacks'],
    ['U10', 'Pumps and experience', 'Try other tank providers and longer runs on populated servers.', 'A Pump relayed 250 mB through a barrel. A placed pack received 500 mB in two pulses. Without a provider no XP appeared. With Rootstock the Experience Pump accounted for 1,200 points including four spent on Mending. Separate liquid XP trials balanced the Rootstock and Trial accounts at 10 and 7 mB per point.', 'experience'],
    ['U11', 'Infinite supply', 'Try other permissions plug-ins on a physical client. The survival recipe awaits an economy review.', 'Two operator-issued fittings use separate Creative and Adventure grants. A controller could take one of two copper ore. The seed stayed private. Revoking access stopped copies on an open page. A revoked group grant stayed off through restart.', 'supply'],
  ]),
  ...family('Controllers and links', [
    ['N01', 'Connected stores', 'Try several controllers spanning the same busy boundary.', 'Start with six touching sides. Discover connected stores, bridge a gap with a Store Connector or start a group with a Wall Link. A 16-barrel row exposed 15. Forced unload left two drawers visible and repeated reads did not load the chunk.', 'network'],
    ['N02', 'Marked drawers', 'Try simultaneous edits across multiple chunk boundaries.', 'With the Linking Tool, each Range Fitting added eight blocks. A 16 × 16 wall fitted at radius 32. A 257th link and radius 33 failed. A competing mark cancelled the other 255. All three fittings were recovered and paid again. The 256 sources survived restart. Adding a drawer after preview or denying the middle drawer cancelled the region edit.', 'network'],
    ['N03', 'Ports and access points', 'Test filtered pipes, buses and disconnection while running.', 'Store Input and Store Output enforce direction. Store IO allows both ways and Store Access opens a local panel. A denied entrance closed its own offers. Reloading the route left old ports unusable.', 'network'],
    ['N04', 'Routing', 'Check reservations and tie-breaking across wider routes.', 'Stow held can use free space. Stow matches leaves unfamiliar supplies in your pockets. A locked drawer takes priority. Of 25 bars, the first lock took one and the last took 24. The middle two stayed put.', 'network'],
    ['N05', 'Shared stores', 'Test failure of the underlying storage on a disposable server.', 'A Link Key pairs two matching stores. Both showed 12 after reload. Channels.bson.session kept interrupted channels closed pending backup recovery. A failed ledger write stopped payment. The six-boot recovery test restored the Echo pair and left nine bars after a withdrawal and restart. Version 1 upgraded on the first paid change. A missing Channels.bson.receipt blocked the version 2 bank. The separate file trial ended with 9, 11 and 10 in the Echo, chest and pack.', 'shared'],
    ['N06', 'Return Tag', 'Try longer repeated races with players on a populated server.', 'Preview Stow, Restock or Both. A Rover and a crafting CPU each invalidated a preview. A separate four-way trial counted the last bar once. Of 64 pending previews only one took the 15 reachable ore. Retries took nothing.', 'controls'],
  ]),
]

// Each status describes only the recorded server scenario. Different suites
// may use the same workshop with different providers or a separate network.
export const trialKey = 'Verified covers the stated headless result on the named build. Limited identifies a test fixture or a known restriction. The next check for each result is in the checklist. None establishes physical client support.'
// The latest dedicated front, carrier and terrain checks do not rerun the full partner matrix.
const workshopSuite = 'c8c18b197'
const familySuite = '76e94cec9'
const builds = {
  Solo: workshopSuite, Trial: workshopSuite, Family: familySuite, Cases: familySuite, Migration: '957039c62 + 918c8b774 + ' + familySuite,
  Glyph: '04b238a72', Crops: familySuite + ' + 918c8b774', Access: 'f2c1db4e4',
  Network: '918c8b774', Scale: '114209113 + 804b7f212',
  Routes: '28b66017c + 918c8b774 + b61ab14de', Chain: '918c8b774 + b61ab14de + 3d0541d00',
}

export const trials = [
  ['I01', 'API and Stowage', 'Solo', 'Verified', 'controls',
    'The solo workshop opened, upgraded and reloaded packs and stores. Adventure crafting checked all 172 Workbench bills, refused short payments and preserved a taped Drawer with seven copper ore. The earlier 5c390b148 run checked 111 Workbench outputs. The wall at 9b45ce5aa kept 19 bars and 560 mB.',
    'Try the workshop controls with two physical clients.'],
  ['I02', 'Hytale and other mods', 'Trial', 'Verified', 'interop',
    'A native chest and furnace returned one Copper Bar. The independent Trial Bench exchanged items, water and power. A stopper, rotation and replacement closed the old ports.',
    'Try other rotating machines and unload the host mid-transfer.'],
  ['I03', 'Custom content', 'Trial', 'Limited', 'interop',
    'Trial pearls kept two variants, attachment 47 and a stack limit of 17. The drawer held 725 mB of Trial:Brine. Changing the filter definition closed access. Repricing three bundles and one pearl preserved 13 base units. The Armoury retained 4,096 Harnesses. Two bridges recognised portable equipment independently. Replacing a recording left both reels recoverable. After 100 rounds with a metered lens the pack reopened with 4,100 mB of brine and 6,675 E.',
    'Repeat with independent content packs, other attachment types and their own filters.'],
  ['I04', 'Kinetic', 'Family', 'Verified', 'partners',
    'A 40-slot vault, chute, duct and filtered funnel delivered seven matching bars and left five. Overlapping Stock Links refused twelve of eleven. One parcel took seven and left four. A forced workshop move failed intact.',
    'Check the Probe and moving build feedback with a physical client.'],
  ['I05', 'Circuitry', 'Family', 'Verified', 'partners',
    'At 9b45ce5aa the drill took 512 E from 1,500 E and left 988 E. An Item Filter left two iron bars behind. The new run separated 825 mB of water and 775 mB of lava. The Reader gave 5%. Only the west face took 930 E for the Utility Pack. A mixed line shared 500 mB per stroke. A separate pump spent 512 E per stroke and left 123 E.',
    'Check the Utility Pack gauge and changing inlet selections on a real client.'],
  ['I06', 'Signals', 'Family', 'Verified', 'partners',
    'A Signals Hopper delivered one copper bar in the earlier run. With iron, the Comparator and west Reader output gave 0, 8 and 15. Only white changed across 16 bundled channels. Black stayed on. The selected front switched a Lamp. A saved lever held the pump motor off after restart. The separate Command Relay test blocked /glyph protect, /glyph unprotect and /glyph track. Combined build 66bf52adf also reserves Lattice administration and monitoring for operators.',
    'Repeat with other signal consumers and a player editing the drawer.'],
  ['I07', 'Rootstock', 'Crops', 'Verified', 'harvest',
    'All 117 base harvests returned three seeds and stored the essence once. Produce paid eight Glyph Paper and three Ink. Seven optional Lattice crops passed separately with two overlapping buses. A Seed Wheel planted five beds from 17 Nature seeds. Two competing packs each came back with six.',
    'Measure natural ripening and bonus frequency with real players.'],
  ['I08', 'Glyph', 'Glyph', 'Verified', 'glyph',
    'A Terminal read Store Access through a Link Port. A Rover invalidated Restock. It was switched off before saving in that run. At 04b238a72 a Display showed LOW 9. A powered Rover delivered one bar once after restart. Restricted listing hid the catalogue.',
    'Try multiple controllers, a real client and longer moves with claims.'],
  ['I09', 'Portable stores', 'Cases', 'Limited', 'recovery',
    'The 27-slot Glyph Field Case accepted five Copper Bars and refused an Iron Pack. The Carry Case and cistern kept four marked bars and 511 mB of lava. Echo loop attempts left seven items and the revision unchanged.',
    'Test dragging items in a native client window and bags without portable storage tags.'],
  ['I10', 'Server rules', 'Migration', 'Limited', 'recovery',
    'Trial claims blocked denied players and machines. Equipment respected the chest slot. The viewer listed 172 outputs. Six original JARs seeded the migration. Separate copies kept unknown items. Restoring partners returned dependent recipes. Rollback used the original backup. The 16-boot repeat at 76e94cec9 passed. The separate Lattice run also recovered a stamped Basic Card and optional seed recipes.',
    'Repeat with deployed claims, equipment and recipe viewers on a disposable copy of a populated world.'],
  ['A01', 'Shared views', 'Routes', 'Verified', 'compatibility',
    'Two buses initially displayed 18 and previewed 14 for 7 + 4 ore. The Lattice fix gave 11 for both before and after reload. Four buses on a drawer, its controller and two Store Access blocks showed and previewed 64 torches once. The same held for a joined chest, Echo pair, barrel and placed pack after reconnection and restart. A direct Armoury bus saw one worn pickaxe. A fitted Iron Pack supplied 9,001 copper ore once after reload despite a native limit of 25. Two Interfaces, a controller and a direct bus counted two distinct picks once each. The Trial Armoury exposed 32 serials. Two quotes for one Harness paid once. A portable declaration stopped an insertion.',
    'Try additional equipment and more interfaces sharing the same wall.'],
  ['A02', 'Priority', 'Routes', 'Verified', 'compatibility',
    'Of 48 copper ore, the drawer took 40 and the cell eight. Withdrawing ten emptied the cell and left 798 in the drawer. At equal priority the empty locked drawer took one ore, then 797 more as an existing match. The cell stayed empty. On both boots slot eight took three ore ahead of an empty chest. Its reservation counted as zero when empty. Two drawers each took 17 matching pearls before the last 11 went to a barrel. Both reopened at 544.',
    'Try more equal-priority stores with several reserved slots.'],
  ['A03', 'Bus direction', 'Routes', 'Verified', 'compatibility',
    'A filtered Import Bus moved five copper ore and left three iron bars. An Export Bus delivered five. One-way buses refused the reverse direction. A full barrel kept 675 and three waited in the cell across restart. Draining 673 allowed one delivery, leaving five. A same-network Interface showed 11 and previewed 11 of 12. Two Interfaces counted each tool once. A placed pack kept 13 South pearls. The correct filter delivered 17 North pearls once after restart.',
    'Test filter changes on several competing export paths.'],
  ['A04', 'Autocrafting', 'Network', 'Verified', 'compatibility',
    'An unpaid order waited. A paid order reserved one Copper Bar and two Plant Fibre. A competing order failed. Cancellation returned inputs once. A new order made one Blank Fitting across restart. The crafting CPU took the last bar through the controller. Restock refreshed from 1 out to 0 out and a second confirmation left the pack empty. A cooking order delivered dough and an empty tankard to the drive.',
    'Interrupt more recipes with by-products and test alternate output routes.'],
  ['A05', 'Compacting', 'Chain', 'Verified', 'compatibility',
    'The network counted a crate and a bar as 82 bars. Withdrawing 81 left one. Nine withdrawals of nine from a second balance of 82 also left one after reload. Linked Compression slots quoted 82 bars. Paying 81 left one and 64 independent torches. Both supply seeds stayed hidden. A Disposal barrel held 675 and refused the next copper in preview and payment. A five-for-one replacement left 67 pearls unchanged. Restoring four-for-one recovered 16 bundles after spending three pearls. In a separate Trial recipe at 4:1 then 3:1, 640 overlapping orders per boot left 107 pearls per store.',
    'Repeat with other recipes and simultaneous changes to private supply grants.'],
  ['A06', 'Fluids', 'Routes', 'Verified', 'compatibility',
    'Water accepted 250 of 1,000 mB. The source retained 750 mB and 24,000 mB of lava stayed separate. Two buses saw one column with 9,000 mB stored and 7,000 mB free. Across two faces 1,250 mB went out and back. The totals stayed at 2,640 mB water and 1,960 mB lava. A claim paused a 725 mB Trial:Brine refill. After reload 8,000 mB remained in the drawer and 175 mB in the bench.',
    'Check further providers and sustained mixed flow over longer runs.'],
  ['A07', 'Lost access', 'Access', 'Verified', 'compatibility',
    'A claim hid stock. Power loss or bus removal left 64 torches locally. A replacement restored access and the old handle stayed invalid. After restart a section unload closed both bus directions. Only explicitly loading it restored the 19 copper. A new claim also vetoed a live quote. Unlinking closed both directions. After relinking, a controller claim blocked payment. With permission, taking three of seven left four on restart.',
    'Repeat with live players and third-party claims changing during longer transfers.'],
  ['A08', 'Competing requests', 'Scale', 'Verified', 'compatibility',
    'Across 18 races a pipe, Glyph Rover, Return Tag and Lattice CPU each won at least once at 1, 64 and 256 stores. Revoking the far claim blocked payment. The bus observed all 1,800 edits across restart.',
    'Repeat races and profile longer runs on populated servers with claims and deep routes.'],
].map(([id, name, suite, status, page, now, next]) => ({
  id, name, now, next, status, guide: 'stowage-' + page,
  section: id.startsWith('A') ? 'Lattice' : 'Partner trials',
  versions: suite + ' · ' + builds[suite],
}))

export const coverageRows = [...gameplay, ...trials]

export function bySection(rows) {
  const groups = new Map()
  for (const row of rows) {
    if (!groups.has(row.section)) groups.set(row.section, [])
    groups.get(row.section).push(row)
  }
  return groups
}

export const coverageSummary = `This guide covers playable examples from ${gameplay.filter(row => row.now).length} of ${gameplay.length} gameplay groups. The ${trials.length} integration trials report headless results on matching Hytale 0.8.3 builds.`
