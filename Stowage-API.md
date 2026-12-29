# Stowage for mod authors · Unreleased

[Stowage preview](Stowage.md) · [Open compatibility checks](Stowage.md#compatibility) · [Infinite API 0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md)

**Pack 0.0.10** provides Infinite API 0.9.0 transfer ports and Glyph 0.9.0 peripheral hooks. Stowage and Lattice are outside the pack. The Stowage development module declares Infinite API 0.9.0 or later. Its local stock view is specific to that module.

## What the development build exposes

These entries cover part of each gameplay group. For the first trip, the default `gradlew build` in the mod repository passed 67 isolated inventory checks on Hytale 0.8.3 with test items. They covered pack slot edits, protected slots, item metadata and counting a store once across overlapping `StockView` snapshots.

Automatic transfers skip Iron Kits and Return Tags. Neither can be a packing list target. A store with missing saved contents or a newer save format stays unavailable. Preserve the saved data when a store cannot be read.

| Group | Behaviour to allow for |
| --- | --- |
| S01, F01, C01 | `Stowage_Field_Chest` holds 27 stacks. `Stowage_Drawer` holds 32 native stacks of one exact variant. A lock at zero retains a sample without adding stock. |
| B01, U01 | All [six pack tiers](Stowage.md#wear-and-upgrade-a-pack) can occupy the native Chest armour slot. Selection checks the held pack, worn pack, hotbar and ordinary storage in order. Carried and worn packs expose no block ports. |
| B02 | `Stowage_Refill` tops up each existing hotbar stack on request from unprotected, exact matches in the pack. The limit per stack is its list target or, for an unlisted variant, its native stack limit. Restock supplies the pack from a store. |
| U02 | Pickup observes successful additions to ordinary storage. It rechecks the source slot on the world thread before moving the new quantity to a matching pack. |
| N01, N03 | `Stowage_Store_Controller` owns no cargo. Its item port visits accessible chests and drawers on the six adjacent faces, once per store UUID. It skips other controllers. A registered `MachinePermissions` check applies to the requested face, or every face for a whole-block query. Automation supplies a null actor. |
| N04 | Ordinary inserts try a matching locked drawer, then existing matches, then eligible unassigned space. Pack Stow stops after matches. `canInsertAll` tests the ordered batch on copies. `previewInsertFrom` refuses overlapping Stowage groups. |
| N06 | The tag records the bound controller UUID in `StowageHome`. A preview is single-use. Recheck reach, pack and tag, membership and revisions before committing. A stale confirmation moves nothing. [See the worked example](Stowage.md#your-first-trip-home). |

**Pack metadata.** The item ID determines capacity. One higher `Stowage_<tier>_Kit` can skip tiers while preserving the `StowagePack` UUID, cargo, fittings, nine packing list entries and slot protection. Automatic transfers skip every tier of kit.

Version 1 Field and Iron packs migrate to version 2 on the next write. The two 64-bit fields `Protected` and `ProtectedHigh` cover slots 1–64 and 65–120 respectively, counting from one. Bit zero of `ProtectedHigh` marks slot 65. Preserve unreadable metadata. Separate inventory checks covered every upgrade path and protection in slots 64, 65 and 120.

**Stock readings.** The plugin registers item fullness with `SignalReadings` and summaries with the Probe. On the world thread, `com.hytaleinfinite.stowage.StockView.read(world, pos, face, actor)` takes a packed block position and returns a read-only snapshot or `null`. Each member reports its ID, revision, slots and balances by exact item variant. A balance carries a one-item example and a `long` quantity. Combine views in the same world by member ID. Re-read before use. Snapshots confer no transfer or reservation rights.

**Overlapping routes.** Compare `storageKey` by equality. Two different member sets can share a drawer. With a single member, the controller’s `storageBase` and parcel identity point to that member. For multiple members they point to the controller. Adding individual readings to an aggregate can count the same stock twice.

**Live stock sources.** The development API adds `ItemPort.stockSources()`. Use matching development builds of Infinite API, Kinetic and Circuitry. The default returns the port itself. A Stowage controller returns one live withdrawal view per backing store. Preserve the original face, permissions, filters and lifetime checks on every view, including through a pass-through filter.

Count only the returned views. Use each view’s `storageBase` to count a physical store once within the world. Omit the parent total. Withdraw through the selected view and query again for the next operation.

**Return Tag on another mod’s inventory.** [Secondary previews one stack](Stowage.md#one-stack-at-another-inventory) at the hit face. The block and `storageBase` must both resolve to that position. A provider without a block entity needs a storage key that distinguishes successive placements. Deposit requires a simulated matching output as well as free input space. Restock reads `outputsOnly()`. The screen rechecks the exact offer, face permissions, rotation, identity, pack and tag before transfer. A preview reserves nothing.

**Portable storage.** All six packs declare `"Tags": {"Infinite": ["PortableStorage"]}`. Use this item tag for a bag with a custom save format. The development version of `Containers.holdsItems(stack)` recognises tagged bags even when empty, so other mods can prevent nesting. The tag grants no access to the contents. Released API 0.9.0 checks native container capacity only.

## What the server trials established

The [diagnostic worlds](Stowage.md#compatibility) used a 0.8.3 server with 0.7.7 assets. With Infinite API and Stowage, a competing pull invalidated the preview. A simulated claim denial hid the drawer from `StockView` and blocked the old port. Replacing a chest also invalidated its old port. A simulated bus counted overlapping views once by member ID.

In both diagnostic setups, the Return Tag restocked torches from a native chest. An external test provider refused access through its closed face. The open face offered space for eight copper ore but accepted only three. The same pack kept the other five. Account for the quantity the port actually accepts.

Two simulated players used the menus. Pickup collected the matching copper from ordinary storage. Once the first player confirmed **Both**, the controller refused the second player’s stale **Restock** confirmation.

With all seven development mods, five real partner items went through the controller, survived the restart and came out of the chest exactly once each. Simulated inserts refused the Glyph Field Case, Circuitry Carry Case and brown Kinetic Toolbox.

**Kinetic Stock Links.** In the 0.8.3 diagnostic world, one link read the controller and another read its drawer directly. They counted 7 copper ore in the drawer and 4 in the chest as 11. An all-or-nothing order for 12 moved nothing. An order for 11 emptied both stores once. I04 remains open for the full Kinetic trial. Lattice remains unverified.

A Glyph Rover took one copper ore from the drawer and a Circuitry Item Pipe returned it. The testers switched off the Rover before saving. A reload with the Rover active remains unverified. Include items in transit when checking the totals.

Strict `checkMods` still fails even without mods. Repeat with matching assets. Real clients, multiplayer, full pipe and Rover trials, crafting and Lattice remain open.

## Register a port in Infinite API 0.9.0

Implement [`ItemPorts`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemPorts.java) on your block component. During setup, pass its registered component type to `ItemLookup.registerComponent(type)`. For a block managed elsewhere, use `ItemLookup.registerProvider` with an `ItemProvider` instead.

On the owning world thread, pass the physical face to [`ItemLookup.find(world, x, y, z, side)`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemLookup.java). Check for a null result. Resolve the face again after rotation or replacement. A null side asks for the whole block. Enforce access and slot rules on that path too.

- **Items.** Use [`ItemPort.outputsOnly()`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemPort.java) for generic pulls. Simulate without changing stock. Use `canInsertAll` for an ordered batch where supported. Its default handles one stack. For trays that depend on each other, call `destination.previewInsertFrom(source, offer)`. Recheck on commit, record what actually moved and retain the remainder.
- **Identity.** Pass the resolved adjacent base to `storageKey` and compare keys by equality within one world. It defaults to `storageBase`. Delegate to the backing port for a second view. Give independent trays distinct keys. For freight across several positions, use [`ParcelHandlers.registerStorage`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ParcelHandlers.java) with a callback that returns the same live object for each view. Close the registration on shutdown.
- **Fluids and energy.** These remain outside the Stowage build. Other providers can register `FluidPorts` with `FluidLookup.registerComponent` and `EnergyStorage` with `EnergyLookup.registerComponent`. Use [`FluidLookup.findAll`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/fluid/FluidLookup.java), compare `FluidLookup.identity` by reference to avoid self-transfer and move mB through the original ports.
- **Glyph.** On a port-only machine, [Glyph’s inventory view](https://github.com/404Developer/infinite-mods/blob/v0.9.0/mods/glyph/src/main/java/com/hytaleinfinite/glyph/Inventory.java) can list only the next output. An optional [`Peripherals.register`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/mods/glyph/README.md#optional-peripherals-from-other-plugins) device could offer a read-only stock list. Close the registration on unload.

## Proposed catalogue extension

The optional, versioned interface still needs agreement with Lattice, the Hytale AE2 project. Stowage would route goods locally. Lattice would manage bus priority, power and crafting.

1. **Discover** a loaded face for the caller. Identify each store and compartment persistently. Count a drawer seen directly and through a controller once, preserving the permissions of each route. Keep carried packs private.
2. **List** exact item variants and fluid IDs in pages. Separate visible, extractable and reserved amounts from free space. A remembered empty sample supplies zero.
3. **Transfer** on the world thread. Recheck the revision, owner, claim, face and filters. Reject stale requests and duplicate commits. Return the amount moved.
4. **Refresh** changed pages on edits, access changes and unloads. Release watchers on disconnect. Avoid forced chunk loads.

The [A01 trial](Stowage.md#compatibility) would read a drawer containing 64 ore through multiple paths and still find 64. A test double can exercise the counting rule. Compatibility requires the real builds and their recorded versions.
