# Stowage · Unreleased

[Infinite Field Guide](README.md) · [First trip](#your-first-trip-home) · [Recipes](#workbench-recipes) · [Packs](#wear-and-upgrade-a-pack) · [Stores](#local-stores) · [Liquids](#cisterns-and-fluid-drawers) · [Compatibility](#compatibility) · [For mod authors](Stowage-API.md)

**Development build only.** [Launcher pack 0.0.10](https://github.com/404Developer/hytale-infinite/blob/46f3360b18a03665658cec9bad68e4cdad76d44d/packs/hytale-infinite/pack.json) for Hytale 0.8.x ships Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](Glyph.md) at [0.9.0](https://github.com/404Developer/infinite-mods/releases/tag/v0.9.0). Neither Stowage nor Lattice ships in this pack.

The [diagnostic trials](#compatibility) reproduced the first trip with real game items and preserved the contents across a restart. The server used older assets. The new workshop adds more pack tiers, joined chests, barrels, trunks and liquid stores. Strict server validation, real clients, multiplayer and full partner trials remain open.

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

The [illustrated workshop](http://127.0.0.1:4173/#guide/stowage-recipes) lists **74 items and 69 Workbench recipes**. You can place 62 items. These include 56 dedicated blocks (47 item stores and controllers plus nine liquid stores) and all six packs. Choose a group or search for an item, ID or ingredient to see the materials for the recipes shown.

For your first trip, choose **Workbench → Tinkering**. Each of the nine recipes below makes one item. For one of each, including Pickup, gather **18 wood planks, 11 Plant Fibre, 8 Light Leather, 6 Copper Bars and 9 Iron Bars**.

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

<img src="data/stowage/Stowage_Iron_Pack.png" alt="" width="42"> **Iron Pack** has no Workbench recipe. Applying one Iron Kit to an open Field Pack consumes the kit. All five [higher pack tiers](#wear-and-upgrade-a-pack) use this method.

For a new higher tier chest, barrel, Limited Barrel, Travel Trunk or cistern, add one kit of the target metal to the Field recipe. For example, an Iron Chest takes 8 wood planks, 2 Plant Fibre and an Iron Kit. To keep goods in an existing item store, [apply the kit in place](#upgrade-or-move-a-store).

## Pack and store controls

### Wear and upgrade a pack

| <img src="data/stowage/Field_Pack.png" alt="Field Pack" width="140"> | <img src="data/stowage/Iron_Pack.png" alt="Iron Pack" width="140"> | <img src="data/stowage/Gold_Pack.png" alt="Gold Pack" width="140"> |
| :---: | :---: | :---: |
| **Field** · one fitting | **Iron** · Deposit and Restock | **Gold** · add Refill |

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
4. **Choose fittings.** In **Move**, click a fitting in your inventory to install it. Click an occupied socket to recover its fitting with space free. There are four different fittings, each usable once, even with seven sockets. Iron has room for Deposit and Restock together. Gold adds a third socket for Pickup or Refill.

**Move** transfers as much of a stack as fits. Right-click for one. The upper arrows switch between pages of up to 27 slots. Packs cannot go inside one another. Older Field and Iron Packs keep their protected slots when you first edit them.

**Put a pack down.** Hold the pack itself and press **Primary** to place it. Press **Use** to open it. Pipes can move only ordinary supplies in unprotected slots through permitted faces. Leave inventory space and choose **Lift pack into inventory** before applying a kit. Breaking it returns one pack with its contents.

### Keep supplies on hand

- **Pickup** matches an exact variant already in the pack or on its list. With custom screens closed, only the newly added quantity in ordinary storage is eligible. Existing stacks and hotbar additions stay put. Pickup can collect beyond a list target.
- **Set list** copies the amount of a supply stack from your pack, inventory or hotbar. Each of the nine entries can request up to one native stack. Select an entry and use **-1**, **+1**, **16**, **Max** or **Clear**. Right-click an entry to remove it.
- **Protect** toggles a slot, even an empty one. A gold bar marks it. Automatic transfers skip that slot. Its contents still count towards the target. You can move them manually. Equipment, items with durability, fittings, tape, upgrade kits and Return Tags are ineligible for the packing list and automatic transfers.

**Refill your hotbar.** Make **Refill** at **Workbench → Tinkering** with 2 Copper Bars and 2 Plant Fibre. If Pickup fills your only socket, remove it first. Fit Refill, put three torches on your hotbar, keep matching torches in the pack and set the torch target to **16**. Press **Refill matching hotbar stacks** in the pack. Up to 13 torches move from unprotected pack slots to the hotbar. Press again at 16 and that stack stays put.

The button checks each existing hotbar stack in slot order. Two stacks of torches can each reach 16 if you have enough supplies. Unlisted supplies top up to their native stack limit. Empty slots stay empty. To bring more torches **into the pack** from a store, use [Restock](#local-stores).

### Local stores

| <img src="data/stowage/Iron_Chest.png" alt="Iron Chest" width="140"> | <img src="data/stowage/Iron_Limited_Barrel_3.png" alt="Iron Limited Barrel 3" width="140"> | <img src="data/stowage/Iron_Travel_Trunk.png" alt="Iron Travel Trunk" width="140"> |
| :---: | :---: | :---: |
| **Iron Chest** · join a pair | **Iron Limited Barrel 3** · 20 stacks per front | **Iron Travel Trunk** · carry 54 slots |

General slots apply to one chest, ordinary barrel or Travel Trunk. For a Limited Barrel, read the column for its number of fronts. Each front holds one exact item variant.

| Tier | General slots | 1 front | 2 fronts | 3 fronts | 4 fronts |
| --- | ---: | ---: | ---: | ---: | ---: |
| Field | 27 | 32 | 16 | 10 | 8 |
| Copper | 45 | 53 | 27 | 17 | 13 |
| Iron | 54 | 64 | 32 | 20 | 16 |
| Gold | 81 | 96 | 48 | 30 | 24 |
| Cobalt | 108 | 128 | 64 | 40 | 32 |
| Adamantite | 132 | 160 | 80 | 50 | 40 |

Press **Use** to open a store. Click an inventory or hotbar stack to deposit it, or a store stack to withdraw. Right-click for one. **Controls** opens the settings and **Transfers** returns to the pack preview.

- **Join chests.** Put two unpaired chests of the same tier side by side, facing the same way. Leave both lids clear. Choose **Join chest**. Look for joining boards, straps and brass studs at the seam. Choose **Other half** to switch trays. Two Iron Chests give 108 slots. Manual moves affect the half on screen. Choose **Split pair** with both halves loaded and accessible. Each keeps its own stock.
- **Turn an ordinary barrel.** It opens under a solid block. **Turn** cycles the top through up, north, east, south and west. Toggle **Oak** or **Cedar** for oiled oak or smoked cedar. **Inset** gives the head a brass bung. **Flat** covers it with boards.
- **Find and sort.** Search a chest, ordinary barrel or placed trunk by name, source or item ID. **Clear search** restores the full tray. Cycle **Sort by** through Name, Source and Count, then press **Sort**. This sorts the entire tray, including items outside the search. Count puts larger stacks first. Enter a label and press **Name** to rename a store.
- **Pick a front.** Item Drawers hold 32, 16, 10 or 8 native stacks per front for one, two, three or four fronts respectively. Aim at the front of a Drawer or Limited Barrel and press **Use**. Multi-front stores open in Controls. Select a numbered **Front** or sample icon to change compartments.
- **Keep a sample.** Deposit a stack or hold a sample for an empty front. Choose **Lock** to remember the variant at zero. **Unlock** releases it. Use **Hide icon** or **Show icon** and cycle the readout between count, fill, both and no figures. A smaller sample at zero holds no stock. Locking consumes nothing and grants no ownership.
- **Put matches away.** **Stow like** moves eligible matches from ordinary storage to the selected half or front, leaving your hotbar and pack alone. On the Transfers screen, general stores offer **Store matching stacks**. Divided stores offer **Lock sample** or **Unlock sample**.

### Upgrade or move a store

1. **Upgrade in place.** Hold a higher kit and choose **Controls → Apply held kit** on a chest, ordinary or Limited Barrel, or placed Travel Trunk. A joined pair needs two identical higher kits in hand. Skipping tiers works. Item drawers, the controller and liquid stores have no such button.
2. **Pack up.** Split a pair first. Hold Packing Tape or Reinforced Tape and choose **Pack up**. One seal keeps the contents and settings with the item. A Reinforced Tape recipe makes four seals. Place the store to reopen it. If the contents cannot be saved safely, take some items out. Breaking an ordinary store with up to 27 occupied stacks drops loose cargo. Above 27 it tries to pack automatically. If that fails, the contents drop separately.
3. **Carry a Travel Trunk.** Press **Primary** with it in hand. Click for a stack or right-click for one. Place it to connect a pipe or upgrade it. **Pack up** needs no tape for a trunk. Breaking it normally keeps the cargo inside. Keep other portable stores separate.

### Connect a controller

The Store Controller has no slots. It checks the six adjacent faces for chests, barrels, Limited Barrels, placed trunks and item drawers. A joined chest can bring its accessible partner into the route. Each store counts once. Other controllers, placed packs and liquid stores stay separate. The screen reports unavailable sides and shows the selected pack for review.

**Set a port.** In Controls, choose a world face. Cycle **Port** through Both ways, Output only, Input only and Closed. Automation must satisfy the controller face and the connected store’s face. Manual access still depends on permissions.

An item store can preview a pack transfer directly without a tag. A controller requires the bound tag. **Stow** uses Deposit to reserve the packing list and put away surplus, trying locked samples first and existing matches next. **Restock** uses Restock to fetch only the missing amounts. **Both** needs both fittings.

**No matching store** means you may need to lock a drawer or seed a chest. **Protected** marks supplies that cannot move automatically. **Pack full** calls for space in unprotected slots. **Short supply** means the accessible stores cannot meet a target.

### One stack at another inventory

Hold the Return Tag and use **Secondary** on a permitted face of a compatible inventory from outside Stowage. Stay within six blocks of the centre. **Transfer one stack** uses the face you clicked. The tag keeps its controller binding and the controller gains no new neighbours.

- With **Deposit**, select an unprotected pack stack. You can stow surplus above your reserve if the face offers the same variant and has room.
- With **Restock**, select a packing list entry. Check the available output, your target and the free space in your pack.
- Read the amount and choose **Confirm transfer** once. Select again for another stack or if you see **The offer changed. Preview again.** If a transfer changes during collection, check your inventory and the ground nearby.

## Cisterns and Fluid Drawers

| <img src="data/stowage/Field_Cistern.png" alt="Field Cistern" width="140"> | <img src="data/stowage/Fluid_Drawer_2.png" alt="Fluid Drawer 2" width="140"> | <img src="data/stowage/Fluid_Drawer_4.png" alt="Fluid Drawer 4" width="140"> |
| :---: | :---: | :---: |
| **Field Cistern** · 8,000 mB | **Fluid Drawer 2** · 2 × 16,000 mB | **Fluid Drawer 4** · 4 × 8,000 mB |

Stack matching cisterns vertically for one liquid. Choose a Fluid Drawer for independent reservoirs. Connect a pipe to the liquid store directly. The Store Controller handles items.

| Cistern tier | mB per section |
| --- | ---: |
| Field | 8,000 |
| Copper | 12,000 |
| Iron | 16,000 |
| Gold | 32,000 |
| Cobalt | 64,000 |
| Adamantite | 128,000 |

1. **Make a column.** Stack cisterns of the same tier with no gaps. Each connected group holds one liquid. A different tier breaks the column. Incompatible liquids form separate groups. Empty sections between different liquids join the lower group.
2. **Pour or collect.** Hold a compatible container, press **Use** on any section and choose **Pour into tank** or **Fill held container**. Each press exchanges one container. Stay within six blocks. Check the level again if it changes.
3. **Read the level.** Cisterns fill from the bottom and draw from the top. Pour 10,000 mB into two empty Field Cisterns. The bottom holds 8,000 mB and the top holds 2,000 mB. Take 1,000 mB and the top has 1,000 mB left. Lift that section and it keeps its own 1,000 mB. The lower section still has 8,000 mB.

**Choose a drawer channel.** Each Fluid Drawer holds 32,000 mB overall. Choose one reservoir of 32,000 mB, two of 16,000 mB or four of 8,000 mB. Press **Select** beside the channel before pouring or collecting. Pour some liquid first, then choose **Lock type**. The channel remembers it even when empty. **Unlock type** releases an empty channel.

**Choose a pipe face.** These are world directions. A single-port pipe sees one channel. A [multi-port connection](Stowage-API.md#liquid-ports) can see all permitted channels starting with the preferred one.

| Face | Fluid Drawer | Fluid Drawer 2 | Fluid Drawer 4 |
| --- | ---: | ---: | ---: |
| South, up or down | 1 | 1 | 1 |
| East | 1 | 2 | 2 |
| North | 1 | 1 | 3 |
| West | 1 | 2 | 4 |

Check the Probe for liquid, level and capacity. The fluid signal reading combines accessible volume and capacity. Each cistern section reports its group, so count a column only once.

## Future connections

The unreleased workshop covers worn, carried and placed packs, chest pairs, barrels, Travel Trunks and liquid stores. Glyph’s Field Case and Circuitry’s Carry Case are separate items. Access points, wider networks and the Lattice storage bus remain proposals. The diagram shows two proposed integrations.

![Proposed drawer wall. The Store Controller connects to a Lattice storage bus and a Glyph Link Port. Both read the same 64 copper ore.](src/stowage.svg)

- **Lattice** is the Applied Energistics 2 (AE2) project for Hytale. A storage bus would let a network terminal list the permitted contents of the wall and use them for crafting. Seeing the same drawer through another access point should still give a total of 64. Disconnecting the bus should leave all 64 in the drawer.
- **Glyph** could read the count through a Link Port. In this example a Terminal would show 64 copper ore on a Display and warn when the count falls below 80. The alert level is an example for a script.

**How priority would work.** In a separate network trial, a copper drawer has priority over an empty cell. Of 48 ore offered, 40 fit in the drawer and the remaining eight go to the cell. A request for ten should take eight from the cell and two from the drawer. Lattice would choose the storage destination. Stowage would choose the matching drawer.

**If stock looks missing during a trial**, check the drawer in person. A locked sample can still show copper when the count is zero. Check that the store is loaded and linked, the face and filter allow the transfer, and the caller has access. For a network request, check power and any stock reserved for crafting. Refresh the count after reconnecting.

## Compatibility

**Workshop build.** The default build passed 1,143 isolated inventory checks on Hytale 0.8.3 with test items and real inventory codecs. These covered pack slot edits, protected slots, item metadata and counting the same store only once across overlapping views. Automatic transfers skip upgrade kits. A store with missing saved contents stays unavailable.

**Six pack tiers.** Checks covered every upgrade path and protection in slots 64, 65 and 120. See the [mod author notes](Stowage-API.md#what-the-development-build-exposes) for the save format.

**Open workshop checks.** These include physical client controls and labels, full crafting and plain container conversion, equipment conflicts and appearance, more pipe and container types, active liquid flow across a restart and moving a whole column.

**Diagnostic worlds.** The server trials used Hytale 0.8.3 with installed 0.7.7 assets. Only the diagnostic runs allowed asset errors. Strict server validation still fails even without mods. It needs matching assets.

The tests ran in separate disposable void worlds. Infinite API and Stowage passed 711 checks before shutdown and 192 after restart. All seven mods together passed 764 checks before shutdown and 218 after restart.

- **Stores.** Both diagnostic setups placed all 62 block variants in that build and verified their inventories or fluid cells after restart. A joined pair upgraded to Cobalt and kept both trays. A turned cedar barrel retained its flat top and port mode. A taped three-front barrel kept separate stock and locks. A broken Travel Trunk returned its contents once.
- **Packs.** A simulated player upgraded a worn Copper Pack to Adamantite and used Refill to take a hotbar stack from 3 to 16 torches. Slots 65 and 120 stayed protected after restart. Lifting the placed pack closed its old pipe connection. The testers broke a Field Pack and placed it again. It still held seven torches after restart.
- **Liquids.** Removing the middle of three Field Cisterns left 8,000 mB below and 3,000 mB above. Replacing it restored all 19,000 mB of water. Channel 3 of a Fluid Drawer accepted only 250 mB of an offered 1,000 mB. The column retained 18,750 mB after restart. The drained fourth channel kept its water lock and refused lava.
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
