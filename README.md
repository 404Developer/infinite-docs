# Infinite Field Guide

A searchable handbook for players of [Hytale: Infinite](https://github.com/404Developer/hytale-infinite). Learn how to start a world, build your first workshop, read a stopped machine and follow a recipe from raw materials to finished parts.

**[Glyph v0.9.0](Glyph.md)** · [Two computers by Radio](Glyph.md#connect-two-computers) · [Workbench recipes](#glyph) · [A Rover’s first trip](Glyph.md#send-out-a-rover)

**[Rootstock v0.9.0](Rootstock.md)** · [Getting started](Rootstock.md#your-first-field) · [Crop growth](Rootstock.md#water-and-growth) · [Calculator](#rootstock) · [Living gear](Rootstock.md#living-gear)

**[Stowage · Unreleased](Stowage.md)** · [Install the playtest](Stowage.md#install-the-playtest-in-hytale-infinite) · [First trip](Stowage.md#your-first-trip-home) · [Recipes](Stowage.md#workbench-recipes) · [Compatibility](Stowage.md#compatibility) · [For mod authors](Stowage-API.md)

![Infinite Field Guide with Rootstock and the earlier chapters](preview.png)

## Open the guide

Use Node.js 22.12 or newer. From the repository folder, run

```sh
npm ci
npm start
```

Open [the local guide](http://127.0.0.1:4173). For a portable copy, run `npm run build` and keep the entire `dist` folder together. Open its `index.html` in a browser. Search runs locally and saved pages stay in that browser. No game installation, account, server or network connection is needed for the built copy.

## Glyph

Launcher pack **0.0.10** for Hytale 0.8.x includes Infinite API, Kinetic, Circuitry, Signals, Rootstock and Glyph at version **0.9.0**. Neither Stowage nor Lattice ships in this pack.

Start with [your first Terminal](Glyph.md) or choose **Glyph** on the home page. After you [start the guide](#open-the-guide), these links open the interactive tools.

- [Glyph workshop](http://127.0.0.1:4173/#guide/glyph-workshop) · Inspect the parts and play the silent clips.
- [Workbench calculator](http://127.0.0.1:4173/#guide/glyph-recipes) · Price any of the 42 Tinkering recipes and find items made elsewhere.
- [Two computers by Radio](http://127.0.0.1:4173/#guide/glyph-wireless) · Send a message and show it on a Display.
- [Player guides](http://127.0.0.1:4173/#mod/glyph) · Browse 69 guides, 50 items and 169 Lua examples. Use the handbook to find the 114 in-game help topics.

## Rootstock

[Read the illustrated Rootstock guide](Rootstock.md) or open **Rootstock** on the Field Guide home page. The chapter covers [Rootstock v0.9.0](https://github.com/404Developer/infinite-mods/releases/tag/v0.9.0) for Hytale 0.8.x with Infinite API 0.9.0 or later.

**Launcher pack 0.0.10 includes 117 crops.** Seven more require Lattice, bringing the full catalog to 124. The five Rootstock recipes that use or produce Glyph Paper and Ink work in the pack.

- [Grafting Bench calculator](http://127.0.0.1:4173/#guide/rootstock-recipes) · Choose **Seeds**, search for Diamond and enter the number of plants. Switch to **Gear** and set the tier you own to price an upgrade.
- [Rootstock items](http://127.0.0.1:4173/#items?mod=rootstock) · Search 878 player items, including all 124 crops. Each crop links to its seeds.
- [Rootstock recipes](http://127.0.0.1:4173/#recipes?mod=rootstock) · Browse 1,492 built-in recipes by ingredient or machine. Recipes that need another mod are marked. Your world can add more Furnace recipes.

These three links open the app after you [start it locally](#open-the-guide). The illustrated guide works directly on GitHub.

## Stowage preview

[Stowage](Stowage.md) is in development. The current workshop preview is `0.0.10-stowage.4`. Its menu textures and held Glyph Rover model still need an in-game check. Follow the Return Tag example with one Drawer and one Field Chest touching a Store Controller. The default build’s isolated inventory checks passed with test items. The [standard workshop](Stowage.md#compatibility) passed validation and reload with a matching 0.8.3 server and assets. The [partner workshops](Stowage.md#partner-workshops) used headless servers. In Creative Crossroads on Windows, the Stowage + Lattice preview `0.0.10-stowage.2` displayed all 27 Field Pack slots. A right-click moved one of 64 empty Field Chests. Fittings and Back preserved the count.

In **Hytale: Infinite** on Windows, choose **Library → Browse modpacks → From a .infpack file…** under **Install from elsewhere**. Select `Infinite-Stowage-playtest.infpack` for Stowage or `Infinite-Stowage-Lattice-playtest.infpack` for Stowage + Lattice. The preview installs immediately in a new instance. The **Install** button on the available pack card is for the six-mod release.

Choose **Go play**, check for **7/7 mods** or **8/8 mods** with Lattice, then press **Play** in Infinite. Complete any official sign-in prompt it opens and start a new disposable world on Hytale 0.8.3. For restart tests use a dedicated world with player saving enabled. The prebuilt Creative Crossroads hub does not save players.

To update an existing preview, close the game, back up the world and choose **Instance → Update from file…** for the same pack. The offline update from `.3` to `.4` kept saves and settings. Install the other variant separately.

For a dedicated test server, use `Infinite-Stowage-playtest.zip` or `Infinite-Stowage-Lattice-playtest.zip` from the same build as the player files. [Check the JARs and test the menus](Stowage.md#install-the-playtest-in-hytale-infinite) in a fresh world.

Preview `0.0.10-stowage.4` defaults to **I** for **Open Pack**, **L** for **Toggle Fitting** and **Y** for **Select Tool**. Check **Controls** and rebind saved shortcuts if necessary. Close the menu before using a shortcut. If a quick tap is missed, give the key one deliberate press.

In the eight-mod `0.0.10-stowage.3` Workshop session, Creative showed the Pickup installation hint. In Adventure, **L** paused Pickup and **I** opened the worn Field Pack. Copying a filter sample left one Field Chest stored and 63 held. Creative shortcuts, a live tool swap and multiplayer remain open. The client log flagged rejected menu textures, including Lattice.

After you [start the guide](#open-the-guide), choose **Guides → Stowage · Unreleased**.

- [Install the playtest](http://127.0.0.1:4173/#guide/stowage-playtest) shows the [launcher controls and eight-chest retest](Stowage.md#install-the-playtest-in-hytale-infinite) and links to [builds and pack IDs](Stowage-API.md#builds-and-pack-ids).
- [Your first trip home](http://127.0.0.1:4173/#guide/stowage) covers the layout, packing list, preview and second press.
- [Workbench recipes](http://127.0.0.1:4173/#guide/stowage-recipes) lets you filter 216 unreleased items and 172 recipes by group, item or ingredient.
- [Pack and store controls](http://127.0.0.1:4173/#guide/stowage-controls) compares [six pack tiers](Stowage.md#wear-and-upgrade-a-pack) and explains how to wear a pack, skip tiers and refill your hotbar.
- [Pack canvas and equipment](http://127.0.0.1:4173/#guide/stowage-pack-tools) covers [shortcuts, dyes, tool swaps, reservoirs and cells](Stowage.md#open-and-equip-a-pack).
- [Bedrolls and creature carriers](http://127.0.0.1:4173/#guide/stowage-field-kit) covers [camping](Stowage.md#camp-with-a-bedroll), [capture and release](Stowage.md#carry-a-creature), [templates, natural stash surveys and recovery](Stowage.md#manage-lists-and-load).
- [Stack limits](http://127.0.0.1:4173/#guide/stowage-stacks) compares [eleven fittings](Stowage.md#change-the-stack-limit) and explains ordinary and counted withdrawals.
- [Fittings and filters](http://127.0.0.1:4173/#guide/stowage-fittings) covers [filter rules](Stowage.md#fittings-and-filters), [nesting](Stowage.md#nest-a-pack) and Pickup order.
- [Disposal and compaction](http://127.0.0.1:4173/#guide/stowage-intake) explains how to [review a disposal rule](Stowage.md#review-a-disposal-rule) or [make bales, bundles and felt](Stowage.md#compact-a-tray).
- [Compression](http://127.0.0.1:4173/#guide/stowage-compression) shows how to [link consecutive slots](Stowage.md#link-slots-with-compression) and take bars, bundles or crates from one balance.
- [Feeding and consumables](http://127.0.0.1:4173/#guide/stowage-services) explains [dose previews and personal consent](Stowage.md#feeding-and-consumables).
- [Portable Anvil and Smithy](http://127.0.0.1:4173/#guide/stowage-trades) covers [repair kits, donors, renaming and metal upgrades](Stowage.md#portable-anvil-and-smithy).
- [Store experience and mend gear](http://127.0.0.1:4173/#guide/stowage-experience) tracks [experience, capsules and Mending](Stowage.md#store-experience-and-mend-gear).
- [Listen to a Field Reel](http://127.0.0.1:4173/#guide/stowage-reels) covers [loading, playback and ejection](Stowage.md#listen-to-a-field-reel).
- [Crafting and stonecutting](http://127.0.0.1:4173/#guide/stowage-processing) explains [recipe pins, missing materials and packing targets](Stowage.md#keep-a-recipe-and-pack-the-costs).
- [Furnaces and smokers](http://127.0.0.1:4173/#guide/stowage-heat) shows [fuel costs, returns and automatic orders](Stowage.md#smelt-ore-and-cook-with-fuel).
- [Private supply](http://127.0.0.1:4173/#guide/stowage-supply) covers [operator permissions and the seed](Stowage.md#issue-a-private-supply).
- [Hoppers and pumps](http://127.0.0.1:4173/#guide/stowage-automation) explains [batch sizes, filters and timed transfers](Stowage.md#move-supplies-on-a-timer).
- [Chests, barrels, drawers and trunks](http://127.0.0.1:4173/#guide/stowage-stores) covers [conversion](Stowage.md#convert-a-small-chest), [joining, sorting, packing and port settings](Stowage.md#local-stores).
- [Use the drawer front](http://127.0.0.1:4173/#guide/stowage-fronts) compares the original label textures and explains [one-item and stack transfers](Stowage.md#use-the-drawer-front).
- [Link a storage wall](http://127.0.0.1:4173/#guide/stowage-network) shows how to [mark drawers, bridge gaps and choose a port](Stowage.md#link-a-storage-wall).
- [Shared storage](http://127.0.0.1:4173/#guide/stowage-shared) covers [Link Keys and Echo frequencies](Stowage.md#share-one-inventory). The [recovery steps](Stowage.md#move-and-back-up-shared-stores) explain why the version 2 receipt stays with the ledger. See [shared stock and backups](Stowage-API.md#shared-stock-and-backups) before moving a save.
- [Compacting drawers and Armoury](http://127.0.0.1:4173/#guide/stowage-drawers) explains [metal forms](Stowage.md#compacting-drawers-and-armoury), [capacity and utilities](Stowage.md#drawer-capacity-and-utilities).
- [Personal settings and Store Cards](http://127.0.0.1:4173/#guide/stowage-settings) explains [personal overrides and sharing a preset](Stowage.md#personal-settings-and-store-cards).
- [Test a chest with a friend](http://127.0.0.1:4173/#guide/stowage-coop) is a [short two-player check](Stowage.md#test-a-chest-with-a-friend) for searches, competing withdrawals and reconnects.
- [Finishing Bench and Brush](http://127.0.0.1:4173/#guide/stowage-finishes) compares [three finish designs](Stowage.md#compare-body-and-trim) and their material costs.
- [Cisterns and Fluid Drawers](http://127.0.0.1:4173/#guide/stowage-liquids) explains [column capacity, channel selection and pipe faces](Stowage.md#cisterns-and-fluid-drawers).
- [Run water and lava through one pipe](http://127.0.0.1:4173/#guide/stowage-flow) covers [cell selection, pausing and gravity flow](Stowage.md#run-water-and-lava-through-one-pipe).
- [Move a column intact](http://127.0.0.1:4173/#guide/stowage-columns) walks through [tape costs, deployment and recovery](Stowage.md#move-a-column-intact).
- [Glyph stock alarm](http://127.0.0.1:4173/#guide/stowage-glyph) includes [two Lua programmes](Stowage.md#set-a-stock-alarm-with-glyph) for the development builds.
- [Store and draw liquid XP](http://127.0.0.1:4173/#guide/stowage-liquid-xp) walks through two payments with an Experience Pump and a cistern.
- [Protect a pack](http://127.0.0.1:4173/#guide/stowage-protection) compares slot guards, drop protection and collection range.
- [Pump water and charge two drills](http://127.0.0.1:4173/#guide/stowage-pump-test) lets you compare Gold Pack gauges and [set two service slots](Stowage.md#pump-water-and-charge-two-drills).
- [Partner workshop](http://127.0.0.1:4173/#guide/stowage-partners) follows a filtered delivery, compares drawer signals and checks the Command Relay restrictions.
- [Harvest and seed returns](http://127.0.0.1:4173/#guide/stowage-harvest) covers the 117 base crops, a shared five-bed row and the seven optional Lattice crops.
- [Cases and recovery](http://127.0.0.1:4173/#guide/stowage-recovery) explains portable storage and how to restore a complete save.
- [Independent add-ons](http://127.0.0.1:4173/#guide/stowage-interop) covers transfers, claims and the Trial plug-in’s [three-form pearl recipe](Stowage.md#test-an-add-on-against-stowage).
- [Preview checklist](http://127.0.0.1:4173/#guide/stowage-coverage) lets you search [45 gameplay groups and 18 trials](Stowage-Coverage.md) by code, family or progress.
- [Compatibility](http://127.0.0.1:4173/#guide/stowage-compatibility) lists the tested builds, server results and limits for each of the 18 trials.
- [For mod authors](http://127.0.0.1:4173/#guide/stowage-api) covers item and fluid ports, [catalogue change notifications](Stowage-API.md#watch-a-catalogue), portable storage and [processing and supply](Stowage-API.md#processing-and-supply).

## Find your way

- Start with **Guides → Set up Hytale: Infinite**. For your first build, try **Power your first Millstone**.
- Press **Ctrl K**, **Command K** or **/** to search. Try an output, a station or a control such as “crouch”. Use the arrow keys and Enter to open a result.
- Choose an item to see its icon, controls, related lessons, recipes and uses. Open any ingredient to continue up the production chain.
- Pick a recipe to see quantities, secondary products, chance rolls and heat requirements. Change the batch count to scale supplies. Crafter walls and multiblock machines include layout diagrams.

## Coverage

The **Items** version filter lists Rootstock and Glyph v0.9.0 separately. The four earlier [Infinite](https://github.com/404Developer/infinite-mods) chapters compare item availability in their development snapshot to v0.4.0. Those chapters retain the instructions and recipe values from that snapshot.

| Chapter | Player items | Guides |
| --- | ---: | ---: |
| Infinite API | 11 | 3 |
| Kinetic | 332 | 25 |
| Circuitry | 342 | 18 |
| Signals | 98 | 8 |
| Rootstock | 878 | 11 |
| Glyph | 50 | 69 |
| Launcher and general help | | 4 |

The chapters above have 1,711 illustrated player items, 3,981 recipes across 42 stations or processes, 26 multiblock layouts and 138 guides. The forty Stowage pages bring the guide total to 178. The [unreleased workshop](Stowage.md#workbench-recipes) has separate item and recipe counts. Of 1,989 item definitions, 278 are automatic variants. Rootstock has 879 definitions, including the temporary Frosted Ice created by Frost Walker. That leaves 878 player items.

The [earlier coverage report](data/coverage.json) counts 2,188 recipes in item and recipe files and 259 machine patterns, processing rules and interactions. The app adds [Rootstock’s recipes](data/rootstock.json) and [Glyph’s Workbench recipes](data/glyph.json) to that snapshot. Alternate machines for a shared recipe count once.

The catalog covers the Infinite mods. It does not reproduce the base game’s crafting database or other packs. Use the in-game menu for inherited recipes. Names and illustrations for outside ingredients are reading aids derived from references in Infinite recipes. Gameplay such as applying a rune or moving a train is explained in the guides.

## Refresh from the mod project

For the unreleased Stowage pages, run `node tools/stowage.js ../infinite-mods --check` to compare the snapshot with the mod without writing files. Omit `--check` to refresh `data/stowage.json` and `data/stowage/`. The importer keeps the first trip in reading order, then adds new item definitions in ID order. It follows the translation keys across the mod’s `en-US` language files, copies inventory icons and picks up selected renders from `build/stowage/previews`. Keep the full-size walkthrough renders alongside the inventory icons. The deployed `Mat.png` illustrates the Bedroll and has no separate item or recipe.

The importer reads inline `Recipe` and `Recipes` entries and separate JSON files under `Server/Item/Recipes`. A separate file needs a primary output. Each path keeps its inputs, quantities, stations, categories, tier, time and secondary products. Several eligible stations for one recipe still count as one path. The combined bill skips items with alternatives until a station filter leaves one path. Unrecognised fields stop the import for review. Check Java-only processing, conditional yields and custom station costs against the mod before describing them.

For an item without a recipe, record the exact ID in [stowage-guide.json](data/stowage-guide.json) with a reviewed `route` (`upgrade`, `loot`, `packing` or `admin-only`), reader-facing `detail` and an `evidence` source. Unclassified items show “Acquisition unconfirmed”. A new recipe for a reviewed route needs reconciliation. An optional `family` sets a workshop filter independently of block type. Set `recipeOnly` to `true` for a confirmed recipe with unfinished behaviour. This hides provisional gameplay text in the workshop and search. Internal visual states belong under their parent item.

When importing a later workshop, the six reviewed colours in `PackCanvas` share the natural pack’s model for their tier. The importer checks the worn and placed models and the colour textures, keeps translated names and groups the variants under **Dyed packs**. They use **Fittings → Canvas** on a carried pack. A new recipe or by-product for a dyed pack stops the import for review.

The importer counts each item with a `BlockType` once. It checks storage components, port tags, menu bindings and portable item controls, and handles workstations separately. Passive network links use a setup menu and carry no item port. Transfer ports still need their tags.

The importer checks the local models, textures and animations referenced by each block and its inline states. It copies optional `<item>_<shape>_<body>_<trim>.png` renders for matching finish states. Shared textures and extra renders leave the item and recipe counts unchanged.

An import checks references only. Review conversion rules, inventory preferences, capacities and transfer examples against the Java sources and UI files before updating the walkthroughs. Check the appearance in a client and keep diagnostic results tied to the build that ran them. The committed snapshot is enough to build and test the guide.

To refresh the [preview checklist](Stowage-Coverage.md), review [the shared records](src/stowage-coverage.js) against the new mod and guide revisions. Keep the playable example separate from the next check. Record both builds for a partner result. Update the compatibility table in [Stowage.md](Stowage.md#compatibility) if a status changes. Run `node tools/stowage-coverage.js ../infinite-mods` to verify the pinned group and trial IDs and regenerate the Markdown. Add `--check` to compare without writing, or omit the repository path for an offline Markdown check.

Run `node tools/glyph.js ../infinite-mods` to refresh Glyph’s names, descriptions, icons, recipes, help topics and downloadable radio program. Append `--workshop` to include the completed renders from the mod project.

The committed catalog and icons are enough to build this app. To refresh only Rootstock, use the matching mod release with generated resources and English text in place.

```sh
node tools/rootstock.js ../infinite-mods ../infinite-mods/mods/rootstock/build/field-revision
```

Omit the second argument to keep the existing model renders. The importer checks all English item names and tips, equipment bases, augment tiers and soul extraction rates. It refreshes the player icons, `data/rootstock-items.json` and `data/rootstock.json`. Review ingredient names in `data/rootstock-materials.json` when adding new materials. Run the tests and build after either refresh.

To refresh the four earlier chapters, supply their matching mod checkout to the original importer.

```sh
npm run refresh -- ../infinite-mods
npm test
npm run build
```

The importer reads only project sources and generated mod resources. It never opens game files. To change the comparison release, supply a second argument such as `v0.4.0` with that tag available in the mod checkout. Review the catalog diff and update the coverage table when content changes.

- `tools/refresh.js` inventories the API and mod directories, normalises the player data and copies licensed mod icons without modification. It reports missing item names, references and fluid products.
- `tools/machines.js` covers code-defined processes. Review it when the machine declarations change. New machine families may need a new reader.
- `src/guides.js` collects the chapter files. Each lesson associates items by the part of their ID after the mod prefix. Use `@Kinetic_Shaft` for a linked item and `~F~` for a key. Review controls and special interactions against the mod implementation.
- `npm test` checks all item images and guide associations, recipe inputs and outputs, assembly diagrams, search and internal page links. It renders every item, guide and recipe.
- For browser checks run `npx playwright install chromium` once and then `npm run test:browser`. To use installed Chrome instead, set the environment variable `BROWSER_CHANNEL` to `chrome`. The checks exercise local and served pages, navigation, saved items, recipe scaling, mobile layouts and automated accessibility rules.

## Credits

Inventory icons, Rootstock model renders and Glyph workshop stills and clips from the [Infinite mods by 404Developer](https://github.com/404Developer/infinite-mods) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [credits and license notices](NOTICE.md).

Hytale: Infinite is an unofficial fan project. It is not made, endorsed or supported by Hypixel Studios. Hytale is a trademark of its owners.
