# Stowage · Unreleased

[Infinite Field Guide](README.md) · [First trip](#your-first-trip-home) · [Recipes](#workbench-recipes) · [Packs](#wear-and-upgrade-a-pack) · [Stores](#local-stores) · [Compatibility](#compatibility) · [For mod authors](Stowage-API.md)

**Development build only.** [Launcher pack 0.0.10](https://github.com/404Developer/hytale-infinite/blob/46f3360b18a03665658cec9bad68e4cdad76d44d/packs/hytale-infinite/pack.json) for Hytale 0.8.x ships Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](Glyph.md) at [0.9.0](https://github.com/404Developer/infinite-mods/releases/tag/v0.9.0). Neither Stowage nor Lattice ships in this pack.

The [diagnostic trials](#compatibility) reproduced this trip with real game items and preserved the contents across a restart. The server used older assets. Strict server validation, real clients, multiplayer and full partner trials remain open.

## Your first trip home

The goal is to unload copper ore and top up your torches without moving your pickaxe. Start with the [Workbench recipes](#workbench-recipes). Use one pack for this example.

| <img src="data/stowage/Drawer.png" alt="Drawer" width="156"> | <img src="data/stowage/Store_Controller.png" alt="Store Controller" width="156"> | <img src="data/stowage/Field_Chest.png" alt="Field Chest" width="156"> |
| :---: | :---: | :---: |
| **Drawer** · room for 40 ore | **Store Controller** · hold the Return Tag here | **Field Chest** · 16 torches |

1. **Place the three blocks in a row.** The controller checks the six blocks touching its faces, including the blocks above and below. Place the Drawer and Field Chest directly against it. Leave the other sides clear.
2. **Prepare the stores.** Open the Drawer with **Use** (normally **F**), deposit copper ore and choose **Lock sample**. Fill all 32 stacks and take out 40 ore in total. Check the count with the Probe. At 25 per stack, that leaves 760 of 800. Put 16 torches in the chest. Keep copper out of the chest so it cannot take the surplus.
3. **Load the Field Pack.** Select it on your hotbar and use **Secondary**. In **Move**, click stacks to put in 48 copper ore in total. The diagnostic trip used **25 + 23**. If your stack limit differs, split the 48 to fit. Add three matching torches and an iron pickaxe. Choose **Protect** and click the pickaxe slot. A gold bar marks the slot.
4. **Set the reserve.** Choose **Set list**, click the three torches and select **16**. Leave copper off the list.
5. **Upgrade without unpacking.** Return to **Move** and click the Iron Kit in your inventory. The Iron Pack keeps your cargo, list, protected slots and any fitting. If you used Pickup on the trip, click its socket to recover it. Fit **Deposit** and **Restock**.
6. **Bind the tag.** Keep the Iron Pack on your hotbar or in ordinary storage and leave the Chest slot free of other packs. Hold the Return Tag, press **Use** on the controller and select **Bind held Return Tag here**. Keep holding it and stay within six blocks of the controller’s centre. The tag gives no remote access.
7. **Choose Both.** This previews the trip without moving anything. The lower arrows page through five lines at a time. Expect **40 in** and **13 out**. The arrows below use the store’s point of view.

| Before in the pack | Expected preview | After **Confirm transfer** |
| --- | --- | --- |
| 48 copper ore | ↓ 40 into the Drawer, 8 **Store full** | 8 ore in the pack, drawer full |
| 3 torches, target 16 | ↑ 13 from the Field Chest | 16 in the pack, 3 left in the chest |
| 1 protected pickaxe | **Equipment or fitting** | Same pickaxe in the same slot |

**Press Confirm transfer once.** The screen shows the remaining supplies. With unchanged stock the new preview has nothing to move. A second press leaves the quantities unchanged.

**If the preview goes stale**, look for **Stock changed. Preview again.** For example, another player might take torches after you preview the trip. Changing the pack, held tag or accessible stores can also invalidate it. Confirming a stale preview moves nothing. If you see **Things changed. No transfer made.**, choose **Both** again and review the new quantities. If you move out of reach or lose access, return and reopen the screen when permitted.

## Workbench recipes

For your first trip, choose **Workbench → Tinkering**. Each of the nine recipes below makes one item. For one of each, including Pickup, gather **18 wood planks, 11 Plant Fibre, 8 Light Leather, 6 Copper Bars and 9 Iron Bars**. [Open the illustrated list and item IDs in the running guide](http://127.0.0.1:4173/#guide/stowage-recipes).

| Item | Materials |
| --- | --- |
| <img src="data/stowage/Stowage_Field_Chest.png" alt="" width="36"> Field Chest | 8 wood planks + 2 Plant Fibre |
| <img src="data/stowage/Stowage_Drawer.png" alt="" width="36"> Drawer | 6 wood planks + 1 Copper Bar |
| <img src="data/stowage/Stowage_Store_Controller.png" alt="" width="36"> Store Controller | 4 wood planks + 2 Iron Bars + 2 Copper Bars |
| <img src="data/stowage/Stowage_Field_Pack.png" alt="" width="36"> Field Pack | 4 Light Leather + 6 Plant Fibre |
| <img src="data/stowage/Stowage_Iron_Kit.png" alt="" width="36"> Iron Kit | 4 Iron Bars + 2 Light Leather |
| <img src="data/stowage/Stowage_Return_Tag.png" alt="" width="36"> Return Tag | 2 Copper Bars + 1 Plant Fibre |
| <img src="data/stowage/Stowage_Pickup.png" alt="" width="36"> Pickup | 2 Iron Bars + 2 Plant Fibre |
| <img src="data/stowage/Stowage_Deposit.png" alt="" width="36"> Deposit | 1 Copper Bar + 1 Light Leather |
| <img src="data/stowage/Stowage_Restock.png" alt="" width="36"> Restock | 1 Iron Bar + 1 Light Leather |

<img src="data/stowage/Stowage_Iron_Pack.png" alt="" width="42"> **Iron Pack** has no Workbench recipe. Applying one Iron Kit to an open Field Pack consumes the kit. [Higher tiers](#wear-and-upgrade-a-pack) work the same way.

## Pack and store controls

### Wear and upgrade a pack

The unreleased workshop now has six pack tiers. The illustrations above cover the first trip.

| Pack | Slots | Sockets |
| --- | ---: | ---: |
| Field | 27 | 1 |
| Copper | 45 | 1 |
| Iron | 54 | 2 |
| Gold | 81 | 3 |
| Cobalt | 108 | 5 |
| Adamantite | 120 | 7 |

1. **Choose how to carry it.** Hold the pack and press **Secondary** to open it. To wear it, put it in the **Chest** armour slot in your inventory. Every tier gives **zero damage resistance** and takes the place of chest armour or a Utility Pack.
2. **Open it with a Return Tag.** Hold the tag and press **Primary**. Stowage checks the held pack first, then the worn pack, then the hotbar in slot order, then ordinary storage. With the tag in hand, your worn pack comes first. To inspect a different pack, hold that pack and press **Secondary**.
3. **Skip straight to the tier you want.** At **Workbench → Tinkering**, make a kit with four bars of the target metal and two Light Leather. Open the pack, choose **Move** and click the kit in your inventory. One Gold Kit takes a Field Pack straight to Gold, skipping Copper and Iron. Only a higher tier works. Cargo, fittings, list and protected slots stay with the pack.
4. **Choose fittings.** In **Move**, click a fitting in your inventory to install it. Click an occupied socket to recover its fitting with space free. Each type fits once. Iron has room for Deposit and Restock together. Gold adds a third socket for Pickup or Refill.

**Move** transfers as much of a stack as fits. Right-click for one. The upper arrows switch between pages of up to 27 slots. Packs cannot go inside one another. Older Field and Iron Packs keep their protected slots when you first edit them.

### Keep supplies on hand

- **Pickup** matches an exact variant already in the pack or on its list. With custom screens closed, only the newly added quantity in ordinary storage is eligible. Existing stacks and hotbar additions stay put. Pickup can collect beyond a list target.
- **Set list** copies the amount of a supply stack from your pack, inventory or hotbar. Each of the nine entries can request up to one native stack. Select an entry and use **-1**, **+1**, **16**, **Max** or **Clear**. Right-click an entry to remove it.
- **Protect** toggles a slot, even an empty one. A gold bar marks it. Automatic transfers skip that slot. Its contents still count towards the target. You can move them manually. Equipment, items with durability, fittings, upgrade kits and Return Tags are ineligible for the packing list and automatic transfers.

**Refill your hotbar.** Make **Refill** at **Workbench → Tinkering** with 2 Copper Bars and 2 Plant Fibre. If Pickup fills your only socket, remove it first. Fit Refill, put three torches on your hotbar, keep matching torches in the pack and set the torch target to **16**. Press **Refill matching hotbar stacks** in the pack. Up to 13 torches move from unprotected pack slots to the hotbar. Press again at 16 and that stack stays put.

The button checks each existing hotbar stack. Unlisted supplies top up to their native stack limit. Empty slots stay empty. To bring more torches **into the pack** from a store, use [Restock](#local-stores).

### Local stores

**Use** opens the block. In a chest or drawer, click an inventory or hotbar stack to put it away, or a store stack to take it out. Right-click for one. The controller shows the chosen pack for review. Move individual stacks at the store itself.

| Store | What to look for |
| --- | --- |
| Field Chest | 27 slots. **Store matching stacks** immediately deposits eligible matches from ordinary storage, skipping the hotbar and pack. |
| Drawer | 32 stacks of one exact variant. The second page holds five slots. **Lock sample** remembers the contents at zero. For an empty drawer, hold a sample first. Locking consumes nothing and grants no ownership. **Unlock sample** releases it. A smaller front sample marks an empty locked drawer. Check the page or Probe for counts. |
| Store Controller | No slots of its own. It counts accessible Stowage chests and drawers on the six adjacent faces and reports unavailable sides. Diagonals, chains, ordinary game chests and other controllers do not extend its reach. |

A Field Chest or Drawer can preview a pack transfer directly without a tag. A controller requires the bound tag. **Stow** uses Deposit to reserve the packing list and put away surplus, trying locked samples first and existing matches next. Unassigned drawers and chests without a match will not take a new variant this way. **Restock** uses Restock to fetch only the missing amounts. **Both** needs both fittings.

**No matching store** means you may need to lock a drawer or seed a chest. **Protected** marks supplies that cannot move automatically. **Pack full** calls for space in unprotected slots. **Short supply** means the accessible stores cannot meet a target.

### One stack at another inventory

Hold the Return Tag and use **Secondary** on a permitted face of a compatible inventory from outside Stowage. Stay within six blocks of the centre. **Transfer one stack** uses the face you clicked. The tag keeps its controller binding and the controller gains no new neighbours.

- With **Deposit**, select an unprotected pack stack. You can stow surplus above your reserve if the face offers the same variant and has room.
- With **Restock**, select a packing list entry. Check the available output, your target and the free space in your pack.
- Read the amount and choose **Confirm transfer** once. Select again for another stack or if you see **The offer changed. Preview again.** If a transfer changes during collection, check your inventory and the ground nearby.

## Future connections

The [pack walkthrough](#wear-and-upgrade-a-pack) covers worn and carried packs. Trials with placed packs, chest pairs, access points, wider networks and the Travel Trunk remain open. Glyph’s Field Case and Circuitry’s Carry Case are separate items. The diagram shows two proposed integrations.

![Proposed drawer wall. The Store Controller connects to a Lattice storage bus and a Glyph Link Port. Both read the same 64 copper ore.](src/stowage.svg)

- **Lattice** is the Applied Energistics 2 (AE2) project for Hytale. A storage bus would let a network terminal list the permitted contents of the wall and use them for crafting. Seeing the same drawer through another access point should still give a total of 64. Disconnecting the bus should leave all 64 in the drawer.
- **Glyph** could read the count through a Link Port. In this example a Terminal would show 64 copper ore on a Display and warn when the count falls below 80. The alert level is an example for a script.

**How priority would work.** In a separate network trial, a copper drawer has priority over an empty cell. Of 48 ore offered, 40 fit in the drawer and the remaining eight go to the cell. A request for ten should take eight from the cell and two from the drawer. Lattice would choose the storage destination. Stowage would choose the matching drawer.

**If stock looks missing during a trial**, check the drawer in person. A locked sample can still show copper when the count is zero. Check that the store is loaded and linked, the face and filter allow the transfer, and the caller has access. For a network request, check power and any stock reserved for crafting. Refresh the count after reconnecting.

## Compatibility

**First trip build.** The default build passed 67 isolated inventory checks on Hytale 0.8.3 with test items. These covered pack slot edits, protected slots, item metadata and counting the same store only once across overlapping views. Automatic transfers skip Iron Kits. A store with missing saved contents stays unavailable.

**Six pack tiers.** Separate inventory checks covered every upgrade path and protection in slots 64, 65 and 120. See the [mod author notes](Stowage-API.md#what-the-development-build-exposes) for the save format. Equipping and opening a worn pack still need a client trial.

**Diagnostic worlds.** The server trials used disposable void worlds on Hytale 0.8.3 with installed 0.7.7 assets. Only the diagnostic runs allowed asset errors. Strict server validation still fails even without mods. It needs matching assets.

- **Infinite API and Stowage.** The [first trip](#your-first-trip-home) used real game items. The drawer took 40 of 48 copper ore, the pack went from 3 to 16 torches and the protected pickaxe stayed put. A second press, a stale preview and a simulated claim denial moved nothing. After restart the quantities, tag binding and protected slot were intact. A separate empty drawer still remembered its locked sample.
- **All seven development mods.** The controller accepted one each of Kinetic Cogwheel, Circuitry Core Silicon, Signals Lever, Rootstock Imperium Ingot and Glyph Paper. All five survived the restart. Each came out of the Field Chest exactly once. Simulated inserts refused the Glyph Field Case, Circuitry Carry Case and brown Kinetic Toolbox as nested storage.
- **Kinetic Stock Links.** In the 0.8.3 diagnostic world, one link read the Store Controller and another read its Drawer directly. The network counted 7 copper ore in the drawer and 4 in the chest as 11. An all-or-nothing order for 12 moved nothing. An order for 11 emptied both stores once. I04 remains open for the full Kinetic trial. Lattice remains unverified.
- **Competing previews.** Two simulated players used the menus. The first loaded 25 copper ore and fitted Pickup. With the pack closed, Pickup collected the next 23 matching ore from ordinary storage. Both players previewed the same torch supply. The first confirmed **Both** and took 13 torches. The controller refused the second player’s stale **Restock** confirmation.
- **Other inventories.** In both diagnostic setups, the Return Tag restocked torches from a native chest. An external test provider refused access through its closed face. The open face offered space for eight copper ore but accepted only three. The same pack kept the other five.
- **Scripted automation.** A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it. The testers switched off the Rover before saving. An earlier run with its startup program enabled gave an inconsistent stock count on reload.

**Still open.** Real clients, multiplayer, full pipe and Rover trials, crafting and Lattice still need testing. A reload with the Rover active remains unverified. That trial needs to count items in transit.

All **18 checks** are open. The pack column shows what is available today. The tested versions column is for completed trials with matching assets and the listed builds. The [full table in the running guide](http://127.0.0.1:4173/#guide/stowage-compatibility) gives an expected result for each check.

| Check | Partner or setup | In pack 0.0.10 | Tested versions | Status |
| --- | --- | --- | --- | --- |
| I01 | Stowage with only Infinite API | Infinite API 0.9.0 | None | Planned |
| I02 | Native containers and third-party ports | Hytale 0.8.x, add-ons separate | None | Planned |
| I03 | Custom variants, fluids and recipes | Separate add-ons | None | Planned |
| I04 | Kinetic chutes, funnels, Stock Links, parcels, moving builds and vaults | 0.9.0 | None | Planned |
| I05 | Circuitry pipes, power and readings | 0.9.0 | None | Planned |
| I06 | Signals automation and fill levels | 0.9.0 | None | Planned |
| I07 | Rootstock harvests and seed returns | 0.9.0 with 117 crops. Seven more require Lattice. | None | Planned |
| I08 | Glyph Terminal, Display and Rover | 0.9.0 | None | Planned |
| I09 | Cases, trunks, packs and nested inventories | Glyph and Circuitry cases | None | Planned |
| I10 | Claims, recipe viewers and equipment add-ons | Separate add-ons | None | Planned |
| A01 | Lattice storage bus and overlapping views | Outside the pack | None | Planned |
| A02 | Drawer and cell priority | Outside the pack | None | Planned |
| A03 | Filtered imports and exports | Outside the pack | None | Planned |
| A04 | Crafting reservations and cancellation | Outside the pack | None | Planned |
| A05 | Compacting and shared balances | Outside the pack | None | Planned |
| A06 | Fluid drawers and cisterns | Outside the pack | None | Planned |
| A07 | Loss of power or access | Outside the pack | None | Planned |
| A08 | Simultaneous requests and large networks | Outside the pack | None | Planned |

**Planned** means the test is open. **Test double only** covers a simulation. **Verified** requires a real pairing at the listed versions. **Limited** records a tested restriction. **Blocked** identifies an obstacle to testing.

For the item ports, development stock view and proposed shared catalogue, see [Stowage for mod authors](Stowage-API.md).
