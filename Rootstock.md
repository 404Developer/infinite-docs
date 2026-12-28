# Rootstock

[Infinite Field Guide](README.md) · [Rootstock v0.9.0](https://github.com/404Developer/infinite-mods/releases/tag/v0.9.0) · Hytale 0.8.x · Infinite API 0.9.0 or later

Start with Inferium and turn the harvest into living equipment. **Launcher pack 0.0.10 includes 117 crops.** For exact costs, open the [interactive Field Guide](README.md#rootstock) and choose **Rootstock → Grafting Bench calculator**. The examples below use the default settings.

The full catalog covers **124 crops**. The seven marked **Needs Lattice** are Lattice Silicon, Prism, Sky Stone, Ember Prism, Rift Dust, Phase Crystal and Matter Ball. The regular **Phase** crop comes with Circuitry and is available in the pack. Lattice is optional. [Glyph](Glyph.md) ships in this pack.

![Model render of Gold, Amethyst and Diamond crops beside a Grafting Bench](data/rootstock/Rootstock_Field.png)

[First field](#your-first-field) · [Ores](#where-to-mine) · [Water](#water-and-growth) · [Seeds](#plan-a-seed-order) · [Soul Jars](#creature-crops) · [Automation](#power-and-automation) · [Gear](#living-gear) · [Augments](#augments-and-enchantments) · [Fishing](#fishing) · [Awakening](#awakening)

## Your first field

1. At **Workbench → Tinkering**, combine a Wheat Seed Bag, 4 Plant Fiber and a Stick for a **Rootstock Field Guide**. Hold it and click to open its lessons. The recipe search works even when you are away from your bench.
2. Mine [Inferium Ore](#where-to-mine) for 8 Inferium Essence. Combine it with a wheat seed at **Workbench → Tinkering** for your first **Inferium Seeds**. Plant them in tilled soil near water.
3. At **Workbench → Tinkering**, use 20 Stone, 18 Gold Ingots and 9 Wool Scraps for a **Grafting Bench**. Press **F** to open it. It runs without power.
4. Select **Craft** and combine a wheat seed with 4 Prosperity Shards for a **Prosperity Seed Base**. Switch to **Seeds**, then add 4 Stone and 4 Inferium Essence to the base to make Stone Seeds.
5. Right-click ripe crops with a Scythe to harvest them and let them regrow. On **Produce**, spend 8 Stone Essence for 24 Cobblestone. Add 1 Coal Essence to that recipe for 20 Stone instead.

For another guide, combine a Blank Book and 1 Inferium Essence on **Craft**. On servers with **SeedCraftingRecipes** enabled, Workbench Tinkering also offers the other active seed recipes at full cost.

## Where to mine

Only newly generated terrain can gain deposits. Each 16 × 16 column gets the attempts below. The regular and Deepslate forms of an ore share those attempts. A vein can be smaller or absent if the surrounding rock is unsuitable.

| Deposit | Hytale Y | Attempts | Maximum blocks per attempt |
| --- | --- | ---: | ---: |
| Prosperity Ore | 4–63 Deepslate, 64–88 regular | 12 | 8 |
| Inferium Ore | 32–63 Deepslate, 64–128 regular | 16 | 8 |
| Soulstone | 0–128 in natural Basalt or Volcanic Rock | 4 | 64 |

Each block in a Soulstone patch has a 5% chance to be Soulium Ore by default. Mining either form of Prosperity Ore gives 1–4 Prosperity Shards. Inferium Ore gives 2–4 Inferium Essence. Both grant 2–5 XP. Soulium Ore gives 1–3 Soulium Dust and 3–7 XP. Silk Touch keeps the block intact. Smelting the block gives one shard, essence or dust.

## Water and growth

![Model render showing a Diamond crop from sprout to ripe flower](data/rootstock/Rootstock_Diamond_Growth.png)

On **Craft**, combine 1 Tilled Dirt with 1 tier essence to make the matching farmland. If you start with Dirt, bring a working Hytale or Rootstock hoe. The Crude Hoe icon stands for any of them. Each block costs one use. An unbreakable hoe takes no wear.

Right-click tilled dirt or infused farmland with one tier essence to change the soil. It keeps the watering time left on the old soil. A matching tier uses nothing. Replacing an existing tier gives a 25% chance to recover one essence of that tier. Right-click a crop with the **Infinite Probe** to see its growth stage, bonuses and soil requirements. Check an accelerator with the Probe to see its range and interval.

Infused farmland stays tilled permanently and accepts water before planting. Rain under open sky or water within four blocks, including diagonals, restores moisture to 7 on a random soil check. Still and flowing water both count at soil height or one block higher. A solid roof blocks rain. Snow and sandstorms add no moisture. Each dry check removes one level. Moisture survives a restart. Water from a can has a separate timer. Provide light level 9 or higher for growth at night.

Open **Compare planting layouts and growing times** in the farmland guide. Each loaded crop takes seven steps from stage 0 to 7. With a player within 128 blocks horizontally, a plant gets a natural check every 68.27 seconds on average. Natural growth, Watering Cans, Growth Accelerators and the full Awakened Supremium armour bonus all require light level 9 or higher for a growth attempt.

Keep the centre bed and all eight neighbours wet. Alternate crops by row for a 1 in 3 chance of advancing on each check, about 24 minutes on average from planting to harvest. If the same crop touches the centre diagonally or on both axes, the chance drops to 1 in 6, about 48 minutes. A dry bed with no surrounding farmland gets 1 in 13, about 104 minutes. These estimates assume continuous light and natural checks alone.

On **Craft**, make a Watering Can with 4 Iron Ingots, 1 Wooden Bucket and 1 Bone Fragment. Right-click a water source or the block directly below it to fill it once. Click or hold the right mouse button to water manually, up to four sprays per second. Crouch for one block. The basic can is manual when held. From Inferium up, press **Ability 1** or crouch and right-click in the air to toggle automatic watering. Keep the can selected and aim at crops, saplings or soil.

Expand **Watering Can range by tier** in the field tools guide. Every spray wets beds within the can’s horizontal area and up to its radius above and below the target, even in the dark. One roll per spray (25% to 50%) can trigger natural growth attempts up to three blocks above or below the target. At light level 9 or higher, crops use the same spacing and moisture chances as above. A clear sapling has a 1 in 7 chance to gain half its total growth per attempt from a spray or accelerator.

Fertilized Essence advances a growing crop by 2–5 stages. Mystical Fertilizer ripens it immediately. Both still require the right soil, any specified block under it (crux) and an allowed environment. Kinetic Field Dressing, the Circuitry Fertilizer and the Lattice Growth Accelerator also check the crop’s requirements and soil tier. On a clear sapling, each valid feed spends one Fertilized Essence for a 45% chance to add half the total growth. Mystical Fertilizer starts a tree immediately if there’s room.

Left-click a plant with a **Sickle** to clear a cube, including young crops, leaves, vines, flowers and saplings. Each extra zero-hardness plant has a 33% chance to cost one durability. Right-click with a **Scythe** to harvest ripe crops in a horizontal square in one click. They regrow. Crouching keeps both tools at full size.

## Plan a seed order

**Seeds** tells you what to plant. **Produce** turns the harvest into materials. To plant eight Stone crops, put 8 wheat seeds, 32 Prosperity Shards, 32 Stone and 32 Inferium Essence together in your inventory. On **Craft**, make 8 bases with **Craft 8**. Switch to **Seeds** and use **Craft 8** again. Manual crafting tries the inventory first and then the input tray. Keep each batch together in one place.

In **Plan seed costs with the Grafting Bench calculator**, choose **Produce**, search for **Iron Ingot** and enter 13. The calculator shows the essence needed for three batches and the five ingots left over. Choose **Gear** and set the current tier to see what an upgrade costs. On **Refine**, use either crystal for loose essence. All four block upgrades require a **Master Infusion Crystal**.

One Wood crop supplies all 34 log types. Make the seed with any mix of 4 logs, a Prosperity Seed Base and 4 Inferium Essence. On **Produce**, search by tree name and spend 3 Wood Essence for 16 logs of your choice.

On **Craft**, combine 4 Prosperity Shards, 4 Inferium Essence and a Diamond for an **Infusion Crystal**. Keep these 4 Inferium Essence separate from the stock you want to refine. A fresh crystal has 1,000 charges by default.

On **Refine**, either crystal works for loose essence. Every step costs 4 of the previous essence. Start with Inferium, then make Prudentium, Tertium, Imperium and finally Supremium. One Tertium takes 16 Inferium. One Imperium takes 64 and one Supremium takes 256. One Diamond seed needs 4 Supremium Essence, or **1,024 Inferium Essence** before the crystal, diamonds and seed base.

## Creature crops

![Model render of creature crops and their matching seeds, essence and jars](data/rootstock/Rootstock_Hytale_Crops.png)

If you mined Soulstone Cobble, smelt it in the [Rootstock Furnace](#power-and-automation) to restore the Soulstone. Smelt Soulstone for Smooth Soulstone, then smelt it again for Soul Dust. Make one Clear Glass by smelting one White Sand or using **Craft** to turn an Empty Potion Bottle into glass. On **Craft**, combine one Clear Glass with 4 Soul Dust for one Soul Glass.

On **Craft**, select **Soul Jar** to make a new jar from 3 Soul Glass and one Soulium Ingot. For four jars, bring 12 Clear Glass, 48 Soul Dust and 4 Soulium Ingots. Leave four inventory slots free. Empty, partly filled and full jars take one slot each.

Build and power a [Soul Extractor](#power-and-automation). Put Raw Beef in **Drop** on the left and an empty Soul Jar in **Jar** on the right. Each Cow Soul Jar takes one empty Soul Jar and 16 Raw Beef. For one seed, fill four jars with **64 Raw Beef** in total. The extractor consumes one drop per cycle. A partly filled jar stays in its slot. When it fills, the machine sends it to the output. Remove the full jar before loading another. You can also carry an empty jar and defeat matching creatures with a Soulium Dagger.

In **Grow Cow Seeds with a Soul Extractor**, open **Match a creature crop to a Soul Jar**. Search by creature or drop to see each plant beside its matching jar and the cost of filling it once. For a whole order, search for **Soul Extractor** on the calculator’s **Seeds** page. Search for **Cyan Jellyfish** or **Yellow Jellyfish** to find Cyan Jellyfish Seeds. **Blue Jellyfish** and **Green Jellyfish** both fill Blue Jellyfish Soul Jars. Fish and Skeleton crops each cover several kinds of creature.

Check the full creature name before filling a jar. For a **Goblin Launcher Soul Jar**, feed 20 Gunpowder into the Soul Extractor. For a **Goblin Lobber Soul Jar**, use 20 Boom Powder. **Burnt Skeleton Lancer** jars take Coal, while **Burnt Skeleton Knight** jars take Charcoal. **Power farm machines and infuse ore** explains how to route these through the top of the extractor. Existing seeds, planted crops and partly filled jars keep their original IDs.

Right-click a Soul Jar to inspect it, even while crouching. To make a new jar, use **Grafting Bench → Craft → Soul Jar** with 1 Soulium Ingot and 3 Soul Glass. To discard the souls, choose **Empty Soul Jar** and put exactly one partly filled or full jar of any species alone in the input tray. **Craft 1** returns one empty jar in the output. This operation leaves carried inventory untouched.

**Automate** accepts one nonempty jar at a time. A blocked output preserves the input and its contents. An older lock saved for one species still accepts only a full jar of that species from the tray.

## Power and automation

Press **F** to see the locked recipe or a match for the loaded ingredients. The counts reflect the machine’s contents. Powered machines start automatically when supplied and enabled by the signal setting. The top line shows status and stored energy. The number beside **Fuel** shows how much energy remains in the burning item.

The Furnace, Seed Reprocessor and Soulium Spawner each have one ingredient slot. The Ore Infuser has two. On the Soul Extractor, put drops in slot 1 and a jar in slot 2. Collect the full jar before inserting another. The Harvester has no ingredient slots. Connect power or put Coal in **Fuel**. **Upgrade** takes a machine upgrade. Only **Grafting Bench → Gear** upgrades living equipment. Hand loading and item ports follow the same limits. Lock an add-on recipe with **Automate** if it needs extra slots for more ingredients or larger quantities.

Feed powered machines through the top for ingredients and the horizontal sides for fuel. On the Ore Infuser, the sides feed slot 1 and the top feeds slot 2. Send rock through one and essence through the other. Send empty or partly filled Soul Jars through a side of the Soul Extractor. Feed Coal or Charcoal from the top to make souls or from the side to burn it. Collect output from below. The only input accepted from below is Harvester fuel, which can enter any face.

Use **Automate** to lock a recipe. **Unlock** stops automatic crafting at the Grafting Bench and Enchanter. Powered machines resume choosing recipes from their inputs. Changing a lock resets progress. To pause without losing progress, use a signal.

The Furnace, Seed Reprocessor, Ore Infuser and Soulium Spawner keep progress through a power shortage. Once power returns, an empty input resets progress. Keep both ingredients stocked in the Ore Infuser. Fitting a faster upgrade during a job still costs energy for the final step.

In **Power farm machines and infuse ore**, expand **Harvester scan times by upgrade** to compare field sizes and full passes. A Harvester tops up matching stacks in its 15 output slots and keeps replanting. Pick up any overflow beside the crop.

Face a Signals Utility Dispenser directly at the target, wrench it to **Use supplied item**, load a filled can and pulse it. The can stays in the Dispenser. With `FakePlayerWatering` enabled by default, Kinetic Deployers, Mobile Deployers and Signals Dispensers share a limit of two sprays per second per target.

Kinetic hands and Signals Dispensers can apply both fertilisers even when machine watering is disabled. In front of a plant, the Dispenser can use **Use supplied item** or **Drop into open air**. Ripe, blocked or protected targets consume no fertiliser.

The calculator includes 1,492 built-in recipes, including the five **Needs Glyph** recipes and optional **Needs Lattice** recipes. For additional Furnace recipes, open the handheld Field Guide, choose **Search recipes** and select **Furnace**.

Choose **Produce** and search for **Glyph**. One Charcoal Essence and one Nature Essence make 3 Ink. Three Nature Essence and one Wood Essence make 8 Paper. Under **Craft**, convert one Ink Sac to one Ink or back again, or combine 3 Paper and one Medium Leather to make a Blank Book.

## Living gear

![Model render of the six armour tiers from Inferium to Awakened Supremium](data/rootstock/Rootstock_Armor_Progression.png)

In **Upgrade living gear and armour sets**, compare the six tiers of armour, swords, pickaxes and axes. Open either model render to see it at full size. Through Supremium, budget 2 Prosperity Ingots, 2 Prosperity Gemstones and 8 matching essence per tier gained by each piece. Watering Cans take 4 Prosperity Ingots, 4 Mystical Fertilizer and 8 matching essence per tier. When skipping tiers, include each intermediate step. Price mixed armour from each piece’s current tier.

Upgrading one Inferium Pickaxe to Tertium costs 4 Prosperity Ingots, 4 Prosperity Gemstones, 8 Prudentium Essence and 8 Tertium Essence. For equipped armour, select a target tier on **Gear** and choose **Upgrade worn set**.

![Model render of swords, pickaxes and axes across the same six tiers](data/rootstock/Rootstock_Tool_Progression.png)

For an Adamantite Sickle or Scythe, combine the matching Diamond tool, 1 Netherite Ingot and 1 Machine Upgrade Base on **Craft**. The upgrade preserves item data and the percentage of durability left. For Soulstone shapes, compare the single cuts on **Craft** with the ten batch recipes on **Pack**.

Left-click with any Scythe to attack. After full recovery, the hit sweeps nearby living targets for 67% of base damage with 0.4 knockback. The sweep adds 0.25 blocks vertically and 1 block horizontally, plus 0.25 horizontally for each block of harvest radius beyond the first. Open **Weapon damage and speed by tier** in the gear guide for Sword, Scythe, Axe and Spear jab multipliers, Bow draw speed, Crossbow reload speed and projectile damage.

With a Rootstock **Spear**, tap the left mouse button to jab or hold for at least 1 second and release to throw. The hotbar slot empties during flight. The same spear flies back automatically, faster with Loyalty. It tries its original slot first and then any available slot. If your inventory is full, make room and the spear will return.

With a living **Staff**, left-click to fire a projectile or hold and release for a stronger shot. Full charge takes 1.5 seconds. Firing costs no Fire Essence.

Click the closed eye beside your helm slot to show or hide your helmet while keeping it equipped.

## Augments and enchantments

Put the equipment first and the augment second at the **Tinkering Table**. Select **Apply** to fit it or **Remove last** to recover the last augment. Craft higher ranks with the preceding rank.

Search **Augments** by equipment type. A Supremium Cuirass can take Luck III. Only your highest worn Luck rank adds to Fortune, Looting or Luck of the Sea. Health Boost and Absorption add 20 maximum health and 20 shielding respectively per rank, up to 100 each. Only the highest rank of each counts. The shield refills every 8 minutes of play. Strength and Attack AOE require a living Sword. Soul Siphoning works only on Soulium Daggers. Mystical Enlightenment requires a living Rootstock Sword, Axe or Scythe.

Hold a Pickaxe, Axe or Shovel with **Mining AOE**, a Shovel with **Pathing AOE** or a Hoe with **Tilling AOE**. Each press of **Ability 2** shifts the centre one block right (↔). **Ability 3** shifts it one block forward on the ground or ceiling, or up when mining a wall (↕). Crouch while adjusting to move left, back or down. The tool saves both offsets up to the largest fitted radius. Each action uses its own radius as the limit. Removing any augment resets both offsets.

With **Mining AOE**, mine normally with left-click or use the right-click shortcut. When the first block breaks, eligible blocks in its plane break immediately. The tool skips block entities, blocks that need another tool and blocks more than 5 hardness points above the first. Crouch to mine a single block. On Hytale and Rootstock ores, the maximum drop multiplier is 1 + Fortune + the highest worn Luck rank. XP stays the same.

For **Tilling AOE**, press **Ability 1**. For **Pathing AOE**, right-click Dirt or Grass with clear space above. Stand for one block or crouch for the full area. Both actions take effect immediately. On a Shovel with both augments for mining and pathing, right-clicking clear Dirt or Grass makes a path.

For Fortune III, put a compatible pickaxe in the Enchanter’s **GEAR** slot. Supply 36 Gold Ingots and 192 Experience Essence. Select **Fortune**, set **Level** to 3 and press **Enchant**. For a stored scroll, leave **GEAR** empty and add one Blank Book. **Highest** chooses the highest level you can afford.

Right-click an **Experience Droplet** for 8–12 XP or crouch and right-click to use the stack. Right-click an **Experience Bottle** to throw one, even while crouching. It releases 3–11 XP for the nearest player within 8 blocks. The sparks can fill a capsule and disappear after 5 minutes or when the world unloads.

## Fishing

For a **Fishing Rod**, combine 3 Sticks and 2 Spider Silk on **Craft**. Right-click to cast towards open water. Keep the same rod selected in the same hotbar slot and stay within 32 blocks of the bobber. The fish’s approach varies. When the bobber dips with a splash, right-click again while it’s down. Reeling early cancels the cast. If the bobber resurfaces, leave the line out for another bite.

Rain on the bobber, higher rod tiers and Lure shorten the random wait. Higher tiers also give a wider variety of fish. Each catch gives 1–6 XP. For treasure, aim for the centre of a 5 × 5 patch of water source blocks at least two blocks deep with two layers of air above.

On every rod tier, each successful catch in open water has a base 5% chance of treasure. Luck of the Sea III raises it to 11%. Add Luck III on worn armour to reach 17%. Only the strongest worn Luck rank counts. Outside open water, the chance is 0%. Expand **Fishing odds at the pier** to compare fish, junk and treasure.

For Luck of the Sea III, put a rod in **GEAR** with 48 Lapis Lazuli and 192 Experience Essence. Select the enchantment, set **Level** to 3 and press **Enchant**. At the Tinkering Table, fit a Luck III Augment into a Supremium Helm and wear it.

To replenish Lapis Lazuli, use **Grafting Bench → Craft** to exchange one Blue Crystal Shard for one Lapis Lazuli. Rootstock Lapis Lazuli Ore does not occur naturally. For a steady supply, grow **Lapis Lazuli Seeds** and use **Produce** to convert 8 Lapis Lazuli Essence into 12 Lapis Lazuli. Four batches cover the rod.

To **hook a creature**, right-click to cast at a living creature you can damage. Players cannot be hooked. The hook deals 2 base damage once on impact. Follow the line from the rod tip to the creature. Right-click again to tug it a short distance towards you, or switch hotbar slots to release it. A pull gives no fish or fishing XP. In Adventure it costs 5 durability on basic through Imperium rods. Supremium and Awakened Supremium rods take no wear.

## Awakening

Make an **Awakening Core** with 20 Soulstone, 4 Soul Glass, 18 Gold Ingots and a Supremium Gemstone. Fit it in the Grafting Bench’s module slot labelled **Core**. When the status shows **Awakened**, tier 6 recipes are available. Leave the core installed. The bench reuses it for every batch and handles both awakening and infusion without an altar or pedestals.

On **Pack**, turn 9 Supremium Essence into a Supremium Block. On **Awaken**, add 4 Cognizant Dust and **10 each** of Air, Earth, Water and Fire Essence. Unpack the Awakened Supremium Block into 9 Awakened Supremium Essence.

On **Craft**, add 2 Awakened Supremium Essence to each of 2 Prosperity Ingots and 2 Prosperity Gemstones. These fittings use 8 of the 9 essence from the block, leaving one spare.

On **Gear**, use your [Supremium Pickaxe](#living-gear), the two awakened ingots, the two awakened gemstones and **40 each** of the four elemental essences. Including the block, set aside **50 of each element** for this project.

## Records

Search **Produce** for all 21 creature sound records. Right-click with a record in hand to preview it once every 22 seconds. Make a **Record Player** on **Craft** with any mix of 8 logs and one Diamond. Hold a record and press **F** at the player to play it for 22 seconds. Press **F** again to eject it. The player keeps the record after playback stops. Use **Sound Effects** to adjust the volume.

[Open the interactive Field Guide](README.md#open-the-guide) · [Back to your first field](#your-first-field)
