# Infinite Field Guide

A searchable handbook for players of [Hytale: Infinite](https://github.com/404Developer/hytale-infinite). Learn how to start a world, build your first workshop, read a stopped machine and follow a recipe from raw materials to finished parts.

![Infinite Field Guide home page with the four mod chapters](preview.png)

## Open the guide

Use Node.js 22.12 or newer. From the repository folder, run

```sh
npm ci
npm start
```

Open [the local guide](http://127.0.0.1:4173). For a portable copy, run `npm run build` and keep the entire `dist` folder together. Open its `index.html` in a browser. Search runs locally and saved pages stay in that browser. No game installation, account, server or network connection is needed for the built copy.

## Find your way

- Start with **Guides → Set up Hytale: Infinite**. For your first build, try **Power your first Millstone**.
- Press **Ctrl K**, **Command K** or **/** to search. Try an output, a station or a control such as “crouch”. Use the arrow keys and Enter to open a result.
- Choose an item to see its icon, controls, related lessons, recipes and uses. Open any ingredient to continue up the production chain.
- Pick a recipe to see quantities, secondary products, chance rolls and heat requirements. Change the batch count to scale supplies. Crafter walls and multiblock machines include layout diagrams.

## Coverage

The handbook follows development builds of [Infinite](https://github.com/404Developer/infinite-mods). The **Items** version filter compares item availability to v0.4.0. Instructions and recipe values describe the documented development build even for items present in that release.

| Chapter | Player items | Guides |
| --- | ---: | ---: |
| Infinite API | 11 | 3 |
| Kinetic | 332 | 25 |
| Circuitry | 342 | 18 |
| Signals | 98 | 8 |
| Launcher and general help | | 4 |

The current catalog has 783 illustrated player items, 2,447 recipes across 35 stations or processes, 26 multiblock layouts and 58 guides. Of 1,060 item definitions, 277 are automatic variants such as a moving part or a charge level. The [coverage report](data/coverage.json) separates 2,188 recipes in item and recipe files from 259 additional machine patterns, processing rules and interactions. Alternate machines for a shared recipe do not inflate the totals.

The catalog covers the Infinite mods. It does not reproduce the base game’s crafting database or other packs. Use the in-game menu for inherited recipes. Names and illustrations for outside ingredients are reading aids derived from references in Infinite recipes. Gameplay such as applying a rune or moving a train is explained in the guides.

## Refresh from the mod project

The committed catalog and icons are enough to build this app. To refresh, use a matching checkout of the mod project with its generated resources and English text in place. Pass its directory as an argument.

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

Unmodified inventory icons from the [Infinite mods by 404Developer](https://github.com/404Developer/infinite-mods) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [credits and license notices](NOTICE.md).

Hytale: Infinite is an unofficial fan project. It is not made, endorsed or supported by Hypixel Studios. Hytale is a trademark of its owners.
