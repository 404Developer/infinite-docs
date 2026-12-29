# Stowage checklist · Unreleased

[Field Guide](Stowage.md) · [Search the checklist](http://127.0.0.1:4173/#guide/stowage-coverage) · [Compatibility](Stowage.md#compatibility) · [For mod authors](Stowage-API.md)

**20 of 45 gameplay groups have playable parts. All 18 integration trials remain open.** Pack 0.0.10 includes neither Stowage nor Lattice.

Choose a section or find a code such as **F04**. A link opens the closest walkthrough. **Playable in part** covers only the example shown. **Planned** rows describe work still to do.

[Stores](#stores) · [Controls](#controls) · [Drawers and cabinets](#drawers-and-cabinets) · [Packs](#packs) · [Upgrades](#upgrades) · [Controllers and links](#controllers-and-links) · [Partner trials](#partner-trials) · [Lattice](#lattice)

**Diagnostic only.** Both the API and Stowage setup and the seven-mod setup reopened their worlds on server 0.8.3 with 0.7.7 assets. The players were simulated. Strict validation is blocked until matching assets are available. Physical clients, multiplayer and full partner tests remain open.

**Blocked.** A01–A08 need a Lattice build and agreed interfaces. Keep simulations separate from real network results.

Based on [mods f6bb25227](https://github.com/404Developer/infinite-mods/blob/f6bb252270903f70959fa2bae8c540d63b0b7d8e/docs/stowage/development.md) and [guide e0b21fb](https://github.com/404Developer/infinite-docs/tree/e0b21fbb0b56109d7ace10a7f284b599d7ee01fe). See the [full plan](https://github.com/404Developer/infinite-mods/blob/f6bb252270903f70959fa2bae8c540d63b0b7d8e/docs/stowage/coverage.md), [registered variants](https://github.com/404Developer/infinite-mods/blob/f6bb252270903f70959fa2bae8c540d63b0b7d8e/docs/stowage/variants.md) and [partner tests](https://github.com/404Developer/infinite-mods/blob/f6bb252270903f70959fa2bae8c540d63b0b7d8e/docs/stowage/compatibility.md).

## Stores

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| S01 · [Chests and pairs](Stowage.md#local-stores) | Playable in part | Join, split and upgrade a pair with both trays intact. | Try two real viewers and automation on both halves. |
| S02 · [Barrels](Stowage.md#local-stores) | Playable in part | Turn an oak or cedar barrel under a shelf. A flat head survives restart. | Check faces, labels and rotation on a client. |
| S03 · [Divided barrels](Stowage.md#local-stores) | Playable in part | One to four fronts have separate samples, counts and locks. | Craft each tier and aim at each front on a client. |
| S04 · [Travel Trunk](Stowage.md#local-stores) | Playable in part | Carry a loaded trunk, place it for pipes and break it to recover the cargo. | Try other bags in both directions and check indirect loops. |
| S05 · [Cisterns](Stowage.md#cisterns-and-fluid-drawers) | Playable in part | Split and rejoin 19,000 mB across three sections. | Restart during pumping and move a whole column. |
| S06 · [Tier kits and packing](Stowage.md#convert-a-small-chest) | Playable in part | Six kits convert closed small chests. Tape moves a loaded store. | Craft all grades and test other plain containers. |
| S07 · [Finishing Bench and Brush](Stowage.md#finish-a-store) | Playable in part | Mix, wash and pay for changed body and trim surfaces on local stores. | Check seven barrel regions, framing and wider networks. |

## Controls

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| C01 · [Inventory screen](Stowage.md#local-stores) | Playable in part | Search by name, ID, source or tag and sort a tray four ways. | Reserve slots, exclude them from sorting and test bulk transfers both ways. |
| C02 · [Preferences and presets](Stowage.md#personal-settings-and-store-cards) | Playable in part | Two viewers kept separate settings and previewed a shared Store Card. | Reconnect a real player and check saved settings and translated labels. |
| C03 · [Tools and inspection](Stowage.md#local-stores) | Playable in part | Choose sample icons, counts and fill indicators. A lock grants no ownership. | Reveal hidden details with a tool and restrict operator recovery. |

## Drawers and cabinets

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| F01 · [Item drawers](Stowage.md#local-stores) | Playable in part | Each front remembers a locked sample even at zero stock. | Try front targeting and the remaining transfer and display modes. |
| F02 · [Fluid drawers](Stowage.md#cisterns-and-fluid-drawers) | Playable in part | Select one, two or four cells. A drained lock refuses another fluid. | Test more canisters, pipe providers and reloads during flow. |
| F03 · Framed variants | Planned | — | Match wood and trim on drawers, controllers and access points in every orientation. |
| F04 · Compacting drawers | Planned | — | Withdraw 81 of 82 base units as one block. Reject ambiguous conversion cycles. |
| F05 · Echo Drawer | Planned | — | Pair two endpoints, guard channel changes and reconnect across worlds. |
| F06 · Armoury Cabinet | Planned | — | Check eligible unstackable tools, wear and names through external ports. |
| F07 · Capacity fittings | Planned | — | Check socket limits, multipliers, reductions and fluid capacity together. |
| F08 · Utility fittings | Planned | — | Try collection, push and pull, signals, overflow and generators against a full destination. |

## Packs

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| B01 · [Field Pack](Stowage.md#pack-and-store-controls) | Playable in part | Carry, wear, place and lift six pack tiers. Skip grades with a higher kit. | Check armour conflicts, appearance, dyes and controls on a client. |
| B02 · [Deposit, Restock and Refill](Stowage.md#pack-and-store-controls) | Playable in part | Stow surplus, collect a shortfall or refill an existing hotbar stack. | Check advanced filters and transfer limits. |
| B03 · Nesting | Planned | — | Test one fitted child, opening and returning, filters and loop rejection. Current packs refuse nesting. |
| B04 · Dropped pack protection | Planned | — | Test fire, destruction and despawning separately from slot protection and death rules. |
| B05 · Tool selection | Planned | — | Test automatic tool choice, filters and manual swaps without losing durability. |
| B06 · Reservoir and cell | Planned | — | Trade slots for fluid or energy and check charging, pumping and capacity changes. |
| B07 · Portable trades | Planned | — | Try anvil repairs, renaming and smithing with valid costs and recipes. |
| B08 · Bedroll | Planned | — | Check safe sleeping, waking and recovery after a disconnect. |
| B09 · Creature carrier | Planned | — | Check ownership, exclusions, reserved space and safe release. |
| B10 · Discovery and management | Planned | — | Check loot and drops, carrying limits, slowdown, templates and inspection. |

## Upgrades

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| U01 · [Fitting sockets](Stowage.md#pack-and-store-controls) | Playable in part | Install and remove four distinct pack fittings through Move. | Test store sockets, toggles, conflicts and safe removal during work. |
| U02 · [Pickup, magnets and filters](Stowage.md#pack-and-store-controls) | Playable in part | Pickup collects matching additions to ordinary storage while the screen is closed. | Try ranged collection, advanced filters and placed behaviour. |
| U03 · Feeding and consumables | Planned | — | Test automatic use, effects, cooldowns and container returns. |
| U04 · Filtered disposal | Planned | — | Check overflow and manual insertion rules. Keep Return Tag surplus safe. |
| U05 · Automatic compaction | Planned | — | Try four and nine inputs and require explicit consent for irreversible recipes. |
| U06 · Compression and hoppers | Planned | — | Try a shared balance across slots, reject conflicts and check directional hopper filters. |
| U07 · Crafting and processing | Planned | — | Check crafting, stonecutting, smelting, smoking and blasting through a restart. |
| U08 · Audio player | Planned | — | Check slot limits, play, skip, shuffle and repeat with authorised test media. |
| U09 · Stack size | Planned | — | Check store and pack multipliers, reductions, rounding and normal withdrawals. |
| U10 · Pumps and experience | Planned | — | Test both flow directions, level targets, filters and repairs where supported. |
| U11 · Infinite supply | Planned | — | Check operator permissions. Survival supply awaits an approved economy. |

## Controllers and links

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| N01 · [Connected stores](Stowage.md#local-stores) | Playable in part | A controller checks six touching sides and includes the accessible half of a pair. | Test longer links, gaps and unloaded boundaries. |
| N02 · Marked drawers | Planned | — | Link one drawer or a region, test range and refuse two owners. |
| N03 · [Ports and access points](Stowage.md#local-stores) | Playable in part | Set input, output, both ways or closed on a world face. | Test remote access blocks, disconnection and filtered feeds. |
| N04 · [Routing](Stowage.md#pack-and-store-controls) | Playable in part | Pack Stow favours locked samples, then existing matches. | Check reservations, remembered slots and tie-breaking across wider routes. |
| N05 · Shared stores | Planned | — | Pair empty stores, reset a link and remove one view without losing shared stock. |
| N06 · [Return Tag](Stowage.md#your-first-trip-home) | Playable in part | Preview Stow, Restock or Both. Repeated and stale confirmations move nothing. | Race a craft reservation and a Rover for the same stock. |

## Partner trials

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| I01 · [API and Stowage](Stowage.md#compatibility) | Diagnostic only | Both setups placed and reopened every workshop block, including the bench. | With just these two mods enabled, make, fill, dye, upgrade, pack and reopen each type of store. |
| I02 · [Hytale and other mods](Stowage.md#compatibility) | Diagnostic only | A native chest restocked torches. A test provider accepted three of eight copper. | Try a chest, a furnace and an independent mod’s ports. Rotate, close and replace the block. Old connections must stop working. |
| I03 · [Custom content](Stowage.md#compatibility) | Diagnostic only | Five companion items kept their data through a restart. | Keep two variants of an item distinct, preserve a named fluid and check filters, recipes, finishes and fittings from add-ons. |
| I04 · [Kinetic](Stowage.md#compatibility) | Diagnostic only | Two overlapping Stock Links counted eleven copper once and refused an order for twelve. | Feed a drawer through a chute and funnel. Repeat the overlapping Stock Links order with matching assets. Test a vault and a moving build. Moving the store must preserve the goods or stop safely. |
| I05 · [Circuitry](Stowage.md#compatibility) | Diagnostic only | An Item Pipe returned the copper taken by the Rover. | Route items and two liquids, charge a cell through the permitted face and compare the Probe with the Machine Reader. |
| I06 · [Signals](Stowage.md#compatibility) | Diagnostic only | A Signals Lever went in through the controller and came out once. | Check a Hopper, a Comparator and each output face at three fill levels. Change one bundled channel in isolation. |
| I07 · [Rootstock](Stowage.md#compatibility) | Diagnostic only | An Imperium Ingot survived restart and came out once. | Sort essence and return the requested seeds. Check the 117 pack crops and Glyph Paper and Ink recipes separately from the seven Lattice crops. |
| I08 · [Glyph](Stowage.md#compatibility) | Diagnostic only | A Rover took one copper. It was switched off before saving. Reload with it active remains open. | Use a Link Port to read variants and fluids, show low stock on a Display and try a Rover transfer. Denied and self-transfers must move nothing. |
| I09 · [Portable stores](Stowage.md#compatibility) | Diagnostic only | Simulated inserts refused the Field Case, Carry Case and Toolbox. | Try both cases, a Travel Trunk, packs and other bags in both directions. Reject loops and keep carried contents private. |
| I10 · [Server rules](Stowage.md#compatibility) | Diagnostic only | A simulated claim denied access. A late placement veto refunded the kit. | Check claims, equipment and recipe viewers. Remove and restore an optional mod on a copied save without losing item data. |

## Lattice

| Check | Status | Current example or evidence | Still to build or test |
| --- | --- | --- | --- |
| A01 · [Shared views](Stowage.md#compatibility) | Blocked | — | Read 64 ore through a drawer, its controller and two access points. Count 64 once. Disconnect every bus and find all 64 in the drawer. |
| A02 · [Priority](Stowage.md#compatibility) | Blocked | — | Offer 48 copper ore to a preferred drawer with 40 spaces and an empty cell. Take ten back. The cell should supply eight and the drawer two. |
| A03 · [Bus direction](Stowage.md#compatibility) | Blocked | — | Mount without draining, then import and export through filtered faces. Refuse loops, forbidden directions and full destinations. |
| A04 · [Autocrafting](Stowage.md#compatibility) | Blocked | — | Reserve ingredients across a drawer and a cell. Cancel or interrupt a job and restart. Account for inputs, output and by-products once. |
| A05 · [Compacting](Stowage.md#compatibility) | Blocked | — | From 82 base units, withdraw one block worth 81 or nine pieces worth nine each. Both routes should leave one unit. |
| A06 · [Fluids](Stowage.md#compatibility) | Blocked | — | Select water when lava comes first. With 250 mB free, move 250 of 1,000 mB. Leave 750 mB at source and count each tank once. |
| A07 · [Lost access](Stowage.md#compatibility) | Blocked | — | Cut power, unlink, revoke permission, unload or replace a store. Reject stale transfers and check local access and balances after a restart. |
| A08 · [Competing requests](Stowage.md#compatibility) | Blocked | — | Race a Return Tag, pipe, Glyph script and crafting job for the last stack. At most one can take it. Measure idle and busy walls of 1, 64 and 256 stores. |

## Record a trial

Record the check ID, item or recipe path, both build revisions, server and asset versions, client or simulation, and any access restrictions. Give the steps, expected and observed quantities before and after restart, and a log or screenshot. Record remaining gaps even when a step passes.

For shared storage, count each backing store once. Repeat a confirmation, change permissions during the preview and check for missing or duplicated items. For large networks, compare idle and busy runs at 1, 64 and 256 stores.

Maintainers can [refresh this checklist](README.md#refresh-from-the-mod-project) after reviewing new evidence.
