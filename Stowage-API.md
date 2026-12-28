# Stowage for mod authors · Unreleased

[Stowage preview](Stowage.md) · [Open compatibility checks](Stowage.md#compatibility) · [Infinite API 0.9.0 standard](https://github.com/404Developer/infinite-mods/blob/v0.9.0/docs/standard.md)

**Pack 0.0.10** provides Infinite API 0.9.0 transfer ports and Glyph 0.9.0 peripheral hooks. Stowage and Lattice are outside the pack. Their proposed catalogue has no public calls in 0.9.0.

## Register a port in Infinite API 0.9.0

Implement [`ItemPorts`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemPorts.java) on your block component. During setup, pass its registered component type to `ItemLookup.registerComponent(type)`. For a block managed elsewhere, use `ItemLookup.registerProvider` with an `ItemProvider` instead.

On the owning world thread, pass the physical face to [`ItemLookup.find(world, x, y, z, side)`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemLookup.java). Check for a null result. Resolve the face again after rotation or replacement. A null side asks for the whole block. Enforce access and slot rules on that path too.

- **Items.** Use [`ItemPort.outputsOnly()`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ItemPort.java) for generic pulls. Simulate without changing stock. Use `canInsertAll` for an ordered batch where supported. Its default handles one stack. For trays that depend on each other, call `destination.previewInsertFrom(source, offer)`. Recheck on commit, record what actually moved and retain the remainder.
- **Identity.** Pass the resolved adjacent base to `storageKey` and compare keys by equality within one world. It defaults to `storageBase`. Delegate to the backing port for a second view. Give independent trays distinct keys. For freight across several positions, use [`ParcelHandlers.registerStorage`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/item/ParcelHandlers.java) with a callback that returns the same live object for each view. Close the registration on shutdown.
- **Fluids and energy.** Register a `FluidPorts` component with `FluidLookup.registerComponent`. Supply the preferred `fluidPort` and all accessible `fluidPorts`. Use [`FluidLookup.findAll`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/api/src/main/java/com/hytaleinfinite/api/fluid/FluidLookup.java), compare `FluidLookup.identity` by reference to avoid self-transfer and move mB through the original ports. Register an `EnergyStorage` component with `EnergyLookup.registerComponent`.
- **Glyph.** On a port-only machine, [Glyph’s inventory view](https://github.com/404Developer/infinite-mods/blob/v0.9.0/mods/glyph/src/main/java/com/hytaleinfinite/glyph/Inventory.java) can list only the next output. An optional [`Peripherals.register`](https://github.com/404Developer/infinite-mods/blob/v0.9.0/mods/glyph/README.md#optional-peripherals-from-other-plugins) device could offer a read-only stock list. Close the registration on unload.

## Proposed catalogue extension

The optional, versioned interface still needs agreement with Lattice, the Hytale AE2 project. Stowage would route goods locally. Lattice would manage bus priority, power and crafting.

1. **Discover** a loaded face for the caller. Identify each store and compartment persistently. Count a drawer seen directly and through a controller once, preserving the permissions of each route. Keep carried packs private.
2. **List** exact item variants and fluid IDs in pages. Separate visible, extractable and reserved amounts from free space. A remembered empty sample supplies zero.
3. **Transfer** on the world thread. Recheck the revision, owner, claim, face and filters. Reject stale requests and duplicate commits. Return the amount moved.
4. **Refresh** changed pages on edits, access changes and unloads. Release watchers on disconnect. Avoid forced chunk loads.

The first check would read one drawer containing 64 ore through two paths and still find 64. A test double can exercise this contract. Compatibility requires the real builds and their recorded versions.
