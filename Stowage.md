# Stowage · Unreleased

[Infinite Field Guide](README.md) · [Install the playtest](#install-the-playtest-in-hytale-infinite) · [First trip](#your-first-trip-home) · [Recipes](#workbench-recipes) · [Packs](#wear-and-upgrade-a-pack) · [Protection and pickup](#protect-a-pack-and-collect-drops) · [Pack equipment](#open-and-equip-a-pack) · [Pump and drill test](#pump-water-and-charge-two-drills) · [Field kit](#open-the-field-kit) · [Feeding and consumables](#feeding-and-consumables) · [Portable trades](#portable-anvil-and-smithy) · [Experience](#store-experience-and-mend-gear) · [Liquid XP](#store-and-draw-liquid-xp) · [Field Reels](#listen-to-a-field-reel) · [Crafting and stonecutting](#keep-a-recipe-and-pack-the-costs) · [Furnaces and smokers](#smelt-ore-and-cook-with-fuel) · [Private supply](#issue-a-private-supply) · [Stack limits](#change-the-stack-limit) · [Fittings](#fittings-and-filters) · [Disposal and compaction](#disposal-and-compaction) · [Compression](#link-slots-with-compression) · [Hoppers and pumps](#move-supplies-on-a-timer) · [Stores](#local-stores) · [Drawer fronts](#use-the-drawer-front) · [Storage walls](#link-a-storage-wall) · [Shared storage](#share-one-inventory) · [Drawers](#compacting-drawers-and-armoury) · [Conversion](#convert-a-small-chest) · [Store Cards](#personal-settings-and-store-cards) · [Two-player check](#test-a-chest-with-a-friend) · [Finishes](#finish-a-store) · [Liquids](#cisterns-and-fluid-drawers) · [Mixed line](#run-water-and-lava-through-one-pipe) · [Column Case](#move-a-column-intact) · [Glyph alarm](#set-a-stock-alarm-with-glyph) · [Partners](#feed-a-drawer-and-read-its-signals) · [Crops](#bring-back-three-seeds) · [Recovery](#recover-a-pack-or-a-saved-world) · [Add-ons](#test-an-add-on-against-stowage) · [Preview checklist](Stowage-Coverage.md) · [Compatibility](#compatibility) · [For mod authors](Stowage-API.md)

**Development build only.** [Launcher pack 0.0.10](https://github.com/404Developer/hytale-infinite/blob/46f3360b18a03665658cec9bad68e4cdad76d44d/packs/hytale-infinite/pack.json) for Hytale 0.8.x ships Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](Glyph.md) at [0.9.0](https://github.com/404Developer/infinite-mods/releases/tag/v0.9.0). Neither Stowage nor Lattice ships in this pack.

The [standard workshop](#compatibility) passed with matching server and asset versions on Hytale 0.8.3, including a reload. The [partner trials](#partner-workshops) used headless servers. On the eight-mod preview, a player loaded the Field Pack in Creative, equipped it in Adventure and opened it with I. For restart checks use a separate workshop world with player saving enabled. Live multiplayer remains open.

## Install the playtest in Hytale: Infinite

Unreleased. Use Hytale 0.8.3 and the Hytale: Infinite launcher. Choose the same 0.0.10-stowage.4 preview as your friends or test server. Both variants are separate from pack 0.0.10.

**Hytale: Infinite - Stowage.** Choose `Infinite-Stowage-playtest.infpack` for the seven bundled JARs. This workshop includes Infinite API, Kinetic, Circuitry, Signals, Rootstock, Glyph and Stowage. Its pack ID is `hytale-infinite-stowage`. The matching server file is `Infinite-Stowage-playtest.zip`.

**Hytale: Infinite - Stowage + Lattice.** Choose `Infinite-Stowage-Lattice-playtest.infpack` for all eight bundled JARs. This preview adds Lattice to the same seven mods. Its pack ID is `hytale-infinite-stowage-lattice`. The matching server file is `Infinite-Stowage-Lattice-playtest.zip`.

**Import the preview.** Close the game. In [Hytale: Infinite](https://github.com/404Developer/hytale-infinite), choose **Library → Browse modpacks → From a .infpack file…** under **Install from elsewhere**. Select the intact `.infpack` for your preview. It installs immediately as its own new instance. There is no extra **Install** step.

**Which file to use.** The **Install** button on the Hytale: Infinite card under **Available packs** installs the six-mod release, pack 0.0.10. Keep the companion ZIP for a dedicated test server.

**Check the new instance.** Choose **Go play** to close the installer. Check the selected name and mod count beside **Play**. Expect **7/7 mods** for Stowage or **8/8 mods** for Stowage + Lattice. If the count differs, check the instance and its **Mods** tab before starting.

**Press Play once.** Start that instance with **Play** in Hytale: Infinite. If Infinite brings forward the official Hytale Launcher for sign-in or a game update, complete the prompt and let Infinite continue. Leave Infinite open until the game has closed and your other worlds are back.

**Start a new disposable world.** Keep validation enabled and the test world in this preview instance. Try [your first trip home](#your-first-trip-home) or [test a chest with a friend](#test-a-chest-with-a-friend). For multiplayer, both players and the test server need the same build and the same choice of Lattice.

**Update the same preview.** Close the game and back up the test world. Select the existing preview, open the gear beside **Play** and choose **Instance → Update from file…**. Pick the replacement `.infpack` for that preview. Install the other variant separately. To return to pack 0.0.10, select your regular instance.

**Match the server ZIP.** Use `Infinite-Stowage-playtest.zip` for the seven-mod server or `Infinite-Stowage-Lattice-playtest.zip` for all eight. Match the base filename and build of every player’s `.infpack`. The Lattice archive includes `STOWAGE-TEST.md` for powered buses, cells and crafting. Keep all eight JARs together, including the matching API.

**Dedicated test server only.** Start with a new server directory, matching Hytale 0.8.3 server files and assets, and a fresh world. Unpack the server ZIP separately. Check the JARs in `Mods/` against `SHA256SUMS.txt`. With the test server stopped, put the complete verified set in that server’s `mods/` directory. Keep validation on. Enable saving and simulation for machines and restart tests.

**Check the new menus.** The `0.0.10-stowage.4` menu and Rover changes still need a client test. Open a native dropdown, a Circuitry machine, **Motor Speed** in Kinetic and a Glyph screen. Look for red crosses, missing buttons and unreadable text. With Lattice, also check the terminal navigation icons.

**Compare a Rover.** Equip a Glyph Rover with attachments and paint its trim. Compare the held item with the placed block. Check the colours, equipment and alignment in both views.

**Check the client log.** After joining, search the current client log for `Texture atlas rejected image` and `Texture width/height must be a multiple of 32`. Aim for zero matches for this pack. Report the preview version, affected asset paths, interface scale and a cropped screenshot. Remove account details, server addresses and credentials before sharing logs.

**Check your shortcuts.** Preview `0.0.10-stowage.4` defaults to **I** for **Open Pack**, **L** for **Toggle Fitting** and **Y** for **Select Tool**. Check **Controls** and rebind saved shortcuts if necessary. Close the menu before using a shortcut. If a quick tap is missed, give the key one deliberate press.

**Check eight chests.** In Creative Crossroads, search for `Stowage`. Put a Field Pack in the first hotbar slot, eight empty Field Chests in the second and Pickup in the third. Use **Secondary** and check the 27 cargo slots, one socket and nine packing list slots. In **Move**, right-click the chests once. Expect one in the pack and seven on the hotbar.

**Inspect the empty socket.** Choose **Fittings**. Look for **Empty socket** and **INSTALL A FITTING**. Leave it empty for this check. A single page should have no paging arrows or blank buttons. Choose **Back**, then **Close**.

**Fit Pickup.** Reopen the Field Pack with **Secondary**. Check that the split is still one and seven. In **Fittings**, click Pickup on the hotbar. Look for **On**, four sample slots and the **Pause** button. Close the pack.

**Test in Adventure.** Press **L** to pause Pickup. Drag the pack into the **Chest** slot and select the seven chests. Press **I** to reopen the worn pack. In **Fittings**, check for **Paused**. Click the held stack to copy a sample and choose **Enable**. Look for **Match / Exact stack** and all seven chests still in hand. Close and press **Y** without a Tool Selector. Expect a prompt to fit one.

**Check removal.** In the pack, choose **Back** from **Fittings** and click the occupied socket to remove Pickup. Open **Fittings** again. The empty socket hint should return and the unused controls should disappear.

**Try the Creative shortcuts.** These keys still need a live check in Creative. With the menus closed, **I** should reopen the pack, **L** should ask for a fitting in the empty first socket and **Y** should ask for a [Tool Selector](#open-and-equip-a-pack). Record the preview version and any rebound keys.

**Where to test saves.** Leave simulation off in Creative Crossroads. This prebuilt hub has player saving disabled. Use a separate, dedicated workshop world with player saving enabled for persistence and restart checks.

**Earlier Windows checks.** The Windows results below cover the earlier builds only. On Windows, Hytale: Infinite 0.1.0 imported the Stowage + Lattice preview and activated 8/8 mods in a new Hytale 0.8.3 world. In the isolated Creative Crossroads world, a player found Stowage in Creative search, saw a Field Chest and a pack in hand, and used Secondary to open the 27-slot Field Pack. Full client gameplay and live multiplayer checks remain open.

**Windows hub check.** In the Stowage + Lattice preview `0.0.10-stowage.2`, **Secondary** opened the held Field Pack in Creative Crossroads. The client drew all 27 cargo spaces, one socket, nine list entries and the belt without red crosses. Right-clicking 64 empty Field Chests moved one into the pack and left 63 on the hotbar. **Fittings** and **Back** kept that count. **Close** and a second opening worked. An empty socket still showed blank buttons. **P** conflicted with the player list and **O** with Creative. **Y** correctly asked for a missing Tool Selector.

**What the update kept.** Hytale: Infinite validated both archives offline and updated each instance from `0.0.10-stowage.2` to `0.0.10-stowage.3`. Only the Stowage JAR changed. The launcher kept saves and settings and rejected a switch between pack IDs.

**Updating to .4.** On the offline update from .3 to .4, each variant replaced six JARs. Rootstock stayed unchanged in both. Lattice also stayed unchanged in the eight-mod build. The launcher kept saves and custom settings, refused the wrong pack ID and made no further changes when given the correct file again.

**Workshop in Creative.** On Hytale 0.8.3 through Hytale: Infinite, all eight installed JARs in `0.0.10-stowage.3` matched the login hashes. In the Workshop world, **Secondary** opened a held Field Pack. Right-clicking a stack of 64 empty Field Chests moved one into the pack and left 63. **Fittings** showed **INSTALL A FITTING**. Clicking Pickup on the hotbar showed **On** and four filter sample slots.

**Wear the pack in Adventure.** With the menu closed, **L** paused Pickup. The player dragged the loaded Field Pack to the **Chest** armour slot. The straps were visible, and rotating the character showed the backpack. Hovering over the pack listed one stored Field Chest and the fitting.

**Sample the held stack.** Holding the 63 chests, the player pressed **I** to open the worn pack. One chest was still inside. **Fittings** showed **Paused**. Clicking the held stack copied a sample and left all 63 in hand. Choosing **Enable** showed **On** and **Match / Exact stack**.

**What remains open.** The physical keyboard check covered I and L in Adventure. Keyboard shortcuts in Creative and a live tool swap still need testing. The client log reported rejected menu textures across the pack, including Lattice. Other screens and live multiplayer still need checks.

**Build the file yourself.** With JDK 25, run `./gradlew stowagePlaytest` in the `infinite-mods` repository. In `build/stowage-test/` use the seven-mod file from `feature/stowage` or the eight-mod file from `feature/stowage-lattice`. See [builds and pack IDs](Stowage-API.md#builds-and-pack-ids) for the two variants.

After the first trip, try [converting a loaded chest](#convert-a-small-chest), [sharing a preset](#personal-settings-and-store-cards) and [finishing a drawer](#finish-a-store).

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

**If the preview goes stale**, look for **Stock changed. Preview again.** For example, another player might take torches after you preview the trip. Changing the pack, held tag or accessible stores can also invalidate it. Confirming a stale preview moves nothing. Look for **Things changed. No transfer made. Review the refreshed preview.** Check the new quantities under **Both** before confirming again. If you move out of reach or lose access, return and reopen the screen when permitted.

## Workbench recipes

The [illustrated workshop](http://127.0.0.1:4173/#guide/stowage-recipes) lists **216 items and 172 Workbench recipes**. You can place 110 items, including 57 item stores, controllers and network blocks, nine liquid stores, six pack tiers with 36 dyed variants, the Finishing Bench and the deployed Bedroll. Choose a group or search for an item, ID or ingredient to see the materials for the recipes shown.

**Use empty ingredients.** The Adventure test used the native Workbench for all 172 recipes. With one ingredient short the bench took nothing. A complete bill produced the expected output. The Echo Drawer recipe refused a taped Drawer containing seven copper ore. Keep the loaded Drawer and use an empty one for crafting.

**Look up a bill in Kinetic.** Left-click the Workshop Field Guide. Select **Workbench** and **Makes**, then search for `@stowage #tools reinforced tape`. One craft uses six Plant Fibre, one Iron Bar and two Light Leather. Check the quantity beside the output icon. It makes **four Reinforced Tape**.

**Read the whole recipe.** Kinetic shows three ingredient lines per view. Turn the ingredient page before changing recipes. At 31265ee1b the 172 Workbench bills occupied 196 guide views with 475 ingredient lines. Making each bill once gives 175 output items because only Reinforced Tape makes four. The 44 exclusions are five pack upgrades, 36 dyed packs, two operator-issued fittings and the Column Case.

**Write a list.** Put a blank Shopping List in the next hotbar slot after the guide. For a choice such as wood planks, keep a sample on the hotbar. The test used Lightwood Planks. Select **Write list**. It copies the ingredients for one craft and leaves a written list alone. Try the [competing orders](#feed-a-drawer-and-read-its-signals) with two separate lists.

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

<img src="data/stowage/Stowage_Iron_Pack.png" alt="" width="42"> **Iron Pack** has no Workbench recipe. Applying one Iron Kit to an open Field Pack consumes the kit. All five [higher pack tiers](#wear-and-upgrade-a-pack) use this method. Choose **Dyed packs** to see [canvas colours](#open-and-equip-a-pack). The 36 dyed shells also have no Workbench recipe.

For a new higher tier chest, barrel, Limited Barrel, Travel Trunk or cistern, add one kit of the target metal to the Field recipe. For example, an Iron Chest takes 8 wood planks, 2 Plant Fibre and an Iron Kit. To keep goods in an existing item store, [apply the kit in place](#upgrade-or-move-a-store).

For conversion, personal settings and finishes, use the same **Workbench → Tinkering** category. Each recipe makes one item.

| Item | Materials | Use |
| --- | --- | --- |
| <img src="data/stowage/Stowage_Field_Kit.png" alt="" width="36"> Field Kit | 4 wood planks + 2 Plant Fibre | [Convert a small chest](#convert-a-small-chest) |
| <img src="data/stowage/Stowage_Store_Card.png" alt="" width="36"> Store Card | 1 wood plank + 2 Plant Fibre + 1 Copper Bar | [Share a preset](#personal-settings-and-store-cards) |
| <img src="data/stowage/Stowage_Finishing_Bench.png" alt="" width="36"> Finishing Bench | 8 wood planks + 2 Copper Bars + 3 Plant Fibre | [Design a finish](#finish-a-store) |
| <img src="data/stowage/Stowage_Finishing_Brush.png" alt="" width="36"> Finishing Brush | 2 Sticks + 3 Plant Fibre + 1 Copper Bar | [Preview and apply colours](#compare-body-and-trim) |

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
4. **Choose fittings.** In **Move**, click a fitting in your inventory to install it. Click an occupied socket to recover its fitting with space free. Each role fits once. Choose [Fittings](#fittings-and-filters) to change its rules. Iron has room for Deposit and Restock together. Gold adds a third socket for Pickup or Refill.

**Move** transfers as much of a stack as fits. Right-click for one. The upper arrows switch between pages of up to 27 slots. To carry another pack, install [Nesting](#nest-a-pack) first. Older Field and Iron Packs keep their protected slots when you first edit them.

**Put a pack down.** Hold the pack itself and press **Primary** to place it. Press **Use** to open it. Item pipes can move only ordinary supplies in unprotected slots through permitted faces. Leave inventory space and choose **Lift pack into inventory** before applying a kit. An ordinary break returns one pack with its contents. Active [Protection](#protect-a-pack-and-collect-drops) blocks breaking. Fold a deployed Bedroll before lifting.

### Protect a pack and collect drops

Keep a dropped pack from expiring, lift a guarded pack and choose which loose supplies to collect.

| <img src="data/stowage/Stowage_Protection.png" alt="Protection" width="106"> | <img src="data/stowage/Stowage_Pickup.png" alt="Pickup" width="106"> | <img src="data/stowage/Stowage_Advanced_Magnet.png" alt="Advanced Magnet" width="106"> |
| --- | --- | --- |
| **Protection** · Guard the pack | **Pickup** · Match nearby drops | **Advanced Magnet** · Reach eight blocks |

**Reach from a placed pack**

| Fitting | Maximum distance | Example |
| --- | --- | --- |
| Pickup | 1.25 blocks | At the pack |
| Magnet | 4 blocks | Across a path |
| Advanced Magnet | 8 blocks | Across a field |

**Make Protection.** At **Workbench → Tinkering**, combine a Blank Fitting, three Iron Bars and one Essence of Fire. Open the pack in **Move** and click the fitting to install it. In **Fittings**, check that **Protection** is enabled.

**Protect the pack.** On the ground, a guarded pack rejects native damage events and loses its despawn timer, even if the timer is added again after loading. A pack carrying a creature also has this safeguard while loose. On a placed pack, active Protection blocks ordinary damage and breaking. Use **Lift pack into inventory** instead. A freed socket can take [pack equipment](#open-and-equip-a-pack) once you remove Protection.

**Protect one slot.** Choose **Protect** and click a cargo slot to mark it with a gold bar. Automation skips that slot. This costs no socket and gives the physical pack no extra protection. You can still move the item yourself.

**Check after a restart.** The loose test pack kept seven Copper Bars. The placed one kept nine through block damage, a break attempt and fire in its cell. Removing Protection restored ordinary expiry and breaking where no other guard applied. One ordinary break returned one loaded pack.

**Know the limits.** World death rules still apply. A Fire event alone does not establish whether an ordinary drop burns up. Void loss, forced deletion, administrative replacement and separate save rollbacks can still lose a pack. See [operator recovery](#open-the-field-kit) for a drop that still exists.

**Collect at your feet.** Fit **Pickup** and give it a sample. With custom pages closed a carried pack can take just the new amount added to ordinary storage. Hotbar additions and equipment stay out. Moving or replacing the source cancels pending work. For a placed pack, measure contact range from its centre.

**Reach a distant drop.** Make a Magnet from a Blank Fitting, three Iron Bars and one unit of Blue Crystal Shards. Upgrade it with a Gold Bar and another unit of shards. Select the Magnet in **Fittings** and choose samples. The basic filter takes four and the advanced filter takes nine.

**Test six blocks away.** With a worn pack the basic Magnet left the iron alone. A claim stopped the advanced one too. With access, the advanced one collected four bars. A placed Pickup refused a different item. Both Magnets also work in placed packs.

**Check a missed pickup.** Wait for the drop’s normal pickup delay. A collector takes at most one successful stack per ten ticks. Check source access, permission at the placed pack and the [input and fitting rules](#fittings-and-filters). To collect another pack yourself, check the [four-pack limit](#open-the-field-kit).

### Open and equip a pack

**Open the right pack.** Close other menus and press **I**. Stowage checks the held pack, then the worn pack, then the hotbar in slot order and finally ordinary storage. **L** pauses or enables the fitting in the first socket when it is safe to do so. Rebind these keys and **Y** in the game controls. You can still use **Secondary** with a pack or **Primary** with a Return Tag.

**Check the bindings.** In `0.0.10-stowage.3`, look for **Open Pack**, **Toggle Fitting** and **Select Tool** in **Controls**. Personal bindings can survive a preview update. Rebind them if an earlier shortcut opens the player list or Creative. In the [Workshop check](#install-the-playtest-in-hytale-infinite), **L** paused Pickup and **I** opened the worn pack in Adventure. If a quick tap is missed, give the key one deliberate press. Creative keyboard input and a live tool swap still need testing.

**Check the tooltip.** Look for the pack name, occupied slots, fittings, gauges and first three stacks. In Adventure, rotate the character to see the loaded Field Pack and straps. Hover over the equipped pack to check the stored Field Chest and Pickup. Another mod’s display override can take precedence.

| <img src="data/stowage/Iron_Orange_Pack.png" alt="Iron Amber Pack" width="148"> | <img src="data/stowage/Iron_Green_Pack.png" alt="Iron Fern Pack" width="148"> | <img src="data/stowage/Iron_Violet_Pack.png" alt="Iron Heather Pack" width="148"> |
| --- | --- | --- |
| **Amber** · red + yellow | **Fern** · blue + yellow | **Heather** · red + blue |

**Dye the canvas.** Carry or wear the pack. Lift a placed one first. Open **Fittings → Canvas**, cycle to a colour and check the cost. Press **Dye**. Madder, Saffron and Indigo each cost one common red, yellow or blue flower respectively. For Amber use red and yellow, for Fern blue and yellow, and for Heather red and blue.

**Wash or upgrade.** Select **Original** and press **Wash** for one Plant Fibre. Reapplying the current colour costs nothing. The six colours across six tiers give 36 dyed variants. Changing colour keeps the same pack, cargo, fittings and settings. A higher kit keeps the colour. The server checked all 42 chest-slot definitions. A named pack kept eleven Copper Bars through six dyes, washing and all five upgrades while worn.

### Select a tool

**Select a tool.** In **Move**, install a **Tool Selector**. Put a pickaxe in unprotected cargo, then select an empty hotbar slot or hold a usable tool or weapon. Aim at a block within six blocks and press **Y** for the strongest suitable gathering tool. An equally good tool stays in hand. Aim at a creature within six blocks for the first eligible weapon in cargo order. A suitable weapon already in hand stays there if it passes the rule. An exact sample on the advanced selector can replace a different weapon. Ordinary supplies stay in your hand.

**Swap by hand.** Press **I**, open **Fittings**, select the Tool Selector and right-click a tool in cargo. The previous tool takes its place. Use the outer pack and leave it out of your hand. Broken tools, protected slots and blocked matches are skipped. Check the selector and Output Filter for the tool coming out and the Input Filter for the one going back. The basic selector takes four samples and the advanced one takes nine.

**Test a weapon sample.** In the server test a breastplate blocked the pack until the player freed the chest slot. Aiming at a Chicken and pressing **Y** put the matching sword in hotbar slot seven. The selector skipped an earlier protected copy.

### Fit a reservoir or cell

**Make room for a tank or cell.** Empty the last nine cargo slots and remove their protection before fitting each unit in **Move**. Each takes one socket and nine slots. An Iron Pack with a **Reservoir** and an **Energy Cell** has 36 usable slots left. Empty a unit before pausing or removing it. Removing it restores the slots.

| Fitting | Standard | Advanced |
| --- | --- | --- |
| Reservoir | 8,000 mB | 32,000 mB |
| Energy Cell | 100,000 E | 500,000 E |
| Cell transfer limit | 1,024 E per transfer | 4,096 E per transfer |

**Exchange liquid.** Select the Reservoir in **Fittings**. Left-click a single compatible bucket or canister in your hotbar, pockets or unprotected cargo. Manual exchange still works with automatic flow off. A full container pours into the tank and an empty one takes liquid out. Check the gauge. Only one liquid fits at a time and the container stays in its slot.

**Choose a service slot.** Each unit starts on **Cargo slot 1** in **Manual**. Right-click an unprotected cargo slot to select it, then switch to **Automatic**. The two units can use different slots. Set **Flow** to **Input** to empty containers into the tank or **Output** to fill them. **Both** and **Off** leave automatic tank service idle. **Off** also suspends automatic charging.

**Connect a pipe or cable.** Choose **All faces** or a world face and set **Flow**. Only a placed pack exposes these connections. Select the Energy Cell and left-click one compatible tool in your hotbar, pockets or unprotected cargo. A tool can take less than the cell offers. Try [pumping water and charging two drills](#pump-water-and-charge-two-drills).

**Read a placed pack.** An active Reservoir shows its exact mB in cyan to the left of the cargo grid. An active Energy Cell shows E in amber on the right. The first of ten marks lights even for a trace. The last lights only when full. Check the gauge or item preview for the balance. The small fitting models on the pockets are display badges.

**Keep the menu open.** A pipe or cable can change just the level while you watch. An outside cargo edit closes the menu so an old click cannot take a different stack. Changing a unit’s face or flow disconnects the old pipe or cable even if you switch back. Reconnect that unit. Empty it before pausing or removing it.

**Check a charge.** With 1,500 E in the cell, the Circuitry Electric Drill took 512 E and left 988 E. The drill switched to its low-charge model. See the [seven-mod trial](#compatibility) for port settings after reload.

**If a tool refuses power.** A failed charge leaves the tool and cell unchanged. Other packs can still charge. The [independent lens trial](#test-an-add-on-against-stowage) shows how to check the balance after an interruption.

**Make the fittings.** Choose **Pack tools, tanks and cells** in the [workshop](http://127.0.0.1:4173/#guide/stowage-recipes). At **Workbench → Tinkering** each standard recipe starts with one [Blank Fitting](#fittings-and-filters). Each advanced recipe uses the corresponding standard fitting.

| Fitting | Add to a Blank Fitting | Add to the standard fitting |
| --- | --- | --- |
| <img src="data/stowage/Stowage_Tool_Selector.png" alt="" width="36"> Tool Selector | 2 Iron Bars + 2 Light Leather | 1 Gold Bar + 1 unit of Blue Crystal Shards |
| <img src="data/stowage/Stowage_Reservoir.png" alt="" width="36"> Reservoir | 4 Copper Bars + 2 units of Blue Crystal Shards | 4 Gold Bars + 4 units of Blue Crystal Shards |
| <img src="data/stowage/Stowage_Energy_Cell.png" alt="" width="36"> Energy Cell | 4 Iron Bars + 3 units of Blue Crystal Shards | 5 Gold Bars + 5 units of Blue Crystal Shards |

### Pump water and charge two drills

Use three Gold Pack sockets for a Reservoir, an Energy Cell and a Pump. Give the bucket and the drill different cargo slots.

| <img src="data/stowage/Stowage_Reservoir.png" alt="Reservoir" width="106"> | <img src="data/stowage/Stowage_Energy_Cell.png" alt="Energy Cell" width="106"> | <img src="data/stowage/Stowage_Pump.png" alt="Pump" width="106"> |
| --- | --- | --- |
| **Reservoir** · Bucket in slot 3 | **Energy Cell** · Drill in slot 5 | **Pump** · Pull from above |

**Water in the pack**

| Step | Change | Balance |
| --- | --- | --- |
| Hotbar bucket | +1,000 mB | 1,000 mB |
| Fill a pocket bucket | −1,000 mB | 0 mB |
| Pour it back | +1,000 mB | 1,000 mB |
| Bucket in slot 3 | +1,000 mB | 2,000 mB |
| Three pump strokes | +750 mB | 2,750 mB |

**Start with an empty tank.** Fit the three parts in **Move**. Keep the last 18 cargo slots empty and unprotected before fitting the two units. In **Fittings** select the Reservoir. Left-click a full water bucket on your hotbar. Click an empty bucket in your pockets, then click it again. Each exchange replaces one bucket in its own slot.

**Choose a bucket.** Put full buckets in cargo slots 1 and 3. Right-click slot 3 with the Reservoir selected. Switch **Cargo slot 3** to **Automatic** and set **Flow** to **Input**. Close the menu. Slot 3 should hold an empty bucket. The full one in slot 1 stays put.

**Try a different slot.** Protect slot 4 and try to select it. The old selection stays in place. Unprotect a slot before choosing it. Use **Output** to fill an empty bucket. **Both** and **Off** suspend automatic bucket exchanges.

**Charge two tools.** With Circuitry installed, start with 2,048 E in the cell and two empty Electric Drills. Select the cell and left-click one on your hotbar for 512 E. Put the second in cargo slot 5. Right-click that slot and choose **Automatic** with flow enabled. Close the menu. Three transfers of 512 E put 1,536 E in the second drill and empty the cell.

**Read the gauges.** The standalone trial had no Circuitry drills and kept the full 2,048 E. Check the gauge and item preview for the balance. The pocket badges identify the installed units. They cannot be collected and show no fill level.

**Pull from above.** Place the pack and a Field Cistern containing 750 mB of water immediately above it. Allow input at the Reservoir’s top face. In the Pump’s [transfer settings](#move-supplies-on-a-timer), change the top face from closed to **Pull in**. Leave the other faces closed.

**Check the result.** A denied neighbour kept all 750 mB. With permission, three steps of 250 mB emptied the cistern. Lifting the pack closed the old port. After placing it again and restarting, the Reservoir still held 2,750 mB.

**Try the pocket badges.** In a separate Gold Pack, fit a Reservoir and an Energy Cell. Each takes nine slots. In **Fittings**, select the Reservoir and click a water bucket in cargo. Place the pack. Leave the menu open during a pipe and cable transfer, check both readings and charge a drill. Inspect both pockets from each side. Lift the pack, check the badges disappear, place it again and compare the balances.

**Compare the server readings.** The first readings in the gauge test were 1 mB and 1 E. The Reservoir filled to 8,000 mB and the cell reached 1,025 E. Taking 1,750 mB and 513 E left 6,250 mB and 512 E through restart. Both readings updated in the open menu. Inserting three Copper Ore closed it. The stale click left all three in place.

| Gold Pack test | Left · Reservoir | Right · Energy Cell |
| --- | ---: | ---: |
| First trace | 1 mB | 1 E |
| Full reservoir | 8,000 mB | 1,025 E |
| After restart | 6,250 mB | 512 E |

[Compare the ten marks at each stage](http://127.0.0.1:4173/#guide/stowage-pump-test). This guide illustration uses the server readings. Inspect the colours and pocket alignment in a game client.

**One unit keeps waiting.** Every ten ticks the pack tries automatic slot service in socket order. One success ends the pulse. Move a busy socket later to give the other unit a turn. Check for a protected slot, stacked items, a blocked output or an incompatible replacement. See [pack equipment](#open-and-equip-a-pack) for capacities. A [creature carrier](#open-the-field-kit) reserves additional slots.

### Open the field kit

**Open the panel.** Press **I** for your active carried pack or use a placed one. In the outer pack choose **Field kit** at the bottom right. The panel shows the pack ID, load and speed. Click a socket to pause or enable a fitting. **L** still toggles the first socket. The pack description and placed pack inspector show whether the Bedroll is stowed or deployed and which creature is inside.

**Fit the pack.** Choose **Camp and carriers** in the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes). Craft at **Workbench → Tinkering**. Click the fitting in **Move** or use **Secondary** on a placed pack. Each needs one socket. The [Field Kit for converting chests](#convert-a-small-chest) is a separate item.

| Fitting | Workbench materials | Cargo cost |
| --- | --- | --- |
| <img src="data/stowage/Bedroll.png" alt="" width="80"> **Bedroll** | 1 Blank Fitting, 2 Light Leather, 8 Plant Fibre | None |
| <img src="data/stowage/Creature_Carrier.png" alt="" width="80"> **Creature Carrier** | 1 Blank Fitting, 3 Iron Bars, 3 Light Leather | 9 slots |
| <img src="data/stowage/Advanced_Creature_Carrier.png" alt="" width="80"> **Advanced Creature Carrier** | 1 Creature Carrier, 4 Gold Bars, 3 Blue Crystal Shards | 18 slots |

#### Camp with a bedroll

<img src="data/stowage/Mat.png" alt="Bedroll deployed as a two-block mat" width="160">

**Make room.** Place a pack with an active Bedroll on dry, level ground. Leave two clear blocks running north–south beside it, three blocks of headroom and a separate two-block-high exit east or west of the head. Both mat cells must allow placement.

**Sleep.** Choose **Field kit → Deploy bedroll**. Close the pack and use the mat during sleep hours. A visitor with access to both the pack and mat can sleep there too, one sleeper at a time. The server controls sleep and time progression. Your respawn point stays unchanged.

**Pack up.** Wake or dismount, then choose **Fold bedroll**. A sleeper blocks folding. A disconnected sleeper frees the mat. While deployed, the Bedroll stays enabled and attached. Fold it before removing the fitting, lifting the pack or breaking it.

#### Carry a creature

**Choose a carrier.** Clear the last nine cargo slots and their protection for a Creature Carrier, or the last 18 for the advanced one. Add nine more for each fitted Reservoir or Energy Cell. Leave at least one usable slot. Both carrier grades share one role. Pausing keeps the space reserved. Remove the empty carrier to free it.

**Check the role.** The basic carrier accepts `Bunny`, `Rabbit`, `Chicken`, `Cow`, `Pig`, `Sheep`, `Goat`, `Mouse` and `Squirrel`. Advanced adds `Spider`, `Spider_Cave`, `Scorpion`, `Rat` and `Bear_Grizzly`.

**Check the animal’s size.** Even an **Advanced Creature Carrier** can refuse a large grizzly. Its whole body must fit the release area with room to spare. Leave an oversized bear where it is and look for a smaller one.

**Catch one creature.** Lift the pack first. Aim directly at an eligible wild creature within five blocks, press **I** and choose **Field kit → Catch creature**. The panel shows the creature’s role and the first eight characters of its keeper’s ID. Players, bosses, companions, mounts and passengers, creatures with storage, equipment or cargo, and reserved, dying, invulnerable or despawning targets are excluded. Claims and incompatible saved data can also block capture.

**Release.** Carry the pack back to the capture world. Aim at solid ground within five blocks, stand outside the landing area and choose **Release**. Leave a dry 3 × 3 area clear to a height of three blocks. Every cell must permit placement. A blocked release keeps the animal. Only its keeper or an authorised operator can release it.

**Try a restart.** On a test world catch an eligible animal, place the occupied pack and save. Restart, lift the pack and release on a clear patch. Check that one animal returns and that the pack still opens. Try this on a client to check aiming and clearance.

**What the server checked.** The server refused capture for all 14 roles while each animal wore a test add-on bag. After the bag was removed, each creature spent a restart in a separate placed pack. Each returned once with its original UUID. Copied receipts failed. A maximum-size grizzly stayed in the world.

**If a transfer stops.** Keep the receipt and the matching world, player and carrier backups. A test moved the pack during capture. The original Pig returned and retrying caught it once. An interrupted release left one live Pig. Replaying the receipt failed. A disconnect with another pack’s child open preserved the two outer packs and the child’s thirteen Copper Bars.

**Keep the pack safe.** An occupied carrier stays enabled and cannot be removed. Its pack cannot go inside another pack or join shared storage. You can still place, lift or upgrade it and use the remaining slots. A dropped occupied pack resists damage and despawning. The world’s death rules still apply.

#### Manage lists and load

**Save a template.** Use the arrows to select one of four personal templates. Enter a name of 1–20 characters and choose **Save list + guards**. Press again to overwrite. Choose **Apply template** twice to replace the packing list and protected slots. A protected slot outside the new pack’s capacity cancels the whole change. Cargo, fittings, identities and creatures stay out of templates.

**Check your load.** Count worn, carried and nested packs. Up to two keep full speed. Three give 90% speed and four give 80%. This affects walking, running and crouching forwards, backwards and sideways. The sprint penalty applies only when moving forwards. Lifting, interactive pickup and operator recovery stop at four. If another inventory system adds more, each extra pack costs ten percentage points down to 50%. No pack is ejected. Lighten the load to restore speed.

**Wait for a pickup.** Walking over a loose pack also checks the four-pack limit. If two drops arrive at once, only one can fill the last place. If someone nearby is at the limit, ask them to step away. A drop offered to several players waits until each has room. An ordinary drop can still expire while you wait.

**Keep a speed bonus.** Stowage scales your current ground speed. Four packs turn a 1.25 multiplier into 1.00. Changing that bonus to 1.50 gives 1.20 with the same load. Lightening the load to two packs restores 1.50.

**Look in stashes.** An eligible zone or portal stash has a 1 in 32 chance to add a Field Pack with three Plant Fibre. Its usual loot must already have generated, with something inside and a slot free.

**Spot a scout.** Eligible unarmoured scouts have a 1 in 128 chance on spawn to wear a Field Pack with three Plant Fibre and a Bedroll. Look for Trork Unarmed, Hunter or Sentry, or Outlander Hunter, Peon or Stalker. The equipped pack drops once on death.

**Read the survey.** Two fresh void worlds used fixed locations and creature identities. Each had 128 generated chests and 256 Trork Unarmed scouts. Seed `20261230` gave two packs in chests and five worn packs. Seed `20261231` gave two and four respectively. The nine equipped scouts each dropped their original pack once. The next boot checked the chests and collected items. These samples cannot tell you how often a biome generates eligible stashes or scouts.

**Check natural stashes.** Two fresh worlds used the default terrain generator. Each survey covered 1,024 chunk columns around spawn without placing containers or adding loot. Seed `1798597021323` contained 360 native containers, 328 eligible stashes and ten Field Packs. Seed `1798597129259` contained 349 containers, 295 eligible stashes and twelve packs.

**Check after restart.** Each of the 22 distinct packs held three Plant Fibre. All 709 containers kept the same items and quantities in the same slots, including the original pack IDs. These are samples from 623 eligible stashes. Automatic NPC spawning was off, so the surveys tell us nothing about natural scout numbers.

**Recover a drop.** With `stowage.wilds.recover`, open a pack and choose **Recover drop** within five blocks of a loose pack. This moves the original to the operator, subject to local access, inventory space and the carry limit. It cannot recreate lost inventory.

**Confirm a live animal.** If the original animal has already returned, an operator with `stowage.wilds.recover` can aim at it within five blocks and choose **Field kit → Rescue animal** twice. The role, identity and local use permission must match. This clears the receipt without spawning anything. For a locked record with no visible original, preserve the save and check the coordinated backup.

**Rescue an animal.** With the same permission, carry the occupied pack and choose **Rescue animal** twice. The same world and clearance checks apply. An already retired receipt can be cleared without creating a second creature. Both operator actions are logged. If a record is missing or interrupted, keep the original pack and [check the backups](Stowage-API.md#camp-and-creature-records).

### Keep supplies on hand

- **Pickup** in Default mode matches an exact variant already in the pack or on its list. With custom screens closed, only the newly added quantity in ordinary storage is eligible. Existing stacks and hotbar additions stay put. Pickup can collect beyond a list target.
- **Set list** copies the amount of a supply stack from your pack, inventory or hotbar. Each of the nine entries can request up to one native stack. The amount controls stay hidden until you select an entry. Then use **-1**, **+1**, **16**, **Max** or **Clear**. Right-click an entry to remove it.
- **Protect** toggles a slot, even an empty one. A gold bar marks it. Automatic transfers skip that slot. Its contents still count towards the target. You can move them manually. Equipment, items with durability, fittings, tape, upgrade kits and Return Tags are ineligible for the packing list and automatic transfers.

**Refill your hotbar.** Make **Refill** at **Workbench → Tinkering** with 2 Copper Bars and 2 Plant Fibre. If Pickup fills your only socket, remove it first. Fit Refill, put three torches on your hotbar, keep matching torches in the pack and set the torch target to **16**. Press **Refill matching hotbar stacks** in the pack. Up to 13 torches move from unprotected pack slots to the hotbar. Press again at 16 and that stack stays put.

The button checks each existing hotbar stack in slot order. Two stacks of torches can each reach 16 if you have enough supplies. Unlisted supplies top up to their native stack limit. Empty slots stay empty. To bring more torches **into the pack** from a store, use [Restock](#local-stores).

**Try five rules together.** Fit Advanced Deposit, Advanced Restock, Refill, an Input Filter and an Advanced Output Filter in an Adamantite Pack. Start with nine Iron Bars and five Stone. Set targets of two Iron Bars, seven Copper Bars and four Plant Fibre.

**Choose the samples.** In **Fittings**, allow iron and stone for Deposit, copper and fibre for Restock and copper and stone for Refill. Allow only copper through the Input Filter and only iron and copper through the Output Filter. The five Stone stay in the pack and the fibre stays in the chest.

**Check the amounts.** Fill an Iron Chest with eight Copper Bars, nine Plant Fibre, a full stack of Iron Bars and enough Stone to fill every remaining space. Preview **Both** and confirm. The chest supplies seven Copper Bars and initially accepts no iron. Remove seven Iron Bars and repeat to let the chest take exactly seven. Press **Refill** twice on a hotbar stack of two Copper Bars. It takes five in total and leaves two in the pack.

### Fittings and filters

| <img src="data/stowage/Stowage_Input_Filter.png" alt="Input Filter" width="56"> | <img src="data/stowage/Stowage_Advanced_Pickup.png" alt="Advanced Pickup" width="56"> | <img src="data/stowage/Stowage_Nesting.png" alt="Nesting" width="56"> |
| :---: | :---: | :---: |
| **Input Filter** · incoming items | **Advanced Pickup** · nine samples | **Nesting** · one level |

At **Workbench → Tinkering**, combine one Copper Bar and two Plant Fibre for a **Blank Fitting**. Add one Light Leather for an **Input Filter** or one Iron Bar for an **Output Filter**. To make an advanced Pickup, Deposit, Restock, Refill, Input Filter or Output Filter, combine the basic fitting with one Gold Bar and one unit of Blue Crystal Shards. The [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes) mark fittings awaiting a gameplay check as **Recipe only**.

1. **Pack.** Install or remove fittings in **Move**, then choose **Fittings** to edit them. With an empty socket selected in **Fittings**, click a fitting in your inventory or hotbar to install it. Select its socket to adjust it. To remove it, choose **Back** and click the occupied socket with space free. For the [Adventure example](#install-the-playtest-in-hytale-infinite), choose paused Pickup, click a held Field Chest stack to copy a sample, then choose **Enable**. Check that **On** and **Match / Exact stack** appear. Type a label of up to 32 characters and press **Rename**. Save a blank label to restore the tier name.
2. **Store.** Open **Fittings** above the inventory in a chest, ordinary or Limited Barrel or placed Travel Trunk. Click a compatible fitting in your inventory to install it. Right-click a socket to remove it. Each half of a chest pair has its own sockets. From Field to Adamantite, a store has **1, 1, 2, 3, 4 or 5** sockets. [Drawer hardware](#drawer-capacity-and-utilities) is separate.
3. **Try a shortcut.** Hold an Input Filter and press **Secondary** on a nearby store or placed pack. Each role fits once, even across grades. Select a socket, use the arrows to swap positions and choose **Pause** or **Enable**. A paused fitting keeps its settings and occupies its socket. Leave space before removing a fitting. Its settings travel with it. [Disposal](#review-a-disposal-rule) always needs a fresh review after installation.
4. **Try a copper filter.** Select the Input Filter, then click a Copper Bar in your inventory or the open tray. This copies a sample and switches Default or In stock to **Exact stack**. With **Allow**, try depositing copper and iron. Copper should go in and iron should stay with you. Switch to **Deny** to reverse the rule.

| Filter | Samples | Match modes |
| --- | ---: | --- |
| Basic | 4 | Default, Exact stack, Item type, In stock |
| Advanced | 9 | All basic modes plus Category, Source mod, Item data, Durability and Shared tag |

**Default** adds no extra rule. Default Pickup uses the pack or list. **Exact stack** compares the variant regardless of quantity. **Item type** follows the ID. **In stock** uses existing contents. Advanced rules can match a category, source mod or shared tag. **Item data** compares metadata for the same type. **Durability** checks current and maximum durability for that type.

Click a sample to clear it. In a sample mode, an empty Allow list blocks everything and an empty Deny list allows everything. **Restore default filter** clears the samples and resets matching. A sample cannot be withdrawn.

**Input Filter** checks incoming supplies, including pack Pickup and Restock. **Output Filter** checks outgoing automation, Deposit and Refill. Each pack action also checks its own rule. If a preview says **Filtered**, check both rules. A paused filter adds no restriction. Use **Move** for manual recovery.

### Nest a pack

1. Craft **Nesting** with one Blank Fitting, four Light Leather and two Gold Bars. Install it in the outer pack. In **Move**, click another pack in your inventory to put it inside.
2. Right-click that pack in the grid to open it. Choose **Outer pack** to return. Left-click the child in Move to take it out.
3. Try Nesting and Pickup in an Iron Pack and Pickup in a Field Pack. Add the same copper sample to both Pickup filters and nest the Field Pack. Select Nesting in **Fittings** and switch between **Pick up in parent first** and **Pick up in child first**. Close the screen and collect more copper. The first eligible pack takes what fits and the next can take the rest.

Check the outer Input Filter first. Each child needs its own enabled Pickup and must pass its own input rule. Children are tried in slot order, skipping protected child slots. Nesting allows one level. A child cannot carry Nesting or another pack. Self-storage, duplicate identities, unsafe bags and automatic nesting are refused. Remove every child before pausing or removing Nesting.

**Leave old stock alone.** The test started with three Iron Bars in pockets and two in the child. With child first, two additions of two and four took the child to eight. The three in pockets stayed there. A refused placement, retry and lift returned the same parent and child.

### Feeding and consumables

| Fitting | Workbench materials | Samples |
| --- | --- | --- |
| <img src="data/stowage/Feeding.png" alt="" width="80"> **Feeding** | 1 Blank Fitting, 2 Light Leather, 4 Plant Fibre | 4 |
| <img src="data/stowage/Advanced_Feeding.png" alt="" width="80"> **Advanced Feeding** | 1 Feeding, 2 Gold Bars, 1 unit of Blue Crystal Shards | 9 |
| <img src="data/stowage/Consumable.png" alt="" width="80"> **Consumable** | 1 Blank Fitting, 2 Copper Bars, 1 Empty Potion Bottle | 4 |
| <img src="data/stowage/Advanced_Consumable.png" alt="" width="80"> **Advanced Consumable** | 1 Consumable, 2 Gold Bars, 1 unit of Blue Crystal Shards | 9 |
| <img src="data/stowage/Experience_Pump.png" alt="" width="80"> **Experience Pump** | 1 Blank Fitting, 3 Copper Bars, 2 Blue Crystal Shards, 2 Gold Bars | 4 |

**Fit a service.** At **Workbench → Tinkering**, make a Blank Fitting from one Copper Bar and two Plant Fibre. Choose **Personal services** in the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes). Install from your inventory in an outer pack or in a store’s **Fittings** screen. You can also use **Secondary** on a compatible block.

**Choose a dose.** Stand up in Adventure mode. Open **Fittings**, select the socket and set an allow or deny [filter](#fittings-and-filters). Click cargo, inventory or hotbar samples. Feeding and Consumable take four samples each, or nine with the advanced grade. Choose **Feeding** or **Consumables** beside **Back**. Cycle the condition with the top button.

**Preview before spending.** Put food or potions in unprotected cargo. Click a slot or leave **First eligible slot** selected. **Preview** shows the input, result or returned container and any cost. Close to cancel. **Confirm** checks the stock, effects, costs and access again. If the offer changes, read the new preview before confirming again.

**Check the tray.** Only the selected physical tray or outer pack pays. The service skips protected, reserved, remembered, sort-excluded and [linked Compression slots](#link-slots-with-compression). Both input and output filters apply. It cannot borrow from a joined half, controller, shared channel, nested pack, worn equipment or another player.

**Try Feeding.** On Hytale 0.8.3 Feeding responds to missing health. There is no default hunger meter. Choose health below 50% or 75%. Advanced Feeding adds 95%. Bread and other simple foods give an instant heal. Corn and supported fruits such as apples add raw regeneration.

**Keep existing buffs.** Grilled fish, cooked wildmeat, cooked vegetables, supported kebabs, salads and pies can also grant regeneration and a meat or fruit and vegetable buff. Existing food buffs stay in place. Modified servings, unsupported foods and decorative or scripted potions are skipped.

**Try Consumables.** Choose health below 50%, stamina below 40% or **Poisoned**. Advanced Consumable adds 75% and 95% health and 70% stamina. A health potion heals and regenerates. A stamina potion restores stamina immediately. Antidote clears ordinary or stacked poison and grants immunity.

**Leave room for the bottle.** Lesser and small potions return a small empty bottle. Other supported sizes and Antidote return an ordinary empty bottle. If the bottle cannot fit, the dose stays put. Try previewing a stack of two lesser potions with all other slots full.

**Use an add-on serving.** For a registered plain food, health or stamina item, select one sample and preview it by hand. For automatic use, choose **Allow** and **Exact stack** or **Item type** for that sample before **Enable auto**. A broad rule cannot authorise the dose. Leave room for its empty vessel even when a second serving stays in the stack.

**Wait for the cooldown.** Fitted doses share a three-second delay per player. Health potions also have a 15-second cooldown and stamina potions 30 seconds. Starting a native drink reserves the same category for that time plus two seconds, even if interrupted. A fitted potion also blocks a native drink of that category during its cooldown.

**Test one serving.** On the headless server a fitted health dose blocked a native health drink. Starting a native stamina drink blocked a second stamina dose from the fitting. The test-only Tonic restored health and returned one Cup. The harmful Draught was refused. Neither a blocked return nor a repeated click during cooldown spent another dose.

**Poison myself.** This Advanced Feeding option requires `stowage.services.harmful`. It needs an explicitly selected glowing mushroom, a warning and a second deliberate click. It applies two seconds of poison to your character. It cannot run automatically.

**Enable automatic use.** For Feeding, Consumables or the [Experience Pump](#store-experience-and-mend-gear), choose **Enable auto** then **Confirm auto**. Close the page to start. This saves the condition or mode and target level for you, this fitting and this host. Automatic use checks all matching cargo here, even if you selected one slot for a manual preview.

**Stay in range.** Checks run once a second in Adventure mode. Carry the active pack or stay within three blocks of the authorised placement. An open custom page, blocked lid, denied claim, paused fitting or missing host stops work. A store needs its automation sides open.

**Check after reconnecting.** Open **Consumables** and choose **Stop auto** to withdraw approval. In the trial a saved approval worked after restart. Once stopped, low health and a second login spent nothing. Closing the page alone leaves an approved service enabled.

**Withdraw consent.** Each player can enable one host per service. Choose **Stop auto** or **Stop other host** before changing settings or switching hosts. Handing over the pack or moving the fitting cannot transfer consent. [Portable trades](#portable-anvil-and-smithy) always need manual confirmation.

### Portable Anvil and Smithy

| Pack fitting | Workbench materials | Use |
| --- | --- | --- |
| <img src="data/stowage/Portable_Anvil.png" alt="" width="80"> **Portable Anvil** | 1 Blank Fitting, 6 Iron Bars, 1 Light Leather | Repair, rename or combine |
| <img src="data/stowage/Portable_Smithy.png" alt="" width="80"> **Portable Smithy** | 1 Blank Fitting, 4 Iron Bars, 3 Gold Bars, 1 Light Leather | Upgrade metal gear |

**Prepare a pack.** Choose **Portable trades** in the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes) and craft at **Workbench → Tinkering**. Install one or both fittings in an outer pack, carried or placed. An Iron Pack fits both. Put the gear and the materials in unprotected cargo in that pack.

**Check the offer.** In **Fittings** select the socket, then **Anvil** or **Smithy** beside **Back**. Cycle the top button and click the target in cargo. **Preview** shows the result and costs. Close to cancel. **Confirm** checks the current offer before payment. A changed quote needs a fresh confirmation. Trades never run automatically.

**Repair.** Cycle the repair kit on the Anvil. The maximum durability penalty rates are Iron 10%, Crude 20%, Rare 15% and Goblin 0%. The loss depends on the damage. For example, an Iron kit on an item with 50 of its original 100 durability restores it to 95. Check the new maximum before spending one kit. A repair with no gain costs nothing.

**Rename.** Choose **Rename**, select the gear and enter 1–28 characters. One Plant Fibre pays for the new name. The description and other item data stay with the gear.

**Combine.** Choose **Combine**, click the target, then right-click the plain matching donor you want to spend. Otherwise the preview picks the first eligible donor. Its remaining durability fills the target up to its current maximum. Any excess is lost.

**Upgrade to next metal.** In **Smithy** select a standard tool, weapon or armour piece. Follow Copper → Iron → Thorium → Cobalt → Adamantite one step at a time where a recipe exists. The trade consumes the old item and the full crafting bill. Unused materials stay in cargo. The result keeps a custom name and the remaining durability fraction, rounded down.

**Check the smithy tier.** Field, Copper and Iron packs offer tier 1. Gold gives tier 2. Cobalt and Adamantite give tier 3. The Smithy checks known recipes, Memories and access to the Workbench, Weapon Bench or Armour Bench recipe.

**Why is the upgrade unavailable?** The Smithy needs an unambiguous single output with fixed item costs and no heat, fuel or special augment. A changed maximum durability, enchantments or other special item data can block the trade. Check the [Experience Pump](#store-experience-and-mend-gear) for gear with Mending.

### Store experience and mend gear

<img src="data/stowage/Experience_Pump.png" alt="Experience Pump fitting" width="140">

| Mode | Above target | Below target |
| --- | --- | --- |
| **Store surplus XP** | Fill a capsule | Wait |
| **Draw XP to target** | Wait | Draw from a capsule |
| **Mend with surplus XP** | Repair eligible gear | Wait |
| **Balance to level** | Fill a capsule | Draw from a capsule |

**Choose a provider.** The Experience Pump needs exactly one compatible XP provider. Rootstock supplies the personal reserve, level thresholds, [Experience Capsules and Mending](http://127.0.0.1:4173/#guide/rootstock-scrolls). With just Infinite API and Stowage, or with several providers, **No unique XP provider** means the pump cannot exchange points. The [ordinary Pump](#move-supplies-on-a-timer) handles fluids separately.

**Fit the pump.** At **Workbench → Tinkering**, combine 1 Blank Fitting, 3 Copper Bars, 2 Blue Crystal Shards and 2 Gold Bars. Install in an outer pack or store. Put a compatible capsule or Mending item in eligible cargo. In **Fittings**, select the socket, check the filter and choose **Experience** beside **Back**.

**Set a target.** Cycle the operation with the top button. Enter a whole level from 0 to 999 or use the minus and plus buttons. Select a slot or use **First eligible slot**. Check the point totals in **Preview**, then **Confirm**. Each item operation changes one vessel or piece of gear in its original slot. A full tray can work. A locked Limited Barrel must accept the changed vessel.

**Start with 1,200 XP.** To repeat the Rootstock trial, start with no personal XP and a full capsule in a Field Pack. **Draw XP to target** at level 10 moves 160 XP to you and leaves 1,040 in the capsule.

**Mend and balance.** Set **Mend with surplus XP** to level 0. Mending restores up to two durability per point, rounding the cost up. Seven missing durability costs four XP, leaving 156. **Balance to level** at level 5 leaves you with 55 and the capsule with 1,141.

**Try an automatic refill.** Fit a second Experience Pump in an Iron Barrel with an empty capsule. **Store surplus XP** at level 0 moves the 55 points into it. Choose **Draw XP to target** at level 3, then **Enable auto** and **Confirm auto**. Close the page and stay within three blocks. The barrel retains 28 points and you regain 27.

**Check the total.** After restart the two capsules held 1,141 and 28 points. The player held 27 and had spent four on Mending. Together they account for all 1,200 points.

**Use a tank.** For the three liquid modes, [store and draw liquid XP](#store-and-draw-liquid-xp) using a fitted Reservoir or a compatible tank underneath. Start a separate example before combining balances.

**If nothing moves.** A stale balance, missing provider, unsupported or altered container, denied access or satisfied target spends nothing. Automatic use stays tied to the original provider. Follow the [personal consent rules](#feeding-and-consumables) to stop it or change the target.

### Store and draw liquid XP

Use an Experience Pump and one compatible tank to save spare points or reach a target level. Try the Rootstock example with an Iron Barrel above a Field Cistern.

| <img src="data/stowage/Stowage_Experience_Pump.png" alt="Experience Pump" width="106"> | <img src="data/stowage/Iron_Barrel.png" alt="Iron Barrel" width="106"> | <img src="data/stowage/Field_Cistern.png" alt="Field Cistern" width="106"> |
| --- | --- | --- |
| **Experience Pump** · Choose the target | **Iron Barrel** · Fit the pump here | **Field Cistern** · Place underneath |

**Draw to level 10 with Rootstock**

| Step | Personal XP | XP in tank |
| --- | --- | --- |
| Start at level 0 | 0 points | 1,600 mB |
| First draw | 100 points | 600 mB |
| Second draw | 160 points | 0 mB |

**Choose one account.** The [Experience Pump](#store-experience-and-mend-gear) needs exactly one progression provider that supports liquid XP. Rootstock prices a point at 10 mB. Water, liquid from a different provider and liquid bought at an earlier rate cannot pay. If the provider disappears, leave the tank intact.

**Connect one tank.** Place the barrel on a compatible tank. Install the Experience Pump in **Move** on a pack or in **Fittings** on the barrel. On a store or placed pack without a Reservoir, the pump checks the tank immediately underneath. Both faces must allow access for you and for automation. Keep all sections and both ends of a cistern column loaded.

**Try a pack instead.** Fit both an Experience Pump and a Reservoir. The pack always checks its own Reservoir first, even when placed. If that unit is paused, closed or incompatible, the operation stops. To use the tank below instead, empty and remove the Reservoir first.

**Pick a mode.** Select the pump in **Fittings**. Restore the default item filter, open **Experience** and cycle past the four item modes. Enter a target **level** from 0 to 999. **Store XP in tank** deposits points above the target. **Draw XP from tank** makes up a shortfall. **Balance XP with tank** checks which way to move each time.

**Read the quote.** Choose **Preview**. Check the personal points before and after, the rate and the volume change. **Confirm** moves up to 1,000 mB in whole points. Each automatic pulse has the same limit. Leave any fraction of a point in the tank. Review again if the balance, level or host changes.

**Make two draws.** With Rootstock, start at level 0 with 1,600 mB of matching XP in the tank. Set level 10. The first draw transfers 100 points. Preview again and take the remaining 60. Further draws at the target spend nothing. Moving liquid through a pipe alone gives no personal XP.

**Authorise one tank.** Choose **Enable auto** then **Confirm auto**. Follow the [personal service rules](#feeding-and-consumables). Losing access, replacing the tank or changing a column member stops transfers. Use **Stop other host** to clear the old binding before authorising the new one.

**Check a saved balance.** In a separate Rootstock trial, 1,040 points remained in a capsule, 27 on the player, 1,050 mB under the barrel and 280 mB in the pack. At 10 mB per point those amounts account for the original 1,200 points after restart. Follow the [six-step Rootstock XP check](https://github.com/404Developer/infinite-mods/blob/adecde0b6c347ddfacb1d4feb403eb66d41cc080/mods/stowage/SERVICES.md#check-a-rootstock-transfer-after-restart) to compare your balances after each transfer. See the [independent add-on](#test-an-add-on-against-stowage) for a seven-mB example.

**No tank offer?** An ordinary pipe connection alone cannot settle a player payment. Check the tank, the filter, the provider and both permissions. For capsule use or Mending, choose an [item mode](#store-experience-and-mend-gear).

### Listen to a Field Reel

| Item | Workbench materials | Capacity or title |
| --- | --- | --- |
| <img src="data/stowage/Reel_Player.png" alt="" width="80"> **Reel Player** | 1 Blank Fitting, 3 Copper Bars, 1 unit of Blue Crystal Shards | 1 reel |
| <img src="data/stowage/Advanced_Reel_Player.png" alt="" width="80"> **Advanced Reel Player** | 1 Reel Player, 3 Gold Bars, 3 Blue Crystal Shards | 12 reels |
| <img src="data/stowage/Field_Reel_Rain.png" alt="" width="80"> **Field Reel Rain** | 2 Plant Fibre, 1 Copper Bar, 1 unit of Blue Crystal Shards | Rain on Canvas |
| <img src="data/stowage/Field_Reel_Hearth.png" alt="" width="80"> **Field Reel Hearth** | 2 Plant Fibre, 1 Copper Bar, 2 Wood planks | Hearth Embers |
| <img src="data/stowage/Field_Reel_Shore.png" alt="" width="80"> **Field Reel Shore** | 2 Plant Fibre, 1 Copper Bar, 1 Iron Bar | Pebble Shore |

**Choose a player.** Choose **Field reels** in the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes) and craft at **Workbench → Tinkering**. A Reel Player holds one physical reel. The Advanced Reel Player holds up to twelve and adds **Skip** and **Shuffle**. Both fit an outer pack or a store with a free socket.

**Choose a sound.** The three original ambient reels play rain on canvas, a crackling hearth or waves on pebbles. Try **Field Reel Rain** and **Field Reel Hearth** in an Iron Barrel with the advanced player.

**Load from cargo.** Put the reels in unprotected cargo. Open **Fittings** and select the installed player. Click each reel in cargo to load it. A loaded reel leaves the cargo count and stays inside the fitting. Click a loaded reel to choose where playback starts.

**Control playback.** Press **Play**, then **Pause** and **Resume**. During playback **Restart** returns to the start of the track. **Stop** cancels upcoming effects. An effect already sent can finish, taking about 0.6 seconds.

**Set the order.** Cycle **Repeat off**, **Repeat all** and **Repeat one**. On the advanced player try **Skip** to move from Rain on Canvas to Hearth Embers, then enable **Shuffle**. Reels, the starting slot, repeat and shuffle survive a server restart. Press **Play** again to listen.

**Stay near the player.** Only the listener receives the effects. Moving more than ten blocks from the placed pack or store, losing access or disconnecting ends the session. Keep a carried pack active.

**Eject a reel.** Right-click its loaded slot to return it to cargo. Check the input filter and leave room. A second right-click on the empty slot returns nothing. Empty the player before removing the fitting.

**When a recording changes.** A partner withdrawing a recording stops the queue. Replacing it under the same item ID stays silent until you press **Play** again. If the item definition is still installed, eject it normally. In a two-player test only the listener received playback packets. The stamped original and its spare both came back.

**Listening checks.** The [server trial](#compatibility) checked packets for two simulated players. Sound quality, timing and the controls still need a graphical client. Mod authors can [register compatible reels](Stowage-API.md#personal-services-and-field-reels).

### Keep a recipe and pack the costs

| Fitting | Workbench materials | Recipes |
| --- | --- | --- |
| <img src="data/stowage/Crafting_Grid.png" alt="" width="80"> **Crafting Grid** | 1 Blank Fitting, 1 Workbench, 2 Light Leather | Fieldcraft or tier 1 |
| <img src="data/stowage/Stonecutter.png" alt="" width="80"> **Stonecutter** | 1 Blank Fitting, 1 Builder’s Workbench, 3 Iron Bars | Stone products |

**Fit a station.** Choose **Crafting and stonecutting** in the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes). Craft at **Workbench → Tinkering**. In **Fittings**, click the item in your inventory or use **Secondary** on a compatible block. Select the socket and choose **Recipes**. The Crafting Grid offers Fieldcraft and ordinary tier-one Workbench recipes.

**Choose a tray.** Use a chest, barrel, Limited Barrel, placed Travel Trunk or an outer pack. A joined chest uses only the selected half. Controllers, shared channels, drawers, the Armoury and nested packs cannot run jobs.

**Find a recipe.** Start with two oak trunks in a Field Pack. In **Find**, type `bench builders`. Use the arrows to change recipes. Spaces and underscores work alike. Clicking a plain sample in cargo, inventory or the hotbar finds recipes that use it.

**Pin the wood.** The nine cells on the left show ingredients in recipe order. The right side shows products and returns. Click the trunk cell and then an oak trunk. Right-click the cell to clear its pin. An unpinned cost can use a mixture of matching materials from several slots.

**Keep grid.** Press **Keep grid** to save the recipe and pins on the fitting. They travel with it when removed. **Clear grid** forgets the recipe and pins. In a [furnace or smoker](#smelt-ore-and-cook-with-fuel), the selected fuel and paid heat stay with the fitting.

**Pack missing.** Put four more oak trunks and three rocks in ordinary inventory. Choose **Pack missing** and check the seven items before pressing **Confirm**. This brings in only the shortfall for one batch, including any fuel. The whole delivery must fit. Equipment and hotbar samples stay put.

**Add to list.** On a pack **Add to list** sets [packing targets](#pack-and-store-controls) for one batch without moving items. Higher targets stay in place. Pin your preferred materials first. A list holds nine entries, each up to one native stack.

**Make once.** Check the offer and choose **Confirm once**. Six oak trunks and three rocks become one Builder’s Workbench. If stock changes, review the new offer before paying.

**Try stonecutting.** Fit the Stonecutter and find `stone brick stairs`. Check the brick cost, then make one batch. Only Builders recipes for stone products with IDs starting `Rock_` qualify. Two players can preview the same last brick. Only one can spend it.

**Check a partner recipe.** A server add-on can reward a completed manual batch. In the [independent test](#test-an-add-on-against-stowage), the Crafting Grid found `trial lens`. A Stopper in the last hotbar slot cancelled the recipe before payment. Removing it and choosing **Confirm once** spent three plain pearls, made one Lens and paid 211 points once. A fourth pearl marked by its maker stayed in the pack. These are test items and a test reward.

**Missing a recipe?** Check recipe knowledge, Memories and the [processing limits](Stowage-API.md#processing-and-supply). Use ordinary materials in unprotected slots. Leave room for all returns. No crafting XP is awarded on the tested data.

### Smelt ore and cook with fuel

| Fitting | Workbench materials | Bench |
| --- | --- | --- |
| <img src="data/stowage/Furnace.png" alt="" width="80"> **Furnace** | 1 Blank Fitting, 1 Furnace block, 2 Copper Bars | Tier 1 |
| <img src="data/stowage/Smoker.png" alt="" width="80"> **Smoker** | 1 Blank Fitting, 1 Campfire, 2 Iron Bars | Campfire |
| <img src="data/stowage/Blast_Furnace.png" alt="" width="80"> **Blast Furnace** | 1 Furnace fitting, 5 Copper Bars, 5 Iron Bars, 5 Thorium Bars, 5 Cobalt Bars | Tier 2 ore |
| <img src="data/stowage/Automatic_Furnace.png" alt="" width="80"> **Automatic Furnace** | 1 Furnace fitting, 2 Gold Bars, 1 unit of Blue Crystal Shards | Tier 1 |
| <img src="data/stowage/Automatic_Smoker.png" alt="" width="80"> **Automatic Smoker** | 1 Smoker fitting, 2 Gold Bars, 1 unit of Blue Crystal Shards | Campfire |
| <img src="data/stowage/Automatic_Blast_Furnace.png" alt="" width="80"> **Automatic Blast Furnace** | 1 Blast Furnace fitting, 2 Gold Bars, 1 unit of Blue Crystal Shards | Tier 2 ore |

**Choose the fitting.** Filter the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes) by **Furnaces and smokers**. Craft at **Workbench → Tinkering**. Install one version of a role in a [local tray or pack](#keep-a-recipe-and-pack-the-costs). Select it in **Fittings** and choose **Recipes**. The Smoker uses Campfire recipes. The Blast Furnace uses tier-two Furnace timing.

**Pick ore by input.** With Circuitry and Kinetic installed, `bar silver` can find dust and crushed silver recipes with different costs. Click a silver ore sample or search `ore silver`. Check the left cell for the ore and the Furnace time of four seconds. A Blast Furnace accepts only a single ore ingredient producing a bar.

**Choose a fuel.** Right-click a valid sample to change the default charcoal. Put that fuel in local cargo or use **Pack missing**. The fitting’s filter tests ingredients separately from fuel. Check the time, costs and returns. Choose **Make once** then **Confirm once**.

**Furnace from cold.** One copper ore takes ten seconds and three sticks. You get one Copper Bar and one charcoal, with two seconds of heat left.

**Blast Furnace from cold.** The same ore takes seven seconds and two sticks. You get one Copper Bar and one charcoal, with one second of heat left.

**Smoker from cold.** One stick cooks a raw fish in two seconds. The remaining two seconds of heat can cook a second fish.

**Count the returns.** Two eligible sticks earn one charcoal. Unused heat and progress towards the next return carry across batches. Burning charcoal earns no charcoal. Leave room for both the product and any return.

**Stay nearby.** For a single timed batch stay in the same world within eight blocks of a placed station. Closing the page is fine. For work in a carried pack, keep your outer pack active. A held pack takes priority over a worn one.

**Repeat while loaded.** On an automatic fitting choose **Repeat** then **Confirm repeat**. Use an unrestricted recipe. A placed station can keep working without you while loaded. It needs the owner’s permission and machine access in both directions on every face. The job never pulls from linked stores.

**Pause or stop.** **Pause** in **Fittings** preserves progress. **Stop** in **Recipes** cancels the unfinished batch without charging for it and keeps the recipe. Stop before changing the recipe or moving the fitting to another host.

**Leave and return.** The clock starts at the next half-second step and advances only while loaded. Tier-two silver uses 2.8 seconds of heat and finishes after three loaded seconds. Unloading the section suspends the timer. After reload it resumes from saved progress. There is no offline catch-up.

**Why has work stopped?** Costs stay in ordinary slots until delivery. Another player or pipe can take them. Replace missing stock, clear output space or restore access. A changed recipe or fuel price can require **Stop** and a fresh selection. See the [restart trial](#compatibility).

### Issue a private supply

| Fitting | Mode | Access |
| --- | --- | --- |
| <img src="data/stowage/Creative_Supply.png" alt="" width="80"> **Creative Supply** | Creative | Root and Creative grant |
| <img src="data/stowage/Infinite_Supply.png" alt="" width="80"> **Infinite Supply** | Adventure | Survival grant |

**Before issuing a fitting.** Only issue these on a test server where unlimited copies are intentional. Neither has a Workbench recipe. An operator supplies `Stowage_Creative_Supply` or `Stowage_Infinite_Supply`. The survival recipe stays disabled pending an economy review. Anyone who receives copies can share them as ordinary items. Removing a grant does not recall delivered items.

**Check authority.** Creative Supply needs a Creative operator with root permission and `stowage.supply.creative`. Infinite Supply needs an Adventure player with `stowage.supply.survival` and the issued fitting. Check both mode and grant before installation. A denied claim blocks use.

**Check a group grant.** A server may give `stowage.supply.survival` to an Adventure player or a group. Only members inherit it. A test member received one stack of 25. Removing the temporary grant stopped an open page immediately. A denied claim still won with permission present. Neither the withdrawn direct grant nor the withdrawn group grant returned after restart.

**Choose the host.** Use an outer pack or a compatible [local store](#local-stores). Open **Fittings** and select the supply. Both versions share one role. They cannot be combined or installed in a nested pack.

**Pay for one seed.** Put two copper ore in unprotected cargo. Click the stack to set one real item aside. One stays in cargo. Only a plain stackable item can seed a supply. Equipment, containers, fittings and items with special data are excluded.

**Take a copy.** **Take one** delivers one copy to your inventory. **Take stack** delivers up to the native limit or the room available. For copper ore that is up to 25. Neither spends the seed. Each request checks the current player and access again, even on an open page.

**Check with a pipe.** A pipe can take the one loose ore. The seed and potential copies never count as available stock for a controller, pipe, Return Tag or network. A player must deposit any copies they wish to share.

**Return seed to cargo.** Make room and check the input filter. Press **Return seed to cargo** to release the original once, even while paused. Return it before changing the seed or removing the fitting. Breaking a fitted store keeps the seed packed with the fitting.

**If access changes.** A second viewer cannot inherit a grant. Revoking permission blocks copying and seed return. Check the claim and restore authorised access before recovering the seed. See [server checks and remaining trials](#compatibility).

### Change the stack limit

**Choose the host.** A store here means a chest, ordinary or Limited Barrel or placed Travel Trunk. Each half of a joined chest has its own fitting. Limited Barrel fronts stay separate. [Drawers](#drawer-capacity-and-utilities) use their own capacity fittings. Pack fittings work in carried and placed packs.

**Craft and fit.** Filter the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes) by **Stack fittings**. Craft at **Workbench → Tinkering**. In a store choose **Fittings**. In a pack choose **Move**. Click the new fitting in your inventory to install it or swap directly. You get the previous fitting back. Only one stack fitting applies at a time.

| Fitting | Fits | Workbench materials |
| --- | --- | --- |
| <img src="data/stowage/Stowage_Stack_1_5.png" alt="" width="44"> **Stack x1.5** | Packs | 1 Blank Fitting, 4 Plant Fibre |
| <img src="data/stowage/Stowage_Stack_2.png" alt="" width="44"> **Stack x2** | Both | 1 Blank Fitting, 3 Copper Bars |
| <img src="data/stowage/Stowage_Stack_3.png" alt="" width="44"> **Stack x3** | Stores | 1 Stack x2, 2 Iron Bars |
| <img src="data/stowage/Stowage_Stack_4.png" alt="" width="44"> **Stack x4** | Both | 1 Stack x2, 4 Iron Bars |
| <img src="data/stowage/Stowage_Stack_8.png" alt="" width="44"> **Stack x8** | Both | 1 Stack x4, 4 Gold Bars |
| <img src="data/stowage/Stowage_Stack_16.png" alt="" width="44"> **Stack x16** | Both | 1 Stack x8, 4 Cobalt Bars |
| <img src="data/stowage/Stowage_Stack_32.png" alt="" width="44"> **Stack x32** | Stores | 1 Stack x16, 4 Adamantite Bars |
| <img src="data/stowage/Stowage_Stack_Extreme.png" alt="" width="44"> **Extreme Stack** | Both | 1 Stack x32, 8 Blue Crystal Shards |
| <img src="data/stowage/Stowage_Stack_Divide_8.png" alt="" width="44"> **Stack Divider 8** | Both | 1 Blank Fitting, 1 Pressed Felt |
| <img src="data/stowage/Stowage_Stack_Divide_16.png" alt="" width="44"> **Stack Divider 16** | Both | 1 Stack Divider 8, 1 unit of Blue Crystal Shards |
| <img src="data/stowage/Stowage_Stack_Divide_32.png" alt="" width="44"> **Stack Divider 32** | Both | 1 Stack Divider 16, 2 Blue Crystal Shards |

**Check the limit.** For stackable items that automation can move, multiply or divide the normal limit, round down and keep at least one. Copper ore normally stacks to 25. A pack at ×1.5 holds 37 per slot. A store at ×3 holds 75. Either at ÷8 holds three. Tools and other unique items stay single.

**Use Extreme.** Extreme Stack allows up to 2,147,483,647 eligible items per slot, with that same ceiling for a whole Limited Barrel front. It fits both packs and stores even though its Stack x32 ingredient fits stores only.

**Withdraw or reduce.** The grid includes the reserve. A normal click or an ordinary pipe takes at most one native stack. Right-click for one. Move excess stock out of every affected slot before pausing, removing or replacing a fitting with a lower limit. Lifting a pack, packing a barrel or upgrading the host keeps its balance.

**Try a smaller fitting.** At ×4, 97 copper ore fit in one Field Barrel slot. A pipe takes 25, leaving 72. A ×2 fitting would allow only 50, so the change fails and you keep the new fitting. Swap to Extreme, collect the returned Stack x4 and right-click the ore to leave 71.

**Check the direction.** A Store Input accepts deliveries only. A Store Output allows withdrawals only. Store IO allows both. Check the chosen face and both [fitting filters](#fittings-and-filters). Only a placed pack has a block port. Pack automation skips protected slots and equipment. A counted request can move more than a native stack through a compatible port.

See [the server trials](#compatibility) for exact totals after restart and [the author notes](Stowage-API.md#storage-walls-and-endpoints) for counted transfers.

### Disposal and compaction

Filter the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes) by **Disposal and compaction**. At **Workbench → Tinkering**, make four Fibre Bales from 16 Plant Fibre, then turn all four bales into one Pressed Felt. This gives you the felt for your first Compactor.

| Workbench item | Materials | Result |
| --- | --- | --- |
| <img src="data/stowage/Stowage_Disposal.png" alt="" width="52"> **Disposal** | 1 Blank Fitting, 3 Iron Bars, 2 Copper Bars | 4 samples |
| <img src="data/stowage/Stowage_Advanced_Disposal.png" alt="" width="52"> **Advanced Disposal** | 1 Disposal, 1 Gold Bar, 1 unit of Blue Crystal Shards | 9 samples |
| <img src="data/stowage/Stowage_Fibre_Bale.png" alt="" width="52"> **Fibre Bale** | 4 Plant Fibre | Reversible |
| <img src="data/stowage/Stowage_Pressed_Felt.png" alt="" width="52"> **Pressed Felt** | 4 Fibre Bales | Irreversible |
| <img src="data/stowage/Stowage_Compactor.png" alt="" width="52"> **Compactor** | 1 Blank Fitting, 1 Pressed Felt, 2 Copper Bars | 4 samples |
| <img src="data/stowage/Stowage_Advanced_Compactor.png" alt="" width="52"> **Advanced Compactor** | 1 Compactor, 1 Gold Bar, 1 unit of Blue Crystal Shards | 9 samples |
| <img src="data/stowage/Stowage_Compression.png" alt="" width="52"> **Compression** | 1 Blank Fitting, 2 Iron Bars, 2 Blue Crystal Shards, 1 Fibre Bale | 2 or 3 linked slots |

Use a fresh Field Barrel for each Disposal or Compactor example. For [Compression](#link-slots-with-compression), use the Iron Barrel below. Open **Fittings** above the inventory, click the fitting to install it and select its socket. On a [pack](#fittings-and-filters), install in **Move** and edit in **Fittings**. Basic Disposal and Compactor fittings hold four samples and their advanced versions hold nine.

#### Review a disposal rule

**Start disarmed.** Both grades of Disposal start disarmed. Copy a copper ore sample on the filter page and leave **Allow** and **Exact stack** selected. A sample costs nothing. Check broader rules carefully. **Source mod** can match many more items than the sample.

**Check the rule.** Use an allow list of ordinary stackable items. **Deny**, **Default**, **In stock** and an empty list cannot be armed. Tools, equipment, portable stores, filled buckets and unstackable items are ineligible.

**Choose the source.** In **Deletion settings**, turn on **Manual** for direct deposits or **Collector** for the host’s own Pickup or Magnet. You can enable both. **Overflow only** keeps what fits and destroys the matching excess. **Discard all matches** destroys the entire matching offer even with space free. Existing stock stays put.

**Review before enabling.** Choose **Review rule**. Check the match mode, sources, samples and what will be destroyed. Press **Cancel** in the same place to leave the new rule disarmed. Only the separate **Confirm deletion** button arms the reviewed rule. Discarded items cannot be recovered.

**Stop deletion.** Choose **Disarm** to keep the settings or **Disable both** to switch off both sources. Changing the filter, source or disposal mode disarms the rule. Installing the fitting again requires a fresh review.

**Check a receipt.** In the server trial a simulated player armed **Manual** and **Discard all matches** for copper ore. A right-click on a stack of seven offered one ore. The barrel reported **Discarded 1** and **Stored 0**. A port stored the other six. All six and three unrelated torches survived restart. Bulk commands, Return Tags, pipes and network ports bypass deletion.

**Check overflow with a marked stack.** In a separate Trial barrel, 15 of 17 spaces were full. With **Manual** and **Overflow only** armed, seven plain pearls filled two spaces and permanently destroyed five. A maker-marked pearl stayed with its owner. A custom stack needs an identical sample even under a broader comparison. Otherwise only an ordinary deposit is possible and excess stays with you.

#### Compact a tray

**Choose when to compact.** Open **Compaction settings**. **On hand deposit** and **On automation** both start enabled. Toggle either independently or choose **Manual only** to switch off both. **Compact now** works on matching stock already in the tray. Set ingredient samples under **Common filters**.

**Try a reversible batch.** Fit an Advanced Compactor with its default settings. Insert 17 Plant Fibre. You get four Fibre Bales and one loose Fibre. **Unpack one** reverses the first eligible form by one step, leaving three bales and five Fibre. The basic Compactor can do this too.

**Make felt deliberately.** Only the Advanced Compactor offers **Allow 4 bales to felt**. It starts off. With the three bales and five Fibre above, enable it and press **Compact now**. Four Fibre make the fourth bale, then four bales make one Pressed Felt. One Fibre remains. **Disable felt** stops future conversions. Felt cannot be unpacked.

**Bundle metal.** The advanced fitting also turns nine Copper, Iron or Gold Bars into a matching bundle and nine bundles into a crate. Try 19 Copper Bars for two bundles and one loose bar. You can withdraw each stack separately. A [compacting drawer](#compacting-drawers-and-armoury) shows several forms of one balance.

**If nothing changes.** Check the ingredient filter, the trigger and room for the result. A batch needs plain items and space for its entire output. Custom item data, protected pack slots and reserved, fixed or remembered tray slots are left alone.

**Restock with a Compactor.** In a Gold Pack fit Deposit, Restock and an Advanced Compactor. Set a target of nine Copper Bars. Open a barrel containing 19 bars and preview **Both**. Confirm once. The pack gets nine loose bars and the barrel keeps ten. A second confirmation moves nothing. Packing-list transfers bypass compaction and disposal. Other fitting combinations still need testing.

### Link slots with Compression

| <img src="data/stowage/Compression.png" alt="" width="100"> | <img src="data/stowage/Copper_Bundle.png" alt="" width="100"> | <img src="data/stowage/Copper_Crate.png" alt="" width="100"> |
| --- | --- | --- |
| **Compression** · one socket | **Copper Bundle** · 9 bars | **Copper Crate** · 81 bars |

**Make the fitting.** At **Workbench → Tinkering**, combine 1 Blank Fitting, 2 Iron Bars, 2 Blue Crystal Shards and 1 Fibre Bale. Choose **Disposal and compaction** in the [illustrated recipes](http://127.0.0.1:4173/#guide/stowage-recipes). The [Compactor](#compact-a-tray) makes separate stacks. **Compression** lets you choose a form when you withdraw.

**Prepare a tray.** Use a chest, ordinary barrel or placed Travel Trunk. Remove any Compactor first. Neither grade can share a tray with Compression. Packs, Limited Barrels and drawers cannot take this fitting. A [Compacting Drawer](#compacting-drawers-and-armoury) already has its own fronts.

**Load an Iron Barrel.** Put 19 Copper Bars in the first slot, nine Copper Bundles in the second and leave the third empty. Each bundle is worth nine bars. Clear reservations, remembered samples, sort exclusions and displays from all three slots.

**Link the slots.** Open **Fittings**, click **Compression** in your inventory and select its socket. Click the first cargo slot. You can now take up to 100 bars, 11 bundles or one crate from a single balance. Each withdrawal spends bars from that balance. For example, taking just one bar leaves 99 bars, still enough for 11 bundles or one crate. A sample with a tooltip means there is too little for one whole unit.

**Take one of each.** Leave **Fittings**. Starting with all 100 bars, click the crate, then right-click the bundle and right-click the bar. That spends 91 bars. Save and reopen the world here to check for nine bars or one bundle. The [server trial](#compatibility) added eight more bundles before saving.

| Action | Bars spent | Bars left |
| --- | ---: | ---: |
| Link 19 bars and 9 bundles | 0 | 100 |
| Take 1 crate | 81 | 19 |
| Take 1 bundle | 9 | 10 |
| Take 1 bar | 1 | 9 |

**Link another material.** Plant Fibre and Fibre Bales use two consecutive slots at four to one. Pressed Felt cannot be reversed, so it stays outside the group. Copper, Iron and Gold use three slots at nine bars per bundle and nine bundles per crate. Start with a plain item. Following slots must be empty or hold plain forms of that same material. A group can cross a page within the same tray. Use one group per recipe.

**Check the limit.** Multiply each form’s slot limit by its value in base items and add the results. [Stack fittings](#change-the-stack-limit) change those limits. Each group holds at most 2,147,483,647 base items. Lowering the limit fails if the balance would no longer fit.

**Use a pipe.** Automation can put in any matching form. It sees and takes only the base items, such as bars or Plant Fibre. Use the [Hopper controls](#move-supplies-on-a-timer) to set the direction.

**Release an empty group.** Withdraw the entire balance. In **Fittings**, select **Compression** and click any linked slot to free the group. Release every group before pausing or removing the fitting. If an add-on recipe changes or disappears, restore the original recipe to unlock the saved stock.

### Move supplies on a timer

A Hopper can insert bundles into a [Compression group](#link-slots-with-compression). It can only withdraw the base form from that group. To transfer personal points, see the [Experience Pump](#store-experience-and-mend-gear).

| <img src="data/stowage/Stowage_Hopper.png" alt="Hopper fitting" width="84"> | <img src="data/stowage/Field_Barrel.png" alt="Field Barrel" width="114"> | <img src="data/stowage/Stowage_Pump.png" alt="Pump fitting" width="84"> |
| --- | --- | --- |
| **Hopper** · items | **Barrel** · fit the middle store | **Pump** · liquid |

**Make a fitting.** At **Workbench → Tinkering**, add four Iron Bars and one Copper Bar to a Blank Fitting for a **Hopper**. For a **Pump**, use four Copper Bars and two Iron Bars instead. Upgrade either with the basic fitting, one Gold Bar and one unit of Blue Crystal Shards.

**Start with three barrels.** Stack three ordinary barrels and fit the Hopper in the middle one. Put four copper bars in the top barrel. By default it pulls one item from above and pushes one down every 30 ticks. Each pulse tries one outgoing batch before one incoming batch. Allow time for the last bar to leave the middle barrel.

**Change the route.** Open **Fittings**, select the fitting and choose **Transfer settings**. Cycle the world face, then select **Off**, **Pull in** or **Push out**. Choose the batch size and interval. Both apply to the whole fitting. Check the store’s port mode and permissions on both sides.

| Setting | Basic | Advanced |
| --- | --- | --- |
| Hopper faces | Up and down | All six |
| Items per batch | 1 or 4 | 1, 4, 16 or 64 |
| Pump faces | All six | All six |
| mB per pulse | 250 or 500 | 250, 500, 1,000 or 4,000 |
| Interval in ticks | 30 or 100 | 10, 30 or 100 |

**Limit one face.** On an **Advanced Hopper**, select the top face and click a copper bar to copy its sample. Try four copper bars and two iron bars above it. All four copper bars should reach the bottom and both iron bars should stay at the top. **Common filters** still apply to every face.

**Relay water.** A Pump starts with all faces off. Fit one to a chest, barrel or placed Travel Trunk between two tanks. Set **Pull in** towards the source and **Push out** towards the receiver on a different face. The store passes liquid directly between the tanks. It holds no liquid itself.

**Test a partial fill.** Put 1,000 mB of water in the first tank and leave 250 mB free in the second. Set a 500 mB batch. Only 250 mB should move, leaving 750 mB at the source. An **Advanced Pump** can take a filled container as a sample for the selected face.

**Fill a placed pack.** Fit both a Reservoir and a Pump. Place the pack under a tank and allow input through the Reservoir’s top face. Set the Pump’s top face to **Pull in**. Two 250 mB pulses add 500 mB. To empty it, allow output on the intended face and choose **Push out**.

**Stop the line.** **Close all sides** stops transfers and keeps the samples. **Clear face filter** removes just the selected face’s sample on an advanced fitting. Check the common rule if a matching supply still stays put.

See [common filter rules](#fittings-and-filters) and [pack Reservoirs](#fit-a-reservoir-or-cell). Item drawers use [separate utilities](#drawer-capacity-and-utilities). For the four recipes choose **Transfer fittings** in the [workshop](http://127.0.0.1:4173/#guide/stowage-recipes).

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

Press **Use** to open a store. Click an inventory or hotbar stack to deposit it, or a store stack to withdraw. Right-click for one. **Controls** manages the store. **Transfers** returns to the pack preview. [Settings](#personal-settings-and-store-cards) saves your own preferences.

- **Join chests.** Put two unpaired chests of the same tier side by side, facing the same way. Leave both lids clear. Choose **Join chest**. Look for joining boards, straps and brass studs at the seam. Choose **Other half** to switch trays. Two Iron Chests give 108 slots. Manual moves affect the half on screen. Choose **Split pair** with both halves loaded and accessible. Each keeps its own stock.
- **Turn an ordinary barrel.** It opens under a solid block. **Turn** cycles the top through up, north, east, south and west. Toggle **Oak** or **Cedar** for oiled oak or smoked cedar. **Inset** gives the head a brass bung. **Flat** covers it with boards.
- **Find a stack.** In a chest, ordinary barrel or placed trunk, open **Controls** and type in **Find**. Combine a name or item ID with `@source` for a mod or ID prefix and `#tag` for a tag or category. Try `@stowage #tools kit` to find Stowage kits. Every term must match the same stack. Case makes no difference. Plain text checks the translated name and ID. Without a local name the search falls back to English. In the two-reader trial, `@kinetic métallique` found three marked Metal Brackets for the French reader while `@stowage #tools selector` showed the Tool Selector for the English reader. A source can be an asset pack or the prefix before the first underscore. Tags include keys, values and subcategories. **Clear search** restores the full tray.
- **Sort the tray.** Cycle **Sort by** through Name, Source, Count and Tag, then press **Sort**. This sorts the entire tray, including items outside the search. Reserved slots and slots marked **Skip in sort** stay put. Count puts larger stacks first. Tag uses the first tag key alphabetically, then falls back to category or subcategory. Enter a label of up to 28 characters and press **Name** to rename a store.
- **Pick a front.** Item Drawers start with 32, 16, 10 or 8 native stacks per front for one, two, three or four fronts respectively. Aim at the front of a Drawer or Limited Barrel and press **Use**. Multi-front stores open in Controls by default. The grid shows up to one stack at a time. Select a numbered **Front** or sample icon to change compartments.
- **Keep a sample.** Deposit a stack or hold a sample for an empty front. Choose **Lock** to remember the variant at zero. **Unlock** releases it. Use **Hide icon** or **Show icon** and cycle the readout between count, fill, both and no figures. A sample at zero holds no stock. Try [Crouch and Use](#use-the-drawer-front) to transfer supplies directly. Locking consumes nothing and grants no ownership.
- **Put matches away.** **Stow like** moves eligible matches from ordinary storage to the selected half or front, leaving your hotbar and pack alone. On the Transfers screen, general stores offer **Store matching stacks**. Divided stores offer **Lock sample** or **Unlock sample**.

### Use the drawer front

| <img src="data/stowage/Drawer_4.png" width="140" alt="Four-part Drawer with a brass pull on each front"> | <img src="data/stowage/Field_Limited_Barrel_3.png" width="140" alt="Three-part Limited Barrel with one wide lower front"> | <img src="data/stowage/Fluid_Drawer_4.png" width="140" alt="Fluid Drawer with four cells"> |
| :---: | :---: | :---: |
| **Drawer** · aim at a pull | **Limited Barrel** · try the wood | **Fluid Drawer** · open a cell |

In Adventure mode, stand within six blocks of an ordinary item Drawer or Limited Barrel with a clear view of the front. Hold supplies to store them. Empty your hand to take supplies out.

**Crouch and Use on a single compartment**

| Aim at | With supplies selected | With an empty hand |
| --- | --- | --- |
| Pull | Store one | Take one |
| Wood around the pull | Store the held stack | Take up to one normal stack |

**Try seven Copper Ore.** Put seven in the top left of a four-part Drawer. With an empty hand, **Crouch and Use** the pull. Look for six on the front and one in your inventory. Select the ore, aim at the wood on the same front and repeat to put it back. Check the front number and amount in the message. The other three compartments should stay unchanged.

**Keep the surplus.** A lock, a mismatched variant, a claim or lack of space can stop a transfer. Any excess stays in your hand, even with a disposal fitting installed.

**Open the menu.** Stand up and press **Use** on the part you want. Select a numbered front or cell on screen if your aim misses. A [Fluid Drawer](#cisterns-and-fluid-drawers) opens the selected cell for hand transfers. The shortcut cannot move liquids. Use the menu for tools, compacting recipes, shared stores and Echo channels.

**Read an empty front.** Choose **Lock** on the copper, then take all seven. A locked front can still show a sample, padlock and zero. Its sample holds no stock. Under **Controls**, try **Hide icon** or **Show icon**. Cycle **Count + fill**, **Fill only**, **Count only** and **No figures**. Each item front remembers its choices.

**Check the bar.** The first of eight segments lights as soon as there is stock. Only a full compartment lights the last one. In a four-cell Fluid Drawer, 1,234 mB of water lit two segments. Locking the water and fitting Capacity 8 raised the limit from 8,000 to 64,000 mB. The same 1,234 mB now lit one segment. Draining the locked cell left zero, the lock and one fitting mark. Try the [mixed pipe walkthrough](#run-water-and-lava-through-one-pipe) to watch two levels change.

**If labels disappear.** Stand in front within twelve blocks and clear the block directly ahead. Check the [Linking Tool](#link-a-storage-wall) for hidden labels. A claim can hide them for everyone, even if you can open the menu. The menu checks your own access. On a large wall, look straight at the front you need. Nearby panels and those you aim at get priority.

**Test on a client.** Turn a Limited Barrel and a Fluid Drawer, try every front, cover them and walk away. On return check the labels line up with the part you hit. Look for overlap, stuck labels or loose drops. The display models cannot be picked up. Report differences with your resolution and interface scale in the [co-op check](#test-a-chest-with-a-friend).

### Slots and pocket moves

Choose **Controls → Slots + moves** on a chest, ordinary barrel or placed Travel Trunk. On a pair, use **Other half** to switch trays first. Select a slot in the grid. The number identifies the physical slot even during a search. These rules follow the tray through upgrades and tape moves.

| Control | What to expect |
| --- | --- |
| **Reserve** | A gold line reserves this space for the current variant or a held sample. With neither, it keeps the space empty. |
| **Remember** | A teal line marks a sample. Matching stock prefers that slot, even after withdrawal. Other items can use it unless reserved. Use **Release** before **Forget sample**. Samples add zero stock and grant no access. |
| **Skip in sort** | A red line marks a slot that stays put. Choose **Include in sort** to undo it. Reserved slots stay put too. |
| **Display slot** | Show the item on the front, falling back to its remembered sample. Use **Turn display** for a quarter turn. The button shows **Turn** and the current angle while that slot is on display. Select the same slot and choose **Remove display** to clear it. |

Choose **Stow all**, **Stow matching**, **Take all** or **Take matching** to move ordinary supplies between your pockets and the whole selected tray or front. On an item drawer, look under **Controls → Fittings**. A matching deposit can follow a remembered sample. A matching withdrawal needs a match in your pockets. The hotbar, equipment, protected and incompatible supplies stay put. Leave the panel for individual moves.

### Compacting drawers and Armoury

| Workbench → Tinkering | Planks | Other materials |
| --- | ---: | --- |
| <img src="data/stowage/Compacting_Drawer_2.png" alt="" width="78"> **Compacting Drawer 2** | 8 | 4 Iron Bars and 2 Copper Bars |
| <img src="data/stowage/Compacting_Drawer_3.png" alt="" width="78"> **Compacting Drawer 3** | 8 | 6 Iron Bars and 3 Copper Bars |
| <img src="data/stowage/Armoury.png" alt="" width="78"> **Armoury** | 12 | 8 Iron Bars and 4 Light Leather |

**Count one balance.** Nine Copper, Iron or Gold Bars make a matching Bundle. Nine bundles make one Crate. A two-front press accepts bars and bundles. Three fronts add crates. Deposit a supported form through any front. **Lock** applies to the whole press.

Put 82 copper bars in a three-front press. The fronts show **82 bars**, **nine bundles** or **one crate**. Select the crate front and right-click for one. This spends 81 bars and leaves one bar. Click for a stack. Pipes and controllers see base units. A press starts at 32 native stacks of bars.

**Try Fibre instead.** A two-front press can also show Plant Fibre and Fibre Bales at four to one. Choose an empty press for this chain. To keep separate stacks or make irreversible Pressed Felt, use a [Compactor](#compact-a-tray) in an ordinary tray.

**Armoury.** Store up to 4,096 unstackable tools, weapons and armour pieces through the menu or external ports. Each keeps its condition and item data. Search for a piece and click it. Bulk pocket moves skip equipment. The Armoury takes no drawer fittings or tier kits.

**Try two routes.** The independent test filled the Armoury through alternating direct and controller ports. All 4,096 Harnesses kept their own name, serial, wear, maker and charged plate through restart. A 4,097th would not fit. Two routes could preview one serial but only the first could withdraw it. The [test add-on](#test-an-add-on-against-stowage) returned the same piece before the next check.

### Drawer capacity and utilities

Use **Controls → Fittings** on an item drawer or press. Hold the fitting and press **Fit held capacity upgrade**. On a [Fluid Drawer](#cisterns-and-fluid-drawers), use **Fit held capacity** below the reservoirs. Regular item and fluid drawers have four capacity sockets, presses have three. Click an occupied socket to recover the fitting. Take out excess stock or liquid before reducing capacity.

| Capacity fitting | Workbench materials | Effect per compartment |
| --- | --- | --- |
| ×8, ×16, ×24, ×32 | 3 planks plus 4 Copper, 5 Iron, 6 Gold or 7 Cobalt Bars respectively | Multiply the starting capacity. Two ×8 fittings give 64 times the original capacity, up to the Max ceiling. |
| Max | 3 planks, 8 Adamantite Bars, 2 Obsidian | Set the ceiling of 2,147,483,647 base units or mB. |
| Single | 1 plank, 1 Copper Bar | Limit to one native stack or 1,000 mB. |

**Max** and **Single** each need all capacity sockets to themselves. The separate utility socket takes one plain part. Choose **Fit held utility**. It starts paused. For a timed action, choose the front, world side (initially Up) and interval of 30, 100 or 10 server ticks. Test **Run once** before **Paused / start**. Use **Running / pause** to stop it. Scheduled work needs loaded chunks. Press **Remove** with room for the part.

**Move drawer parts by hand.** All 15 drawer capacity and utility fittings stack in manual storage. Pickup, Magnet, Refill and Return Tags skip them. An old packing list can still show a fitting but requests nothing. Right-click the entry to clear it without spending the fitting. A saved [Disposal rule](#disposal-and-compaction) naming one of these parts is disarmed on loading.

**Choose a safe reduction.** Empty the affected compartments first. Inventory checks covered 343 ordered arrangements for each of four item and three liquid layouts and 87 for each of two presses. All 2,575 combinations included a save and reload. Removing capacity could never discard the excess.

| Utility | Workbench materials | What to try |
| --- | --- | --- |
| Pusher or Puller | 2 planks plus 2 Iron or Gold Bars respectively | Send or receive up to 16 items or 250 mB per operation. A press uses the selected form. Check permissions and face settings. A neighbour can take less. A drawer cannot feed its own controller. |
| Collector | 2 planks, 2 Copper Bars | Gather up to 16 loose items in the adjacent block. |
| Signal | 2 planks, 2 Cobalt Bars | Enable to report one front’s fill while stock counts cover the whole drawer. A controller measures the whole accessible route. Its read-only list shows each available variant once. |
| Spring or Drip | 3 planks plus 3 Iron or Gold Bars respectively | Add up to 250 mB of water or 25 mB of lava to a Fluid Drawer. Put the corresponding source or an accessible tank with a full bucket on the selected side. The source stays in place. |
| Drawer Obsidian | 3 planks, 3 Cobalt Bars | On an ordinary item drawer, put water on the selected side and lava opposite. Each operation grows one Obsidian. You can also craft one from 2 Basalt and 2 Volcanic Rock. |
| Overflow | 2 planks, 2 Adamantite Bars | Hold matching plain supplies at a full locked item front. **Discard surplus** shows the amount. **Confirm discard** within 150 ticks destroys only the held stack. |
| Provider | 3 planks, 3 Copper Bars | Creative mode is required for installation and use. Lock a plain sample and choose **Supply stack** for up to one stack. |

**Watch a partial transfer.** On a timed run, a sealed Trial Bench stopped the Pusher. A Drawer Puller with 539 pearls in a 544-item compartment took only five. Once full, neither end kept spending stock. After restart the two item routes delivered exactly five and four more when that much space was freed.

**Check the liquid left behind.** The brine routes filled gaps of 203 and 220 mB after restart. Spring and Drip restored the water and lava drawers to 32,000 mB each. Each source tank still held its original 1,000 mB. These checks used independent test ports.

**Choose the intake.** In the fitting row, **Front** selects a Fluid Drawer reservoir and **Side** selects its neighbour. Above the transfer row, **Side** and **Only cell** must allow that front on the intake face. [Pause ports](#cisterns-and-fluid-drawers) stops a liquid fitting without losing its interval.

**Reduce capacity during intake.** A four-cell drawer held 6,899 mB of lava with ×8 fitted and 3,301 mB above it. A claim stopped the Puller. Once permitted, the player recovered the fitting during intake. The cell stopped at 8,000 mB and 2,200 mB stayed above. If the level changes, review it again. A cell above its base limit kept its Max fitting.

Overflow and Provider are manual only. Neither changes what a pipe can take. See the [illustrated drawer walkthrough](http://127.0.0.1:4173/#guide/stowage-drawers).

### Convert a small chest

The **Field Kit** only converts a native chest. The five metal kits can also upgrade existing Stowage equipment. All six kits convert a plain, single-block Hytale furniture chest with up to 27 slots.

1. Put supplies in slots 1 and 3, leaving a gap in slot 2. Remove portable storage and close every viewer’s window.
2. Hold the kit and press **Secondary** on the chest. Choose **Chest** or **Barrel**. The kit sets the tier. A Field Kit gives 27 slots and an Iron Kit gives 54.
3. Review the contents and new capacity. **Confirm conversion** spends one kit and replaces the old shell in place. Check the facing, the gap in slot 2 and each item’s exact variant.

**Check the chest.** The trial also converted four Christmas chests (green, red, red dotted and white), the Epic Dungeon Chest and the small stolen Goblin Chest. The same checks apply. Leave clearance for a chest lid. Special loot, extra components and multi-block containers can block conversion.

An open chest window, unopened loot, extra components, unsafe cargo and denied access or placement block conversion. If a claim blocks placement after payment, check your hotbar for the refunded kit and the chest for items in their original slots. If another player changes the contents, keep the kit and reopen the preview. To leave another compatible inventory in place, [transfer one stack with a Return Tag](#one-stack-at-another-inventory).

### Upgrade or move a store

1. **Upgrade in place.** Hold a higher kit and choose **Controls → Apply held kit** on a chest, ordinary or Limited Barrel, or placed Travel Trunk. A joined pair needs two identical higher kits in hand. Skipping tiers works. Item drawers, the controller and liquid stores have no such button.
2. **Pack up.** Unlink marked stores and split a pair first. Hold Packing Tape or Reinforced Tape and choose **Pack up**. One seal keeps stock, locks and colours with the item. The placed store gets a new ID. A Reinforced Tape recipe makes four seals. Place the store to reopen it. If the contents cannot be saved safely, take some items out. Breaking an ordinary store with up to 27 occupied stacks drops loose cargo. Above 27 it tries to pack automatically. If that fails, the contents drop separately.
3. **Carry a Travel Trunk.** Press **Primary** with it in hand. Click for a stack or right-click for one. Place it to connect a pipe or upgrade it. **Pack up** needs no tape for a trunk. Breaking it normally keeps the cargo inside. Keep other portable stores separate.

### Connect a controller

The Store Controller has no slots. It starts by checking the six adjacent faces for chests, barrels, Limited Barrels, placed trunks, the Armoury and item drawers including presses. A joined chest can bring its accessible partner into the route. Each store counts once. Other controllers and placed packs stay separate. A wall can also route permitted liquid ports. The screen shows the selected pack for review. Use a [Linking Tool](#link-a-storage-wall) to reach more stores.

**Set a port.** In Controls, choose a world face. Cycle **Port** through Both ways, Output only, Input only and Closed. Automation must satisfy the controller face and the connected store’s face. Manual access still depends on permissions.

An item store can preview a pack transfer directly without a tag. A controller requires the bound tag. **Stow** uses Deposit to reserve the packing list and put away surplus, trying locked or remembered samples first and existing matches next. **Restock** uses Restock to fetch only the missing amounts. **Both** needs both fittings.

**No matching store** means you may need to lock a drawer or seed a chest. **Filtered** points to a [fitting rule](#fittings-and-filters). **Protected** marks supplies that cannot move automatically. **Pack full** calls for space in unprotected slots. Stock hidden by an output filter stays out of the listing and the shortage check. **Short supply** means the accessible stores cannot meet a target.

### Link a storage wall

| <img src="data/stowage/Store_Controller.png" alt="Store Controller" width="148"> | <img src="data/stowage/Store_Connector.png" alt="Store Connector" width="148"> | <img src="data/stowage/Wall_Link.png" alt="Wall Link" width="148"> |
| --- | --- | --- |
| **Store Controller** · select it | **Store Connector** · bridge a gap | **Wall Link** · start a group |

**Select the controller.** Begin with the six touching sides. At **Workbench → Tinkering**, make a **Linking Tool** from two wood planks, two Copper Bars and one Iron Bar. Hold it, press **Secondary** on the Store Controller and choose **Select controller**. Keep the same tool for the targets.

**Cross a gap.** Choose **Discover connected**. Try a row of controller, chest, **Store Connector**, one empty block and barrel. **Inspect** highlights loaded members for eight seconds. Fill the gap and the barrel drops out. Clear it to restore the route. **Use adjacent only** turns off the longer search from the controller.

**Start a separate group.** Place a **Wall Link** beside a separate group of chests or barrels. Use **Secondary** with the selected tool on the Wall Link and press **Link**. Connected routes and entrances reach up to 15 blocks from the controller along each axis. A port beside a stray chest does not add it to the group.

**Find the last barrel.** Line up 16 touching barrels with one Copper Ore in each. Adjacent mode sees the first. Connected discovery reaches the first 15. The sixteenth stays private. Use the Linking Tool to check where the route stops.

**Mark a drawer.** Drawers beside the controller can join directly. For a distant item or Fluid Drawer, use **Secondary** on it and choose **Link**. Discovery stops at drawers. **Fit range** on the controller spends one **Range Fitting** to extend the initial eight-block drawer radius by eight. Three fittings reach 32 blocks. Unlink distant drawers before **Recover range**.

**Link several drawers.** Choose **First corner** on one drawer, then **Link region** on the opposite corner. Check the count and press again to confirm. The box can cover up to 4,096 loaded blocks. A protected target or a changed selection stops the edit. A controller can hold up to 256 direct links.

**Review a changed region.** If a third drawer appears after you reviewed two, the second press leaves them all unlinked. Removing or changing a drawer can also cancel the selection. A claim on the middle drawer blocks the whole edit. Check access, review the area again and confirm all three.

**Fill a wall.** Three Range Fittings reach 32 blocks along each axis. A 16 × 16 wall used all 256 links. A drawer at 33 blocks, a fourth fitting and a 257th link were refused. If someone links one drawer during your preview, the other 255 stay untouched. Review the region again.

**Return the fittings.** Unlink the distant drawers, then choose **Recover range** for each fitting. The two-player Adventure test recovered all three. Refitting and linking the wall again left 256 distinct sources after restart.

### Choose a wall entrance

| Entrance | Automation | Local pack transfers |
| --- | --- | --- |
| Store Input | Insert only | No |
| Store Output | Extract only | No |
| Store IO | Both ways | No |
| Store Access | Both ways | Yes, with Return Tag |

**Choose an entrance.** Place the endpoint, then use **Secondary → Link** on it. Choose **Store Input** for deliveries, **Store Output** for collection or **Store IO** for both. These directions also apply to linked Fluid Drawers and cistern columns. A linked route cannot widen the original tank’s permissions. Each entrance shares the original stock and has no tray of its own.

**Use Store Access.** Hold the Return Tag and press **Use** on the controller or a linked **Store Access**. Choose **Bind held Return Tag here**. You can use the bound Return Tag at any of that controller’s access points. Preview and confirm within six blocks of the same entrance. For loose supplies, open **Controls**. **Stow held** can use eligible free space. **Stow matches** takes only matching supplies from ordinary storage. A locked drawer takes priority over a chest with the same sample.

**Test the locks.** Give the first locked drawer room for one Copper Bar. Leave two bars in an unlocked middle drawer and an empty matching lock at the far end. Insert 25 through Store Input. One fills the first lock, 24 go to the far lock and the middle two stay put.

**Inspect or unlink.** Check the selected controller and target, then choose **Unlink** or press **Unlink region** twice. Unlinked stores stay isolated until you choose **Allow discovery** or link them again. A marked target must leave its old controller before joining another.

**Check a live unlink.** In the separate Lattice trial, both directions were previewed with seven copper ore in a drawer. Unlinking left all seven available locally and closed the old connections. Relinking restored access. A claim on the controller blocked payment after preview. Once permitted, one withdrawal took three and left four after restart.

**Inspect a front.** Use **Secondary** with the Linking Tool. Select a front to check its sample or toggle its lock. Use **Counts**, **Samples**, **Locks**, **Tiers**, **Upgrades** and **Fill** to change public labels. Hiding fill also hides the bar. Each front keeps its own settings when you hide an entire category.

**Read hidden details.** Open the physical store with a Linking Tool or Link Key in hand. Put it away to restore the saved display. These switches leave the grid and permitted stock counts available. A hidden label or locked sample grants no ownership.

**Inspect a route.** **Inspect** highlights accessible placements for eight seconds. With `stowage.network.inspect` or `stowage.network.recover` you also see a short placement ID and revision. Check the world face and **Port** before testing a pipe.

**Check a missing section.** An inaccessible barrel can cut off the route beyond it. In the boundary test only two drawers were visible after the far chunk unloaded. Checking the controller repeatedly left that chunk unloaded. Reopen the route once the area loads again.

**Check the last ore.** In the server trial, 64 pending Return Tag Restock previews each showed 15 Copper Ore. Only one confirmation took the 15. Repeating the requests moved nothing. The ore in barrel 16 stayed put. These were simulated requests.

**Recover a broken link.** Load both locations. With `stowage.network.recover`, use **Prune missing links** at the controller or **Clear orphan** at a store whose controller is gone. Claims still apply. A detached store stays isolated. Use **Unlink** for a live connection.

Use [Glyph’s stock alarm](#set-a-stock-alarm-with-glyph) to read the permitted total on a Display.

Filter the [Workbench recipes](http://127.0.0.1:4173/#guide/stowage-recipes) by **Wall links and ports** for the eight parts. If a route stops working, check the gap, loaded blocks, permissions and [port settings](#connect-a-controller) before changing the links.

### Share one inventory

| <img src="data/stowage/Stowage_Link_Key.png" alt="Link Key" width="84"> | <img src="data/stowage/Echo_Drawer.png" alt="Echo Drawer" width="114"> | <img src="data/stowage/Stowage_Linking_Tool.png" alt="Linking Tool" width="84"> |
| --- | --- | --- |
| **Link Key** · pair two stores | **Echo Drawer** · one shared front | **Linking Tool** · copy a frequency |

| Store | Tool | Views per balance |
| --- | --- | --- |
| Matching empty stores | Link Key | 2 |
| Matching placed packs | Link Key | 2 |
| Echo Drawers | Linking Tool | Up to 64 |

**Choose a tool.** Use a **Link Key** for two matching stores. Make it at **Workbench → Tinkering** from one wood plank, one Iron Bar and two Gold Bars. For a larger group, make each **Echo Drawer** from one Drawer, two Gold Bars and six Copper Bars. Use a **Linking Tool** for its frequency.

**Prepare two stores.** Start with matching empty chests, barrels, item drawers or Limited Barrels. Split any joined chest. Remove fittings, sample locks and slot plans. Two placed packs must match in tier and colour. Empty both packs, clear their packing lists and protected slots, and remove their fittings.

**Pair with a Link Key.** Hold the key and use **Secondary** on the first store. Choose **New primary**, then **Copy code**. Use **Secondary** with the same key on the second store and choose **Join**. Each end shows the same inventory. Joining adds no capacity.

**Set an Echo frequency.** Hold a Linking Tool and press **Use** on an empty Echo Drawer. Choose **New primary** and **Copy code**. Use the next Echo Drawer with that tool and press **Join**. An unbound drawer cannot accept stock. Up to 64 drawers can share one frequency across worlds on the same server. The tool keeps its controller selection separately.

**Try the shared balance.** Add 13 copper bars through one end. At the other, right-click to take one. Both should show 12. Click for a stack. For divided stores use **Next front**. An Echo group shares a single front with room for 32 native stacks of one variant.

**Carry a shared pack.** Choose **Lift pack** and open the held pack with **Secondary**. Only the placed end exposes a port. Detach before fitting, nesting, dyeing, using Pickup or making a Return Tag trip. You cannot upgrade just one end of a shared tray.

### Move and back up shared stores

**Keep the primary safe.** Only the owner can copy a code, add a view or change membership. Local permissions still control access. Breaking a linked store returns its shell with its settings and a reference to the shared stock. Placing it again reconnects to that balance. Keep the primary shell for managing the group.

**Detach or retire.** **Clear tool** erases the saved code. To unlink stores, empty the group and confirm **Detach** on secondary views before the primary. To retire the whole empty group, confirm **Reset channel** at the primary. Choose **Clear retired** on the remaining shells. If a store says **Offline or retired**, check the server data before clearing anything.

**Back up the channel.** Stop the server before upgrading. The `Channels.bson` ledger stores shared inventories and their views. Keep the entire Stowage folder with all worlds and player data, other plug-in directories, configuration and matching mods. Use one server per save on a filesystem that supports atomic replacement in the same directory. Keep live file synchronisers away. If recovery is needed, restore the matching set.

**Upgrade a version 1 save.** Opening a menu leaves the old ledger untouched. The first successful change upgrades it to version 2. Keep `Channels.bson.receipt` even after a clean stop. It checks the ledger and session state. It contains no items and cannot rebuild a lost balance.

**Check before paying.** A preview does not reserve stock. Linking another view can invalidate it even if the count stays the same. The server checks the saved files before changing them and verifies the new files before asking for payment. If the files cannot be prepared, no payment is requested. When payment is refused, the server tries to undo the edit. If the outcome is uncertain, stop trading and recover the save before trying again.

**Read the warning.** **Needs backup recovery** keeps interrupted channels closed. Other groups can still work. A damaged marker, unreadable ledger or missing or mismatched version 2 receipt closes the whole bank, including existing pipe connections. **Reset channel** and **Clear retired** cannot unlock it.

**1. Stop and preserve.** Keep the whole interrupted save, including the entire plug-in folder and temporary files. `Channels.bson.session` lists channel IDs touched this session or still awaiting recovery. A clean stop removes only this session’s marks. The file can then be absent if there are no earlier warnings. Never delete or edit the marker or receipt to reopen stock.

**2. Restore a separate copy.** Restore complete directories from one clean shutdown on a separate instance with the same mods and configuration. Overlaying files can leave a stale marker. Restoring only the ledger can duplicate a paid item or lose it.

**3. Check both ends.** Compare the primary, a second endpoint and player inventories with the backup before reopening the world. All players and worlds return to the backup time. The receipt cannot detect a complete older save whose files agree.

**Recognise an interrupted transfer.** In a six-boot test, two worlds exchanged a Copper Bar each way for 256 rounds. A final withdrawal reduced the Echo balance from ten to seven before the server process was stopped abruptly. Both drawers refused transfers on the next two starts. Only that channel was quarantined. An unrelated chest still paid out one bar and reopened with eleven. The shared pack kept twelve.

**Check the restored copy.** The complete stopped backup restored ten bars in the Echo drawers, twelve in the chest and twelve in the pack. Taking one bar in the second world left nine visible from both drawers through another restart. This tests a stopped process. Failed drives and incomplete backups remain untested.

**Compare the file trial.** In a separate test, a missing marker, a same-length older ledger and a truncated receipt each blocked new and existing ports in both worlds. Starting without the receipt also kept the bank closed. One pack withdrawal had already succeeded. After exact restoration the pack, controller and remote Echo each paid out one more bar. That left nine bars in the Echo, eleven in the chest and ten in the pack after restart.

A [storage wall](#link-a-storage-wall) can reach several different trays. Two views of the same shared tray count once. Choose **Shared storage** in the [workshop](http://127.0.0.1:4173/#guide/stowage-recipes) for the Link Key and Echo Drawer recipes. For [liquids](#cisterns-and-fluid-drawers), use separate tanks and fluid connections.

### One stack at another inventory

Hold the Return Tag and use **Secondary** on a permitted face of a compatible inventory from outside Stowage. Stay within six blocks of the centre. **Transfer one stack** uses the face you clicked. The tag keeps its controller binding and the controller gains no new neighbours.

- With **Deposit**, select an unprotected pack stack. You can stow surplus above your reserve if the face offers the same variant and has room.
- With **Restock**, select a packing list entry. Check the available output, your target and the free space in your pack.
- Read the amount and choose **Confirm transfer** once. Select again for another stack or if you see **The offer changed. Preview again.** If a transfer changes during collection, check your inventory and the ground nearby.

## Personal settings and Store Cards

Two players can use the same store with different searches, sort preferences and withdrawal destinations. To try this, hold a **Store Card**, open an item store or controller and choose **Settings** above your inventory.

1. **Name your preset.** Use 1–24 characters. Try **Trail kit**.
2. **Choose the order.** Set **Sort by** to **Name**, **Source**, **Count** or **Tag**. Saving this choice leaves the tray alone. Pressing **Sort** rearranges the entire tray for everyone.
3. **Choose a destination.** Set **Take into** to **Inventory first** or **Hotbar first** for manual withdrawals. Try Hotbar first with space beside your tools.
4. **Remember your place.** Enable **Remember search** to restore your query and **Remember open tab** to return to **Controls** or **Transfers**.
5. **Save it.** Choose **Use here**. Search for torches in Controls and reopen the chest. Your search should return. Take the torches and check the hotbar.

| Action | What changes for you |
| --- | --- |
| **Use here** | Saves an override for this store ID. A packed store gets a new ID when placed again. |
| **Set my default** | Applies to stores without an override. Existing overrides stay in place. |
| **Use defaults** | Clears this store’s override and restores your default. |

Each player has 64 store records. Older search and tab history makes room for explicit overrides first.

**If all 64 records hold overrides**, choose **Use here** at a new store. Check the name of the oldest preset. Click the same button again, now labelled **Replace oldest**, to reuse its slot. Choose **Back** to cancel and keep the old override.

**Share a preset.** Hold the card in Settings and choose **Write card**. If it already holds a valid preset, choose **Replace preset** to confirm the overwrite. Pass it to a friend. **Read card** previews the name and options. Your friend can then choose **Use here** or **Set my default**. Search and tab history, inventory, store ID and permissions stay private.

**Wait for the new result.** Try [a chest with a friend](#test-a-chest-with-a-friend). In the two-session server trial a delayed click on an old search result left all five replacement torches in place. After the update, the five went to the first viewer’s hotbar. The second kept six. The saved tab, search, sort order and separate inventories survived reconnecting and restarting. A fresh chest at the same position did not inherit the old override.

### Test a chest with a friend

Try this short co-op check on a test server with saving enabled. Use two Adventure players, A and B, and a fresh Field Chest away from other storage, hoppers and collectors.

| <img src="data/stowage/Field_Chest.png" alt="Field Chest" width="106"> | <img src="data/stowage/Iron_Blue_Pack.png" alt="Dyed Iron Pack" width="106"> | <img src="data/stowage/Field_Limited_Barrel_2.png" alt="Divided barrel" width="106"> |
| --- | --- | --- |
| **Field Chest** · Share one tray | **Dyed Iron Pack** · Check the view | **Divided barrel** · Check both fronts |

**Count all 11 Crude Torches**

| When to count | A | B | Chest |
| --- | --- | --- | --- |
| Start | 0 | 5 | 6 |
| After the swap | 5 | 6 | 0 |
| B puts four back | 5 | 2 | 4 |

**Match both instances.** Both players should [install the same playtest](#install-the-playtest-in-hytale-infinite) with Hytale: Infinite. Check that the server uses the same build, including the choice of Lattice. Use a new disposable world.

**Set up the chest.** Start with empty inventories. Put three Copper Ore in slot one and six Crude Torches in slot two. Give B five extra torches. Both open the same chest.

**Save A’s search.** A opens [Settings](#personal-settings-and-store-cards), chooses **Sort by → Source** and **Take into → Hotbar first**, enables **Remember search** and **Remember open tab**, then presses **Use here**. Back in **Controls**, enter `Crude Torch` in **Find**. B should see both stacks and the original settings.

**Swap the torches.** B takes all six torches. Wait for A’s search to empty. B puts five back. Once the result reappears, A takes that stack. Check for five in A’s hotbar, six with B and just the three ore in the chest.

**Reconnect and restart.** A rejoins while B stays online. Reopen the same chest. A’s saved search should show no results. B should see the ore. Close both pages, restart the server normally and check again.

**Try two clicks.** B returns four torches. Once A sees them, A right-clicks for one while B clicks for a stack. Either can go first. Count both inventories and the chest together. Expect **11 torches and three ore**.

**Check the view.** On a separate wall, wear a [dyed Iron Pack](#open-and-equip-a-pack). Ask your friend to check its appearance. Press **Primary** with the Return Tag to open it while worn. Unequip it, hold it and press **Primary** to place it. Choose **Lift pack into inventory** and count one pack. Try both fronts of a divided barrel before and after rotating it. Check the item and lock on the front you hit. Try the [seven-ore check](#use-the-drawer-front) on a four-part Drawer.

**Report a difference.** Include both Hytale builds, the `.infpack` filename, whether it includes Lattice, the action, expected and actual counts and any change after rejoining. For a display problem include resolution, interface scale and a cropped screenshot. Remove account identifiers, addresses and sign-in details from logs.

## Finish a store

<img src="data/stowage/Finishing_Bench.png" alt="Finishing Bench with paint pots and a brush" width="180">

1. **Design the brush.** Place the **Finishing Bench**, hold a **Finishing Brush** and press **Use** on the bench. Choose **Body**, then **Mix dyes**. Select **Indigo** and **Saffron** to make **Fern**, or pick Fern directly. Choose **Trim** and **Blackwood**. Finish the mix or choose **Cancel mix** before saving.
2. **Save to brush** is free. Press **Secondary** on a fresh item Drawer with the saved brush. Check the target, two changed surfaces and the cost of one common blue flower, one common yellow flower and one Blackwood plank.
3. **Apply finish** spends plain materials from your ordinary inventory and hotbar. Take them out of your pack first. Matching surfaces are free. Applying the same finish again costs nothing.
4. **Move the drawer.** Hold tape and choose [Pack up](#upgrade-or-move-a-store). Place it again and check the colours, locked sample and contents.

### Compare body and trim

Each surface in the body and trim palette has nine choices. These [three examples in the running guide](http://127.0.0.1:4173/#guide/stowage-finishes) show the same designs on a joined Iron Chest half, a flat cedar Copper Barrel and a three-front Field Limited Barrel.

| Body and trim | Iron Chest | Copper Barrel | Field Limited Barrel |
| --- | :---: | :---: | :---: |
| Fern and Blackwood | <img src="data/stowage/Iron_Chest_JoinEast_Green_Blackwood.png" alt="Fern chest with Blackwood straps" width="140"> | <img src="data/stowage/Copper_Barrel_CedarFlat_Green_Blackwood.png" alt="Fern barrel with Blackwood hoops" width="140"> | <img src="data/stowage/Field_Limited_Barrel_3_Default_Green_Blackwood.png" alt="Fern fronts with Blackwood trim" width="140"> |
| Indigo and Saffron | <img src="data/stowage/Iron_Chest_JoinEast_Blue_Yellow.png" alt="Indigo chest with Saffron straps" width="140"> | <img src="data/stowage/Copper_Barrel_CedarFlat_Blue_Yellow.png" alt="Indigo barrel with Saffron hoops" width="140"> | <img src="data/stowage/Field_Limited_Barrel_3_Default_Blue_Yellow.png" alt="Indigo fronts with Saffron trim" width="140"> |
| Lightwood and Heather | <img src="data/stowage/Iron_Chest_JoinEast_Lightwood_Violet.png" alt="Lightwood chest with Heather straps" width="140"> | <img src="data/stowage/Copper_Barrel_CedarFlat_Lightwood_Violet.png" alt="Lightwood barrel with Heather hoops" width="140"> | <img src="data/stowage/Field_Limited_Barrel_3_Default_Lightwood_Violet.png" alt="Lightwood fronts with Heather trim" width="140"> |

| Choice | Materials for each changed surface |
| --- | --- |
| Original | 1 Plant Fibre |
| Lightwood or Blackwood | 1 matching plank |
| Madder, Saffron or Indigo | 1 common red, yellow or blue flower respectively |
| Amber | 1 common red flower and 1 common yellow flower |
| Fern | 1 common blue flower and 1 common yellow flower |
| Heather | 1 common red flower and 1 common blue flower |

**Wash both** selects Original for the body and trim at the bench. Save to the brush, then apply at the store. Washing both colours off the example drawer takes two fibre.

**Joined chests.** Both halves count. For a fresh pair, Fern and Blackwood cost two blue flowers, two yellow flowers and two Blackwood planks. A claim on either half can stop the whole edit.

**Timber frames.** Choose **Timber frames** at the bench. The eleven plank families are Lightwood, Blackwood, Darkwood, Deadwood, Drywood, Goldenwood, Greenwood, Hardwood, Redwood, Softwood and Tropicalwood. One selection coordinates body and trim. An untreated frame costs two matching planks.

**Barrel inlay.** On a tiered [ordinary barrel](#local-stores), choose **Barrel inlay**. Toggle the staves, head, lower hoop, centre hoop, upper hoop, clinches and badge between Lightwood and Blackwood. **Reverse all** swaps all seven choices. Both inset and flat profiles accept all 128 patterns.

**Pay for changed pieces.** Each changed region takes one matching plank. For example, start with a Lightwood barrel and change only the head and badge to Blackwood. Check for two Blackwood planks. Washing takes one Plant Fibre per changed piece. Inlays skip incompatible shapes. Read the skipped count before applying.

**Finish a cistern.** Choose **Whole column** or **This section**. Body covers the pillars, sill and cap. Trim colours the hoops and bindings. Glass and scale stay readable. Each of the six tiers has 89 finish states in addition to its original shape.

**Choose a controller target.** At a controller start with **Linked stores** or choose **Controller only**. The group includes accessible trays, linked cisterns, Fluid Drawers, connectors, Wall Links and bound entrances. Reaching the same column twice costs once per changed surface on each physical section. Placed packs stay separate.

**Finish an entrance.** At a bound Store Access, Store Input, Store Output, Store IO or Wall Link, choose **This block** or **Linked stores**. An unbound shell or connector can be finished individually. Check the target, changed surfaces, materials and skipped stores before pressing **Apply finish**.

**Use a paid preset.** If a provider is installed, choose **Add-ons** at the bench. Use **Previous** and **Next** to pick a preset and cycle the host button to check exact supported blocks. **Save to brush** is free. Pay one plain matching ingredient for each changed surface. Named, modified, equipped or nested items cannot pay.

**If a preset disappears.** A missing ingredient can hide an offer. If the provider withdraws it, the old preview expires. Painted blocks keep their finish. The saved brush waits for a compatible registration. Restore the provider and preview again.

**If the workshop changes**, choose **Refresh** and review the new bill. Check permissions and loaded neighbours if a store is unavailable. If you swapped brushes, reopen the preview.

## Cisterns and Fluid Drawers

| <img src="data/stowage/Field_Cistern.png" alt="Field Cistern" width="140"> | <img src="data/stowage/Fluid_Drawer_2.png" alt="Fluid Drawer 2" width="140"> | <img src="data/stowage/Fluid_Drawer_4.png" alt="Fluid Drawer 4" width="140"> |
| :---: | :---: | :---: |
| **Field Cistern** · 8,000 mB | **Fluid Drawer 2** · 2 × 16,000 mB | **Fluid Drawer 4** · 4 × 8,000 mB |

Stack matching cisterns vertically for one liquid. Choose a Fluid Drawer for independent reservoirs. Connect a cistern or Fluid Drawer directly or use a [linked wall entrance](#choose-a-wall-entrance).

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

**Check the measure.** **Pour into tank** empties your held vessel into storage. **Fill held container** takes liquid out. A water tankard moves 250 mB. A wooden bucket or Infinite canister moves 1,000 mB. Each needs room for the full measure and returns the other container. A personalised fixed measure stays unchanged.

**Try a partial pour.** A compatible carried reservoir can transfer less if its valve permits the direction. Pour from a Circuitry Fluid Tank holding 1,547 mB into a Field Cistern with 7,731 mB of the same liquid. Only 269 mB fits. The cistern reaches 8,000 mB and the held tank keeps 1,278 mB. Both amounts survived restart.

**Choose a drawer channel.** Each Fluid Drawer starts with 32,000 mB overall before [capacity fittings](#drawer-capacity-and-utilities). Choose one reservoir of 32,000 mB, two of 16,000 mB or four of 8,000 mB. Press **Select** beside the channel before pouring or collecting. Pour some liquid first, then choose **Lock type**. The channel remembers it even when empty. **Unlock type** releases an empty channel.

**Choose one cell for a machine.** On a two-cell or four-cell drawer, press **Side** to pick a world face, starting at West. Cycle **All cells** through **Only cell 1**, **Only cell 2** and any remaining cells. Keep cycling to restore **All cells**. Changes apply immediately and survive a move. The large cell buttons still choose your hand transfer independently. Press [Use on a front](#use-the-drawer-front) to open that cell. The face order below applies with **All cells**.

**Choose a pipe face.** These are world directions. A single-port pipe sees one channel. A [multi-port connection](Stowage-API.md#liquid-ports) can see all permitted channels starting with the preferred one.

| Face | Fluid Drawer | Fluid Drawer 2 | Fluid Drawer 4 |
| --- | ---: | ---: | ---: |
| South, up or down | 1 | 1 | 1 |
| East | 1 | 2 | 2 |
| North | 1 | 1 | 3 |
| West | 1 | 2 | 4 |

Check the Probe for liquid, level and capacity. The default fluid signal reading combines accessible volume and capacity. Enable [Drawer Signal](#drawer-capacity-and-utilities) to read one channel. Each cistern section reports its group, so count a column only once.

**Set a liquid port.** Use **Secondary** with the Linking Tool and choose a world face. Cycle **Port** through both ways, output, input and closed. Each cistern section can narrow the whole column’s access on that face. An unsided connection gets only the directions permitted on all six faces. Linked entrances, pushers and pullers respect those limits.

**Allow for the contact face.** A controller uses the face it touches. An unsided machine must satisfy every face. For example, allowing only cell 1 on West and only cell 2 on East blocks unsided access. A permitted North connection can still read both. Changing the West setting leaves an unrelated East connection working.

**Pause before changing the line.** Open any section and choose **Pause ports**. You need edit access to the whole bank. This stops machine transfers across the column, including controller routes. On a drawer it covers every cell and the liquid utility. Hand transfers, fittings and packing remain available. **Resume ports** restores the saved valves and cell choices. Try [water and lava through one pipe](#run-water-and-lava-through-one-pipe).

**Move the group.** Use a [Column Case](#move-a-column-intact) to move a column or a Fluid Drawer intact. A single broken section keeps only its own liquid. Use the brush to [finish a section or a group](#finish-a-store).

### Run water and lava through one pipe

Connect two dual Fluid Drawers with a Circuitry Fluid Pipe. Use separate cells for water and lava. Try a short line before adding a pump or linking a controller.

| <img src="data/stowage/Fluid_Drawer_2.png" alt="Source drawer" width="106"> | <img src="data/stowage/Fluid_Drawer_2.png" alt="Receiving drawer" width="106"> | <img src="data/stowage/Stowage_Drawer_Puller.png" alt="Drawer Puller" width="106"> |
| --- | --- | --- |
| **Source drawer** · Two liquids | **Receiving drawer** · Lock both cells | **Drawer Puller** · Optional intake |

**Which control chooses a cell?**

| Control | Choose | Applies to |
| --- | --- | --- |
| Select | One cell | Held container |
| Side + Only cell | One face and cell | Machine access |
| Front + Side | Cell and neighbour | Liquid fitting |

**Prepare the receiver.** Put water in cell 1 and lava in cell 2 at the source. At the receiving end pour a little of each liquid into the matching cell, choose **Lock type** for each and drain them. The empty cells remember their types.

**Start the line.** Use the Infinite Wrench on the source end of the Circuitry Fluid Pipe to pull. Keep the receiving end on delivery. After a successful transfer the pipe changes which source cell it tries first. One normal pull face shares **500 mB per stroke** across its cells. A matching partly filled cell takes priority over an unused cell in the same receiver. Boosted lines have separate limits.

**Restrict the inlet.** On the receiving drawer choose the pipe’s world face with **Side**. Switch to **Only cell 2** and check that only lava arrives. Cycle back to **All cells** for both liquids. To stop the pull, close the pipe end, switch it to delivery or use [Pause ports](#cisterns-and-fluid-drawers).

**Check the total.** The seven-mod server kept a mixed line running across restart. Together the two drawers held 1,502,094 mB of water and 1,502,180 mB of lava with upgraded capacity. Changing the intake, closing or reversing the pipe and denying access each restricted the line.

**Check for gravity flow.** A Circuitry Fluid Tank also empties directly into the block below if both contacts permit it. Closing a pipe alone leaves that path open. A tank starting with 9,213 mB kept 1,213 mB after filling a Field Cistern.

**Try a powered pump.** Put a Circuitry Fluid Pump over still water. Each stroke takes 512 E and collects 1,000 mB. Use a Signal Lever against it to stop the motor. Close the line as well to keep stored water in the pump. A denied pipe contact held the paid water until access returned.

**Restart with the lever on.** With a signal driver present, the pump waits for the first reading at start-up. The saved lever kept the motor stopped until released. Across two charges totalling 4,219 E, eight strokes left 123 E. The system held 14,017 mB including the starting 6,017 mB. Before moving a live bank, [pause and pack it](#move-a-column-intact).

## Move a column intact

| <img src="data/stowage/Field_Cistern.png" alt="Field Cistern" width="140"> | <img src="data/stowage/Packing_Tape.png" alt="Packing Tape" width="140"> | <img src="data/stowage/Column_Case.png" alt="Column Case" width="140"> |
| :---: | :---: | :---: |
| **Field Cistern** · Three sections | **Packing Tape** · Three matching rolls | **Column Case** · One sealed case |

Three Field Cisterns hold 24,000 mB. Pack all three together. Each keeps its liquid and its place in the column.

| Section | Before packing | After deployment |
| --- | --- | --- |
| Top | 3,555 mB | 3,555 mB |
| Middle | 8,000 mB | 8,000 mB |
| Bottom | 8,000 mB | 8,000 mB |

**Fill and label.** Stack three [Field Cisterns](#cisterns-and-fluid-drawers) and pour in 19,555 mB of one liquid. Open each section, enter up to 30 characters and choose **Rename**. Use the [Linking Tool](#link-a-storage-wall) to unlink any marked sections.

**Prepare the tape.** Choose **Tape and Column Cases** in the [workshop](http://127.0.0.1:4173/#guide/stowage-recipes). One Packing Tape costs three Plant Fibre and one Light Leather. Six Plant Fibre, one Iron Bar and two Light Leather make four Reinforced Tape. Use one plain roll of the same kind per section. There is no empty case recipe.

**Pack column.** Hold the tape and open a section. Stay within six blocks. Load the entire column and both adjoining ends. Choose **Pack column**. Check the three sections and the total, then press **Confirm packing**. Closing the preview costs nothing. Payment starts in the active slot, then uses matching rolls from the hotbar and pockets.

**Collect the case.** One Column Case holds the whole group. If your inventory is full, collect it at your feet. Cases do not stack or fit inside another Stowage inventory. Section order, facing, labels, finish, display choices, isolation and world-face restrictions travel with the liquid.

**Move a Fluid Drawer.** Use **Pack drawer** and one tape for the entire block, even with four channels. Each cell keeps its balance and empty type lock. The capacity fittings and configured utility travel with it.

**Move a running column.** An inlet on the middle of three Field Cisterns changed the packing preview. All three tape rolls stayed with the player. A claim on the top section also blocked packing. With access restored, choose **Pause ports**, review the new total and pack again. Liquid upstream stays in its source.

**Preview the destination.** Use **Secondary** with the case on a solid support within six blocks. The first section starts one block above it. Load the entire destination. Clear every space above the support that the preview needs, including liquid and occupants. Choose **Refresh preview** after making space.

**Deploy.** Press **Deploy** to spend the case once. No more tape is due. Check the three levels, labels and port directions. Reconnect the new placements with the Linking Tool. A port saved from the old location cannot use the new installation.

**Check before resuming.** A paused bank stays paused after deployment. Check the neighbours, including any tank directly above, then choose **Resume ports**. The original supply and the deployed column together retained 48,432 mB after restart. The old connection could not follow the move.

**If the quote expires.** A pipe can invalidate the quote even if it puts the same amount back. Preview again. A veto returns the case or restores lifted sections and refunds the tape. If something occupies a space during restoration, collect that section as a separate sealed shell.

**Split a tall column.** The case holds at most 512 sections. World height and item data limits can reduce that number. An oversized case is refused before payment. Break a middle section to recover its own shell and liquid, then pack the shorter runs separately.

## Set a stock alarm with Glyph

| <img src="data/stowage/Drawer.png" alt="Drawer" width="140"> | <img src="data/stowage/Store_Controller.png" alt="Store Controller" width="140"> | <img src="data/stowage/Field_Chest.png" alt="Field Chest" width="140"> |
| :---: | :---: | :---: |
| **Drawer** · 7 Copper Bars | **Store Controller** · 11 available | **Field Chest** · 4 Copper Bars |

Place the drawer and chest against the controller. The figure shows the two stock sources. Connect the controller to a Link Port on a free side. Use the matching development builds of Infinite API, Glyph and Stowage.

| Action | Visible bars | Display |
| --- | --- | --- |
| Start with 7 + 4 | 11 | OK 11 |
| Remove two | 9 | LOW 9 |
| Count unavailable | Unknown | OFFLINE |

**Connect two Link Ports.** Place a Glyph Terminal beside a Link Port. Run Data Cable to a second Link Port. Put a [Display](http://127.0.0.1:4173/#guide/glyph-display) and the [Store Controller](#link-a-storage-wall) against different sides of that far port. Enable sharing on both sides.

**Check the address.** Run `peripherals` on the Terminal. Look for the monitor and the existing `inventory_…` address. The controller still works as an ordinary inventory. The alarm uses the first matching controller. With several walls, select the intended address using `peripheral.wrap(name)`.

**Run the alarm.** Save the copper stock alarm below and run it. It checks every two seconds. Take two bars to trigger **LOW 9**. Stop the programme before moving the controller. This example counts Copper Bars. The [planned Lattice comparison](#compatibility) uses ore.

**Read the result.** Only permitted, extractable stock counts. A closed side, a claim or an unloaded member can lower the result. Zero can mean empty or inaccessible. A failed count displays **OFFLINE**. Carried packs stay private. Two views of a drawer count once within the controller.

**Check individual variants.** Use the second programme to read a page at a time. `getStockCount(name)` totals all variants of an item ID. For one exact variant, pass `row.nbt` unchanged as the second argument. An empty string selects a plain item.

**Move real stock.** The page rows are never slot numbers. **Slot 1** is the next ordinary output stack. For a transfer use `pushItems` or `pullItems` and check the quantity returned. You cannot move stock between a controller and an overlapping member. Read `tanks()` on a compatible fluid port for levels and capacities in mB.

**Missing the catalogue?** Check that the development Glyph inventory extension is installed. If the server disables generic listing or item detail, it also withholds the catalogue. The [author notes](Stowage-API.md#glyph-inventory-extension) cover the restriction and the public methods.

### Copper stock alarm

```lua
local panel = assert(peripheral.find("monitor"), "Connect a Display")
local copper = "Ingredient_Bar_Copper"
while true do
    local wall = peripheral.find("Stowage_Store_Controller")
    local ok, n = pcall(function() return wall.getStockCount(copper) end)
    panel.clear()
    panel.setCursorPos(1, 1)
    if not ok or type(n) ~= "number" then
        panel.write("OFFLINE")
    elseif n < 10 then
        panel.write("LOW " .. n)
    else
        panel.write("OK " .. n)
    end
    sleep(2)
end
```

The Display shows OK 11. Remove two bars to see LOW 9 on the next check. OFFLINE means the count could not be read.

### List exact variants

```lua
local wall = assert(peripheral.find("stowage"))
local page = 1
repeat
    local stock = assert(wall.getStockPage(page, 8))
    for _, row in ipairs(stock.rows) do
        print(row.name, row.count, row.nbt)
    end
    page = page + 1
until not stock.hasMore
```

The Terminal prints the item ID, count and opaque variant for each row, eight rows at a time. The pickaxes have separate rows.

## Partner workshops

### Feed a drawer and read its signals

Collect seven matching bars, send one parcel and use a Glyph Terminal to report an empty drawer. Use the matching Kinetic, Circuitry, Signals and Glyph development builds for the steps you try.

| <img src="data/icons/Kinetic_Item_Vault.png" alt="Item Vault" width="106"> | <img src="data/icons/Kinetic_Filtered_Funnel.png" alt="Filtered Funnel" width="106"> | <img src="data/stowage/Drawer.png" alt="Drawer" width="106"> |
| --- | --- | --- |
| **Item Vault** · Five stay behind | **Filtered Funnel** · Four by duct | **Drawer** · Seven in all |

Feed the drawer from the side by funnel and from above by chute. The five bars left in the vault have different item data.

**Read the locked iron drawer**

| Drawer | Comparator | Reader west |
| --- | --- | --- |
| Empty | 0 | 0 |
| Half full | 8 | 8 |
| Full | 15 | 15 |

**Build the line.** Join two Item Vault sections for 40 slots. Point the arrows from the vault through a Duct Fan, Duct Section, Duct Cover, Item Filter and Filtered Funnel into a [Drawer](#pack-and-store-controls). Place a Chute directly above it.

**Check the sample.** Lock the drawer to one Copper Bar variant. Teach the filter that exact sample, including its metadata. Set the funnel to collect batches of exactly four. Load four matching bars and five with different data in the vault. Set the fan to item mode and **Always**. Add three matching bars through the chute. Check for seven in the drawer and five in the vault.

**Order one parcel.** Start a separate drawer with eleven matching bars. Place a Packager against it and another against its [Store Controller](#link-a-storage-wall). Pair a Stock Link above each. The two links offer eleven bars in total. An order for twelve moves nothing. Order seven to get one parcel and leave four in the drawer through restart.

**Trace Advanced Deposit.** In the Workshop Field Guide, search **Workbench → Makes** for `@stowage #tools advanced deposit`. Follow the Deposit ingredient to its own recipe. Follow the output to **Uses** to find Advanced Deposit again. Choose **Return** to retrace your steps. Write the bill to a blank Shopping List for each player.

**Compete for one bill.** Put a Packager beside an Iron Barrel and a Stock Link on top of the Packager. Stock the barrel with one plain Deposit, one Gold Bar and one unit of Blue Crystal Shards. Keep a configured Deposit beside them. It cannot pay for the plain fitting. At the Stock Link, each player selects their list and chooses **Load**. When both players see one craft available, enter **East** and **West** as the two destinations. Both players choose **Send**. Only one parcel of ingredients should leave. The configured fitting and both lists remain.

**Check the output filter.** The server trial blocked the order while an Output Filter denied the crystal. Pausing it restored one complete bill. A private link hid stock from the other player and a denied machine claim stopped payment. The two simulated readers sent competing orders. One parcel survived restart without replay.

**Power two separate basins.** At 128 RPM a Mixer with the wrong output selected left the tape ingredients alone. Selecting Reinforced Tape made four. A Press with three plain Fibre Bales and one marked bale waited. Adding a fourth plain bale made one Pressed Felt and left the marked bale in the basin.

**Move the drawer safely.** Kinetic refused to move the working drawer. Its seven bars, lock and port stayed intact. Check the Probe for packing advice. Unlink the store or split a pair as needed, then [pack it with tape](#local-stores).

**Send two liquids.** Run a separate fan line east from a Fluid Tank into the west side of a two-cell [Fluid Drawer](#cisterns-and-fluid-drawers). Use **Lock type** with water in the first cell and lava in the second. Drain both. Set the fan to **Fluid** and **Always**. Send 825 mB of water, then 775 mB of lava through the same duct. The locks sort the liquids even after you empty both cells.

**Check the reading.** The screen and Probe show the two amounts in separate 16,000 mB cells. A Machine Reader sees 1,600 of 32,000 mB. That gives 5% and an output of 1 out of 15.

**Read a whole supply.** Choose **Fluid** on a Machine Reader facing the controller. It counts accessible reservoirs through the contact face. With conflicting West and East cell limits, the North controller still measured 16,000 of 32,000 mB, a signal of 8. Try the [continuous mixed line](#run-water-and-lava-through-one-pipe) separately.

**Charge a Utility Pack.** Set the east face of a Battery to **Export**. Run a third fan east in **Power** mode on **Always** towards a placed Iron Pack with an [Energy Cell](#open-and-equip-a-pack). Select the cell in **Fittings**. On **Down**, all 930 E stay in the battery. Switch to **West** to take the charge. The east face stays closed.

**Lift and check.** With the cell selected, click a Utility Pack in cargo. It takes the 930 E. Choose **Lift pack into inventory**. The charge travels with the item and the world ports close. The trial placed the pack again and supplied a second 930 E to the cell before restart.

**Test the gauge.** Put a Signals Hopper above a drawer locked to Iron Bars. Face a Comparator away from it. Put the Machine Reader to the west facing east. Compare the three levels in the table. The other five Reader faces stay silent. One extra bar waits in the Hopper when the drawer is full.

**Compare two fronts.** Fill one of two equal item fronts and leave the other empty. Under **Controls → Fittings**, fit and start a Drawer Signal. Select each front in turn. A direct Comparator reads 15 then 0 and the Lamp follows it. Pause the fitting for a reading of 8. The controller reads 8 throughout.

**Check the Command Relay.** On this unreleased Signals build, a Command Relay refuses `/glyph protect`, `/glyph unprotect` and `/glyph track`. Existing server-only restrictions still apply. Other Glyph commands retain their permission checks.

**Check Lattice separately.** In the combined playtest at `66bf52adf`, Lattice administration and inspection are reserved for operators. A relay cannot change server settings, write grid reports or run monitoring commands. Showing the current channel mode, choosing a personal theme, opening a terminal and requesting the Creative palette still go through their usual access and game mode checks.

**Read one channel.** Use the programme below with Bundled Wire. It checks slot 1 and writes all 16 channels. White means occupied and black stays on as a reference. The server checked every channel, including the return to empty. For totals across a wall, try the [Glyph stock alarm](#set-a-stock-alarm-with-glyph).

**Bundled stock indicator.** Put a drawer in front of a Glyph Terminal and Bundled Wire on its right. Reserve the entire right output for this programme. Save it as startup.lua.

```lua
local drawer = assert(peripheral.wrap("front"))
local last = -1
while true do
    local set = drawer.getItemDetail(1) and 32769 or 32768
    if set ~= last then
        rs.setBundledOutput("right", set)
        print("mask "..set)
        last = set
    end
    sleep(0.1)
end
```

Empty gives mask 32768. Adding one bar changes it to 32769. Remove the bar to return to 32768. Black stays on and only white changes.

### Bring back three seeds

Store the essence from a Rootstock harvest and leave with exactly three seeds. A seed you pick up on the way reduces the amount you need from the chest.

| <img src="data/stowage/Drawer.png" alt="Drawer" width="106"> | <img src="data/stowage/Store_Controller.png" alt="Store Controller" width="106"> | <img src="data/stowage/Field_Chest.png" alt="Field Chest" width="106"> |
| --- | --- | --- |
| **Drawer** · Essence only | **Store Controller** · Bind the tag | **Field Chest** · Five seeds |

Place the controller between a locked drawer and a chest. Keep the seeds in the chest and lock the drawer to the matching essence.

**Refill from five seeds**

| Seeds already in pack | Take from chest | Leave in chest |
| --- | --- | --- |
| 0 | 3 | 2 |
| 1 | 2 | 3 |
| 2 | 1 | 4 |
| 3 | 0 | 5 |

**Set up one crop.** Fit **Deposit** and **Restock** to an [Iron Pack](#pack-and-store-controls). Add that crop’s seed to the packing list with a target of three. Bind a Return Tag to the controller. Check that the drawer accepts the essence and refuses the seed.

**Return from the plot.** Collect a mature harvest in the pack. Choose **Both**. Preview the essence going in and only the missing seeds coming out. If you harvested a bonus seed, take two from the chest and leave three there. Confirm once. Other bonus drops stay in the pack. Repeating that confirmation cannot pay twice.

**What the family tested.** The seven-mod test supplied starting seeds and accelerated growth for all 117 base crops. It checked the seed and reprocessor recipes, Kinetic’s seed mapping and Circuitry’s crop picker. Each harvest paid once. After restart each locked drawer held its measured essence and each pack in a native chest still held three seeds.

**Share five beds.** For a separate two-player round, start with 17 Nature seeds. Put a Kinetic Seed Wheel in the active slot and seeds in the next slot. Use the wheel on the centre of five suitable beds. Five new plants cost five seeds. Passing over occupied beds costs nothing. Return the 12 unused seeds to the shared chest.

**Refill two packs.** Set both packing lists to six seeds and bind the Return Tags to the same controller. Lock a drawer to Nature Essence. If the drawer is full, the harvest stays with its owner. Losing access or another player confirming first invalidates the pending figures. Review again before paying.

**Count the harvest.** The headless trial checked a full harvest inventory and a full destination. Both packs reopened with six seeds each. The chest kept the bonus seeds and the drawer held the measured essence once. The server advanced remaining growth one stage at a time. Natural ripening time and bonus frequency remain unmeasured.

**Make eight Paper.** At a Grafting Bench, choose **Produce**. With Glyph present, pay three Nature Essence and one Wood Essence for eight Glyph Paper.

**Make three Ink.** Pay one Nature Essence and one Charcoal Essence for three Glyph Ink. Six extra harvests supplied the two recipes in the trial. Previewing took nothing. Each complete payment produced one batch. The bench refused a second batch without fresh ingredients.

**Try the optional crops.** The separate Lattice runs at 28b66017c and 918c8b774 included Silicon, Prism, Sky Stone, Ember Prism, Rift Dust, Phase Crystal and Matter Ball. That makes 124 crops in the combined test. Pack 0.0.10 still has 117.

**Check two bus routes.** For each crop one powered Storage Bus faced the drawer and another faced its controller. For each of the seven crops the pack returned with three seeds. Both routes together counted the harvest once. Requesting one more essence than existed previewed and withdrew just the available amount. The drawer emptied, then took the same essence back. The seed count stayed unchanged. See the [tested builds](#compatibility).

### Recover a pack or a saved world

If a case refuses a pack, check the nesting rules first. If a previously working store becomes unavailable after a mod change, preserve the save and restore the missing provider on a copy.

| <img src="data/glyph/Glyph_Field_Case.png" alt="Field Case" width="106"> | <img src="data/icons/Circuitry_Carry_Case.png" alt="Carry Case" width="106"> | <img src="data/stowage/Column_Case.png" alt="Column Case" width="106"> |
| --- | --- | --- |
| **Field Case** · 27 native slots | **Carry Case** · Four marked bars | **Column Case** · 409 mB sealed |

Carry each filled container separately. The figures show the individual test loads. A sealed case has no world port.

**What to restore**

| Symptom | Check first | Recovery |
| --- | --- | --- |
| Case refuses a pack | Portable cargo | Carry separately |
| Store unavailable | Missing definition | Restore provider |
| Upgrade failed | Original backup | Restore whole save |

**Open a Field Case.** Hold a Glyph Field Case and use **Secondary**. The native 27-slot window accepted five Copper Bars and refused an Iron Pack. Closing and reopening kept the bars. The server ran the registered interaction. Dragging items with a physical client still needs a test.

**Check before mounting.** If an old Field Case already contains a pack, remove the pack by hand before mounting the case on a Rover or vehicle. The Rover refused to mount a recursive case. A safe case took seven more bars on top of five and returned them. The Rover itself can carry a case.

**Check both containers.** A Carry Case, Kinetic Toolbox, ordinary Stowage pack or store refuses portable cargo such as another bag, a packed Travel Trunk, a taped store, a sealed cistern or a [Column Case](#move-a-column-intact). You can still withdraw a sealed cistern saved in the original format. New deposits are blocked.

**Empty a Lattice cartridge first.** In the combined preview, withdraw the items or fluid before putting a cartridge in a Stowage pack or store. A label, partition or charge can stay on an empty cartridge. A loaded cartridge cannot become a new filter sample. In the other direction, a Lattice cell refuses even an empty Field Pack, a Travel Trunk or a Column Case.

**Recover an older cartridge.** If a previous save already holds a loaded cartridge, back up the world and withdraw the original once. The new rules prevent putting it back while full. The separate Lattice trial kept 17 North pearls in the cell and seven South pearls in the pack. Neither could enter the other. Ordinary gear still passed. The fluid recovery case used test data.

**Choose an ordinary slot.** In a build with the I09 changes, a combined inventory can show a bag’s pockets beside ordinary storage. Move a whole pack into a free ordinary slot. A pocket refuses the pack even when empty. Remove a pack or Return Tag from a bag before using it for a trip. Stowage’s installed Nesting fitting has its own [rules for child packs](#fittings-and-filters).

**Recover older cargo.** If an add-on now recognises an old item as a bag, back up the world. Restore the original item definitions and open the outer inventory. Leave room for the whole stack and take it out by hand. A readable original can leave once. It cannot be split, fed to a machine, sampled or deposited again as ordinary cargo. If it cannot be read, keep the backup and recover with the original provider.

**Refresh the preview.** If a storage provider changes between preview and payment, close the old view and make a fresh Return Tag preview. Removing the provider again does not revive the old offer.

**Use one nesting level.** Only a pack fitted with [Nesting](#fittings-and-filters) can hold distinct Stowage child packs. Its own identity, repeated children, grandchildren and foreign cases are refused. After breaking and replacing the tested Carry Case and cistern, four marked bars and 511 mB of lava survived restart.

**Check the receiver.** Two [Echo Drawers](#share-one-inventory) on one frequency share seven items in the trial. A Glyph transfer through Item Filters, a pipe into a collecting funnel and a duct back into the other drawer all left stock and revision unchanged. Use a different destination. Separate receivers each took seven with a refill between tests.

**Back up before changing mods.** Stop the server. Copy the whole save, including every world, player data, mod data, configuration and matching JARs. Keep the original together. Use a fresh copy for each partner you remove. Check counts, names, tool wear and recipes before and after restart.

**Restore a missing definition.** Leave the unavailable block or pack intact. Avoid substitutes and keep the only good save untouched. Restore the same provider and definition on a copy. Check the exact item data, dependent recipes and access before continuing.

**Roll back the whole save.** Restore the complete pre-upgrade backup with its original JARs. The rollback trial reopened a copy made before the upgrade. Opening an upgraded world with older JARs remains untested.

**Check shared stock first.** Follow the [shared storage recovery steps](#move-and-back-up-shared-stores) before changing a linked store. Keep the version 2 receipt with the ledger even after a clean shutdown. At 76e94cec9 the 16-boot copied-save trial repeated the upgrade, individual removals and restorations, and rollback with the original six JARs.

**What the server tested.** At 957039c62 the migration trial used 16 boots. It verified the six original Infinite 0.9.0 JARs from pack 0.0.10, seeded native chests and upgraded a copy. It removed and restored Kinetic, Circuitry, Signals, Rootstock, Glyph and the test-only Trial plug-in on separate copies. A separate 18-boot trial at 918c8b774 also removed and restored Lattice. The stamped Basic Card and the optional crop recipes returned. See [add-on checks](#test-an-add-on-against-stowage) for the items and recipe tests.

### Test an add-on against Stowage

The independent Trial plug-in uses Infinite API alone. Its bench, items and equipment are test fixtures outside both local previews and the released catalogue. A separate test driver registers Stowage extensions.

| <img src="data/stowage/Field_Barrel.png" alt="Field Barrel" width="106"> | <img src="data/stowage/Fluid_Drawer.png" alt="Fluid Drawer" width="106"> | <img src="data/stowage/Gold_Green_Pack.png" alt="Gold Fern Pack" width="106"> |
| --- | --- | --- |
| **Field Barrel** · Two variants | **Fluid Drawer** · 725 mB of brine | **Gold Fern Pack** · 370 E stored |

Stowage receivers after the Trial exchanges. Brine stays in a separate drawer. The pack has a Reservoir, an Energy Cell and the test filter.

**Trial bench exchanges**

| Supply | Sent from bench | Returned to bench |
| --- | --- | --- |
| Pearls | 11 | 11 |
| Water | 500 mB | 250 mB |
| Power | 500 E | 130 E |

**Start with native ports.** The trial fed one copper ore from a native chest into the top of a furnace. Two charcoal went in from a barrel through the south side. The inputs and fuel stayed private. The bottom refused inserts and released one Copper Bar. The bar returned to the chest and survived restart.

**Recognise a portable item.** A bare Trial Harness fits in the Armoury. The same Harness with a pocket stays out, even if the pocket is empty. The independent Satchel also stays out. Its bridge declares the whole item portable. Keep the bridge installed while using those items. The Trial items exist only in this test.

**Check a native pocket.** The I09 test uses a docked Trial Harness with native slots, including a harness without a declared capacity. An empty attached pocket still counts. Try a pack in an ordinary slot beside the pocket, then try to swap it into the pocket in both directions. Only ordinary cargo should enter the pocket. Check the harness’s wear, label and contents after removal.

**Keep the fixture separate.** The dock and Trial items belong to the test-only `Trial:Interop` plug-in. Neither preview distributes it. Use the actual add-on’s items and permissions for a separate test.

**Check the last space.** The driver filled all 4,096 Armoury spaces through alternating ports. A further Harness was refused. Both routes could see the same serial but only one could take it. After returning the original piece and restarting, every variant still matched. Try the same test with your own add-on and a copy of the world.

**Rotate the Trial Bench.** A stopper closed the service face, including existing connections. Removing it preserved the contents. Turning the bench east closed the old face. Replacing it with the same block type retired all prior item, liquid and power handles. Look up the new face again.

**Balance the transfers.** Eleven pearls made a round trip. Starting with 1,250 mB of water and 1,200 E, the bench kept 1,000 mB and 830 E after the transfers above. The placed pack kept 250 mB and 370 E. The Fluid Drawer kept 725 mB of `Trial:Brine`. Water and brine could not mix.

**Try a digital catalogue.** An add-on tank can keep a liquid whose name the network does not recognise. In the separate Lattice trial, 1,250 mB stayed at the source until the provider registered `Trial:Brine`. A drawer took 350 mB. A withdrawal made room for another 725 mB. A claim stopped that refill until access returned. On reload the drawer held 8,000 mB and the bench held 175 mB. The other three cells kept their water and lava.

**Keep variants distinct.** The barrel held North and South variants of `Trial_Pearl` with attachment 47. The item stacks to 17. A drawer took 17 North pearls, refused South and reported capacity for 32 × 17 = 544. The paid filter matched by ID, source, shared tag and exact variant. Only North matched the final exact sample after restart.

**Withdraw the provider.** Removing `Trial:Input` closed the barrel and placed pack to transfers, including the pack’s liquid and power services. Registering the same ID for output left the fitted input filter unavailable. Restoring the original definition reopened it with the saved variants.

**Reprice a bundle.** Three bundles of four and one loose pearl hold 13 base units. Removing `Trial:Bundle` or changing its ratio to five disabled bundle withdrawals. Taking three loose pearls left ten. Restoring the original ratio exposed two whole bundles and two loose pearls from that balance.

**Check a changed price on Lattice.** In the separate network trial, 16 bundles and three loose pearls counted as 67 pearls. Removing the recipe and installing a five-for-one replacement could not reprice them. Taking three pearls and restoring the original four-for-one recipe left 16 bundles. Two quotes after restart paid out 64 pearls only once.

**Count three forms.** In a separate Lattice trial at 3d0541d00, the test plug-in exchanged four loose pearls for one bundle and three bundles for one casket. Three pearls, five bundles and seven caskets paid for 107 pearls in each of two stores. Read each balance as 107 loose pearls, 26 whole bundles or eight whole caskets. Never add the three readings.

**Compare the two stores.** A three-front Compacting Drawer and a Gold Barrel with Compression each had a direct Storage Bus and a controller route. Both routes together listed 107 pearls once per store. Across 640 overlapping orders per boot, a withdrawal reduced the other quote. Returning the paid value restored each balance to 107 through restart.

**Change the last price.** Removing the recipe or raising the casket cost from three bundles to four left the drawer’s loose pearls available. The barrel closed the affected Compression slots until the original recipe returned. This result covers the Trial items only.

**Follow the separate Hopper.** An Advanced Hopper skipped seven Copper Ore. The first boot delivered 512 pearls and left 544 waiting in a full destination. After restart the run finished with all 2,048 pearls delivered once and none waiting.

**Time a Hopper delivery.** Fit a Gold Barrel with Stack 4, Advanced Compactor and Advanced Hopper. Pull pearls from above and send only bundles down, 16 items every ten ticks. Put seven copper ore ahead of 343 pearls. At four pearls per bundle the Trial Bench below takes 68 bundles in four stacks of 17. The barrel keeps 17 bundles and three loose pearls. The ore stays put.

**Make space after restart.** Remove seven bundles from the bench. The Hopper fills just those spaces, leaving ten bundles and three loose pearls in the barrel.

**Spend one balance.** In a separate Iron Barrel with Stack 4 and [Compression](#link-slots-with-compression), select Compression and then the first of two slots. Put in 17 pearls and two bundles, then add 315 pearls by controller. The controller sees 340 pearls. It cannot also withdraw bundles. Take 17 bundles by hand from the second slot, then 270 pearls through the controller. Two remain. Add 33 bundles through the direct port and check for 134 pearls on reload.

**Price a different account.** The test [Lens recipe](#keep-a-recipe-and-pack-the-costs) awards 211 points worth 7 mB each. The 1,250 mB tank accepts 994 mB then 252 mB. The remaining 4 mB of space cannot hold another point. After drawing and balancing [liquid XP](#store-and-draw-liquid-xp), the account reopens with 30 points, 777 mB under the barrel and 140 mB in the pack.

**Charge the metered lens.** Only the test lens with a meter accepts power. The first service pulse in a placed Gold Pack emptied a brine canister. The lens then took the initial 512 E. A claim stopped the Reservoir and Energy Cell together partway through charging. Once access returned, the lens kept its serial and reached 12,037 E at up to 137 E per pulse. After 100 rounds of transfers and a restart the pack held 4,100 mB of brine and 6,675 E.

**Check a claim.** A stopper protected the four horizontal neighbours. A trusted viewer could still read the barrel. A denied player and an automated caller could not. Retained item, fluid and energy ports refused transfers. Removing the stopper restored access.

**Check equipment and recipes.** A tagged `Trial_Bag` could not enter the barrel or displace a worn pack. The bag also blocked a pack from taking its chest slot. The independent read-only recipe viewer listed all 172 Stowage Workbench outputs and excluded non-recipe items.

**Check a restored save.** The migration test kept stamped samples in a Field Pack, barrel and drawer. With a definition absent, pack decoding and affected withdrawals stopped. Restoring it recovered the same items and metadata. Native chests kept damaged pickaxes. With Rootstock present, missing partners hid the dependent seed and reprocessor recipes. Removing Glyph hid Paper and Ink. Restoring each partner brought its recipes back.

**Repeat the test.** For registration rules, build commands and the six baseline checksums, see [Stowage for mod authors](Stowage-API.md). Follow [the recovery steps](#recover-a-pack-or-a-saved-world) on disposable saves. The fixture establishes behaviour for these providers. Check external bags, permissions and recipe viewers individually. Compare the [tested builds](#compatibility).

## Future connections

The unreleased workshop covers worn, carried and placed packs, chest pairs, barrels, Travel Trunks and liquid stores. Glyph’s Field Case and Circuitry’s Carry Case are separate items. [Store Access](#choose-a-wall-entrance) works on a local Stowage wall. Lattice remains unreleased. The [Lattice server tests](#compatibility) counted 64 torches once through four buses. The diagram shows a separate planned trial with 64 ore and a Glyph low-stock alert.

![Proposed drawer wall. The Store Controller connects to a Lattice storage bus and a Glyph Link Port. Both read the same 64 copper ore.](src/stowage.svg)

- **Lattice** is the Applied Energistics 2 (AE2) project for Hytale. For the planned alert, connect the drawer and its controller to a powered network. Check that the terminal and the Glyph Display both show 64 before a crafting job reserves any ore.
- The [Glyph stock alarm](#set-a-stock-alarm-with-glyph) already reads a controller through a Link Port. The joint Lattice comparison remains open. In this example a Terminal would show 64 copper ore on a Display and warn when the count falls below 80. The alert level is an example for a script.

**Drawer priority.** A separate [network trial](#compatibility) started with the same 760 copper ore as the local trip. A Lattice cell took the eight ore left over after the drawer filled. In the local Return Tag example those eight stay in the pack.

**If stock looks missing during a trial**, check the drawer in person. A locked sample can still show copper when the count is zero. Check that the store is loaded and linked, the face and filter allow the transfer, and the caller has access. For a network request, check power and any stock reserved for crafting. Refresh the count after reconnecting.

## Compatibility

These **18 checks** cover matching Hytale 0.8.3 server files and assets. Verified covers the stated headless result on the named build. Limited identifies a test fixture or a known restriction. The next check for each result is in the checklist. None establishes physical client support.

See the [drawer controls](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/README.md#use-the-drawer-front), [carrier trial](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/WILDS.md#evidence) and [natural terrain results](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PERSONAL.md#natural-terrain) at bc76bc0c5. The [combined relay rules](https://github.com/404Developer/infinite-mods/blob/66bf52adf3465616f21d29a893b7e1fc82280b85/mods/signals/src/main/java/com/hytaleinfinite/signals/SignalSettings.java) are from 66bf52adf.

The pack column describes the release. The build column identifies the development run. The [two-player check](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PLAYTEST.txt) uses a fresh chest. See [moving liquid stores](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/COLUMNS.md) and [drawer fittings](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/WORKSHOP.md) for the live line.

Try [personal services](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/SERVICES.md) and [processing](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PROCESSING.md) on that build. See the [personal pack tests](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PERSONAL.md), [network tests](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/NETWORKS.md), [family workshop](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/PARTNERS.md), [independent add-on trial](https://github.com/404Developer/infinite-mods/blob/cd6b7453a04f47a809a9ed87c602383ad4e34856/mods/stowage/INTEROP.md) and [separate Lattice tests](https://github.com/404Developer/infinite-mods/blob/b61ab14de79bde1c2ec74e7fade1faec1c3ebfe1/docs/stowage/network-trials.md). The [searchable checklist](Stowage-Coverage.md) gives the result and remaining work for each check.

| Check | Partner or setup | In pack 0.0.10 | Tested build | Status |
| --- | --- | --- | --- | --- |
| I01 | Stowage with only Infinite API | Infinite API 0.9.0 | Solo · c8c18b197 | Verified |
| I02 | Native containers and third-party ports | Hytale 0.8.x, add-ons separate | Trial · c8c18b197 | Verified |
| I03 | Custom variants, fluids and recipes | Separate add-ons | Trial · c8c18b197 | Limited |
| I04 | Kinetic chutes, funnels, Stock Links, parcels, moving builds and vaults | 0.9.0 | Kinetic · 76e94cec9 + 31265ee1b | Verified |
| I05 | Circuitry pipes, power and readings | 0.9.0 | Family · 76e94cec9 | Verified |
| I06 | Signals automation and fill levels | 0.9.0 | Family · 76e94cec9 | Verified |
| I07 | Rootstock harvests and seed returns | 0.9.0 with 117 crops. Seven more require Lattice. | Crops · 76e94cec9 + 918c8b774 | Verified |
| I08 | Glyph Terminal, Display and Rover | 0.9.0 | Glyph · 04b238a72 | Verified |
| I09 | Cases, trunks, packs and nested inventories | Glyph and Circuitry cases | Cases · 76e94cec9 + 39f9d5a7a + 99d8e93fe + 9400c9f98 + a6238bbee | Limited |
| I10 | Claims, recipe viewers and equipment add-ons | Separate add-ons | Migration · 957039c62 + 918c8b774 + 76e94cec9 | Limited |
| A01 | Lattice storage bus and overlapping views | Outside the pack | Routes · 28b66017c + 918c8b774 + b61ab14de | Verified |
| A02 | Drawer and cell priority | Outside the pack | Routes · 28b66017c + 918c8b774 + b61ab14de | Verified |
| A03 | Filtered imports and exports | Outside the pack | Routes · 28b66017c + 918c8b774 + b61ab14de | Verified |
| A04 | Crafting reservations and cancellation | Outside the pack | Network · 918c8b774 | Verified |
| A05 | Compacting and shared balances | Outside the pack | Chain · 918c8b774 + b61ab14de + 3d0541d00 | Verified |
| A06 | Fluid drawers and cisterns | Outside the pack | Routes · 28b66017c + 918c8b774 + b61ab14de | Verified |
| A07 | Loss of power or access | Outside the pack | Access · f2c1db4e4 | Verified |
| A08 | Simultaneous requests and large networks | Outside the pack | Scale · 114209113 + 804b7f212 | Verified |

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

**I02 and I03 · Trial Bench.** A native furnace returned one Copper Bar to a chest. The [independent bench](#test-an-add-on-against-stowage) kept two metadata variants distinct. A Fluid Drawer held 725 mB of brine. After two-way transfers the pack kept 250 mB water and 370 E. Old handles closed when the bench turned or was replaced. Removing a fitted definition closed the affected services.

**I04 and I05 · Delivery.** The [delivery bench](#feed-a-drawer-and-read-its-signals) kept five different bars in the vault. Three matching bars came by chute and four by funnel. A Kinetic move left the seven bars and lock intact. Two links on another drawer offered eleven. Ordering twelve took nothing. A seven-bar parcel left four after restart. Separate lines delivered 825 mB water, 775 mB lava and 930 E to the permitted side.

**I06 · Bundled output.** The Comparator and Machine Reader gave 0, 8 and 15. The other five Reader sides stayed silent. Glyph switched white on occupancy and held black on. The test checked all 16 channels back to empty.

**I07 · Base harvests.** The [harvest trial](#bring-back-three-seeds) accelerated growth and checked all 117 base crops through restart. A locked drawer kept each harvest and a pack returned with exactly three seeds. The Grafting Bench paid eight Glyph Paper and three Ink.

**I09 · Cases and loops.** The [native Field Case window](#recover-a-pack-or-a-saved-world) held five Copper Bars through reopening and refused an Iron Pack. A separate check invoked Secondary twice on the server. A recursive Rover mount failed. A re-placed Carry Case kept four marked bars. A cistern kept 511 mB lava. Two routes back to the same Echo stock left all seven items and the revision untouched.

**I09 · Native pockets.** The [native inventory changes](https://github.com/404Developer/infinite-mods/blob/c26d0a8174c815e40e033f5ba469da4e2ebc12d6/mods/stowage/INTEROP.md#recognise-a-native-inventory) protect item inventory slots in mixed views. A late registration invalidates an open offer. Readable older cargo can leave by hand as a whole stack. Both workshops passed through restart before final texture packaging, using the same I09 code. The family passed 13,185 checks and 617 on restart. The independent partner passed 4,481 and 373 respectively. The independent dock belongs to the test-only Trial plug-in. Repeat with the actual provider and server rules.

**I09 · Copied saves.** A separate test removed and restored the provider. The unavailable pack retained its original contents. Rollback used an untouched copy. Keep the original world separate from the recovery test.

**I10 · Restore a provider.** The test-only Trial plug-in checked a claim, the recipe list and chest-slot equipment. The migration trial at 957039c62 used 16 boots and six original Infinite 0.9.0 JARs verified by SHA-256. Each missing partner had a separate save copy. Restoring the provider recovered the stamped stock and dependent recipes. Rollback reopened an untouched pre-upgrade copy. A separate 18-boot trial at 918c8b774 also removed and restored Lattice. The stamped Basic Card and the optional crop recipes returned. Physical clients and unrelated third-party mods still need their own tests.

**Workshop build.** The default build passed isolated inventory checks on Hytale 0.8.3 with test items and real inventory codecs. These covered pack slot edits, protected slots, item metadata and counting the same store only once across overlapping views. Automatic transfers skip upgrade kits. A store with missing saved contents stays unavailable.

**Six pack tiers.** Checks covered every upgrade path and protection in slots 64, 65 and 120. See the [mod author notes](Stowage-API.md#what-the-development-build-exposes) for the save format.

**Standard workshop.** Standard checkMods passed with the original launcher server and matching 0.8.3 assets. At `5c390b148` the solo workshop with Infinite API and Stowage checked 111 Workbench outputs, completed the first trip and the bulk storage tests, then passed again after reload. This was a server test with simulated players. The same seven JARs supplied for the playtest also passed the strict 0.8.3 workshop and reload, including the pack and store fitting tests.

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

**Open workshop checks.** These include physical client controls and labels, crafting and chest conversion on a matching client, finish colours and preset persistence for real players, equipment conflicts and appearance, more pipe and container types, longer runs under load and placing a Column Case with a real client.

**Earlier diagnostic worlds.** The earlier server trials used Hytale 0.8.3 with installed 0.7.7 assets. Only the diagnostic runs allowed asset errors. The results below belong to those earlier builds.

The tests ran in separate disposable void worlds. Infinite API and Stowage ran conversion, personal settings and finishing together through a restart. All seven development mods also ran these trials together.

- **Small chest conversions.** All six kits converted loaded small chests. Empty slots and exact variants survived the restart. Changed stock, a nested bag and denied placement each stopped conversion. A native chest with an active viewer refused conversion. When a claim denied placement after payment, the kit returned to its hotbar slot and the exact item variant returned to its original chest slot.
- **Personal settings.** Two simulated players opened the same store with different settings. The first took torches into the hotbar. The second previewed a shared Store Card with Read card and kept their own settings until applying it. The first player’s search stayed private. The card survived restart. A combined source, category and name search found the right stack after sorting by tag.
- **Finishing and moving.** With Infinite API and Stowage, the brush finished both halves of a joined chest. Linked stores skipped the matching halves and charged for the barrel and drawer. A separate pass finished the controller. After restart the saved brush kept both colours and the moved drawer kept its finish, lock and nine items. A repacked chest joined a plain neighbour. The pair kept its separate finishes, stock and join through a Copper upgrade and restart.

- **Stores.** Both setups placed and reopened all 63 blocks in the tested build, including the Finishing Bench. They checked the inventories and fluid cells after restart. A joined pair upgraded to Cobalt and kept both trays. A turned cedar barrel retained its flat top and port mode. A taped three-front barrel kept separate stock and locks. A broken Travel Trunk returned its contents once.
- **Packs.** A simulated player upgraded a worn Copper Pack to Adamantite and used Refill to take a hotbar stack from 3 to 16 torches. Slots 65 and 120 stayed protected after restart. Lifting the placed pack closed its old pipe connection. The testers broke a Field Pack and placed it again. It still held seven torches after restart.
- **Liquids.** Removing the middle of three Field Cisterns left 8,000 mB below and 3,000 mB above. Replacing it restored all 19,000 mB of water. Channel 3 of a Fluid Drawer accepted only 250 mB of an offered 1,000 mB. The column retained 18,750 mB after restart. The drained fourth channel kept its water lock and refused lava.
- **Infinite API and Stowage.** The [first trip](#your-first-trip-home) used real game items. The drawer took 40 of 48 copper ore, the pack went from 3 to 16 torches and the protected pickaxe stayed put. A second press, a stale preview and a simulated claim denial moved nothing. After restart the quantities, tag binding and protected slot were intact. A separate empty drawer still remembered its locked sample.
- **All seven development mods.** The controller accepted one each of Kinetic Cogwheel, Circuitry Core Silicon, Signals Lever, Rootstock Imperium Ingot and Glyph Paper. All five survived the restart. Each came out of the Field Chest exactly once. Simulated inserts refused the Glyph Field Case, Circuitry Carry Case and brown Kinetic Toolbox as nested storage.
- **Kinetic Stock Links.** In the 0.8.3 diagnostic world, one link read the Store Controller and another read its Drawer directly. The network counted 7 copper ore in the drawer and 4 in the chest as 11. An all-or-nothing order for 12 moved nothing. An order for 11 emptied both stores once. The later family test used labelled bars and a real parcel.
- **Competing previews.** Two simulated players used the menus. The first loaded 25 copper ore and fitted Pickup. With the pack closed, Pickup collected the next 23 matching ore from ordinary storage. Both players previewed the same torch supply. The first confirmed **Both** and took 13 torches. The controller refused the second player’s stale **Restock** confirmation.
- **Other inventories.** In both diagnostic setups, the Return Tag restocked torches from a native chest. An external test provider refused access through its closed face. The open face offered space for eight copper ore but accepted only three. The same pack kept the other five.
- **Scripted automation.** A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it. The testers switched off the Rover before saving. An earlier run with its startup program enabled gave an inconsistent stock count on reload.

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

</details>

**Still open.** Graphical clients still need to check the native Field Case window, keyboard shortcuts in Creative, tool swaps, label alignment, crouching on a pull and creature targeting. Longer multiplayer runs should test live claims, interrupted transfers and sustained network load. The active Rover restart covered one Copper Bar. Check longer routes and other items in transit separately.

For the item ports, development stock view and proposed shared catalogue, see [Stowage for mod authors](Stowage-API.md).
