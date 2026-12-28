# Stowage · Unreleased

[Infinite Field Guide](README.md) · [Compatibility](#compatibility) · [For mod authors](Stowage-API.md)

**Stowage is in development.** [Launcher pack 0.0.10](https://github.com/404Developer/hytale-infinite/blob/46f3360b18a03665658cec9bad68e4cdad76d44d/packs/hytale-infinite/pack.json) for Hytale 0.8.x includes Infinite API, Kinetic, Circuitry, Signals, Rootstock and [Glyph](Glyph.md) at [0.9.0](https://github.com/404Developer/infinite-mods/releases/tag/v0.9.0). Neither Stowage nor Lattice ships in this pack. The examples below describe the design. Recipes, controls and capacities still need testing in game.

## Coming home with a full pack

The plan is to carry a **Field Pack** on a trip and sort the haul into chests, barrels and drawers at home. A **Travel Trunk** would serve as a portable box. Glyph’s Field Case and Circuitry’s Carry Case already have their own uses.

At a **Store Controller** or its access point, a **Return Tag** would preview the packing list before you confirm a transfer. **Stow** would put away surplus in matching stores. **Restock** would fetch the missing supplies. **Both** would reserve what you want to keep before moving anything. You would need to be there in person.

| In the pack | Packing list | Expected result with Both |
| --- | --- | --- |
| 48 copper ore | Keep none | A drawer with 40 spaces takes 40. Eight stay in the pack. |
| 3 torches | Keep 16 | A stocked chest supplies 13. The pack has 16. |
| 1 pickaxe | Protect its slot | The pickaxe stays where it is. |

The same list should move nothing on a second visit if the contents and available space have stayed the same. A new preview should flag a full drawer, missing supplies or a store that has gone out of reach.

## Reading the drawer wall

![Proposed drawer wall. The Store Controller connects to a Lattice storage bus and a Glyph Link Port. Both read the same 64 copper ore.](src/stowage.svg)

The controller would keep track of the goods in each store. The two connections in this diagram are independent proposals.

- **Lattice** is the Applied Energistics 2 (AE2) project for Hytale. A storage bus would let a network terminal list the permitted contents of the wall and use them for crafting. Seeing the same drawer through another access point should still give a total of 64. Disconnecting the bus should leave all 64 in the drawer.
- **Glyph** could read the count through a Link Port. In this example a Terminal would show 64 copper ore on a Display and warn when the count falls below 80. The alert level is an example for a script.

**How priority would work.** In a separate network trial, a copper drawer has priority over an empty cell. Of 48 ore offered, 40 fit in the drawer and the remaining eight go to the cell. A request for ten should take eight from the cell and two from the drawer. Lattice would choose the storage destination. Stowage would choose the matching drawer.

**If stock looks missing during a trial**, check the drawer in person. A locked sample can still show copper when the count is zero. Check that the store is loaded and linked, the face and filter allow the transfer, and the caller has access. For a network request, check power and any stock reserved for crafting. Refresh the count after reconnecting.

## Compatibility

All **18 checks** are open. The pack column shows what is available today. The tested versions column is for the actual Stowage and partner builds used together. The [full table in the running guide](http://127.0.0.1:4173/#guide/stowage-compatibility) gives an expected result for each check.

| Check | Partner or setup | In pack 0.0.10 | Tested versions | Status |
| --- | --- | --- | --- | --- |
| I01 | Stowage with its only planned dependency, Infinite API | Infinite API 0.9.0 | None | Planned |
| I02 | Native containers and third-party ports | Hytale 0.8.x, add-ons separate | None | Planned |
| I03 | Custom variants, fluids and recipes | Separate add-ons | None | Planned |
| I04 | Kinetic funnels, Stock Links and parcels | 0.9.0 | None | Planned |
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

Wearing a pack, targeting a drawer compartment, checking claims, keeping one balance across several connections and migrating a save also need in-game evidence. For the current transfer interfaces and proposed stock catalogue, see [Stowage for mod authors](Stowage-API.md).
