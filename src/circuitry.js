export default function circuitry(c) {
  c(
    'energy',
    'Build a power line',
    'Run a furnace from a generator and store the excess.',
    'Fuel_Generator|Battery|High_Capacity_Battery|.*Cable|Powered_Furnace|Creative_Power_Source|Power_Pack',
    `
Start small|Put a @Circuitry_Fuel_Generator beside a Cable. Extend the cable to a @Circuitry_Battery. Open the generator with ~F~ and load furnace fuel. For a Creative test, a Creative Power Source works while everyone in the world is in Creative.
>|Circuitry_Fuel_Generator Circuitry_Cable Circuitry_Battery Circuitry_Powered_Furnace
Choose the sides|Open the battery with ~F~. Set the side facing the generator to Import and the side facing the load to Export. A wrench on a connected cable end also changes that face. Blue means into the device, amber means out. Both allows batteries on a common line to share.
Smelt a test batch|Fit the Heating Coil on top of a Powered Furnace. Connect a second cable from the battery’s export side to its input. Give it something a furnace accepts. With energy it smelts at double speed. Check the progress strip, then take the output.
Scale the line|A basic cable carries up to 25,000 E per transfer. Advanced and Ultimate raise the limit to 100,000 and 400,000. The slowest link limits the path. A High Capacity Battery stores one million E and transfers up to 10,000 E.
!Power but no progress?|A cable glowing green can hold a small charge without delivering enough. Probe the receiving face and compare the machine’s draw with the generator rate. Remove a stop signal.`,
  )

  c(
    'power',
    'Scale generation and storage',
    'Choose sunlight, fuel, steam or shaft power for a larger grid.',
    'Large_.*|Bio_.*|Lava_Generator|Solar_.*|Steam_.*|Battery_Cell|Capacitor|Fuel_Generator|Biomass',
    `
Pick a generator|A @Circuitry_Large_Generator occupies 3 × 3 × 2 and produces 512 E per tick. Fit the marked frames, chimney and pistons. A Bio or Lava Generator just needs a frame on top. Each supplies 128 E per tick. Wheat lasts 15 seconds, or supply 100 mB of lava for six seconds. A full reserve can pause fuel use.
Catch daylight|Clear a 3 × 3 site. Use a Solar Panel controller with four frames, two pistons and nine Solar Cells. Attach power from below or at a side gap. The wings open in unobstructed daylight, producing 64 E per tick. The panel can discharge stored power at night.
Use heat twice along the line|Mount a @Circuitry_Steam_Boiler on a Large, Bio or Lava Generator to divert fuel heat into steam. Supply water from the sides or below and pipe steam from above or the outer face. Feed the top or sides of a Steam Turbine and drain water below. Align more turbines by their axles to share steam.
Buffer surges|Complete a @Circuitry_Large_Battery with a frame alongside and two Battery Cells above. Set output in its menu. The graph shows 30 seconds of flow. Attach up to four Capacitors on each broad face. Each adds two million E of storage and 2,000 E per tick of input.
!Already have a turning shaft?|Drive a @Kinetic_Dynamo and touch its output to a cable or battery. Check the shaft load and export face before adding more machines.`,
  )

  c(
    'parts',
    'Build machines from parts',
    'Read a controller diagram and craft your next batch of components.',
    'Assembler|Heating_Coil|Piston|Machine_Frame|Chimney|Core_.*|Insulated_Sleeve|Field_Winding|Servo_.*|Induction_Motor|Lift_Impeller|Power_Switch|.*Processor|Logic_.*|Superconductor|Optic_Lens|Prism_Array|Cell_Cartridge',
    `
Start with the controller|Place the machine’s main block in a clear area. Use ~F~ to see the missing parts. On its item page a star shows the controller in the build diagram. Gather the extra parts as well as the controller’s own recipe ingredients.
Complete an Assembler|Fit two Machine Frames and a Piston at the glowing locations. Hold one material at a time and press ~F~ on the controller. Move out of the outline. If a site shows red, clear the obstruction. When complete, the machine unfolds.
Make a batch|Connect power. Open @Circuitry_Assembler with ~F~ and put materials in the four trays in any order. Try three Copper Bars and one Iron Bar for two Heating Coils. Search for a component and choose its Assembler recipe to see batch yields.
Upgrade the frame|A graded core can fill a Machine Frame site. Check average quality in the menu or with a Probe. Higher whole grades give processors more upgrade space. Recheck after replacing a part.
!Assembly came apart?|Removing a part exposes the rest of the structure again. Rebuild around the original controller, then refit any detached modules and check their selected faces.`,
  )

  c(
    'metals',
    'Refine ore into more metal',
    'Compare a short dust route with a full washed-crystal line.',
    'Grinder|Pulverizer|Foundry|Centrifuge|Concentrate_.*|Crystal_(?!Reactor).*|Dust_.*|Ingot_.*|Carbon_.*|Fluid_Attachment',
    `
Choose a route|For quick bars, run loose ore through a Pulverizer. Feed nine small dusts back for one full dust, then smelt. For more routes, build a Grinder, Centrifuge and Foundry. Use each controller’s item page for its exact frame and piston layers.
>|Ore_Copper Circuitry_Grinder Circuitry_Concentrate_Copper Circuitry_Centrifuge Circuitry_Crystal_Copper Circuitry_Foundry Ingredient_Bar_Copper
Recover small pieces|The Grinder separates ore into concentrates and smaller byproducts. Collect both trays. Feed nine matching small concentrate pieces back to the Grinder. A Pulverizer can convert concentrate directly to dust for smelting.
Wash or spin dry|A dry Centrifuge yields a crystal and fine dust. Mount a Fluid Attachment against its base or fit a Fluid Module. Choose *Wash only*. Feed a concentrate and 1,000 mB of water to get two crystals. Auto can start a dry job when a fresh wet batch lacks water.
Cast the result|Supply two matching crystals to a Foundry for three bars. Try an Iron Bar and Carbon Dust for steel. Search the Foundry station for alloys. Keep separate space for returned containers, bonus material and liquid products.
!A batch keeps waiting|Check for a full byproduct tray. For washing, put a full bucket into one inlet. Two half-full sources may not start the job.`,
  )

  c(
    'modules',
    'Upgrade and control a processor',
    'Choose a fitting, splice effects and count pulse orders.',
    '.*_Module|Capacitor|Core_.*',
    `
Count sockets|Finish the machine first. A basic processor has four slots. Each whole core grade above one adds one, up to ten. A fitting uses one face and costs one slot for up to three effects, two slots for four or five effects. A fitting between machines belongs to the one you clicked. Use the Probe to check for dormant fittings.
Match the effect|Speed increases rate. Efficiency reduces job cost. A Capacitor raises storage and transfer. Processing can add a job to the cycle when input and output space permit. Yield increases recovery for eligible raw materials. An Inventory Module gives a pipe access to one slot. Wrench it to change slots.
Splice a pair|Open the Assembler recipes for a combined module. A Speed and an Efficiency make a Spliced Module in one slot. Check your desired module’s page for exact compatible pairs and extra parts. A Mastery Module combines five effects in two slots.
Control work|Fit one @Circuitry_Control_Module on a processor. Press ~F~ to choose a gate or outward meter. Select an input or output for its fullness. A wrench cycles presets. Pulse mode queues one full cycle per new rising edge, up to 16 orders. Changing mode cancels pending orders.
!Pulse did nothing?|Aim the control line at the module. A direct signal on the controller itself still pauses work. Empty the output, refill materials and check power. A queued order survives those delays.`,
  )

  c(
    'pipes',
    'Route items between inventories',
    'Set extraction, filter a pipe and divide its output.',
    'Item_.*|Pipe_Booster|Carry_Case|Bulk_Store.*|Inventory_Module',
    `
Connect two chests|Run @Circuitry_Item_Pipe between inventories. Wrench the source end until its band is amber. The other end should deliver. Wrench a joint to split the line or click an end facing the gap to reconnect. The pipe tries the nearest available receiver.
Choose which stacks pass|Place an Item Filter at a container and attach the pipe to the filter. Open with ~F~ and select up to twelve inventory samples. Choose Allow or Block. Use Data or Wear to distinguish customised or worn items. The filter works in both directions.
Share output|Feed the top of an Item Splitter. Set side pipes to extract. Wrench the top to choose an even split, overflow after a one-second blockage or round robin. Fit a powered Pipe Booster to the extracting segment for larger pulls. Without power ordinary transfer continues.
Store in bulk|Use ~F~ to deposit or take. Crouch and use to lock the type. Wrench to choose flow or crouch and wrench to toggle overflow below. The larger Bulk Store holds 65,536 items. A Carry Case offers 18 portable slots. Wrench the case for export on all open pipes.
!No transfer?|Start with an unfiltered chest at each end and one item. Add your filter, splitter and booster one at a time. Verify every amber band faces the intended source.`,
  )

  c(
    'electric-fluid',
    'Collect and pipe fluids',
    'Power an intake and move the contents to a machine.',
    'Fluid_.*|Portable_Tank.*|Charge_Station',
    `
Position the intake|Place a @Circuitry_Fluid_Pump over water or lava. Leave a clear column to the liquid. Supply 512 E per bucket. Water renews, but pumping lava consumes its sources. A signal pauses collection.
Connect the tank|Wrench the pump end of a Fluid Pipe to extract and leave the tank end on delivery. A Fluid Tank stores 256 buckets of one liquid. Check both ends with the Probe and empty the network before changing liquid.
Move a smaller supply|A Portable Tank holds 16 buckets, the larger version 256. With the tank in hand, left-click a port to collect or crouch and left-click to pour. When placed, use ~F~ for one canister or wrench it to drain into open pipes.
!Centrifuge stays dry?|Attach a Fluid Attachment or Fluid Module to the machine. Extract from the supply tank, deliver into that inlet and select Wash only to reserve the feed for wet batches.`,
  )

  c(
    'refining',
    'Run a refinery tower',
    'Separate oil, cool liquids and turn Prism Dust into a Matrix.',
    'Refinery.*|Industrial_Chiller|Prism_(Dust|Gel|Wafer|Matrix)|Silicon.*|Plant_Resin|Plastic|Carbon_.*|Centrifuge',
    `
Start with a liquid|A Centrifuge working shale can yield crude oil along with solid output. Pipe the liquid into a @Circuitry_Refinery. Complete its frame outline and align up to two completed Refinery Chambers above it. Give each level its own outlet. Open Recipes on any level and choose Select or Auto.
Catch the fractions|With two chambers, plain oil yields 500 mB heavy oil at the base, 250 mB naphtha on the middle level and 250 mB diesel on top. Smaller towers merge products. Click a matching full canister to add a bucket. An empty one takes a bucket from your current level. Pipe out smaller leftovers.
Start a prism line|Cool 1,000 mB of biofuel in an Industrial Chiller for a Green Crystal. Pulverize the crystal to make two Prism Dust. Open Recipes → Prism on the tower. A first pass uses one dust and 500 mB water to make gel with one chamber. With two chambers, add 500 mB water for a wafer, then 1,000 mB for a matrix.
>|Ingredient_Crystal_Green Circuitry_Prism_Dust Circuitry_Prism_Gel Circuitry_Prism_Wafer Circuitry_Prism_Matrix Circuitry_Prism_Array
Combine passes|Wafer cascade processes dust in five seconds using 1,000 mB of water. Matrix cascade runs three passes in nine seconds with 2,000 mB. Drain water, steam and biofuel at successive levels. The internal tray holds each intermediate.
!Need to stop halfway?|Restore a missing chamber, power or water, or press Recover to send the held intermediate to an empty output. This ends the run and loses partial work on the next pass.`,
  )

  c(
    'forge',
    'Use the Atomic Forge',
    'Set up the ring and finish a water-cooled batch.',
    'Atomic_Forge|Phase_Processor|Silicon_Wafer|Ingot_(Cerametal|Starsteel)',
    `
Build a ring|Place the @Circuitry_Atomic_Forge at the centre of a flat 3 × 3 square. Surround it with eight frames or cores on that same level. Supply energy and water. Leave the top free for input and the bottom free for collection.
Keep the order|Use ~F~ to choose a recipe. For a Silicon Wafer, put carbon fibre in the first tray and one silicon in each of the other two. Identical ingredients still occupy separate trays. Supply 125 mB of water for this batch.
Continue to advanced parts|Use one Processor and two Silicon Wafers in separate trays for a Phase Processor. Follow the recipe pages for Cerametal and Starsteel to reach the larger batch routes.
!Cooling is waiting|Check the liquid type, source extraction setting and water requirement for the selected recipe. Clear the exit before automating another batch.`,
  )

  c(
    'reactor',
    'Run a Crystal Reactor',
    'Build a crystal tower, manage its heat and reuse spent cells.',
    'Crystal_Reactor|Prism_(Ring|Rod|Cell)|Cell_Reclaimer|Faded_Cell|Resonant_Cell|Star_Flakes',
    `
Assemble one layer|Place the @Circuitry_Crystal_Reactor at the front centre of a 3 × 3 square. Fit the Prism Rod in the centre and seven frames or cores around it. Stack up to three Prism Rings directly above in the same orientation. Complete each layer separately.
Start at half power|Feed water and a Prism Cell from above or the sides. Connect the bottom steam outlet and make space for Faded Cells. Open with ~F~, choose 50% and Run. Each layer spends two sparks per tick at that setting. A Prism Cell holds 3,600 sparks. A Resonant Cell holds 7,200 and increases output per spark.
Watch the heat|Keep both fluid paths open. A high signal at the controller pauses the tower. At 70% heat a ring front sends strength 8. At 100% the plant stops and sends 15. Wait for 25% heat or less before Reset, then choose Run. After three trips supply a spare Prism Rod and choose Repair. Service a stopped, cool plant after a reset to clear strain earlier.
Restore cells|Power a @Circuitry_Cell_Reclaimer. Feed from the top or sides and extract below. Strip a Faded Cell for Star Flakes, add Prism Dust to recharge it or a Prism Wafer for a Resonant Cell. A Phase Crystal restores three together. Changing modes resets paid progress.
>|Circuitry_Prism_Cell Circuitry_Faded_Cell Circuitry_Star_Flakes Circuitry_Phase_Crystal Circuitry_Resonant_Cell
!Runs briefly then stops?|Clear steam below, export energy and leave space for spent casings. Check the Probe on each ring to find a missing part or misaligned layer.`,
  )

  c(
    'accelerator',
    'Complete the field loop',
    'Turn a Prism Wafer into Exotic Matter and unlock five research projects.',
    'Field_(Accelerator|Channel|Bend|Detector)|Exotic_Matter|Echo_Shard|Phase_Crystal|Quantum_.*',
    `
Close the loop|Build a level circuit connecting both sides of a @Circuitry_Field_Accelerator. Match the open ends of Field Bends to straight channels. Fit a Field Detector on a straight. For all three programs build at least 16 sections and include two detectors.
Run three programs|Supply energy. Choose Matter surge, load a Prism Wafer and press Run. Two laps yield two Exotic Matter. Phase shift uses one Exotic Matter and three laps for a Phase Crystal. Starlight takes Star Flakes and four laps for three Phase Crystals. Reverse changes which detector the pulse meets first.
Read a detector|Wrench it to switch between passage, charge, lap and speed. The display side sends a signal. Check a lamp there and use the Probe to locate an open end or an incompatible bend.
Research the results|Complete @Circuitry_Quantum_Research with five frames or cores. Run Echo mapping with two Exotic Matter and a Prism Wafer. Then bind one Phase Crystal and one Echo Shard for a Quantum Core. This unlocks Prism weaving and the two imprint recipes here. Higher core quality speeds up work.
>|Circuitry_Prism_Wafer Circuitry_Exotic_Matter Circuitry_Echo_Shard Circuitry_Quantum_Core Circuitry_Core_Prism
!A project is locked|Discoveries belong to the station. Use the same bench to complete both earlier projects. Check the menu for a stopped batch, hold signal or full exit.`,
  )

  c(
    'mining',
    'Find deposits and mark a quarry',
    'Choose a target and check the boundary before cutting.',
    'Area_Marker|Prospector|Mining_Laser|Deep_Drill|Resource_Node_.*|Seam_.*|Range_Module',
    `
Find fresh ground|Explore fresh rock generated with the mod installed. Old terrain keeps its existing deposits. Crouch and right-click with a Prospector to cycle metals. Right-click to scan within 12 blocks horizontally and eight vertically. If there’s no match, it checks loaded seams and nodes up to 128 blocks below. Keep an exposed seam intact for a machine, or take individual ore with a pick.
Drill one deposit|Put the Deep Drill at the bottom front centre of a 3 × 3 × 3 cube. Fit 26 frames or cores. Leave the deposit exposed one to three blocks below the controller. Supply 20,480 E per ore and clear the bottom output.
Survey a plot|Fit a frame behind a Mining Laser. Lay a full rectangle of Area Markers at lens height, 3–16 blocks on each outer edge. Touch the near edge to the lens. Open with ~F~, lock the border and choose a depth from three blocks down to the floor. Choose a metal or All metals. Leave a clear path to the deposit.
Choose what to remove|Sampling preserves deposits. For excavation choose Cut ground, check the boundary again, then Confirm cut within eight seconds. Stay within 64 blocks. Only eligible untouched rock or soil can be cut. Stop cut returns to sampling. A signal pauses the laser. Reloading disarms excavation. Allow 1,024 E per item and extract below. Keep players out of the live beam.
!Nothing eligible?|Check the scan metal, depth and border. Existing builds and player-placed blocks can be skipped. Disconnect the machine before crossing the beam in Adventure.`,
  )

  c(
    'fields',
    'Plant, grow and harvest a field',
    'Coordinate planters, irrigation and crop collection.',
    'Block_.*|Tree_Cutter|Fertilizer|Area_Marker|Harvest_Module|Range_Module|Cultivation_Module|Irrigation_Module',
    `
Start with one bed|Face a Block Placer toward prepared ground, supply power and feed seeds from the top. For building mode, use terrain blocks with solid support ahead. Supply the Fertilizer with water through its sides and add fertilizer above to speed growth.
Harvest only ripe crops|Complete a @Circuitry_Block_Breaker with frames in front and behind. Choose Crops and fit a Harvest Module at the side. Open the module, search and select one crop or All crops. Extract below. Young plants stay in place.
Extend the plot|Finish a complete rectangular Area Marker border at working height with its near edge touching the machine. Press ~F~ and choose Area. A Range Module increases the maximum outer span from 16 to 64 on supported field machines.
!Working on trees?|Face the Tree Cutter drum toward the foot of a leafy tree. Give the output room below. For a breaker in Terrain mode check the selection before starting, since its target is now ground.`,
  )

  c(
    'network',
    'Connect distant workshops',
    'Carry power by pole and fly cargo between stations.',
    'Drone_Station|Link_Tool|Transmission_.*',
    `
Set up poles|Fit two frames beside a @Circuitry_Transmission_Pole. Right-click two sockets with the Link Tool. Poles accept up to four links. A Transmission Terminal takes one pole. Use the wrench to choose the energy faces.
Read the lights|Amber means linked, cyan indicates stored power and moving green lights show a transfer. Check the source export setting, destination import and any stop signal at the terminal.
Send cargo|Complete two Drone Stations with eleven frames or cores apiece. Right-click one and then the other with the Link Tool. Match the delivery addresses, supply power to the sender and put up to three stacks into Send. Keep the destination tray free.
!Wrong link?|Repeat the same pair to disconnect. Crouch and right-click an endpoint to clear all its links. Keep both ends loaded while testing delivery.`,
  )

  c(
    'ducts',
    'Install ducts, lights and doors',
    'Route supplies through walls and control access to the workshop.',
    'Duct_.*|Industrial_(Light|Door|Switch)|.*Beacon|Machine_Reader|(?:Enamel|Graphite|Hazard|Jade|Marine|Violet)_.*',
    `
Build a duct|Mount the pad of a @Circuitry_Duct_Fan against a chest, tank or battery. Point the rotor down the line. Use straight sections and a Duct Frame at each corner or fork. End in a Duct Cover against the receiving container.
>|Circuitry_Duct_Fan Circuitry_Duct_Section Circuitry_Duct_Frame Circuitry_Duct_Cover
Choose the service|Wrench the fan for items, liquid or energy. Crouch and wrench to reverse. Use ~F~ to cycle Signal, Always and Stop. Open the right energy faces on batteries. Wrench a section or grille to close it, or wrench individual frame faces to panel them. Crouch and wrench a frame to open every face.
Control an entrance|Assemble an Industrial Door up to six wide and four high. Press ~F~ or power a base. Wrench to change signal mode. Crouch and wrench to secure the door. Clear the entrance before closing. With an Industrial Switch use ~F~ for output, crouch and use for strength and wrench for timing.
Report the state|Mount a Machine Reader on a store or machine. Use ~F~ to select the measurement. The Status Beacon shows red at 1–5, amber at 6–10 and green at 11–15. A Warning Beacon flashes on any signal. Workshop shutters, hatches and light strips also accept a signal or a manual latch.
!Amber fan?|Check that the source has stock, every frame face is open and the receiver has space. A spinning green fan indicates a successful transfer.`,
  )

  c(
    'gear',
    'Charge tools and fly',
    'Use portable power, switch tool modes and control an Airframe.',
    'Airframe_.*|Utility_Pack|Power_Bank|Charge_Station|Electric_Drill|Forestry_Tool|Cell_Cartridge',
    `
Charge first|Supply energy to a @Circuitry_Charge_Station. Press ~F~ with an item or stand on the pad with equipment. Remove a pause signal. Put a charged Power Bank on your hotbar and right-click to enable automatic charging. A worn Utility Pack can also feed tools.
Work in bursts|Right-click the Electric Drill to choose one block or a vein. The Forestry Tool switches between a log and a rooted tree. Hold left-click to run the motor. Release between cuts because running it in air still consumes charge.
Equip an Airframe|Right-click a held Harness to choose Flight, Precision hover or Off. Left-click to equip. Double-jump to fly or land. Crouch-jump can also take off. Jump to climb and crouch to descend. Try your first landing close to the ground.
!Other gear toggles|Right-click each piece in hand to set the helmet light, glove Tool Feed and greaves Landing Assist. Left-click to equip. Check charge on each piece before relying on it.`,
  )

  c(
    'research',
    'Research and fit chips',
    'Unlock a second skill, then choose up to three active effects.',
    'Chip_.*|Augmentation_Station|Research_Station',
    `
Learn a chip|Finish the Research Station with three frames. Connect power, choose a chip and supply the listed board, substrate and functional part to the matching trays. Collect the finished chip.
Choose a branch|Magnet draws nearby drops when standing. It opens Recycler for held gathering tools and Conduit to recharge a hotbar Power Bank in sunlight. Prospector locates nearby ore while crouching and opens Reserve for oxygen and Surveyor for machine readings.
Calibrate|Finish the Augmentation Station with ten frames. Supply power, select an available slot and insert the chip. Stay nearby until it finishes. You can fit three. Remove one to send it to the output before switching.
!No effect?|Check whether the chip needs you to crouch, stand or aim. Reserve and Recycler need a charged hotbar supply. Magnet needs a clear path.`,
  )

  c(
    'arcane',
    'Use runes, habitats and the archive',
    'Temper equipment, hatch friendly animals and share filtered storage.',
    'Archive|Hatchery|Rune_.*',
    `
Claim a device|Place the machine and open it with ~F~. Its owner controls settings and pipes. Enable pipes if needed. Input arrives above or beside and output leaves below. A signal can pause the machine.
Temper or renew|Put durable equipment in a Rune Loom. Temper adds 25% maximum durability per rank. Renewal restores one point per rank every ten seconds on equipped armour or a held item. Choose one family, then Start once. Ranks I–III cost one Rune Crystal and 6,000 E times the new rank each.
Maintain equipment|Repair costs one crystal and 3,000 E. Recover costs 2,000 E per rank and returns one crystal per rank, preserving proportional wear. Clear both output trays before Repeat.
Hatch a friendly animal|Select Chicken, Rabbit or Sheep on the Habitat Projector. Choose Hatch 1 or Hatch 3. Allow one crystal and 12,000 E per animal, two clear blocks above and a player within 16 blocks. Six nearby creatures or disabled spawning can block it.
Share an archive|Fit five frames or cores. Set filter learns the first shelf item. Shared permits guests to use shelves. To expand energy capacity, place plain Stone, Basalt or Marble on the controller with clear sides and top. Press Capture within a minute. Return block puts it in the owner’s tray.
!Can’t change settings?|Stay close and check ownership. Guests can use shared shelves while filter, automation and the captured block remain under owner control.`,
  )
}
