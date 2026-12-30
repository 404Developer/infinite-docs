# Stowage for mod authors · Unreleased

[Stowage preview](Stowage.md) · [Builds and pack IDs](#builds-and-pack-ids) · [Preview checklist](Stowage-Coverage.md) · [Add-on providers](#add-on-providers-and-migration) · [Compatibility](Stowage.md#compatibility) · [Infinite API 0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md)

**Pack 0.0.10** provides Infinite API 0.9.0 transfer ports and Glyph 0.9.0 peripheral hooks. Stowage and Lattice are outside the pack. The Stowage development module declares Infinite API 0.9.0 or later. Its local stock view is specific to that module.

## Builds and pack IDs

**Build the preview.** From the root of `infinite-mods` with JDK 25, run `./gradlew stowagePlaytest`. On Windows use `.\gradlew.bat stowagePlaytest`. Give players the intact local `.infpack` for their branch. The companion ZIP is for a dedicated test server. Keep strict validation on with matching Hytale 0.8.3 server and assets.

**Seven bundled JARs.** On `feature/stowage`, `build/stowage-test/Infinite-Stowage-playtest.infpack` has pack ID `hytale-infinite-stowage`. Use `Infinite-Stowage-playtest.zip` on the dedicated server. It includes Infinite API, Kinetic, Circuitry, Signals, Rootstock, Glyph and Stowage.

**Eight bundled JARs.** On `feature/stowage-lattice`, `build/stowage-test/Infinite-Stowage-Lattice-playtest.infpack` has pack ID `hytale-infinite-stowage-lattice` and adds Lattice. Use `Infinite-Stowage-Lattice-playtest.zip` on the dedicated server. It includes `STOWAGE-TEST.md`. Both manifests refer to local JARs. Compare each file’s size and SHA-256 with `pack.json`. Neither preview includes the Trial or SelfTest plug-in.

**Verify the instance.** Follow the [Hytale: Infinite playtest instructions](Stowage.md#install-the-playtest-in-hytale-infinite). Choose **Library → Browse modpacks → From a .infpack file…** under **Install from elsewhere**. Selecting the preview installs it immediately as a new instance. Choose **Go play**, check for **7/7 mods** or **8/8 mods** with Lattice, then press **Play** in Infinite. Complete any official sign-in prompt it opens and start a new disposable world. Back up before **Instance → Update from file…**. Keep the same pack ID for an update. The published 0.0.10 pack stays separate.

**Keep the builds together.** For `0.0.10-stowage.4`, [stowagePlaytest at 9400c9f98](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/build.gradle.kts) builds the seven-mod launcher file and its companion server ZIP under `build/stowage-test/`. The [Lattice build at a6238bbee](https://github.com/404Developer/infinite-mods/blob/a6238bbee928defee080c474f0e5f7653cc2d73a/build.gradle.kts) uses a distinct base filename. The ZIP preserves the JARs under `Mods/` and lists their hashes in `SHA256SUMS.txt`. Compare those hashes with the same build’s `pack.json`. Trial:Interop and SelfTest are test plug-ins and are excluded from both variants.

**Pack menu artwork selectively.** [PackMenuTextures](https://github.com/404Developer/infinite-mods/blob/5456a490864c7ec5b1329ef7cc2caf49076d23fa/build-logic/src/main/kotlin/infinite/gradle/PackMenuTextures.kt) looks for `@2x.png` menu art with even dimensions and no matching normal file. Only if every 2 × 2 group has identical colour and alpha does the build write a single pixel per group at the logical size. Keep both files when the artist supplied both densities. Odd sizes and genuine high-resolution detail retain the original. The check found 1,504 compacted panels and 33 retained textures.

**Align held Rover textures.** The [Glyph build](https://github.com/404Developer/infinite-mods/blob/5456a490864c7ec5b1329ef7cc2caf49076d23fa/mods/glyph/build.gradle.kts) pads the right and bottom edges with transparency to whole 32-pixel tiles. The 153 held rig textures measure 128 × 96. Their original pixels stay at the same coordinates so they still line up with the placed model. Include generated appearances in the item checks.

**Verify the packaged files.** Build the JARs and run `python -m unittest test_menu_textures test_glyph_screens.RoverTest.test_packaged_held_rovers` from `tools/art`. The [menu comparison](https://github.com/404Developer/infinite-mods/blob/5456a490864c7ec5b1329ef7cc2caf49076d23fa/tools/art/test_menu_textures.py) and [Rover checks](https://github.com/404Developer/infinite-mods/blob/5456a490864c7ec5b1329ef7cc2caf49076d23fa/tools/art/test_glyph_screens.py) passed on both builds. The family budget leaves room for native art and packing gaps. Only a client run can confirm the atlas accepted the images. Follow the [menu and log checks](Stowage.md#install-the-playtest-in-hytale-infinite).

**Check the installer separately.** Hytale: Infinite validated both archives offline and updated each instance from `0.0.10-stowage.2` to `0.0.10-stowage.3`. Only the Stowage JAR changed. The launcher kept saves and settings and rejected a switch between pack IDs. In the earlier [installer checks](https://github.com/404Developer/hytale-infinite/tree/46f3360b18a03665658cec9bad68e4cdad76d44d), new worlds enabled seven or eight mods as expected. The launcher also restored the original files.

**Updating to .4.** On the offline update from .3 to .4, each variant replaced six JARs. Rootstock stayed unchanged in both. Lattice also stayed unchanged in the eight-mod build. The launcher kept saves and custom settings, refused the wrong pack ID and made no further changes when given the correct file again.

**Check login data.** On matching 0.8.3 files, run `./gradlew selfTest -PkineticTest=stowageLogin`. [StowageLogin](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/StowageLogin.java) encoded and decoded 52 asset packets per build, including all 216 Stowage items. This server test checks packet contents. On Windows the eight-mod preview opened the Field Pack. In `0.0.10-stowage.2`, a right-click moved one of 64 chests and left 63. In `0.0.10-stowage.3` all eight installed JARs matched the login hashes. Adventure input worked for I and L. The client log reported rejected menu textures, including Lattice. Check the rendered pages separately. Creative keyboard input, a tool swap and live multiplayer still need gameplay tests.

**Handle hub input.** In local preview `0.0.10-stowage.2`, [BlockScreen.HubInput](https://github.com/404Developer/infinite-mods/blob/1cb569335bde7e9c74d3e42c2cf17f5cd57e380d/api/src/main/java/com/hytaleinfinite/api/ui/BlockScreen.java) schedules pending clicks on the owning world outside the write lock when simulation is stopped or paused. It checks the screen is still being viewed before handling a click. The normal simulation stays off. `Stowage.ui` draws the slot backgrounds directly and shows them only for the slots supplied by the current view.

**Repeat the hub check.** The earlier build failed to answer a click. [HubMenuTests](https://github.com/404Developer/infinite-mods/blob/1cb569335bde7e9c74d3e42c2cf17f5cd57e380d/tools/selftest/src/main/java/com/hytaleinfinite/selftest/HubMenuTests.java) uses a simulated Creative player with ticking off and the world unpaused. One of eight empty Field Chests moved. A second click from the unacknowledged view got a reply but moved nothing. **Fittings** replaced the packing list and **Back** restored it. After one fresh click, the pack held two and the hotbar six. The script closed the page and used the advertised Open Pack action to reopen it. There were zero simulation steps.

**Inspect the first screen.** In `0.0.10-stowage.3`, [HubMenuTests](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/HubMenuTests.java) reads the bundled `Stowage.ui` before checking the scripted player’s updates. Hide unused controls in the layout itself. Show page arrows only when there is a page in that direction and amount controls only for a selected list entry. Show **Send** for a quote and **Confirm** for a valid trip with something to move.

**Test an empty socket.** With **Fittings** open, the pack keeps its naming controls and shows **INSTALL A FITTING**. The scripted player closed the menu, received the missing fitting and selector hints on L and Y and reopened the pack on I. In the [combined hub test](https://github.com/404Developer/infinite-mods/blob/c3d9c8994e16f3dc67fae111f72d7312dd8b9353/tools/selftest/src/main/java/com/hytaleinfinite/selftest/HubMenuTests.java), the player reopened **Fittings** and clicked the third hotbar slot. Installing Pickup replaced the hint with **Pause**. Choosing **Back** and removing Pickup restored the hint when the player returned to **Fittings**. The unused controls were hidden again. These were server actions. The live Creative session also showed the installation hint. Clicking Pickup displayed **On** and four sample slots.

**Check a copied sample.** The [sample rule](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/src/main/java/com/hytaleinfinite/stowage/FittingRule.java) stores a copy with quantity one and leaves the source stack in place. A new sample changes **Default** or **In stock** to **Exact stack**. In Adventure the player set the sample while Pickup was paused. **Enable** resumed Pickup with that rule. The pack held one chest and the player still held 63.

## What the development build exposes

These entries cover part of each gameplay group. The default `gradlew build` in the mod repository passed isolated inventory checks on Hytale 0.8.3 with test items and real inventory codecs. They covered pack slot edits, protected slots, item metadata and counting a store once across overlapping `StockView` snapshots.

Automatic transfers skip upgrade kits and Return Tags. Neither can be a packing list target. A store with missing saved contents or a newer save format stays unavailable. Preserve the saved data when a store cannot be read.

| Group | Behaviour to allow for |
| --- | --- |
| S01, S02, S03, S04, F01, C01, C03 | The 57 `StowageCabinet` definitions cover [chests, ordinary and Limited Barrels, Travel Trunks, item drawers](Stowage.md#local-stores), two compacting drawers, the Armoury, the Echo Drawer, the controller and six network blocks. An ordinary drawer front holds one exact variant. A lock at zero retains a sample without adding stock. |
| F04, F06 | [Presses](Stowage.md#compacting-drawers-and-armoury) expose a single base balance. The Armoury preserves up to 4,096 unstackable tools, weapons or armour pieces as individual stacks. |
| F05, N05 | [Echo Drawers and Link Keys](Stowage.md#share-one-inventory) expose one shared tray through up to 64 Echo endpoints or two matching store or pack views. The shell retains its original settings and a reference to the balance. |
| F07, F08 | [Drawer capacity and utilities](Stowage.md#drawer-capacity-and-utilities) have separate sockets. Use actual accepted quantities. An enabled Drawer Signal can report a single front. |
| S05, F02 | Nine `StowageCistern` definitions provide [liquid storage](#liquid-ports). Columns share a view. Fluid Drawer channels remain independent. See [Column Case checks](#sealed-liquid-stores). |
| S06 | [Converting a small chest](Stowage.md#convert-a-small-chest) replaces a native inventory. Upgrading an existing cabinet preserves its member identity. A joined chest needs two matching higher kits. Split the pair before packing. |
| C02 | [Personal settings](Stowage.md#personal-settings-and-store-cards) live on the player. A Store Card copies the preset name and options. |
| S07, F03 | The [Finishing Bench](Stowage.md#finish-a-store) registers `StowageFinishingTable` and opens `StowageFinishing`. The bench has no `ItemPort`. A finish preserves the physical store. See [paid finishes](#paid-finish-presets). |
| B01, B10, U01 | All [six pack tiers](Stowage.md#wear-and-upgrade-a-pack) can occupy the native Chest armour slot. Selection checks the held pack, worn pack, hotbar and ordinary storage in order. Carried and worn packs expose no block ports. |
| B02 | `Stowage_Refill` tops up each existing hotbar stack on request from unprotected, exact matches in the pack. The limit per stack is its list target or, for an unlisted variant, its native stack limit. Restock supplies the pack from a store. |
| B03 | [Nesting](Stowage.md#nest-a-pack) permits one level of manually inserted packs. Keep child inventories private and recheck the outer stack before a write. |
| B04, U02 | [Protection and pickup](Stowage.md#protect-a-pack-and-collect-drops) cover guarded item entities, block damage, ordinary storage additions and placed collectors. |
| B05 | A [Tool Selector](Stowage.md#select-a-tool) checks the selected hand, cargo slot, tool condition and fitting filters. Manual swaps use the outer pack. |
| B06 | A [Reservoir or Energy Cell](Stowage.md#fit-a-reservoir-or-cell) costs nine slots per fitting. Only a placed pack offers block ports. |
| B07 | [Portable Anvil and Smithy](Stowage.md#portable-anvil-and-smithy) use the pack’s gear, materials and live recipe access. |
| B08 | A [Bedroll](Stowage.md#camp-with-a-bedroll) pairs a placed pack with its mat. This block accounts for the 110th placeable definition. |
| B09 | A [Creature Carrier](Stowage.md#carry-a-creature) reserves 9 or 18 cargo slots. Keep its receipt and the server archive together. |
| B10 | [Field kit templates and recovery](Stowage.md#manage-lists-and-load) use personal records and live permissions. |
| U02 | Pickup observes successful additions to ordinary storage. It rechecks the source slot on the world thread before moving the new quantity to an eligible pack. Both the action and its direction must allow the variant. |
| U03 | [Feeding and consumables](Stowage.md#feeding-and-consumables) use personal effects, cooldowns and explicit consent for automatic use. |
| U04 | [Disposal](Stowage.md#review-a-disposal-rule) needs a reviewed allow list. Never include discarded items in available storage. |
| U05 | A [Compactor](Stowage.md#compact-a-tray) produces separate, withdrawable stacks. The fitting can process hand deposits and automated input independently. |
| U06 | [Compression](Stowage.md#link-slots-with-compression) links consecutive physical slots. Offer one balance in the base form to automated readers. |
| U07 | [Crafting and stonecutting](Stowage.md#keep-a-recipe-and-pack-the-costs) and [timed processing](Stowage.md#smelt-ore-and-cook-with-fuel) commit one local batch at a time. |
| U08 | [Reel Players](Stowage.md#listen-to-a-field-reel) load physical items and send private sound events to the listener. |
| U09 | Eleven [stack fittings](Stowage.md#change-the-stack-limit) change storage limits. Ordinary extractions still return at most one native stack. |
| U06, U10 | [Hoppers and Pumps](Stowage.md#move-supplies-on-a-timer) transfer timed batches. A Pump can relay between tanks or service a placed pack’s Reservoir. |
| U10 | The [Experience Pump](Stowage.md#store-experience-and-mend-gear) uses a single registered personal XP provider. |
| U11 | [Private supply](Stowage.md#issue-a-private-supply) uses a server-issued fitting. Keep the seed out of the catalogue. |
| N01, N02, N03 | `Stowage_Store_Controller` owns no cargo. Its six adjacent faces are the starting point for [linked routes](Stowage.md#link-a-storage-wall). Include the accessible partner of a joined chest and count each store UUID once. Other controllers and placed packs stay separate. |
| N04 | Ordinary inserts try a matching locked drawer or remembered slot, then existing matches, then eligible unassigned space. Pack Stow stops after matches. `canInsertAll` tests the ordered batch on copies. `previewInsertFrom` refuses overlapping Stowage groups. |
| N06 | The tag records the bound controller UUID in `StowageHome`. A preview is single-use. Recheck reach, pack and tag, membership and revisions before committing. A stale confirmation moves nothing. [See the worked example](Stowage.md#your-first-trip-home). |

### Conversion, preferences and finishes

**Replacing a chest.** All six kits use `StowageConvert` on Secondary. Accept `Furniture_*_Chest_Small` or one of the six additional IDs below. Require one closed block with 1–27 slots, block state information and the native item container. The Field Kit only converts. The five metal kits also upgrade lower tiers. Conversion rejects an active viewer, extra components, unopened loot, nested storage, changed stock and denied access or placement.

On confirmation Stowage rechecks the watched inventory, hand, orientation and exact slots. It checks `MachinePermissions` for placement and raises `PlaceBlockEvent`. After payment Stowage rechecks break and placement permissions before replacing the chest. A late denial triggers slot restoration and a kit refund. Success consumes one kit and replaces the shell with a chest or barrel of the chosen grade. Facing, slot indices, gaps and exact variants survive. Discard handles to the old inventory and resolve the new Cabinet. Offering a third-party item port alone gives no conversion support. See [one-stack transfers](Stowage.md#one-stack-at-another-inventory).

**Recognise the extra chests.** The six additional 0.8.3 IDs are `Furniture_Christmas_Chest_Small_Green`, `Furniture_Christmas_Chest_Small_Red`, `Furniture_Christmas_Chest_Small_RedDotted`, `Furniture_Christmas_Chest_Small_White`, `Furniture_Dungeon_Chest_Epic` and `Furniture_Goblin_ChestStolen_Small`. Each uses the same closed single-block check.

**Keep inspection separate.** The six public display switches change readouts only. Keep underlying per-front preferences when hiding a category. `stowage.network.inspect` permits placement IDs and revisions. `stowage.network.recover` also permits those diagnostics. Verify loaded placements, claims and identities before clearing an orphan. Leave the recovered store isolated.

**Resolve the front.** `Fronts.target` converts the hit to the rotated front. A side hit or fallback at the block centre cannot move stock. `StoreControls.quick` requires a crouching Adventure player, a clear path within six blocks and a live permission check. Only an empty hand or cargo accepted by `Cargo.automatic` qualifies. Recheck the specific compartment. Keep the normal menu path for a tool, a shared store, an Echo channel or a compacting recipe.

**Respect every viewer.** `FrontPanels` shares one scene per world. It skips ordinary trays with no selected display slot before checking claims for a label. With a claims provider registered, check machine access and every viewer in that world before showing a label. A single denial hides it for all viewers. Keep player menu permissions separate. Covering the front, moving out of range or removing the host retires its display.

**Limit the display.** Within twelve blocks allow 24 panels per viewer, up to 64 panels and 512 display entities per world. Fit complete panels into the remaining budget. Mount at most 72 new parts per batch. The normal sweep runs every ten ticks and checks every two while catching up. `FrontProp` holds no stock. Its sample omits stack metadata and cannot merge or be picked up.

**Test a busy wall.** `FrontTests` used 256 four-part drawers. Two simulated viewers saw 42 complete panels using 504 parts. Changing one count updated a single digit pair in place. Behind the wall neither viewer saw any panels. When both moved away the display entities disappeared. The server also checked a blocked face, four rotations, denied access and a locked liquid cell at zero.

**Player records.** `StowagePreferences` holds the player’s default and up to 64 records keyed by the root store UUID. Explicit overrides take precedence over passive history. If all 64 records hold overrides, **Use here** names the oldest preset. **Replace oldest** rechecks the oldest store ID before replacing it. **Back** cancels. Packing a cabinet saves its stock, locks and finish in `StowageStore`. Placing it again assigns a new ID. Resolve ports again and look up preferences with the new ID.

**Check two sessions.** In `StowageSessions` the driver withheld acknowledgement of a page update after the second viewer emptied the filtered slot. An old click could not withdraw the five replacement torches. After acknowledgement the new click succeeded. The driver supplied stock through a port and repeated the search after reconnect and restart. Replacing the chest at the same coordinates gave it a new identity and left the old override behind.

**Sharing a preset.** The `Stowage_Store_Card` carries `StowagePreset` version 1. The four fields are `Version`, `Name`, `Order` and `Options`. The order selects Name, Source, Count or Tag. The options cover Hotbar first, Remember search and Remember open tab. Search and tab history, stock, store IDs and permissions stay off the card. Reading only previews the preset. An unsupported preset cannot be read or overwritten.

**Tray search.** All terms must match the same stack. `@source` checks the asset pack or the item ID prefix before the first underscore. `#tag` checks tag keys, tag values, categories and subcategories. Plain terms match the localised name or ID. Try `@stowage #tools kit`. Tag sorting uses the first tag key alphabetically, falling back to category and then subcategory.

**Physical slots.** C01 stores reservations, samples, sort exclusions and the display slot on the selected tray. A filtered grid maps back to physical indices. Reserved and excluded slots stay put when sorting. A remembered empty sample is a routing preference with zero stock. Recheck the route and the actual slot before applying a move.

**Applying a finish.** `StowageUseBrush` reads `StowageFinish` from a saved brush. Supported designs include body and trim, timber frames and barrel inlays. A cosmetic block state shares the cabinet’s identity and stock. Keep the join or barrel profile when changing colours. The quote covers the whole selected route, including matching members. Stowage rechecks the brush, membership, revisions and permissions before charging for changed surfaces. Refresh stale views. A controller can target the accessible linked group, including liquid stores and network blocks, or just its own block.

### Paid finish presets

**Address existing finishes.** S07 and F03 share `com.hytaleinfinite.stowage.Finish`. Use a pair of shades, `Finish.frame(timber)` or `Finish.barrel(bits)`. The low seven bits select Blackwood instead of Lightwood in order from the staves to the badge. Values run from 0 to 127. Only ordinary tiered barrels accept regional designs.

**Register a paid preset.** Call `FinishPresets.register(id, label, design, ingredient, hosts)` in `com.hytaleinfinite.stowage`. Use a unique namespaced ID outside `Stowage:`, a label of 1–32 characters without control characters, an existing non-original design and 1–128 exact block item IDs. Duplicate IDs fail. The ingredient must resolve to a suitable plain item.

**Price and expire.** The brush saves the preset ID, ingredient and render state. Charge one plain item per changed surface. Recheck all linked members, including unchanged ones, and charge a physical section once per change. Close the registration on unload. Re-registering the same preset cannot revive a stale quote. Retain painted states and unresolved brush data.

### Pack and port behaviour

**Pack metadata.** The tier determines the starting capacity. One higher `Stowage_<tier>_Kit` can skip tiers while preserving the `StowagePack` UUID, cargo, fittings, nine packing list entries and slot protection. Automatic transfers skip every tier of kit.

Version 1 Field and Iron packs migrate to version 2 on the next write. The two 64-bit fields `Protected` and `ProtectedHigh` cover slots 1–64 and 65–120 respectively, counting from one. Bit zero of `ProtectedHigh` marks slot 65. Preserve unreadable metadata. Separate inventory checks covered every upgrade path and protection in slots 64, 65 and 120.

**Fitting rules.** `StowageFitting` travels with the item. Validate the role, mode, pause state, Allow or Deny, child order and one-item samples. Basic filters use the first four of nine sample slots. Advanced filters can use all nine. An installed grade occupies the whole role. A paused filter adds no restriction. Pickup and Restock also check the Input Filter. Deposit and Refill check the Output Filter. A paired chest has a separate fitting tray on each half.

**Child edits.** A pack with active `Stowage_Nesting` can accept child packs manually. Assign new shells an identity before insertion. Reject repeated UUIDs, a child with Nesting, grandchildren and a changed outer stack. Save edits by replacing the original outer stack. Check the parent input rule first for Pickup, then respect each child’s input and Pickup filters and skip protected child slots. Neither pausing nor removing Nesting is safe until all children are out.

**Placed packs.** `StowagePlacedPack` holds one pack item shared by the screen and its own `ItemPort`. Inserts and pulls skip protected slots and ineligible cargo. A packing list does not reserve stock against a pipe. Re-resolve the port after lifting or replacement.

### Pack equipment

**Shells and shortcuts.** `PackCanvas` resolves the tier and shade from the item ID. Each of the six grades has an original and six dyed shells. Preserve the `StowagePack` UUID on recolour and the shade on upgrade. Leave another mod’s `ItemDisplayMetadata` intact. The default actions are `Stowage_Open_Pack` (I), `Stowage_Toggle_Fitting` (L) and `Stowage_Select_Tool` (Y).

**Check the input bindings.** The three actions use `Keycode` and handle `PlayerInputActionEvent.Started`. Ignore a stale player reference or an already open custom page. The **Open Pack** action uses the same shared pack and permission checks as **Secondary**. [PackShortcutTests](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/PackShortcutTests.java) decodes `UpdateInputActionConfigs` and checks for another unmodified binding on the same keycode or scancode. Saved bindings may still need changing in **Controls**. The physical keyboard check covered I and L in Adventure. Test Creative and rebound keys separately. If a quick tap is missed, try one deliberate press.

**Tool swaps.** Recheck the selected pack and hand before swapping. Both tools must be single, usable items. The outgoing slot must be unprotected and pass the selector and output rules. Check the incoming tool against the input rule. An empty hand needs no return slot.

**Guard a physical pack.** B04 uses the active `Stowage_Protection` fitting. `PackProtection` cancels native damage to a loose pack and removes its despawn timer on arrival or later attachment. An occupied carrier also guards the loose item. Active Protection vetoes block damage and breaking on a placed pack. Use the authorised lift path. Slot guards alone cannot do this. World death rules, forced deletion and void loss are separate.

**Check pickup limits.** Count worn packs and children. `PackPickupLimit` defers a native pickup if any eligible recipient could exceed four packs. A second arrival must see the first. Carried Pickup processes new quantities in ordinary storage and rechecks source identity before spending them. Ground speed uses the player’s current multipliers. Releasing the slowdown preserves other changes.

**Reservoirs and cells.** `PackUnit` stores the balance and a fresh mounting UUID on the fitting. Subtract nine slots per unit from the tier capacity. Reject occupied or protected slots in the removed range. A non-empty unit blocks pausing and removal. A new unit starts in manual mode on slot 1. Each unit can select its own remaining cargo slot.

**Choose a service slot.** Each fitting saves a zero-based `ServiceSlot`. Omission selects slot 1 in the interface. Refuse a capacity reduction that cuts off a selected slot. With `Automatic` on, try sockets in order every ten ticks. Stop at one successful service. Check the original against the output filter and the replacement against the input filter. Guarded slots, stacks and disabled flow block automatic service.

**Exchange one item.** For a hotbar or pocket click, verify the source, original shell and live access again before replacing the pack. A changed source slot can require recovery. Return only the original item on failure or its paid replacement on success. In the interrupted bucket test only one bucket was recovered.

**Placed connections.** Use `FluidLookup` for the Reservoir and `EnergyLookup` for the Energy Cell. Check the live placement, mounting UUID, flow, face and permissions on every transfer. Simulate first and re-resolve after changes. A tank shares one identity across faces. Each cell transfer is capped at 1,024 E or 4,096 E for Advanced.

**Keep level changes separate.** In `PlacedPack`, `updateLevels` lets a liquid or energy transfer refresh the open menu without changing `cargoRevision()`. A real external slot change invalidates the old click. `PackGauges` draws ten marks per active unit. At zero none light. For a positive balance, round ten times the fill fraction down with a minimum of one. Ten requires full capacity. Pocket badges carry no fitting metadata and cannot be picked up.

**Invalidate the mounting.** Changing a unit’s face, flow or pause state assigns a new mounting UUID. Restoring the previous setting cannot revive an old connection. In the placed pack trial changing the Reservoir side retired the tap while the cell cable still showed 512 E. Lifting removed both badges and retired both ports.

**Charging contract.** The development API adds `Rechargeable.find` for a single item. An input-enabled pack cell can expose a chargeable item without opening the cargo. When servicing a tool inside a pack, re-read the returned item and require unchanged capacity and an exact increase before debiting the cell. Allow charge bands to change item IDs. In the trial `Circuitry_Electric_Drill` became `Circuitry_Electric_Drill_Low`.

**Register a charger.** Call `Rechargeable.register` at setup and undo it on shutdown. Return `null` for unsupported stacks. The independent provider recognises `Trial_Lens` only with a valid `TrialCharge`. Give the writer the new total. Update a single copy and preserve its serial and other metadata. A filter or claim can still reject it.

**Check the returned stack.** In `UnitChecks`, exceptions in either lookup or the writer, a missing or extra item, a changed capacity and a short credit all left the tool and its 900 E cell untouched. In `PartnerChargeTests` switching from input only to two-way flow retired both old taps. The new connections shared one balance. The pack retained 512 + 27,100 − 8,900 − 12,037 = 6,675 E.

### Camp and creature records

**Bind the mat.** B08 uses `StowageCamp` and `StowageCampSleep` on the deployed Bedroll. Match the placed pack and `StowageWilds` receipt by world, position and serial. Check both cells, occupancy, exit space and live permissions. Leave sleep and dismount to the server.

**Keep one creature.** B09 stores a single-use receipt on the fitting, bound to the pack, keeper and capture world. The server unloads the original entity and archives its serialisable components under its UUID. Reject unknown data or a failed round trip. Release moves the same UUID and leash point, then retires the receipt. A copied shell cannot release twice.

**Compare saved effects.** `WildsArchive.sameEntity` accepts a different order for `EffectController.ActiveEntityEffects` when the native codec reorders entries with unique `EntityEffectId` values. The cave spider kept its web and poison immunities. Require every effect and its values, all other fields and the order of unrelated arrays to match.

**Test occupied packs.** Run `./gradlew selfTest -PkineticTest=stowageCarriers` with matching Hytale 0.8.3 files. `StowageCarriers` tried a `Trial_Bag` with a distinct `TrialStrap` in each creature’s chest slot. Capture failed without changing the animal, bag or strap. The tester then removed the bag. All 14 roles then survived placement and restart in separate packs. Release restored each UUID once. Replaying a receipt failed. A maximum-size grizzly failed the size check.

**Repeat the terrain survey.** Run `./gradlew selfTest -PkineticTest=stowageSurvey` for a fresh world or add `-PstowageSeed=1798597021323`. Record the logged spawn and column coordinates. `StowageSurvey` fixes the 32 × 32 area around spawn before looking at any loot, scans heights 0–319 and uses the native block spawners. It never places chests or inserts supplies.

**Compare both boots.** Seed `1798597021323` yielded ten Field Packs in 328 eligible stashes among 360 containers. Seed `1798597129259` yielded twelve in 295 among 349. The second boot compared every slot, item type, quantity and pack UUID. Each pack contained three Plant Fibre. Automatic NPC spawning was off. Use a separate population test for scouts.

**Recover a live identity.** If capture fails after unloading, attempt to restore the original holder. After an interrupted release check for the same live UUID and role. Require the recovery permission, local use access, a target within five blocks and the second confirmation before retiring a matching receipt. Preserve an uncertain claim with its complete save for recovery.

**Back up carriers.** Stop the server and save the Stowage plugin data, including `Carriers/*.bson`, `Channels.bson`, its version 2 receipt and any session marker, with all world and player saves. Each animal has a versioned record. Keep retirement records. Atomic replacement of one file cannot commit the archive, entity and inventory together. If a record is missing, incompatible, malformed or interrupted, preserve the pack and reconcile the matching saves. Never delete or duplicate a record to unlock a receipt.

**Preserve personal plans.** B10 uses `StowagePlans` on the player. Each of four templates stores a label, nine target samples with quantities and a protection mask. Resolve the available slots after all reservations before applying. Count child packs in the carry limit. Check `stowage.wilds.recover` and local permissions again on recovery.

### Storage walls and endpoints

**Resolve an entrance.** `Wall.open` resolves a bound endpoint to one loaded controller. Verify both placement UUIDs and the reciprocal link. Store Access uses the controller UUID for `StowageHome`. Store Input, Store Output and Store IO are automation entrances. Neither a Store Connector nor a Wall Link exposes stock. Never extend discovery through an entrance.

**Follow the route.** `Routes` caches physical paths. Recheck the endpoint, controller, intervening faces and members on every operation. Direct marks take precedence over incidental neighbours. Reject stale placements and overlapping feedback. The permission `stowage.network.recover` gates Prune missing links and Clear orphan. Recovery requires loaded positions and cannot clear a live binding.

**Check a single path.** At 6ce1b3863, `Routes.present` checks the cached path to an unpaired, unshared controller member. It still verifies block identities, claims, connector gaps and face restrictions. Resolve a fresh view if a check fails.

**Rescan a region.** On the second press, `NetworkPage` scans the bounded area again. Compare the controller and the ordered targets with the preview. Checking only the original drawers misses a placement in an empty space. A different selection or a newly denied drawer cancels the whole edit.

**Repeat the route test.** Run `./gradlew selfTest -PkineticTest=stowageRoutes` with JDK 25 and matching Hytale 0.8.3 files. Both boots passed strict checks using only the API and Stowage gameplay JARs from the seven-mod .4 preview. Lattice has separate trials. In the detached test, 64 pending Restock previews used separate inventory slots. One took 15 ore. Retries moved nothing.

**Count overlapping stores.** [RouteBoundaries](https://github.com/404Developer/infinite-mods/blob/17378d99fee5a708940518b7f24b81d18bd326aa/tools/selftest/src/main/java/com/hytaleinfinite/selftest/RouteBoundaries.java) used two headless Adventure sessions. Each controller saw 240 barrels. Merge `StockView` members by UUID to count the 224 shared barrels once across 256 unique stores. A transfer back into the same tray through the other controller must fail.

**Contest a region.** Two players previewed links from different controllers to the same 64 drawers. Denying one drawer cancelled the whole edit. After a fresh preview, one controller linked all 64 and the competing confirmation linked none.

**Query the next input.** Each `stockInputs(sample)` view retains its direction and exact variant. An input for ore tagged `Origin=Ridge` refused plain ore. The first lock on a divided drawer took one of 25 bars, then refused the remaining 24 despite a free front. The second lock took all 24. Query `stockInputs(sample)` again when a priority fills. The second lock now ranks first.

**Recheck access and loaded sections.** On a 92-store bridge, denying machines left the player’s preview valid. Denying the player at the Wall Link cancelled it. Restoring access did not revive it. Unloading the middle section left both ends loaded. One side saw one ore, the other 84. Reads left the gap unloaded. After reload both sides saw 92 again. Fresh routes worked and old ports and previews stayed invalid.

**Test competing withdrawals.** Of 12 competing Restock requests through Store Access and the other controller, one took four of five tagged ore. Repeated confirmations and a nested callback moved nothing. Clearing the winner’s target and confirming Stow returned all four once.

**Retry a player transfer.** A headless player chose **Both** with an Iron Pack. After another withdrawal reserved one plain ore, confirming **5 in** and **4 out** showed **Things changed** and moved nothing. Once the ore was back, confirming a fresh preview stored five bars and collected four plain ore. Repeating it changed nothing. On reconnect after restart the pack held two bars, four plain ore and the original three tagged ore.

**Route liquids.** `FluidLookup.findAll` on the controller or a linked entrance exposes permitted cistern columns and Fluid Drawer cells through `FluidStore.gated`. Preserve the direction and access checks of each view. Count the same fluid identity once across entrances. Resolve the current liquid body and deduplicate it across physical sections. Placed pack tanks keep their own connections.

**Permissions and modes.** Automation supplies a null actor. A registered `MachinePermissions` check applies to the requested face, or every face for a whole-block query. Cabinet automation combines restrictions on the controller, the connected store and any partner connection. A null side combines the restrictions on all sides. Manual access still checks permissions and ignores automation modes.

**Stock readings.** On the world thread, `com.hytaleinfinite.stowage.StockView.read(world, pos, face, actor)` takes a packed block position and returns a read-only snapshot of output-enabled Cabinet members or `null`. It excludes placed packs and fluids. Each member reports its ID, revision, slots and balances by exact item variant. A balance carries a one-item example and a `long` quantity. Combine views in the same world by member ID. Re-read before use. Snapshots confer no transfer or reservation rights.

**Respect hidden variants.** Return each accessible variant once. Apply the output filter to the read-only list and to Return Tag shortage checks. A Drawer Signal measures the chosen front. The controller measures the whole permitted route.

**Overlapping routes.** Compare `storageKey` by equality. Two different member sets can share a drawer. With a single member, the controller’s `storageBase` points to that member. With several it stays at the controller. Parcel handlers use the channel UUID for shared trays and packs, the first tray for ordinary pairs and the root for larger groups.

**Live stock sources.** The development API adds `ItemPort.stockSources()`. Use matching development builds of Infinite API, Kinetic and Circuitry. The default returns the port itself. A Stowage controller or joined chest returns one live withdrawal view per backing store that allows output. Preserve the original face, permissions, filters and lifetime checks on every view, including through a pass-through filter.

Count only the returned views. Use `storageKey` to count each backing store once. Two endpoints can have different `storageBase` positions and still share one balance. Omit the parent total. Withdraw through the selected view and query again for the next operation.

**Counted transfers in development.** Use matching development builds. Call `visitStock` on each distinct output view and sum repeated entries per exact variant as `long`. Use `stockInputs(sample)` to find ordered destinations, including empty ones. Only exceed a native stack when the selected view opts in with `bulkStock()`. Pass a one-item sample and a positive `int` count up to 2,147,483,647 to `insertStock` or `extractStock`. Simulate first, recheck the route and use the amount actually returned.

**Count extended stacks.** U09 uses the prefix `Stowage_Stack_`. Only packs accept `1_5`. Only stores accept `3` and `32`. Both accept `2`, `4`, `8`, `16`, `Extreme`, `Divide_8`, `Divide_16` and `Divide_32`. Only stackable items eligible for automation change limit. `StackSpace` tracks the reserve for each exact variant in `Scaled`. Check the fitted scale and capacity on every edit. The grid already includes the reserve.

**Respect port direction.** Read and extract through `stockSources()`. Supply through `stockInputs(sample)`. A wall input view cannot extract and an output view cannot insert. Recheck face, identity, permissions and filters. A placed pack lists only unprotected automatic supplies allowed by its Output Filter. Its Input Filter controls insertion. Ordinary transfers stay within a native stack.

### Watch a catalogue

**Observe one face.** At 87aece213 the development API added `ItemPort.stockStamp()` as an optional hint for background catalogues. Call it on the owning world thread. It covers both items and fluids visible through the current face. A null result means poll as usual. Compare each `ItemPort.StockStamp` by equality with the previous value for that endpoint. A change calls for a fresh read.

**Implement a stamp.** Use an immutable opaque `token()` without live inventories or worlds. A preview leaves it unchanged. A committed edit to a member, a replacement or a membership change must invalidate the old view. If a policy or route can change independently, set `dynamic()` to true. Active observers refresh at their normal interval even if this stamp compares equal. Idle observers can skip enumerating the wall.

**Recheck every request.** A stamp neither reserves stock nor grants access. Resolve the face again and check permissions, filters and power before each transfer. Stowage uses dynamic stamps for independent permissions, shared channels and liquid routes. Use `stockSources()` for a fresh count.

**Observe an unloaded route.** After the far chunk unloaded, `StockView` retained two members and `unavailable()` flagged missing links. Repeated reads left the chunk unloaded. The controller’s `stockStamp()` changed on unload and on return. Both old input and output handles stayed invalid after reload. Resolve fresh handles and read the new view before committing.

### Compaction recipes

**Compaction.** Register two or three plain, safe, stackable forms in increasing order. Each step takes an integer ratio from 2 to 64. Keep IDs namespaced and forms unique across chains. For example, retain this registration and call `registration.close()` on unload.

```java
var registration = Compaction.register(new Compaction.Recipe(
    "example:metal", List.of("Example_Bar", "Example_Bundle", "Example_Crate"), List.of(9, 9)));
```

In a Compacting Drawer, a changed or missing chain leaves the base units recoverable. A [Compression group](#linked-compression-slots) needs the original recipe restored. A press with 82 bars can display nine bundles or one crate. Count 82 once through the controller and direct port. A drawer utility can move the selected form. The representative stack is already included in the balance.

**Return Tag on another mod’s inventory.** [Secondary previews one stack](Stowage.md#one-stack-at-another-inventory) at the hit face. The block and `storageBase` must both resolve to that position. A provider without a block entity needs a storage key that distinguishes successive placements. Deposit requires a simulated matching output as well as free input space. Restock reads `outputsOnly()`. The screen rechecks the exact offer, face permissions, rotation, identity, pack and tag before transfer. A preview reserves nothing.

**Portable storage.** Packs and Travel Trunks include the `PortableStorage` tag under `Infinite`. Use this item tag for a bag with a custom save format. The development version of `Containers.holdsItems(stack)` recognises tagged bags even when empty and checks `StowageStore` metadata on packed item stores. The tag grants no access to the contents. Released API 0.9.0 checks native container capacity only.

### Shared stock and backups

**Keep the identities separate.** A Link Key or Linking Tool stores a copied code in `StowageChannel`. A linked pack’s `StowageSeat` identifies both the channel and its own seat. Verify the matching model, seat and pack UUID. The primary is the first seat. A copied code grants no ownership or claim access.

**Resolve a shared view.** Resolve the current shared tray behind the authorised endpoint. Its balance has one UUID across the group. A linked pack exposes `ChannelPackPort` only while placed and permitted. Both pack views share a parcel identity. Never unpack its shell as another ordinary cargo inventory.

**Commit once.** `Channels.commit` accepts one current change per shared balance. Refuse duplicate IDs, self-transfers, stale or interrupted views and revision-only edits. A rejected inventory payment can roll back the saved update. Keep stock unavailable if the ledger is unreadable or a view retired.

**Verify before mutation.** [ChannelFiles](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/src/main/java/com/hytaleinfinite/stowage/ChannelFiles.java) stages new files and rollback copies beside their targets. Recheck the actual bytes of all three files before replacing any of them, even if timestamps and lengths match. Install changed files in marker, ledger, receipt order with individual atomic replacements. Recheck before calling the payer once and again after success, then publish.

**Handle a failed payment.** On refusal, verify the files and undo the changes in reverse order. Recheck the original bytes. A payment callback that throws may already have delivered the item. An uncertain result or failed rollback locks the bank for recovery. Do not retry automatically. Recover the matching save before allowing another debit. If payment succeeded and the final check failed, honour the payment and suspend further transfers.

**Retire a route.** A removed pack’s retained `ChannelPackPort` advertises no `stockSources()` or `stockInputs` and cannot move items. Reopening the bank expires old handles. Resolve the live placement again and repeat access checks before paying. A competing withdrawal invalidates the older quote.

**Back up shared data.** Stop the server. Save `Channels.bson`, the whole Stowage folder, all other plug-in data, every world and all player data together. Keep matching mods and configuration. Use a single process, no live file sync and a filesystem with same-directory atomic replacement. A synchronous ledger rewrite can stall a busy world. It cannot commit player and world saves together.

**Upgrade on success.** A version 1 bank stays byte-for-byte unchanged on reads, rejected payments and no-ops. Its first successful change writes version 2. `Channels.bson.receipt` is then mandatory even after clean shutdown. It records checksums of the ledger and the marker or its absence. It cannot rebuild inventory or detect a consistent older copy of the entire save.

**Record a channel write.** Before the first write to a channel in a session, `ChannelSession` saves its UUID in `Channels.bson.session`. The marker contains identifiers only. It can be absent after a clean stop if no earlier warnings remain. A failed ledger write stops payment. Editing membership invalidates an old preview even when stock is unchanged. A clean shutdown removes only the current session’s marks.

**Quarantine interrupted writes.** Keep previously listed IDs closed across clean restarts and upgrades. A damaged marker, missing or unreadable ledger or missing or mismatched version 2 receipt blocks the bank, including retained ports. **Needs backup recovery** prevents reset and **Clear retired**. Stop and preserve the entire interrupted save and temporary files. Never edit or delete a marker or receipt to regain access.

**Restore before trading.** In a separate instance restore complete directories from one clean backup. An overlay can retain the interrupted marker. Restoring only the ledger risks paying twice or losing stock. Check the primary, a second endpoint and player inventories against the backup time before reopening.

**Check the heap.** Both existing and proposed files must fit. The ledger limit is one sixteenth of the maximum JVM heap, capped at 2,147,483,639 bytes. The marker limit is one 128th, capped at 64 MiB. Check the destination heap before moving a large save. Never truncate files to fit.

**Check contention.** In isolated checks eight competing edits to seven items through 64 Echo views settled once. The checks covered a blocked disk write, a ledger reopened without a shutdown callback, a damaged marker and a restored backup. Operating system and hardware failures remain untested.

**Exercise the file checks.** `ChannelFaultChecks` covers short writes, failed replacements, interrupted rollback, duplicate marker IDs, oversize files and same-length substitutions with matching timestamps. In a version 1 fixture the first paid change moved the Echo and pack from 7 and 11 to 8 and 12. A separate interrupted Echo stayed closed while a different balance upgraded.

**Reproduce an interrupted save.** With JDK 25 and matching Hytale 0.8.3 files, run `.\gradlew.bat selfTest -PkineticTest=stowageRecovery` from a disposable checkout of `infinite-mods`. The [recovery test](https://github.com/404Developer/infinite-mods/blob/17378d99fee5a708940518b7f24b81d18bd326aa/mods/stowage/NETWORKS.md#reproduce-an-interrupted-save) stops its own child server after 256 rounds. Across six boots and two world threads, check Echo quarantine on two reopens, unrelated withdrawals and restoration from a fresh copy of the stopped backup. Keep the original save and `Channels.bson.session` intact.

**Run the separate fault trial.** Run `.\gradlew.bat selfTest -PkineticTest=stowageFileFaults` in the same checkout. The [four-boot test](https://github.com/404Developer/infinite-mods/blob/17378d99fee5a708940518b7f24b81d18bd326aa/mods/stowage/NETWORKS.md#test-a-damaged-shared-save) creates its own stopped backup and disposable copy. It accepts no player save. A missing marker, an older ledger of equal length and a truncated receipt each blocked cached and fresh routes in both worlds before payment. Both previews and transfers failed. Stowage left the affected files untouched.

**Check the refusal logs.** Under `build/selftest-server`, expect `Stowage channel files unavailable or changed. Transfers suspended.` three times in `stowageFileFaultsProbe.log`. A cold start without the receipt logs `Cannot load Stowage channels. Preserving the original file.` once in `stowageFileFaultsBlocked.log`.

**Verify N05 and F05.** After repair, the pack, controller and remote Echo each paid one bar. Including the earlier pack withdrawal, four bars moved. The Echo, chest and pack held 9, 11 and 10 on reload. Both suites independently checked each available receipt against the ledger and session marker or its absence. Both passed strict Hytale 0.8.3 checks with the API and Stowage JARs from the seven-mod .4 preview. Recovery from partial backups remains unverified.

### Disposal and compaction

**Keep disposal local.** U04 stores `Manual`, `Collector`, `Whole` and `Armed` in the `Bin` record on `StowageFitting`. A pending review belongs to the open page, socket and exact fitting data. A changed filter or source invalidates it. Mounting a fitting clears its armed state. A paused rule has no effect.

**Revalidate samples.** A custom stack needs an identical sample even under a wider comparison. Without it only an ordinary deposit is allowed. Exclude all 15 drawer capacity and utility fittings from automatic collection, Refill and Return Tag requests. Ignore older targets for those parts and disarm a saved Disposal rule that names one.

**Count actual storage.** `Disposal.admit` handles a direct deposit or a local collector. Its receipt separates discarded and stored amounts. Never advertise deletion as free capacity on an `ItemPort`. Bulk commands, Return Tags and network transfers use ordinary storage. Test both simulation and commit with a full destination.

**Keep compacted stacks distinct.** U05 stores `Hand`, `Automatic` and `Felt` in `Press`. `Compactor.after` processes the incoming ingredient chain after a successful insert. `Compact now` checks eligible tray contents. Each step tries payment and output on a copy. If the output cannot fit, that step leaves its inputs intact. Re-read the actual stacks after commit.

**Register a chain.** The Compactor uses reversible steps of four from `Compaction.register`. The advanced fitting also accepts steps of nine. `Stowage:Fibre` pairs Plant Fibre with Fibre Bales. Four bales to Pressed Felt is a separate one-way option outside the registered chain. Preserve custom variants, protected slots, reservations, sort exclusions and remembered samples.

**Packing-list Restock.** For a packing-list return, `Pack.restock` checks input and skips protected slots, compaction and disposal. The nine-bar trial left nine loose bars on repeat. Test other combinations separately.

### Linked Compression slots

**Save linked slots.** U06 uses `Stowage_Compression` to link two or three consecutive physical slots in a single tray. The cabinet’s `Compression` records store `First`, `Recipe`, `Forms`, `Ratios` and `Balance`. Keep each recipe ID unique per tray and the groups disjoint. Linking converts the contents to base units and clears the physical stacks and reserves. Preserve the groups when sorting, resizing or packing.

**Check the price.** For each form, multiply the ratios from the base up to that form. Sum each price times its slot limit using `long`, then cap the group at 2,147,483,647 base units. Accept only plain forms. Keep variants with extra data separate. If a registered chain disappears or its ID, ordered forms or ratios change, freeze the saved balance. Restore the exact original chain before using it. An isolated check changed a ratio from four to two. Withdrawals stopped until the provider restored the original ratio. One withdrawal then spent four of nine units.

**Expose one balance.** Use `stockInputs(sample)` for any eligible form. `insertStock` returns the number of those items accepted. Eight Copper Bundles add 72 bars. Use `stockSources()`, `visitStock` and `extractStock` for the base form only. The other slots show alternative withdrawals for the player. Simulate first and charge only the amount returned. Never add the displayed forms together.

**Test a partner chain.** In the Trial fixture four `Trial_Pearl` make a bundle. A controller and direct port report 340 base pearls once. Manual withdrawal of 17 bundles spends 68 pearls. Extracting 270 by controller leaves two. Inserting 33 bundles adds 132, so both routes must reopen with 134. The [timed Hopper example](Stowage.md#test-an-add-on-against-stowage) uses a separate barrel.

### Transfer fittings

**Time a transfer.** `Pipeline` stores the fitting’s face directions, interval, batch and advanced samples. `MachineFeed` checks the world tick, local port mode and permissions at both ends. A Hopper tries one push before one pull. A Pump makes one successful transfer per pulse through a store or a placed pack’s Reservoir.

**Avoid item loops.** Compare every source `storageKey` from `stockSources()` against the eligible `stockInputs(sample)`. Refuse overlap. Simulate the receiver, then recheck the source and transfer the exact variant. Return rejected items to the source. If it refuses the remainder, the items drop there.

**Avoid fluid loops.** Resolve `FluidLookup.findAll` at the connected faces. Reject the same fluid identity or storage key. Simulate extraction and insertion before committing the smaller amount. Offer any shortfall back to the source. A third-party refusal to take it back still needs testing.

### Personal services and Field Reels

**Check the local service.** B07, U03 and U10 use `ServiceHost` for the current physical tray or outer pack. Recheck access, host revision, fitting identity, filters and eligible slots. `ServicePanel` rebuilds the `ServiceJob` quote on confirmation. A changed quote needs review. Anvil and Smithy trades require a selected slot. Resolve the actual repair kit or donor and check the live recipe bill before committing.

**Keep consent personal.** `StowageServices` stores a player’s `Food`, `Drink` and `Experience` bindings. Each identifies the host, fitting and mode. Experience also records the target level and provider name. Check the player, Adventure mode, active pack or placement range, claim and current filters on each attempt. A selected preview slot does not restrict automatic use. Harmful food requires `stowage.services.harmful` and manual confirmation. Keep the dose and native potion cooldowns together.

**Register one serving.** Use `com.hytaleinfinite.api.entity.ServiceDose` for a plain consumable. Construct `ServiceDose(item, kind, effect, empty)` with one of `FOOD`, `HEALTH` or `STAMINA` and a named native effect that increases the relevant stat for at most 0.2 seconds. Use `null` for no return or name one empty vessel. Reserve space for the return before consuming. Damage, debuffs, lasting modifiers and scripted or random doses are ineligible.

**Retire a serving.** In the Trial fixture, `new ServiceDose("Trial_Tonic", ServiceDose.Kind.HEALTH, "Trial_Restore", "Trial_Cup")` supplies the dose. Inside `registrations.record(...)` call `Registrations.undo(ServiceDose.register(dose))`. Close registrations at shutdown. Missing or conflicting declarations cannot authorise a serving. Automatic use needs an explicit Item type or Exact stack allowance. Recheck consent after disconnect and reload. Repeated screen closes must never reinstate a stopped service.

**Register experience.** On the development Infinite API, implement `com.hytaleinfinite.api.entity.ExperienceProvider`. Keep a stable unique name and level curve. Save the `Runnable` returned by `ExperienceProvider.register` and run it on shutdown. `ExperienceProvider.current()` selects exactly one provider. With zero or several, suspend exchange. A negative `points` result means no usable account. Validate `level` and `threshold` for the target.

**Quote and exchange.** Use `inspect` to check the exact vessel. Return a replacement from `fill` or a repair quote from `mend` without changing the input. Decline unsupported items. In `exchange`, compare the expected balance and reserve the replacement on the player’s world thread. Call the inventory commit once, synchronously. On false or exception, restore the old balance and leave inventory unchanged. Rootstock’s `PersonalExperience` rejects recursive exchange. Mending must preserve maximum durability.

**Price liquid XP.** Optionally return an `ExperienceProvider.Liquid` from `liquid()` with the exact `name()` and a price of 1–1,000 mB per point. `Liquid.id()` gives `InfiniteXP:<provider>:<rate>`. A changed rate leaves the old liquid at its old price. Keep this fluid out of free sources. Each [tank operation](Stowage.md#store-and-draw-liquid-xp) moves whole points up to 1,000 mB.

**Identify the tank.** Implement `FluidPort.balance(actor)` with a `Balance(identity, liquid, amount, capacity)`. Use a physical identity that survives a clean restart and changes on replacement or a change in column membership. Give each placed copy a fresh identity, including blocks cloned from a template. A position alone is insufficient. Bind automatic consent to that identity, provider, rate, host, fitting and target.

**Settle a quote.** On the world thread recheck the player’s balance, level, provider and target. In `exchange(actor, expected, id, after)` check the entire tank quote and both face permissions for the player and automation. Set the **absolute** volume in mB. Decline stale or partial payments without mutation. The default methods refuse payment. This contract has no shared crash journal across player, world and plug-in files.

**Register a Field Reel.** For U08, use the optional Stowage class `com.hytaleinfinite.stowage.ReelMedia`. Call `ReelMedia.register(itemId, recording)` with a `ReelMedia.Recording` containing a non-blank title of up to 42 characters without control characters, 1–1,024 ordered installed sound event IDs and an interval of 100–1,000 ms. Item and event IDs accept 1–140 letters or digits from the ASCII set, underscores, colons and hyphens. Duplicate registrations fail.

**End a session safely.** Use short effects you have permission to distribute. Stowage sends one sound event at a time to the listener. Each built-in reel uses eight events spaced 550 ms apart. Never resolve a URL or path from item data. Keep the returned registration and call `close()` on plug-in unload. A loaded item can still be ejected after its recording is unregistered. Migrate saved items before removing the item definition.

**Withdraw a recording.** Close the old registration before replacing it. Closing a retired handle again must leave its successor intact. The tagged partner reel stopped playing on replacement. Only **Play** started the new sequence. The bystander received no sound events. Both the original stamped item and its spare remained recoverable. Check timing and volume on a graphical client.

### Processing and supply

**Keep local orders.** U07 stores the saved recipe, pins, chosen fuel and paid heat on the fitting. A running `WorkOrder` also identifies the owner and original host. Resolve the local tray and exact socket. Recheck the recipe, bill, access and cargo at each step. Read `Processing.elapsed(world, pos, socket)` for loaded local progress in milliseconds. A missing or stopped order returns −1.

**Offer a compatible recipe.** Allow up to nine ingredients and six deterministic products with the primary product first. The display has ten return slots. Exclude explicit fuel ingredients, special heat flags, required augments, input metadata, unsafe stock and oversized products. Check knowledge and Memories. Use positive fire times and a maximum of ten minutes per batch. The Smoker uses Campfire recipes. The Blast Furnace requires one `Ore_` ingredient and an `Ingredient_Bar_` result.

**Commit once.** A quote leaves the costs available to other users and ports. Skip protected, reserved, excluded and compressed slots. Recheck filters and fit all inputs, fuel, products and returns in one local transaction. Save the fitting, remaining heat, fuel return progress and cargo together. Unloaded time earns no work.

**Handle crafting events.** Manual completion fires cancellable `CraftRecipeEvent.Pre` before payment and one `CraftRecipeEvent.Post` on success. Repeat requires an unrestricted recipe and emits no player events. The tested data and Rootstock provider offer no crafting XP award. The Experience Pump remains separate.

**Check partner rewards.** The Trial fixture cancels a Lens craft in `Pre` when a Stopper occupies the last hotbar slot. Without it, three plain pearls buy one Lens and the partner awards 211 points in `Post` once. A maker-marked pearl cannot pay. Register the reward with the partner and keep repeated automatic work out of this path.

**Guard private supply.** U11 checks game mode, live permissions and host access on the world thread. Check the host identity, revision and exact fitting on each action. Store one plain, stackable item in `SupplySeed` outside the tray. Recheck the grant before committing a seed edit or delivering copies. A packed store must keep that item.

**Revoke a live grant.** With the supply screen open, remove the player from a temporary permission group and withdraw the grant. Neither use of a seed nor a new seed edit may rely on the old grant. A denied claim overrides a current grant. After restart check that neither a direct nor a group permission has returned.

**Exclude virtual stock.** Never expose a seed or potential copies through item ports, controllers, Return Tags or catalogue totals. Deliver only the amount that fits the requesting player’s inventory, up to one native stack. Restore a seed once through the host input filter. A revoked grant also blocks seed return.

## Liquid ports

Resolve [cisterns and Fluid Drawers](Stowage.md#cisterns-and-fluid-drawers) directly on the world thread. With **All cells**, `FluidLookup.find` returns one channel. South, up, down or a null face starts at 1, east at 2, north at 3 and west at 4, wrapping for fewer channels. These are world faces. `FluidLookup.findAll` returns all permitted channels starting at that preference, then wraps in channel order.

- Compare `FluidLookup.identity` by reference. Count each live column once even if a pipe reaches several sections. Preserve independent drawer channels. Use the original ports for transfers. On the development branch, `FluidLookup.storageKey(port, adjacentBase)` identifies the physical bank behind wrappers.
- Check the exact fluid ID and simulate the amount in mB. A locked empty reservoir reports no stock and can still refuse an incompatible liquid. Re-query after joins, splits or permission changes. A denied section can close the whole view.
- The Probe shows levels. `SignalReadings` supplies item or fluid fullness. Fluid readings combine accessible volume and capacity. A lifted section carries only its own cells in `StowageLiquid` metadata.

### Sealed liquid stores

See [packing and deploying a column](Stowage.md#move-a-column-intact).

**Read a sealed case.** Call `ColumnCase.read(item)` on a single `Stowage_Column_Case`. A valid version 1 `StowageColumn` stores `Turns` and `Sections` in order. Reject missing or extra data, repeated identities, outstanding links, mismatched tiers and incompatible liquids. A Fluid Drawer occupies the case alone. A failed read returns null.

**Count in 64 bits.** Check `size()` and sum `volume(section)` using a long. A four-cell Max drawer held 2,147,483,647 mB per cell, totalling 8,589,934,588 mB. Section count is limited to 512 and the server metadata limit still applies. The case has no BlockType. Secondary invokes `StowageDeployColumn`.

**Recheck the move.** Validate reach, all loaded sections and adjoining ends, revisions, identities, permissions and native vetoes. Check again after payment. A withdrawal followed by an identical deposit still expires the quote. Restore on failure or return sealed sections for displaced cells. Deployment creates fresh identities. Retire old handles. Crash recovery during an edit remains untested.

**Combine face restrictions.** Apply each section’s restrictions to the column on the selected world face. A null face takes the intersection across all six faces. Never widen permissions through a controller, entrance or drawer utility. Recheck connected placements and permissions on every call.

**Select cells by face.** `FaceCells` stores three bits per world face. Zero permits every cell in normal face order. A non-zero value selects one cell, numbered from 1. `FluidLookup.findAll` then offers at most that cell. A null face must satisfy every restriction. Different non-zero selections on two faces give no unsided port. A controller uses the actual contact face.

**Retire previous connections.** `PausedPorts` closes machine access across the bank. Changing pause requires both ends loaded and edit permission for every member. Retain each section’s valves, selectors, type locks and fitting settings through packing and deployment. A valve or cell edit retires connections on the changed face and all unsided views. In the inventory check a West edit closed the unsided view while the existing East port still took 47 mB of lava. Re-resolve across the bank after a pause or fitting edit. Resuming cannot revive an older port.

**Share one stroke.** On a normal Circuitry pipe, share 500 mB across the source cells on one pull face. Advance the first source after a successful move. In each receiver try compatible occupied cells before empty ones. Recheck both contacts for a null machine actor on each pipe or gravity transfer. Never treat a running motor as permission to drain its buffer.

**Wait for the first signal.** When a signal driver is present the Circuitry pump waits for its first published level before spending energy. A level of zero before publication gives no permission to run. A saved stop must survive reload even if the motor ticks before Signals.

**Check a split column.** `FlowBoundary` unloaded the upper section of a working Cobalt pair with its pipe and receiver. The lower 64,000 mB stayed accessible. Reloading resumed the pull. Source and receiver accounted for 94,133 mB. Handles saved before either the split or the join stayed invalid.

**Read the actual contact.** With `SignalReadings.Kind.FLUID`, a Drawer Signal on a half-full two-cell bank switched the output between 15 and 0. Conflicting East and West selectors blocked an unsided reading. Through the North face, the controller still reported 16,000 of 32,000 mB and level 8.

## Glyph inventory extension

See the [stock alarm and variant listing](Stowage.md#set-a-stock-alarm-with-glyph) for complete Lua examples.

**Preserve inventory addresses.** On the development Glyph build call `Peripherals.registerInventory(lookup)` to extend a generic inventory. Explicit devices take priority. The primary type stays `inventory` and the address remains `inventory_…`. The extra type is `stowage`. Keep route enumeration out of discovery and close the returned registration on unload.

**Respect operator restrictions.** Disabling either `inventory#list` or `inventory#getItemDetail` also withholds the inventory extension. The `stowageGlyphRestricted` run set `-Dinfinite.glyph.disabledGenericMethods=inventory#list` for both boots. Ordinary size and permitted detail remained available. Lua had no `list`, `getStockPage`, `getStockCount` or `stowage` type.

**Check relay policy separately.** In the development Signals build, `SignalSettings.blockedCommands()` includes `glyph protect`, `glyph unprotect` and `glyph track` among the server-only exclusions. The Signals Command Relay rejects those commands. Other commands still require permission. The `signalsRails` checks cover this rule. In a separate test with Lattice a relay also refused `lattice grids export`, `lattice channelmode x2` and `lattice logging`.

**Keep operator commands out of relays.** On combined build `66bf52adf`, reserve the Lattice channel mode setters, server tools, grid reports, inspection and logging for operators. Keep the normal permission checks for `lattice channelmode` with no argument, `lattice theme`, `lattice open` and `lattice palette`. The palette still requires Creative. Other Glyph commands also keep their own checks. Check the [combined relay rules](https://github.com/404Developer/infinite-mods/blob/66bf52adf3465616f21d29a893b7e1fc82280b85/mods/signals/src/main/java/com/hytaleinfinite/signals/SignalSettings.java) before testing.

**Page visible stock.** `getStockPage(page, size)` defaults to page 1 with 16 rows. Use positive integers with a size of 1–32. A page past the end is empty. The result has `page`, `variants` across all pages, `hasMore` and `rows`. Each row has `name`, `count` and `nbt`. Sort by item ID then variant. Rows may move between calls.

**Count variants.** `getStockCount(name)` combines variants. Pass the unchanged `row.nbt` to `getStockCount(name, nbt)` to select one. `Peripherals.itemVariant(stack)` returns the same opaque token. An empty string selects a plain item. Read fresh `StockView` members and count each accessible backing store once. Omit samples, private supply seeds and extra forms of a Compression balance.

**Transfer through the normal port.** The catalogue is read-only. `size()`, `list()` and `getItemDetail(1)` expose the ordinary one-slot view. Use `pushItems(target, 1, amount)` and `pullItems(source, 1, amount)` for actual transfers. Recheck faces, filters, permissions and overlap, even with a retained wrapper. Settle the returned amount. Read `tanks()` separately on a compatible fluid port.

**Reproduce a companion trial.** With matching 0.8.3 assets use `./gradlew selfTest -PkineticTest=stowageGlyph`. For a restricted run use `stowageGlyphRestricted`. The other single-companion selections are `stowageKinetic`, `stowageCircuitry`, `stowageSignals` and `stowageRootstock`. Keep the same JARs for the second boot and compare the manifest.

## Add-on providers and migration

See [FrontTests](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/FrontTests.java), [StowageCarriers](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/StowageCarriers.java) and [StowageSurvey](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/StowageSurvey.java) for the dedicated server checks.

Read the [personal pack controls](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PERSONAL.md) and [shared save rules](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/NETWORKS.md) for the current workshop. See the [column and container tests](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/COLUMNS.md) and [drawer controls](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/WORKSHOP.md) for the liquid cases.

The [API standard](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/docs/standard.md) covers optional doses and tank payments. The [integration examples](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/INTEROP.md) use a separately compiled plug-in. Compare the [family run](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PARTNERS.md) and [optional Lattice trial](https://github.com/404Developer/infinite-mods/blob/b61ab14de79bde1c2ec74e7fade1faec1c3ebfe1/docs/stowage/network-trials.md) on their own builds. The [compatibility table](Stowage.md#compatibility) lists each tested pairing.

**Connect an independent machine.** The [Trial Bench](Stowage.md#test-an-add-on-against-stowage) compiles against Infinite API alone. On setup it uses `ItemLookup.registerComponent`, `FluidLookup.registerComponent` and `EnergyLookup.registerProvider`. Keep registrations in `Registrations` and close them on shutdown. Recheck the live component and face on the world thread after a rotation, replacement or permission change.

**Keep the socket local.** Map the world face to the current local side. A closed face may return no port. `FluidPorts.localFluidFaces()` lets the bench use local sockets. Compare `FluidLookup.identity` from `find` and `findAll` before calling `FluidLookup.move`. Transfers between two views of the same tank moved zero. For energy use `EnergyLookup.payment` and settle the returned amount.

**Register a catalogue liquid.** A tank can hold an opaque ID. For a digital resource or sample canister, use a supported game asset or register a stable key and display name during setup. The test plug-in calls `com.hytaleinfinite.api.fluid.FluidContainers.register("Trial:Brine", "Brine")`. An unregistered liquid left all 1,250 mB at the bench. Test with the same player JARs when comparing providers.

**Respect external claims.** Use `MachinePermissions.register` for player and machine contacts. The sealed Trial Bench denied untrusted access to its four horizontal neighbours. A retained item, fluid or energy port still had to check access. The controller’s `stockStamp()` stayed dynamic. Read a fresh `StockView` for the caller.

**Keep a recipe viewer read-only.** The Trial inspector reads `MachineRecipes.automatic(BenchType.Crafting)`, selects primary outputs with the `Stowage_` prefix and lists distinct IDs. It found 172 Workbench outputs. Trial assets and the test driver stay out of both player previews.

**Audit the Kinetic guide.** At 31265ee1b, [StowageRecipeBook](https://github.com/404Developer/infinite-mods/blob/31265ee1bca674e858845234533699310fc4ecab/tools/selftest/src/main/java/com/hytaleinfinite/selftest/StowageRecipeBook.java) compared 172 shipped Workbench bills with the native registry and Kinetic’s recipe index. Three ingredient lines fit on a page. Rounding each bill up separately gives 196 guide views for 475 ingredient lines. One batch of each yields 175 output items including four Reinforced Tape. Exclude five upgraded packs, 36 dyed packs, two private supply fittings and the Column Case.

**Check ingredient choices.** Keep native resource alternatives when matching uses. The test supplied Lightwood Planks for `Wood_Planks`. It checked each Crafting Wall bill with a missing unit and a complete set. The Basin checks covered 164 Mixer jobs and eight Press jobs. A marked ingredient could not replace a plain one. Adding a plain replacement left the marked item intact.

**Recheck each order.** [StowageRecipeTests](https://github.com/404Developer/infinite-mods/blob/31265ee1bca674e858845234533699310fc4ecab/tools/selftest/src/main/java/com/hytaleinfinite/selftest/StowageRecipeTests.java) checked the recipe board, a Shopping List and a pair of Stock Link orders. A taped Drawer and a configured Deposit could not fund plain bills. Two readers each loaded one Advanced Deposit craft. Only one labelled parcel of ingredients survived restart. Two powered machines also ran at 128 RPM. The Mixer made four tape and the Press made one felt.

**Use the viewer’s language.** `TraySearch` normalises case and Unicode composition before matching. Resolve a translated item name, fall back to English and keep the ID searchable. The temporary fitting provider used Kinetic’s guide to test the French name `Guide pratique de l’atelier` in the pack and pause message. This registration exists only in the test. A stale sample click was rejected after its hotbar slot changed.

**Guard portable cargo.** Tag portable inventories with `Infinite` → `PortableStorage`. Use `Containers.holdsItems` on both sides, including swaps, mounts and collected machines. Never rely on another mod to block its own bag. Hidden private data has no universal marker. An unknown fallback can pass `isValid()`. Check the definition before reading quantities or attachments.

**Validate a Lattice payload.** At 39f9d5a7a, `Cargo.allowed` checks the outer metadata without opening nested stacks. A `LatticeCell` document needs empty `Items`, `Counts` and `Fluids` arrays. A `LatticeTray` needs an empty `Items` document. Reject malformed fields and any `LatticeSpace` or `LatticePocket` for new deposits, automatic intake and filter samples. A label, partition or charge alone can remain on an empty cartridge.

**Preserve old withdrawals.** `Cargo.withdrawalOnly` keeps previously saved cartridges readable. `Pack.write` matches each retained stack to a single original and rejects extra copies. Existing list targets and filter samples can still load. Isolated checks used item and fluid payloads, including 50 units of water in a chest. The original stack could leave once and could not be deposited again.

**Check both directions.** At 99d8e93fe the combined [Lattice cell](https://github.com/404Developer/infinite-mods/blob/99d8e93fe7eaf5ca6889c4ed458f58df8b17fadb/mods/lattice/src/main/java/com/hytaleinfinite/lattice/Cell.java) requires a positive native container capacity before checking the contents of a portable bag on new insertion. A private pack codec alone cannot establish an empty bag. Keep older contents withdrawable.

**Test an independent pocket.** The combined [LatticePartnerTests](https://github.com/404Developer/infinite-mods/blob/99d8e93fe7eaf5ca6889c4ed458f58df8b17fadb/tools/selftest/src/main/java/com/hytaleinfinite/selftest/LatticePartnerTests.java) rejected an empty and a loaded Field Pack, a Travel Trunk, Column Case, Trial Satchel and pocketed Harness. Ordinary gear passed. A loaded cell could enter neither a carried nor a placed pack. The cell retained 17 North pearls and the pack seven South pearls. An empty cell passed a placed pack preview and survived a carried pack save. Further providers and live multiplayer remain open.

**Bridge an untagged item.** In `com.hytaleinfinite.api.item.Containers`, use `registerPortable(item)` for a whole item ID or `registerPortable(item, metadataKey)` for a dual-purpose item. Use non-blank IDs and keys. Register in the bridge’s `Registrations` scope. For this conditional declaration `Containers.holdsItems` checks only for a top-level key. It never decodes the pocket or grants permission to open, mount or change it.

**Try both declarations.** Inside `registrations.record(...)` call `Containers.registerPortable("Trial_Satchel")` and `Containers.registerPortable("Trial_Harness", "TrialPocket")`. A Satchel always counts. A Harness counts even with an empty pocket if the key exists. Without the key or any other inventory marker it is ordinary equipment. Keep the bridge loaded while the items are in use.

```java
registrations.record(() -> {
    Containers.registerPortable("Trial_Satchel");
    Containers.registerPortable("Trial_Harness", "TrialPocket");
});
```

**Close the bridge.** Call `registrations.close()` at shutdown. Closing one of two overlapping registrations leaves the other active. Asset tags still apply. The full Armoury test checked the serial, wear, maker, name and nested plate charge of 4,096 distinct Harnesses through restart. The registered Satchel, pocketed Harness and tagged Bag stayed out.

**Invalidate cached choices.** Before reusing a cached `Containers.holdsItems` decision compare `Containers.portableRevision()` with the value from the same process when the decision was made. Adding or removing a bridge changes it. Changes to a portable rule, recipe or fitting registration also invalidate an earlier stock catalogue. Re-read the permitted variants.

**Identify an attached inventory.** The I09 changes at [9400c9f98](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/api/src/main/java/com/hytaleinfinite/api/item/Containers.java) add `Containers.hasAttachedInventory(stack)`. Check for positive native capacity, a `Container` document with a `Capacity` field or `Items` array, or an active bridge declaration. An untagged item can acquire a native pocket without any configured capacity. Inspect the outer document only. An unrelated text field named `Container` is insufficient.

**Choose the right check.** Use `Containers.holdsItems` for incoming carriers, including tagged or packed shells. Use `hasAttachedInventory` to detect a second inventory on a host that already carries the portable tag. Reject that combination before placing a shell, changing its tier, installing a fitting or using a Return Tag.

**Resolve the exact slot.** `Containers.isPortableSlot(container, slot)` follows the addressed slot through nested `CombinedItemContainer` views to an `ItemStackItemContainer`. Check the destination of a move and both destinations of a swap. An occupied pocket and an empty one both refuse a carrier. Ordinary cargo still fits, and a whole carrier may use the neighbouring ordinary section.

**Quote without writing.** [ContainerPort](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/api/src/main/java/com/hytaleinfinite/api/item/ContainerPort.java) skips pocket sections for carrier inserts in both simulation and payment. `canInsertAll` declines a multi-stack quote if any input contains a native pocket. A native item inventory cannot be cloned for the trial. A single offer can still use a safe section. Recheck the source after a receiver callback and before taking payment.

**Respect machine limits.** The integrated [Lattice change at a6238bbee](https://github.com/404Developer/infinite-mods/blob/a6238bbee928defee080c474f0e5f7653cc2d73a/mods/lattice/STOWAGE-TEST.md) also checks `Containers.Intake.roomFor` on the actual tray inside a combined view. Test a single-item machine socket directly and through the port. Expect one from a stack when empty and zero when occupied. A neighbouring pocket must still reject a portable store.

**Expire stale routes.** A late declaration can change the meaning of paid stock. Check `Containers.portableRevision()` on retained views. A changed revision invalidates a [Return Tag preview](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/mods/stowage/src/main/java/com/hytaleinfinite/stowage/ReturnTrip.java) even if the bridge closes again. Reopen the view and quote again. Keep the newly portable item out of stock enumeration, automated withdrawal, templates and machine inputs.

**Retain a paid original.** [Cargo.recoverable](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/mods/stowage/src/main/java/com/hytaleinfinite/stowage/Cargo.java) covers readable, otherwise eligible cargo that gained an attached inventory and older packed Kinetic carts. Preserve the original without cloning it. A saved [pack](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/mods/stowage/src/main/java/com/hytaleinfinite/stowage/Pack.java) cannot move the payment to a new shell or hide it in a child pack. A [packed store](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/mods/stowage/src/main/java/com/hytaleinfinite/stowage/Packed.java) must retain an untouched original in its existing slot. Permit manual removal of the whole stack once. Leave unresolved definitions untouched until restored.

**Test the adapter.** The [Trial dock](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/tools/interop/src/main/java/example/interop/PocketDock.java) and [PortablePartnerTests](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/tools/selftest/src/main/java/com/hytaleinfinite/selftest/PortablePartnerTests.java) exercise both slot types, a declaration between preview and payment and recovery of a pre-existing nested pack. Check the exact serial, wear and contents across restart. `Trial:Interop` is a test fixture. Run the real provider separately before claiming support.

**Register a fitting.** Load the optional integration only with Stowage installed. Provide the partner assets, translations and recipes. In `com.hytaleinfinite.stowage`, pass a `FittingProviders.Definition` to `FittingProviders.register`. Give it a unique namespaced ID and an unstackable, non-portable partner item. Duplicate IDs or items fail. Close each returned handle on shutdown or partial setup failure.

**Match saved definitions.** Choose `INPUT`, `OUTPUT`, `PICKUP` or `MAGNET`, the advanced flag and a non-empty subset of `PACK`, `CHEST`, `BARREL`, `TRUNK` and `LIMITED`. Socket and conflict rules still apply. The saved signature covers ID, item, role, grade and hosts. Remove fitted items before changing a live definition. Reusing its ID alone cannot reopen the store.

**Try a reversible recipe.** The driver registered `Trial:Input` for `Trial_Filter` on packs and barrels and `Trial:Bundle` for four pearls. For `Compaction.register`, give two or three distinct forms smallest first and a whole ratio of 2 to 64 per step. Overlapping chains are refused. In this drawer, repricing blocked bundle access but left the original 13 base units available. [Compression slots](Stowage.md#link-slots-with-compression) freeze a changed chain until it returns.

**Check a third form.** The separate `PartnerPearls` trial at 3d0541d00 uses `Trial:Bundle` with `Trial_Pearl`, `Trial_Bundle` and `Trial_Casket` at 4:1 then 3:1. Their unit values are 1, 4 and 12. Loose stacks hold 17 and caskets stack to seven. Three loose, five bundles and seven caskets buy 107 units. Each grid lists only the 107 canonical pearls once across both buses. A derived form cannot fund another withdrawal.

**Change the second ratio.** `LatticePartnerTests` removed the chain and then tried ratios of 4 and 4. The drawer still offered its paid base units. The Compression route refused settlement until the original definition returned. Requote after each competing withdrawal. The two grids retained 107 each across 640 overlapping orders per boot and a restart. A separate Hopper delivered 2,048 pearls in total. These are test fixtures for one recipe.

**Offer an existing finish.** Use `FinishPresets.register` with a supported design, ingredient and exact host IDs. A quote expires with that registration. Re-registering requires a fresh review. A painted cistern keeps its built-in finish. The example offer in the module notes illustrates the API.

The following Java example uses the Trial items. The Quayside offer shows how an add-on can target one cistern. Substitute your own namespace, ingredient and host IDs.

```java
var filter = FittingProviders.register(new FittingProviders.Definition(
    "Trial:Input", "Trial_Filter", FittingProviders.Role.INPUT, true,
    Set.of(FittingProviders.Host.PACK, FittingProviders.Host.BARREL)));

var bundle = Compaction.register(new Compaction.Recipe(
    "Trial:Bundle", List.of("Trial_Pearl", "Trial_Bundle"), List.of(4)));

var finish = FinishPresets.register("Trial:Quayside", "Quayside",
    new Finish(Finish.Shade.Red, Finish.Shade.Blue),
    "Trial_Pearl", Set.of("Stowage_Field_Cistern"));
```

**Reproduce the add-on run.** With JDK 25 and matching Hytale 0.8.3 files run `./gradlew :stowage:check selfTest -PkineticTest=stowageInterop`. Use `gradlew.bat` on Windows. The independent plug-in supplies a bench, claims, viewer, equipment, metered lens, consumables and an XP provider. The separate Stowage test driver supplies the filter and reversible recipe. Run `stowageFamily` for the five companions.

**Reproduce the migration.** Run `./gradlew selfTest -PkineticTest=stowageMigration "-PstowageBaseline=/path/to/pack-0.0.10-jars"`. Keep the six original Infinite 0.9.0 JARs in a separate directory. The runner creates disposable worlds and needs no player save. The runner verifies their SHA-256 digests against [the original manifest](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/pack-0.0.10.sha256). Inspect `stowageMigration.worlds.txt` and `stowageMigration*.log` under `build/selftest-server`.

<details>
<summary>Pack 0.0.10 · SHA-256 for the six original JARs</summary>

Compare these values with the files in the baseline directory before starting. The development JARs have their own checksums.

```text
e4ef05634e1c830b4c1c7a815eda7560fe3e814982496816ff14f8701df2abfa  Infinite-API-0.9.0.jar
e106a7677e79dfb0e243f0d7041b07110fdac0b9366b19440254c57a55bf0511  Infinite-Kinetic-0.9.0.jar
8d4bb493ad407eab7209d32514d43db08fdeb53e220c716425c3fdc74dc35758  Infinite-Circuitry-0.9.0.jar
d67b87d30b060d4f8969b90a690b9986b3724f91727b1cf9496bd7836d9973dd  Infinite-Signals-0.9.0.jar
5a33e567cb2e7095999228815e9edf17b42b1aa0790a7cda57a761a6e42fa188  Infinite-Rootstock-0.9.0.jar
b8ca8e69c86b7260b7771d652e125069144f6ffbf5de7895877ac68efc52abbd  Infinite-Glyph-0.9.0.jar
```

</details>

**Protect the original.** In each native chest, check the stamped item in slot 1 and the worn pickaxe in slot 2. On the upgraded copy, slot 3 holds a Field Pack with a matching item in pack slot 6. Check one matching item in the barrel and one in the drawer. Reopen a full copy. Remove each partner on a fresh clone of the same upgrade snapshot and restore it on a copy of that reduced save. Verify tool wear, variants and dependent recipes. For [rollback](Stowage.md#recover-a-pack-or-a-saved-world) boot a clean copy of the original backup with the original JARs. Check both source snapshots against their digests.

**Repeat with Lattice.** On `feature/stowage-lattice`, the same migration command adds a removal and restoration for `Lattice_Basic_Card`. Keep the original six JARs as the baseline. Check the optional seed and reprocessor recipes with Lattice absent and again after it returns.

## What the server trials established

**Launcher checks.** The 216-item workshop at 7f4fb6275 builds the [seven-mod preview](https://github.com/404Developer/infinite-mods/blob/7f4fb62752aeb47f9fcaeedc5657cc560c26213c/mods/stowage/PLAYTEST.txt). The [combined branch at 3ce83fdb0](https://github.com/404Developer/infinite-mods/blob/3ce83fdb02a2df9b5af1e513aaa35790ae58df65/mods/lattice/STOWAGE-TEST.md) adds Lattice. The strict 0.8.3 server checks passed for both line-ups. Infinite’s offline installer accepted both previews. Separately, the server encoded and decoded 52 login asset packets for each build.

**First Windows session.** On Windows, Hytale: Infinite 0.1.0 imported the Stowage + Lattice preview and activated 8/8 mods in a new Hytale 0.8.3 world. In the isolated Creative Crossroads world, a player found Stowage in Creative search, saw a Field Chest and a pack in hand, and used Secondary to open the 27-slot Field Pack. Full client gameplay and live multiplayer checks remain open.

**Creative hub retest.** In the Stowage + Lattice preview `0.0.10-stowage.2`, **Secondary** opened the held Field Pack in Creative Crossroads. The client drew all 27 cargo spaces, one socket, nine list entries and the belt without red crosses. Right-clicking 64 empty Field Chests moved one into the pack and left 63 on the hotbar. **Fittings** and **Back** kept that count. **Close** and a second opening worked. An empty socket still showed blank buttons. **P** conflicted with the player list and **O** with Creative. **Y** correctly asked for a missing Tool Selector.

**Server restart checks.** The first preview lacked slot backgrounds and ignored clicks in the non-ticking hub. In `0.0.10-stowage.2` the scripted client moved chests without advancing the simulation. A stale click moved nothing. A fresh click left two of eight chests in the pack and six outside. On matching Hytale 0.8.3 files the strict [seven-mod workshop at 1cb569335](https://github.com/404Developer/infinite-mods/blob/1cb569335bde7e9c74d3e42c2cf17f5cd57e380d/mods/stowage/PLAYTEST.txt) passed 13,181 checks and 617 after restart. The [powered Lattice run at de02f0827](https://github.com/404Developer/infinite-mods/blob/de02f0827302dc068fc13d983f0fe5ca6c96587c/mods/lattice/STOWAGE-TEST.md) passed 3,032 and 1,939 after restart.

**Updated controls.** For `0.0.10-stowage.3`, the [216-item workshop at cd6b7453a](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PLAYTEST.txt) passed 239 login and hub checks. The [combined preview at c3d9c8994](https://github.com/404Developer/infinite-mods/blob/c3d9c8994e16f3dc67fae111f72d7312dd8b9353/mods/stowage/PLAYTEST.txt) passed 240. Both builds passed 10,237 isolated inventory checks. The test checked the packaged layout. With simulation off, the scripted player used I, L and Y, then installed and removed Pickup. The separate solo workshop on 0.0.10-stowage.3 passed 3,530 checks and 312 after restart.

**Workshop in Creative.** On Hytale 0.8.3 through Hytale: Infinite, all eight installed JARs in `0.0.10-stowage.3` matched the login hashes. In the Workshop world, **Secondary** opened a held Field Pack. Right-clicking a stack of 64 empty Field Chests moved one into the pack and left 63. **Fittings** showed **INSTALL A FITTING**. Clicking Pickup on the hotbar showed **On** and four filter sample slots.

**Wear the pack in Adventure.** With the menu closed, **L** paused Pickup. The player dragged the loaded Field Pack to the **Chest** armour slot. The straps were visible, and rotating the character showed the backpack. Hovering over the pack listed one stored Field Chest and the fitting.

**Sample the held stack.** Holding the 63 chests, the player pressed **I** to open the worn pack. One chest was still inside. **Fittings** showed **Paused**. Clicking the held stack copied a sample and left all 63 in hand. Choosing **Enable** showed **On** and **Match / Exact stack**.

**What remains open.** The physical keyboard check covered I and L in Adventure. Keyboard shortcuts in Creative and a live tool swap still need testing. The client log reported rejected menu textures across the pack, including Lattice. Other screens and live multiplayer still need checks.

**Tested .4 archives.** The [216-item workshop at 9400c9f98](https://github.com/404Developer/infinite-mods/blob/9400c9f98d6139c12179e93551735d422aa71248/mods/stowage/PLAYTEST.txt) and [Lattice build at a6238bbee](https://github.com/404Developer/infinite-mods/blob/a6238bbee928defee080c474f0e5f7653cc2d73a/mods/lattice/STOWAGE-TEST.md) passed strict validation on Hytale 0.8.3. The [build record](https://github.com/404Developer/infinite-mods/blob/c26d0a8174c815e40e033f5ba469da4e2ebc12d6/docs/stowage/development.md#preview-4) covers 10,289 and 10,293 isolated inventory checks respectively. The server login and scripted hub suites passed 239 and 240 checks. Each run encoded and decoded 52 packets. The JARs matched the corresponding login run and server ZIP.

**Test the last bar with a friend.** In the eight-mod preview, try [Two players and the last copper bar](https://github.com/404Developer/infinite-mods/blob/4a8183b325e4c7fae1d145c76096d71c43dd4b5d/docs/stowage/network-trials.md#two-players-and-the-last-copper-bar). Leave your Return Tag’s **Restock** preview at **1 out**. Once Lattice takes the ingredients for your friend’s Blank Fitting, choose **Confirm transfer**. Expect **Things changed** and **0 out**. Confirm again. Your pack should stay empty. After restart, check for one fitting and no copper. If you restock first, the bar goes into your pack and both Fibre stay in the cell.

**Scripted .4 results.** The [powered network and add-on trials](https://github.com/404Developer/infinite-mods/blob/4a8183b325e4c7fae1d145c76096d71c43dd4b5d/docs/stowage/network-trials.md#preview-4) passed through restart with the eight player JARs from both .4 archives. Each of the 18 scripted races between the Return Tag, pipe, Rover and processor had exactly one winner. The add-on trial used the test-only provider `Trial:Interop`. Live multiplayer and other providers still need testing.

**Menu checks for preview .4.** The [seven-mod change at 5456a4908](https://github.com/404Developer/infinite-mods/blob/5456a490864c7ec5b1329ef7cc2caf49076d23fa/mods/stowage/PLAYTEST.txt) and [eight-mod change at ab5d68861](https://github.com/404Developer/infinite-mods/blob/ab5d688616d84658a90d5ecab6f564d0bf20c70b/mods/stowage/PLAYTEST.txt) introduced the `0.0.10-stowage.4` menu changes before the final I09 update. The final seven-mod build used 17,573,051 pixels for 1,797 menu images. The eight-mod build used 17,696,443 for 1,828 images. The project budgets 25,165,824 pixels for these images. Hytale and other mods also use the atlas.

**What still needs a client.** On Windows, preview .3 logged 1,616 rejected images, including 115 native controls and all 31 Lattice menu textures. The .4 build checks covered the packaged menus and 153 held Rover textures. Check the actual buttons, icons, Rover equipment and client log in a new world before judging the result.

**Check the current preview.** Preview `0.0.10-stowage.4` defaults to **I** for **Open Pack**, **L** for **Toggle Fitting** and **Y** for **Select Tool**. Check **Controls** and rebind saved shortcuts if necessary. Close the menu before using a shortcut. If a quick tap is missed, give the key one deliberate press. Leave simulation off in Creative Crossroads. This prebuilt hub has player saving disabled. Use a separate, dedicated workshop world with player saving enabled for persistence and restart checks.

**Recipe and cartridge checks.** At 31265ee1b two Kinetic orders competed for one set of ingredients. One parcel survived restart. The Stowage checks at 39f9d5a7a used item and fluid samples. The separate combined test at 99d8e93fe kept 17 North pearls in a real Lattice cell and seven South pearls in a Field Pack. External providers still need their own tests.

**Shared storage recovery.** The unreleased 216-item workshop at 76e94cec9 passed the strict seven-mod server run on matching Hytale 0.8.3 files, including restart. A copied save passed 16 boots through upgrade, individual partner removal and restoration, and rollback. See the [operator steps](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/NETWORKS.md#interrupted-shared-saves), [file checks](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/src/inventoryChecks/java/com/hytaleinfinite/stowage/ChannelFaultChecks.java) and [two-world recovery test](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/tools/selftest/src/main/java/com/hytaleinfinite/selftest/StowageRecovery.java) for separate recovery cases.

**Three-form add-on trial.** On the separate combined build at 3d0541d00, [PartnerPearls](https://github.com/404Developer/infinite-mods/blob/3d0541d006c3d3d2a3196085a89b5c885903b65b/tools/selftest/src/main/java/com/hytaleinfinite/selftest/PartnerPearls.java) and [LatticePartnerTests](https://github.com/404Developer/infinite-mods/blob/3d0541d006c3d3d2a3196085a89b5c885903b65b/tools/selftest/src/main/java/com/hytaleinfinite/selftest/LatticePartnerTests.java) checked one test recipe at 4:1 then 3:1. Each store retained 107 pearls through competing orders and restart. Other providers, graphical clients and real multiplayer sessions remain open.

**Physical fronts and field kit.** The unreleased 216-item workshop at bc76bc0c5 uses matching Hytale 0.8.3 files. The server checked single items, stacks and claims on a four-part Drawer and rotated a Limited Barrel through all four directions. On a wall of 256 drawers, two simulated viewers saw 42 complete panels. Try the controls and label alignment on a graphical client.

**B09 and B10 · Field checks.** The server rejected equipped animals in all 14 roles. Without the test gear all 14 returned once with their original UUIDs after restart. Two natural terrain surveys found 22 Field Packs in 623 eligible stashes. All 709 containers kept their slots and contents.

**Command Relay scope.** The combined build at 66bf52adf reserves Lattice administration, reports and monitoring for operators. This is separate from the storage trials below.

**Routes and liquid stores.** The unreleased 216-item workshop at c8c18b197 passed strict checks with matching Hytale 0.8.3 assets and 8,218 offline checks. The 172 Workbench recipes remain separate from the released pack. With headless players, Infinite API and Stowage passed 3,391 checks and 307 on reload. Seven mods passed 6,112 and 608. The independent add-on passed 4,226 and 362. Physical clients still need to check the controls, timing and appearance together.

**C01, C02 and N01–N06 · Shared controls.** The route suite passed 118 checks and 267 after restart. The reload count varies as chunks load. A delayed click left five replacement torches untouched. A new drawer cancelled a region review. Forced unload left two visible drawers. Only one of 64 pending Restock previews took the 15 reachable ore.

**B06 · Pack services.** The placed pack gauges showed 6,250 mB and 512 E on reload. A cargo edit closed the menu. In a separate test, a claim stopped both fittings in a Gold Pack. After 100 rounds with the independent add-on and a restart, the metered lens held 12,037 E and the pack retained 4,100 mB of brine and 6,675 E.

**S05, F02, F07 and F08 · Moving liquid.** A paused column kept its port settings through deployment. A partial pour left 1,278 mB in the held tank. A live capacity change stopped a drawer at 8,000 mB. Across an unload and reload, a working Cobalt pair and its receiver kept 94,133 mB.

**I05–I07 · Partner checks.** A mixed Circuitry line moved both water and lava after restart. The saved lever held the pump off. A selected front changed the direct signal while the controller stayed at 8. Two players using a shared harvest restored six seeds per pack and stored the measured essence once. Signals refused the three restricted Glyph commands. A separate run with Lattice passed 1,991 checks including command permissions.

**Separate Lattice builds.** The eight-mod run at 804b7f212 combined Stowage ac85405ec with Lattice from 4b724e0d8. It passed 3,029 checks and 1,939 on reload, including 1,800 observed edits. At b61ab14de the independent add-on suite passed 225 and 73 on each of two runs with the same eight player JARs. The driver and Trial plug-in are test fixtures.

**A01 and A02 · Independent items.** Two Interfaces, a direct bus and the controller exposed 32 distinct Harness serials. Two routes quoted one piece and only one could take it. A new portable declaration blocked a pending insertion. At equal priority each drawer took 17 matching pearls before a barrel received 11. Both drawers reopened at 544 and refused the other maker’s pearls.

**A03 and A05 · Filters and prices.** The placed pack retained 13 South pearls. A closed bench and then the wrong filter held 17 North pearls in the cell. Restoring the North filter after restart delivered all 17 once. In a separate compacting drawer, a new price left the original 67 pearls intact. Spending three and restoring the recipe yielded a single payment of 64 after restart.

**A06 · Registered brine.** The independent bench supplied 350 mB and then a further 725 mB after a claim was lifted. On reload the drawer held 8,000 mB and the bench 175 mB. Other providers and populated servers still need their own tests.

<details>
<summary>Earlier workshop and Lattice evidence</summary>

**Service and safety checks.** The unreleased 216-item workshop at ac85405ec passed strict validation with matching Hytale 0.8.3 assets and 8,194 offline checks. All seven JARs matched the playtest ZIP. The servers used headless players. Graphical controls, animations and listening still need a client.

**First boot and restart.** Infinite API with Stowage passed 3,390 checks and 307 on reload. The seven-mod family passed 5,730 and 587. The independent Trial add-on passed 3,678 and 355. Its items belong to the test fixture. The workshop still has 172 Workbench recipes.

**U03, U07 and U10 · Personal services.** Native drinks and fitted doses respected each other’s cooldowns. Closing screens again or reconnecting did not restore revoked consent. Cancelling a Lens cost nothing. One completed Lens paid 211 points. Separate liquid XP accounts balanced after restart at 7 mB per point for Trial and 10 for Rootstock.

**U04, U06, U08 and U11 · Add-ons.** A marked pearl survived overflow. A timed Hopper replenished seven bundles. Compression exposed one balance of 134 pearls on reload. Withdrawing a recording left the original and spare intact. Removing a temporary permission group stopped supply on an open page.

**F05 and N05 · Two worlds.** In a separate six-boot recovery trial the server process stopped abruptly after 256 balanced rounds and one final withdrawal. Both Echo views stayed closed for two starts. Other stock remained usable. A complete backup restored ten bars. Taking one left nine across restart.

**A08 · Eighteen races.** The separate eight-mod build 114209113 used Stowage a96807f75. On matching 0.8.3 assets the suite passed 3,029 checks and 1,939 after restart across A01–A08. At 1, 64 and 256 stores the Lattice crafting CPU, pipe, Glyph Rover and Return Tag each won at least once in six races per size. Revoking a claim at the far end blocked payment.

**A08 · Stock changes.** Each size ran 300 quiet frames and 300 frames with alternating changes before and after restart. The bus observed all 1,800 edits. Measure responsiveness separately with physical clients on a populated server.

**Personal pack playtest.** The unreleased 216-item workshop at a96807f75 passed strict validation with matching Hytale 0.8.3 assets and 7,113 isolated checks. All seven playtest JARs matched the tested archive. The headless servers simulated player input. Physical client controls, movement, rendering, audio and latency remain open.

**Strict reloads at a96807f75.** The first and second boots passed 3,351 and 298 checks with API and Stowage, 3,537 and 339 with the independent add-on, and 5,655 and 578 with the seven-mod family. The art checks compared 1,430 resources, 228 previews and six worn examples. The Trial equipment stays out of the playtest archive.

**I01 and U01 · Adventure crafting.** The native Workbench refused each of 172 recipes one ingredient short and produced the expected output after payment. A taped Drawer with seven copper ore stayed intact when offered for an Echo Drawer.

**B01–B05 and U02 · Personal gear.** The server checked 42 pack shells and a named pack through five upgrades. Five fittings worked together on a full chest. Two pickups left the old three bars in pockets. A dropped pack kept seven bars through expiry attempts and a placed pack kept nine after fire and breaking attempts. Both survived restart. The advanced selector chose a sword against a live Chicken.

**B06 · Chosen slots.** The bucket in slot 3 and the drill in slot 5 had separate settings. A blocked pump moved nothing. Three permitted steps brought the Reservoir to 2,750 mB. With Circuitry, a direct charge paid 512 E and three timed charges paid another 1,536 E. Without Circuitry the cell retained all 2,048 E.

**B07–B10 · Travel.** The Anvil used the chosen donor despite an earlier eligible sword. A sleeper disconnected and freed the Bedroll. Interrupted capture restored the original Pig. Reconnecting with a child editor open retained thirteen bars. An interrupted release left one live animal. Two controlled surveys covered 256 generated chests and 512 Trork Unarmed scouts. Those controlled runs did not measure natural terrain or biome frequencies.

**F05, F07 and N05 · Inventory checks.** The isolated suite saved and reloaded 2,575 drawer and press configurations. It exercised 64 shared views, competing edits, a failed ledger write and an interrupted session. It reopened a ledger without a shutdown callback. A full host failure remains untested.

**F06, F08 and I03 · Independent add-on.** The test-only Trial plug-in supplied the portable Satchel, Harness and timed ports. The Armoury retained all 4,096 distinct items after restart. Overlapping declarations survived the first bridge closing. The two brine routes paid just 203 and 220 mB after space became available.

**N02 · Marked wall.** Two simulated Adventure players tested a 16 × 16 wall. A competing link invalidated a region preview. The server refused radius 33 and link 257, returned all three Range Fittings after unlinking and retained 256 distinct sources after relinking and restarting.

**Partner builds.** The workshop at 957039c62 passed the build, isolated inventory checks and strict Hytale 0.8.3 validation with matching assets. API and Stowage ran alone and with Kinetic, Circuitry, Signals, Rootstock and Glyph. The independent Trial plug-in ran separately. All three suites passed through restart. These were headless servers with simulated player actions.

**I02 and I03 · Trial Bench.** A native furnace returned one Copper Bar to a chest. The [independent bench](Stowage.md#test-an-add-on-against-stowage) kept two metadata variants distinct. A Fluid Drawer held 725 mB of brine. After two-way transfers the pack kept 250 mB water and 370 E. Old handles closed when the bench turned or was replaced. Removing a fitted definition closed the affected services.

**I04 and I05 · Delivery.** The [delivery bench](Stowage.md#feed-a-drawer-and-read-its-signals) kept five different bars in the vault. Three matching bars came by chute and four by funnel. A Kinetic move left the seven bars and lock intact. Two links on another drawer offered eleven. Ordering twelve took nothing. A seven-bar parcel left four after restart. Separate lines delivered 825 mB water, 775 mB lava and 930 E to the permitted side.

**I06 · Bundled output.** The Comparator and Machine Reader gave 0, 8 and 15. The other five Reader sides stayed silent. Glyph switched white on occupancy and held black on. The test checked all 16 channels back to empty.

**I07 · Base harvests.** The [harvest trial](Stowage.md#bring-back-three-seeds) accelerated growth and checked all 117 base crops through restart. A locked drawer kept each harvest and a pack returned with exactly three seeds. The Grafting Bench paid eight Glyph Paper and three Ink.

**I09 · Cases and loops.** The [native Field Case window](Stowage.md#recover-a-pack-or-a-saved-world) held five Copper Bars through reopening and refused an Iron Pack. A separate check invoked Secondary twice on the server. A recursive Rover mount failed. A re-placed Carry Case kept four marked bars. A cistern kept 511 mB lava. Two routes back to the same Echo stock left all seven items and the revision untouched.

**I09 · Native pockets.** The [native inventory changes](https://github.com/404Developer/infinite-mods/blob/c26d0a8174c815e40e033f5ba469da4e2ebc12d6/mods/stowage/INTEROP.md#recognise-a-native-inventory) protect item inventory slots in mixed views. A late registration invalidates an open offer. Readable older cargo can leave by hand as a whole stack. Both workshops passed through restart before final texture packaging, using the same I09 code. The family passed 13,185 checks and 617 on restart. The independent partner passed 4,481 and 373 respectively. The independent dock belongs to the test-only Trial plug-in. Repeat with the actual provider and server rules.

**I09 · Copied saves.** A separate test removed and restored the provider. The unavailable pack retained its original contents. Rollback used an untouched copy. Keep the original world separate from the recovery test.

**I10 · Restore a provider.** The test-only Trial plug-in checked a claim, the recipe list and chest-slot equipment. The migration trial at 957039c62 used 16 boots and six original Infinite 0.9.0 JARs verified by SHA-256. Each missing partner had a separate save copy. Restoring the provider recovered the stamped stock and dependent recipes. Rollback reopened an untouched pre-upgrade copy. A separate 18-boot trial at 918c8b774 also removed and restored Lattice. The stamped Basic Card and the optional crop recipes returned. Physical clients and unrelated third-party mods still need their own tests.

**Standard workshop.** Standard `checkMods` passed with the original launcher server and matching 0.8.3 assets. At `5c390b148` the solo workshop with Infinite API and Stowage checked 111 Workbench outputs, completed the first trip and the bulk storage tests, then passed again after reload. This was a server test with simulated players. The same seven JARs supplied for the playtest also passed the strict 0.8.3 workshop and reload, including the pack and store fitting tests.

**Storage wall test.** The standalone storage wall test on the matching 0.8.3 server and assets passed before and after restart. Blocking a connector gap cut off the branch. A protected region stayed unchanged. Two access points shared the same six stores. After reload the locked drawer held 19 copper bars and the linked Fluid Drawer held 560 mB of water. The input still refused extraction.

**Earlier pack workshop.** The earlier 166-item workshop at [9b45ce5aa](https://github.com/404Developer/infinite-mods/blob/9b45ce5aab81681d961befb7324b4c2a6e8a53d5/docs/stowage/development.md) passed isolated checks with test items. The full build and strict checkMods passed on matching 0.8.3 server files and assets. All seven JARs matched the playtest ZIP checksums. The seven-mod workshop passed before and after restart. Physical clients and longer multiplayer sessions remain open.

**I05 · Drill charging.** A Gold Fern Pack started with 1,500 E in its Energy Cell. A Circuitry Electric Drill in cargo slot 2 accepted exactly 512 E and switched to its low-charge model. The cell retained 988 E. The drill’s own limit kept this transfer below the standard cell limit of 1,024 E.

**Pack ports on reload.** Withdrawing permission blocked transfers through the existing liquid and energy ports. Lifting the pack closed both connections. Placing it again opened fresh ports. After restart, the Reservoir still held 1,750 mB of water and allowed access only from below. The cell still held 988 E and accepted input only.

**Tool selection.** The server simulated opening the pack, selecting a tool and toggling a fitting. With the Advanced Tool Selector paused, Y left the hatchet in hand. With the selector active again and the player aiming at stone, Y selected the pickaxe. A right-click in Fittings swapped the hatchet back. Both tools kept their durability and the active hotbar slot stayed the same.

**Earlier workshop checks.** The 172-item workshop at 33feae103 passed isolated inventory checks covering channel ownership, conflicting edits, rollback and primary reset. Regeneration matched 1,153 resources and 183 previews byte for byte.

**Timed transfers.** On matching Hytale 0.8.3, the strict API and Stowage workshop passed through restart. An Advanced Hopper moved four copper ore and left two torches behind. A barrel relayed 250 mB and left 750 mB at the source. A placed pack received two 250 mB pulses.

**Shared balances.** The strict seven-mod workshop at 33feae103 passed through restart. All seven JARs matched the playtest ZIP checksums. The server refused a loaded chest as a primary and blocked a second player using the owner’s copied code. A second chest showed one paid transfer. The surviving chest and its controller still showed 12 copper bars after reload. Moving an Echo Drawer to another world on the same server left one balance of ten. Taking one of 13 bars from a carried pack left 12 in both views.

**I05 and I06 · Filtered delivery.** A Signals Hopper delivered one copper bar. A Circuitry Item Filter and Item Pipe sent two more to the same locked drawer and left two iron bars behind. The drawer went from 19 to 22 copper bars.

**I08 · Competing Restock.** A programmed Glyph Terminal read copper through a Link Port at Store Access. A Return Tag bound at one entrance previewed five bars at the other. A Rover took one first. Both attempts to confirm the stale preview failed, leaving 21 bars and an empty pack. With the Rover off, a fresh preview moved five once and left 16.

**Disposal and compaction tests.** The 178-item workshop at d5723129e passed the build, isolated inventory checks, strict checkMods and a seven-mod run through restart on matching Hytale 0.8.3 server files and assets. The Lattice results below come from a separate build.

**U04 · Reviewed disposal.** A simulated player cancelled one review, then confirmed a new one. A direct deposit discarded one of seven copper ore. A port accepted the other six without deletion. Those six and three torches survived restart.

**U05 · Compactor.** A port preview left the barrel empty. Inserting 17 Plant Fibre made four bales and left one Fibre. Unpacking one bale restored five loose Fibre. Enabling the irreversible recipe and pressing Compact now made one Pressed Felt. Inserting 19 Copper Bars made two bundles and left one loose bar. The felt, one Fibre, both bundles and the bar survived restart.

**Field kit and stack tests.** The 192-item workshop at 28aecb123 passed isolated inventory checks, strict checkMods and the seven-mod server trial through restart on matching Hytale 0.8.3. The server checked all 151 Workbench outputs, stack fittings, the Bedroll and creature carriers.

**B08 · Camp.** The server refused daytime sleep, a blocked exit and a second sleeper. A permitted visitor could sleep and a disconnect freed the mat. The deployed camp stayed linked after restart.

**B09 · Carrier.** The keeper released the same Chicken UUID once. Another player and a copied shell could not release it. The basic carrier refused a Spider. The advanced one carried it through restart. A separate focused run lifted the pack and released the original Spider.

**B10 · Travel.** A template restored a guard without cargo. Four packs reduced movement to 80% and the fifth pickup failed. The server checked local claims, recovery of the original drop and a player death. The stash and scout tests chose winning locations and IDs deliberately. They did not measure discovery rates.

**U09 · Barrel.** A ×4 Field Barrel accepted 97 copper ore. A normal withdrawal took 25 and left 72. The barrel refused ×2 and pause. After a swap to Extreme, a right-click left 71. A counted insert of 2,147,483,647 brought the total to 2,147,483,718 across slots. After restart a simulated withdrawal left it intact. Taking 2,147,483,647 once left 71.

**U09 · Placed pack.** An Iron Pack at ×1.5 with its first slot protected accepted 90 ore. A counted withdrawal took 45 and an ordinary pipe took 25. The remaining 20 survived restart.

**Packing-list Restock.** A Gold Pack with an Advanced Compactor previewed nine Copper Bars from a barrel of 19. The preview changed neither inventory. Confirming Both left nine loose bars in the pack and ten in the barrel. A repeated confirmation and a fresh preview moved nothing.

**U06 · Compression.** The 193-item workshop at 1417ffc78 passed the build, isolated inventory checks, strict checkMods and a restart on matching Hytale 0.8.3. The server checked all 152 Workbench outputs. An Iron Barrel linked 19 Copper Bars and nine bundles as 100 bars. A conflicting Compactor stayed in the player’s inventory. The loaded fitting could not be removed.

**One balance after restart.** A crate, a bundle and a bar left nine bars. A preview added nothing. Inserting eight bundles brought the balance to 81 bars. The port offered no separate crate. After restart a request for 82 previewed 81 and took 81 once. A further request returned zero.

**Personal services and Field Reels.** The 205-item workshop at 8f92b2501 passed the build, isolated checks and strict checkMods on matching Hytale 0.8.3. The server checked 164 Workbench outputs. Infinite API with Stowage and the full seven-mod family both passed through restart. The earlier Lattice run at 66cc27991 covered 192 items.

**B07 · Portable trades.** The server checked cancellation, kit costs and explicit donor selection. The Anvil named a Copper Sword Foxglove for one Plant Fibre. The Smithy checked the recipe, spent the required materials and kept the name on the Iron Sword.

**U03 · Personal use.** A protected serving stayed put. Apple pie applied regeneration and a food buff. A full pack blocked a bottle return. The server checked stamina, cooldowns, permission for harmful food, automatic Antidote and immunity. A claim change stopped automatic feeding. When access returned, one serving was spent.

**U10 · Experience.** The solo run found no provider and created no XP. With Rootstock, a stale balance, rejected commit and withdrawn claim each blocked payment. After restart the carried capsule held 1,141 XP, the barrel capsule 28 and the player 27. Mending spent four of the original 1,200 points to repair seven durability.

**U08 · Private playback.** The server checked sound packets for two simulated players. Only the listener received events from Rain on Canvas and Hearth Embers. Pause, resume, skip, shuffle, repeat, stop and walking away were exercised. Ejecting twice returned one reel. After restart only the ejected reel was available to automation. Real-client listening and partner media remain open.

**U11 · Private supply.** The 207-item build at 1ace148dc passed the solo and seven-mod workshops through restart. Of two copper ore, one became the seed and a controller could extract only the other. A grant allowed one copy and then a stack of 25. A second viewer, a revoked permission and a denied claim each blocked use. The server also checked Creative operator status and protected slots.

**U07 · Processing.** The 215-item build at 340a7821c passed the build, isolated inventory checks and strict checkMods on matching Hytale 0.8.3. The solo and seven-mod workshops checked 172 Workbench outputs and passed through restart. The server checked the oak pin, a cancelled cut, two quotes for one brick and the silver ore recipe with other mods installed.

**U07 · Saved heat.** A placed pack stopped advancing when its section unloaded. A separate Automatic Furnace restarted with the original ore, three unspent sticks and time already on the clock. It finished once, leaving one Copper Bar and one charcoal. These server trials used simulated players. Physical clients, add-on recipes and live permission providers remain open.

**216-item workshop.** At 396889fd1 the combined Column Case and Glyph build passed the build, strict checkMods and isolated checks on matching Hytale 0.8.3. The solo and seven-mod runs checked 172 Workbench outputs and passed through restart. All seven tested JARs matched the playtest ZIP. The earlier column trials also passed both ways before the Glyph integration.

**S05 and F02 · Liquid moves.** Two simulated viewers tested competing offers, a native veto, withdrawn access after payment, unloaded sections and rollback. Sealed and redeployed stock survived restart. Four Max cells each held 2,147,483,647 mB. Their case total was 8,589,934,588 mB.

**S06, S07 and F03 · Conversions and finishes.** Six additional chest types kept their own stock after conversion and restart. Tests covered timber on all six tiers and network blocks, paid group finishes, a withdrawn preset and orphan recovery. A two-surface preset spent two ingredients and kept 315 mB. Client appearance, mouse targeting and recovery from a crash during an edit remain open.

**I08 · Glyph stock alarm.** The earlier strict 0.8.3 runs at 04b238a72 passed with API and Stowage alone and with all seven mods. Each of the five companions also ran separately through restart. The restricted Glyph run disabled listing across both boots. Those single-companion runs checked item transfers. The later family workshop tested the machines together.

**I08 · Variants and access.** A Terminal reached the controller over a Link Port. Seven Copper Bars plus four made eleven. With two differently worn Iron Pickaxes there were three variants. Pages of two returned two rows, one row and then none. A four-bar push and two-bar pull left nine at the wall and two in the barrel. The Display showed LOW 9. A tank read 1,750 mB. A claim change blocked a retained wrapper. Overlapping transfers moved zero.

**I08 · Active Rover.** In the later Glyph test the powered Rover held one Copper Bar at shutdown. Eight remained at the wall and two in the barrel. On restart it delivered the bar once. The wall held nine, the barrel held two and the Rover was empty. All eleven bars were accounted for.

**Still to test.** Physical clients, sleep alignment, movement feel, add-on creatures, equipment from other providers, interrupted recovery and sustained network load remain open.

**Earlier evidence.** The [diagnostic worlds](Stowage.md#compatibility) used a 0.8.3 server with 0.7.7 assets. With Infinite API and Stowage, a competing pull invalidated the preview. A simulated claim denial hid the drawer from `StockView` and blocked the old port. Replacing a chest also invalidated its old port. A simulated bus counted overlapping views once by member ID.

The tests ran in separate disposable void worlds. Infinite API and Stowage ran conversion, personal settings and finishing together through a restart. All seven development mods also ran these trials together.

- **Small chest conversions.** All six kits converted loaded small chests. Empty slots and exact variants survived the restart. Changed stock, a nested bag and denied placement each stopped conversion. A native chest with an active viewer refused conversion. When a claim denied placement after payment, the kit returned to its hotbar slot and the exact item variant returned to its original chest slot.
- **Personal settings.** Two simulated players opened the same store with different settings. The first took torches into the hotbar. The second previewed a shared Store Card with Read card and kept their own settings until applying it. The first player’s search stayed private. The card survived restart. A combined source, category and name search found the right stack after sorting by tag.
- **Finishing and moving.** With Infinite API and Stowage, the brush finished both halves of a joined chest. Linked stores skipped the matching halves and charged for the barrel and drawer. A separate pass finished the controller. After restart the saved brush kept both colours and the moved drawer kept its finish, lock and nine items. A repacked chest joined a plain neighbour. The pair kept its separate finishes, stock and join through a Copper upgrade and restart.
- Both setups placed and reopened all 63 blocks in the tested build, including the Finishing Bench. They checked the inventories and fluid cells after restart.

- A joined pair upgraded to Cobalt and kept both trays. The stock view counted 216 slots once. A turned cedar barrel retained its flat top and port mode. A taped three-front barrel kept separate stock and locks. A broken Travel Trunk returned its contents once.
- A simulated player upgraded a worn Copper Pack to Adamantite and used Refill to take a hotbar stack from 3 to 16 torches. Slots 65 and 120 stayed protected after restart. Lifting the placed pack closed its old pipe connection. The testers broke a Field Pack and placed it again. It still held seven torches after restart.
- Removing the middle of three Field Cisterns invalidated the old port and left 8,000 mB below and 3,000 mB above. Replacing it restored all 19,000 mB of water. Channel 3 of a Fluid Drawer accepted only 250 mB of an offered 1,000 mB. The column retained 18,750 mB after restart. The drained fourth channel kept its water lock and refused lava.

In both diagnostic setups, the Return Tag restocked torches from a native chest. An external test provider refused access through its closed face. The open face offered space for eight copper ore but accepted only three. The same pack kept the other five. Account for the quantity the port actually accepts.

Two simulated players used the menus. Pickup collected the matching copper from ordinary storage. Once the first player confirmed **Both**, the controller refused the second player’s stale **Restock** confirmation.

With all seven development mods, five real partner items went through the controller, survived the restart and came out of the chest exactly once each. Simulated inserts refused the Glyph Field Case, Circuitry Carry Case and brown Kinetic Toolbox.

**Kinetic Stock Links.** In the 0.8.3 diagnostic world, one link read the controller and another read its drawer directly. They counted 7 copper ore in the drawer and 4 in the chest as 11. An all-or-nothing order for 12 moved nothing. An order for 11 emptied both stores once. The later family test used labelled bars and a real parcel.

A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it. The testers switched off the Rover before saving in that earlier diagnostic run. The later active Rover test counted the item in transit.

**Lattice server tests.** The separate combined build 3324b9b9c paired Lattice 0.1.0 at 4b724e0d8 with seven 0.9.0 JARs from 9b45ce5aa. The follow-up at e25eb0903 included the network changes from 6ce1b3863. Both passed strict Hytale 0.8.3 server tests through restart. These earlier runs supplied partial evidence for A01–A08. The separate strict run at b1528a205 used the 178-item Stowage build and passed through restart. Combined build 66cc27991 passed strict Hytale 0.8.3 tests through restart with the 192-item workshop. The separate eight-mod build at 25e6786d8 paired 205 Stowage items from 87aece213 with Lattice based on 4b724e0d8. It passed through restart on 0.8.3. The corrected pipe faced the controller. The timings below come from that 205-item run.

- **A01 · Shared views.** One powered bus saw a controller and another saw its drawer directly. With 7 copper ore in the drawer and 4 in a chest, the network displayed 18 and previewed extracting 14. After Lattice used `stockSources()` to count each physical store once, both readings were 11 before and after reload. The preview left the ore in place.
- **A01 · Overlapping buses.** At e25eb0903 four buses connected to a drawer, its controller and two linked Store Access blocks. The powered terminal showed 64 torches and previewed 64 for a request of 96. The same check passed for a joined chest with 32 per half, two Echo Drawers sharing one balance, a Field Barrel and a placed Iron Pack. Removing the buses left the stock in place. Each network still showed and previewed 64 after reconnection and restart. At 66cc27991 a direct Armoury bus counted and previewed one Iron Pickaxe with 23 durability. The Armoury still needs testing through overlapping routes.
- **A01 · Counted stock.** At 66cc27991 a placed Iron Pack with Extreme Stack previewed a deposit of 9,001 copper ore and stayed empty. It accepted all 9,001 in one transfer. The ordinary stack view showed 25. The network counted and previewed all 9,001 without moving them. After restart one withdrawal took 9,001 and the next took zero.
- **A02 · Priority.** With 760 copper ore already in the priority drawer, it took 40 of 48 and the cell took eight. Withdrawing ten used all eight from the cell and two from the drawer. After reload the drawer held 798 and the cell was empty.
- **A02 · Equal priority.** An empty locked drawer and an empty cell had equal priority. The drawer refused iron in preview. It took the first copper ore because of its lock, then took 797 more as an existing match. The cell stayed empty.
- **A03 · Bus direction.** A filtered Import Bus took five copper ore from a placed pack and left three iron bars. An Export Bus delivered exactly five copper ore to a barrel. One-way buses refused transfers in the opposite direction.
- **A03 · Full destination.** A Field Barrel held 675 copper ore. Three more waited in the cell. Removing 673 left two in the barrel. The Export Bus delivered the waiting three once, leaving five in the barrel and none in the cell. An Interface facing a Storage Bus on its own network exposed 11 ore. A request for 12 previewed only 11.
- **A04 · Autocrafting.** An insertion-only bus left an unpaid order waiting. With two-way access the CPU reserved one Copper Bar from a drawer and two Plant Fibre from a cell. A competing order failed. Cancellation returned the inputs once.
- **A04 · Competing Restock.** At e25eb0903 the Return Tag preview showed 1 out for the last Copper Bar. The Lattice crafting CPU reserved it through the controller for a new paid order. Confirming Restock refreshed the preview to 0 out. A second confirmation left the pack empty. After restart the order resumed and made one Blank Fitting.
- **A05 · Compacting.** One Copper Crate and one bar appeared as 82 bars. The network listed no extra bundles or crates. Withdrawing 81 bars left one after reload. Nine withdrawals of nine from a second balance of 82 also left exactly one bar after reload.
- **A06 · Fluids.** A powered Import Bus moved 250 mB of a 1,000 mB offer, filling the water reservoir from 7,750 to 8,000 mB. The cistern retained 750 mB. The other three cells kept 24,000 mB of lava. Two buses on one column saw 9,000 mB stored and 7,000 mB free.
- **A07 · Lost access.** A denied claim hid the stock. Cutting power or removing a bus left 64 torches available locally. A replacement bus restored access while the old handle stayed invalid.
- **A05 · Linked Compression.** A mounted group held a Copper Crate and a bar. The catalogue quoted 82 bars. Previewing 81 left it unchanged. Payment left one bar and 64 unrelated torches. Bundles and crates added no extra stock.
- **A07 · Section boundary.** After restart a remote drawer held 19 copper across a section boundary. Unloading the section closed both bus directions. Queries left it asleep. Explicitly loading the section restored the 19 copper. The old handle stayed invalid.
- **A08 · Competing requests.** At 25e6786d8 a Return Tag, a pipe, a Lua Rover and a crafting CPU competed for one last Copper Bar. The CPU took it at one store, the pack at 64 and the pipe at 256. With the pipe first, the receiving barrel got the bar at all three sizes. Repeated confirmation never paid twice. A waiting CPU held no Fibre. Cancelling a paid order refunded only its own inputs.
- **A08 · Scale.** At 1, 64 and 256 stores the bus saw all 720 changes across both boots. Each wall had 120 idle tick intervals and 120 edits per boot. The controller and cabinets alone occupied 551, 16,679 and 65,831 BSON bytes respectively. The bus used a change stamp. Each idle trial made 32 member checks and none after reload with the pipe removed.
- **A08 · Empty control.** At 256 stores the 95th percentile idle tick took 37.767 ms alongside 37.640 ms in a separate empty world on the same server. After restart those figures were 35.134 and 35.380 ms. This short test includes normal server activity. Longer trials on populated servers with claims and deep routes remain open.
- **215-item Lattice trial.** The separate eight-mod build at b4869ee39 used Stowage 340a7821c and passed strict Hytale 0.8.3 testing through restart. It repeated the network checks and extended A04 and A05.
- **A04 · Cooking returns.** After the suspended order settled, a Cookingbench pattern took one flour from a locked drawer and two eggs and a filled tankard from the cell. The drive received one dough and one empty tankard. Neither locked ingredient drawer accepted either output.
- **A05 · Private supply and disposal.** Each supply fitting set one of two copper aside. Each bus took the remaining copper once. Revoking permission and restarting never exposed the seed. A barrel with a confirmed Disposal rule accepted 675 copper. Previewing and offering one more both returned zero. All 675 survived restart.
- **216-item Lattice repeat.** Combined build 9f5583bba paired the 216-item workshop at 396889fd1 with Lattice based on 4b724e0d8. The network suite passed strict Hytale 0.8.3 checks through restart with the Column Case and Glyph catalogue installed. All eight tested JARs matched the separate playtest ZIP. The follow-up covers more routes below.

**216-item Lattice routes.** The separate eight-mod trial at 28b66017c extended 9f5583bba on matching Hytale 0.8.3. It used Stowage 396889fd1 and Lattice based on 4b724e0d8. The powered networks ran in one disposable world through restart. The separate eight-mod build at 918c8b774 repeated the network suite on Stowage 957039c62 with matching 0.8.3 assets. Strict validation and both boots passed. This run covered the seven optional crops, competing routes and the blocked export. The races repeated the result at 25e6786d8. The CPU took the last bar at one store, the pack at 64 and the pipe at 256. The bus again saw all 720 changes across both boots.

**A01, A03 and A07 · Tool identity.** A direct Armoury bus, a controller and two Interfaces saw two iron pickaxes once each. Maker, attachment and durability distinguished them. A claim after preview blocked withdrawal. Removing the direct bus left the other route working. Its retired connection could no longer spend the tool.

**A02 and A03 · Remembered stock.** At equal priority the eighth slot of a second chest took three copper ore ahead of the empty chest and cell. Removing all three kept the reservation and showed zero. In the blocked export test 675 ore in the barrel and three on the drive survived restart. Taking 673 let all three in once. Five remained in the barrel.

**A06 · Two liquid faces.** Two adjacent buses counted four reservoirs once. Moving 1,250 mB of water out through one face and back through the other restored 2,640 mB of water and 1,960 mB of lava. A claim blocked a quoted transfer. An unpowered bus could not withdraw. Both balances survived reconnection and restart.

**A07 · Live unlink.** The separate combined build f2c1db4e4 used the same eight player JARs as 918c8b774, including Stowage 957039c62. The bus previewed insertion and withdrawal. The Linking Tool then cut the route to seven copper ore. Neither the grid nor its old handles could insert or withdraw. The drawer retained all seven locally. After relinking, a new claim on the controller blocked payment. With permission restored the grid took three. The grid and drawer both showed four after restart. Power loss, bus replacement and section unload checks also passed. That suite ran 1,772 checks and 859 on reload. The earlier eight-mod build at 918c8b774 passed all 18 migration boots and 6,328 Lattice survival checks.

**I07 · Optional crops.** Each of the seven Lattice crops returned a pack with three seeds. A drawer and its controller together showed one harvest on both boots. Withdrawing through the network emptied the drawer once. Returning the essence restored it without touching the seeds.

**Reproduce the combined test.** On the combined `feature/stowage-lattice` branch at 66cc27991, run `./gradlew checkMods selfTest -PkineticTest=stowageLattice` with matching 0.8.3 assets.

**Repeat the scale test.** For the boundary and scale trials at 25e6786d8, use JDK 25 on the same combined branch with matching assets. Run `./gradlew selfTest -PkineticTest=stowageLattice` and compare `stowageLattice.jars.sha256` and the Freeze and Resume logs in `build/selftest-server`.

</details>

**Reproduce the current races.** Use the separate `feature/stowage-lattice` build at 804b7f212, JDK 25 and matching Hytale 0.8.3 assets. Run `./gradlew selfTest -PkineticTest=stowageLattice`. In `build/selftest-server` compare `stowageLattice.jars.sha256` and both logs, `stowageLatticeFreeze.log` and `stowageLatticeResume.log`. Check each recipient and the physical stock after each race.

**Repeat the independent bus trial.** At b61ab14de on the same combined branch run `./gradlew selfTest -PkineticTest=stowageLatticeInterop`. Under `build/selftest-server` check `stowageLatticeInterop.jars.sha256`, `stowageLatticeInteropFreeze.log` and `stowageLatticeInteropResume.log`. The eight player JARs match 804b7f212. Keep the test driver and `Trial:Interop` out of playtest installations.

Graphical clients still need to check the native Field Case window, keyboard shortcuts in Creative, tool swaps, label alignment, crouching on a pull and creature targeting. Longer multiplayer runs should test live claims, interrupted transfers and sustained network load.

## Register a port in Infinite API 0.9.0

Implement [`ItemPorts`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemPorts.java) on your block component. During setup, pass its registered component type to `ItemLookup.registerComponent(type)`. For a block managed elsewhere, use `ItemLookup.registerProvider` with an `ItemProvider` instead.

On the owning world thread, pass the physical face to [`ItemLookup.find(world, x, y, z, side)`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemLookup.java). Check for a null result. Resolve the face again after rotation or replacement. A null side asks for the whole block. Enforce access and slot rules on that path too.

- **Items.** Use [`ItemPort.outputsOnly()`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemPort.java) for generic pulls. Simulate without changing stock. Use `canInsertAll` for an ordered batch where supported. Its default handles one stack. For trays that depend on each other, call `destination.previewInsertFrom(source, offer)`. Recheck on commit, record what actually moved and retain the remainder.
- **Identity.** Pass the resolved adjacent base to `storageKey` and compare keys by equality within one world. It defaults to `storageBase`. Delegate to the backing port for a second view. Give independent trays distinct keys. For freight across several positions, use [`ParcelHandlers.registerStorage`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ParcelHandlers.java) with a callback that returns the same live object for each view. Close the registration on shutdown.
- **Fluids and energy.** Register `FluidPorts` with [`FluidLookup.registerComponent`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/fluid/FluidLookup.java). Other mods can register `EnergyStorage` with `EnergyLookup.registerComponent`. In the development build a placed pack can exchange energy through a fitted Energy Cell. Lifting the pack retires that connection.
- **Glyph.** On a port-only machine, [Glyph’s inventory view](https://github.com/404Developer/infinite-mods/blob/v0.9.0/mods/glyph/src/main/java/com/hytaleinfinite/glyph/Inventory.java) can list only the next output. An optional [`Peripherals.register`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/mods/glyph/README.md#optional-peripherals-from-other-plugins) device could offer a read-only stock list. Close the registration on unload.

## Proposed catalogue extension

The optional, versioned interface still needs agreement with Lattice, the Hytale AE2 project. The current trials use the development ports. A shared catalogue would still need to handle reservations, revisions and access changes.

1. **Discover** a loaded face for the caller. Identify each store and compartment persistently. Count a drawer seen directly and through a controller once, preserving the permissions of each route. Keep carried packs private.
2. **List** exact item variants and fluid IDs in pages. Separate visible, extractable and reserved amounts from free space. A remembered empty sample supplies zero.
3. **Transfer** on the world thread. Recheck the revision, owner, claim, face and filters. Reject stale requests and duplicate commits. Return the amount moved.
4. **Refresh** changed pages on edits, access changes and unloads. Release watchers on disconnect. Avoid forced chunk loads.

The [A01 trial](Stowage.md#compatibility) already checked two distinct tools, access changes and removal of the direct bus. When extending it to other equipment, record both builds, the exact variants and the amounts previewed and withdrawn.
