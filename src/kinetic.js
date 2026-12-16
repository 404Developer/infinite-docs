export default function kinetic(k) {
  k(
    'rotation',
    'Power your first Millstone',
    'Turn five wheat into one flour with a hand crank and a gear.',
    'Millstone|Hand_Crank|Cogwheel|Shaft|Field_Guide',
    `
Gather the parts|Take a @Kinetic_Hand_Crank, a @Kinetic_Cogwheel, a @Kinetic_Millstone, an @Infinite_Probe and five wheat. In Adventure, follow the Workbench recipe on each item. In Creative, use the Infinite tab.
Connect the drive|Set the Millstone on the ground. Fit a small Cogwheel beside it at the same height with its axle vertical. Fit the crank on the upper end of that axle. If the side is crowded, drive the Millstone with a vertical shaft directly underneath instead.
>|Kinetic_Hand_Crank Kinetic_Cogwheel Kinetic_Millstone Ingredient_Flour
Make flour|With wheat in hand press ~F~ on the Millstone. Hold ~F~ on the crank. It turns at 32 RPM while you hold it. Give the grain a few seconds, then use an empty hand on the mill to collect flour.
Automate it|Replace hand power with a [water wheel](#guide/wheels). Feed a chest through a @Kinetic_Chute above the mill. Crouch and use the mill with a sample to limit what goes in. Crouch and use an empty hand to clear the sample.
!Still idle?|Check the crank, then the mill with the Probe. If only the crank turns, check the gear axis. If the mill turns, remove any stop signal and clear its output. Empty-hand Use returns products first and spare feed next.`,
  )

  k(
    'wheels',
    'Run on water, wind or steam',
    'Choose a steady source and leave room for it to turn.',
    'Water_Wheel|Large_Water_Wheel|Windmill_Bearing|Sail(_Frame)?|Steam_Engine|Steam_Whistle|Boiler_Gauge|Creative_Motor|Dynamo',
    `
Start with a stream|Reserve a clear 3 × 3 vertical plane for a @Kinetic_Water_Wheel. Run water down just one edge. Flow pushes the paddles at 8 RPM for 256 SU. A pool of still water does nothing. Move the stream to the other side to reverse.
Trade speed for load|The @Kinetic_Large_Water_Wheel needs a clear 5 × 5 plane. Place falling water two blocks from the axle along one edge. Expect 4 RPM and 512 SU. Equal streams on both sides cancel.
Build a windmill|Place the first @Kinetic_Sail in front of the bearing. Join at least eight sails or frames in a flat face-connected panel within ten blocks of the hub. Use glue to include supporting spokes. Press ~F~ on the bearing and clear red obstructions. Every eight panels add 1 RPM, up to 16. Each RPM supplies 512 SU. Wrench to reverse, use again to stop.
Raise steam|Join at least four @Kinetic_Fluid_Tank blocks over a lit @Kinetic_Burner. Supply water. Attach a @Kinetic_Steam_Engine to the side and a shaft to its crank. Monitor the Boiler Gauge. A signal throttles the engine, and a wrench reverses it. Fit a whistle and pulse it. Wrench to choose a note.
Convert rotation to electricity|Connect a shaft to the top of a @Kinetic_Dynamo. Touch a battery or cable to an output face, wrench the battery to Import and start the drive. Check the charge with the Probe. See [building a power line](#guide/energy) for the rest of the circuit.
!Check the load first|In Creative use a @Kinetic_Creative_Motor to try several speeds. Size your survival drive using the stress reading on the working machine.`,
  )

  k(
    'gears',
    'Change speed and direction',
    'Turn a corner, double a speed or isolate one branch.',
    '(Encased_)?(Large_)?Cogwheel|(Encased_)?Shaft|Gearbox|Flywheel|Clutch|Gearshift|Speed_Gauge|Stress_Gauge|Rotation_Speed_Controller|Valve_Handle|(Adjustable_)?Chain_Drive',
    `
Follow the axle|A @Kinetic_Shaft carries rotation straight. A @Kinetic_Gearbox turns a corner. The rim of a @Kinetic_Flywheel needs a clear 3 × 3 space and stops with the shaft. Wrench a capped encased gear end to open it for a shaft.
Mesh a pair|Place small gears side by side on parallel axles. They turn at equal speed in opposite directions. Put a small gear diagonally at the corner of a @Kinetic_Large_Cogwheel to double the small gear’s speed. Drive the small one to halve the speed at the large one.
Set a speed|Leave a shaft between the motor and @Kinetic_Rotation_Speed_Controller. Fit a large cog directly above and across the controller’s shaft. Power one side and set the other between −256 and 256 RPM. Zero disconnects the cog. For parallel axles, line up Chain Drives. An Adjustable Chain Drive with input 15 doubles the regular side or halves the adjustable side.
Stop one branch|Press ~F~ on an inline @Kinetic_Clutch to disconnect it or on a @Kinetic_Gearshift to reverse it. A signal can do the same. For a short move use a Valve Handle. Wrench to choose 1–180°, then press ~F~ or crouch and press ~F~ to turn back.
!Everything stopped?|Use a single source first. Two drives disagreeing can jam a network. Check the Speed Gauge for a gear exceeding 256 RPM. Read the Stress Gauge and slow or remove consumers if their combined load exceeds supply.`,
  )

  k(
    'press',
    'Press plates and assemble parts',
    'Follow a bronze plate through a three-step Precision Drive build.',
    'Press|Depot|Deployer|Plate_.*|Braced_.*|Half_Frame|Rugged_Frame|Drive_Core|Precision_Drive|Crystal_Board|Control_Circuit|Toothed_Disc|Traced_Plate|Polishing_Cloth|Polished_Lens',
    `
Set up a work surface|Leave one clear block between the @Kinetic_Press and a @Kinetic_Depot or Belt below. Drive the Press from the side. Put a metal bar on the Depot and wait for the stroke to finish. Collect its plate.
Fit the parts|Mount a @Kinetic_Deployer over a second work surface with the same gap and drive its gear. Place a Bronze Plate on the Depot. Use ~F~ to load a Cogwheel into the hand. After it fits, give the hand a Shaft. Send the resulting Drive Core back under the Press.
>|Kinetic_Plate_Bronze Kinetic_Toothed_Disc Kinetic_Drive_Core Kinetic_Precision_Drive
Repeat with copper|Apply a Gold Plate to a Copper Plate, apply a Cyan Crystal to the traced part and press the board for a Control Circuit. The intermediate items keep your progress in storage. Use the Probe to check what comes next.
Finish a lens|Place a Cyan Crystal on a Depot and right-click with a @Kinetic_Polishing_Cloth. The same cloth smooths suitable bricks and lasts eight uses.
!Wrong part in the hand?|Pause with a signal. Press ~F~ empty-handed to recover the supply. Crouch and use a sample to restrict new parts or an empty hand to clear the rule.`,
  )

  k(
    'craft',
    'Read a Mechanical Crafter pattern',
    'Lay out a wall from a recipe and aim every arrow at one exit.',
    'Mechanical_Crafter|(?:Riveted|Verdigris|Steel|Lacquer|Gilt|Porcelain)_.*',
    `
Pick a shape|Open the [recipe finder](#recipes) and choose Mechanical Crafter. A small layout such as a Shaft takes one cell. Larger layouts show a letter for each material. Read the diagram from the front. A mirrored pattern also works.
Join the wall|Place one @Kinetic_Mechanical_Crafter per cell of the rectangle, including spaces you will leave empty. Drive the back. Wrench each arrow so every route ends at the same outlet. Keep the receiving area free.
Start a cycle|Use ~F~ on each cell to place or retrieve one ingredient. Match every occupied square, then pulse the wall if the pattern has empty cells. For another batch, reload the same pattern rather than stacking more in a single cell.
!Match the finish|A window and a vent may differ only in orientation. Keep the casing finish consistent. Workshop strip lights, floor hatches and service shutters respond to signals. Wrench an unpowered fitting to change its manual latch.`,
  )

  k(
    'crush',
    'Crush ore and recover stone',
    'Make crushed ore for a furnace and reuse paving scraps.',
    'Crushing_Wheel|Crushed_.*|Millstone',
    `
Build the pair|Place two @Kinetic_Crushing_Wheel blocks with parallel axles and one empty space between their working faces. Power both so their inner edges move into the gap in the direction you want the items to travel. Equal rotation in the same direction will hold a load.
Feed from above|Run a chute into the gap and place a belt, chest or Depot below the exit. Send one ore through. Smelt the crushed ore in a furnace. Many recipes roll for an extra piece. A signal on either wheel pauses both.
Reuse stone|Crush a stone brick for gravel and a chance at a chip. Feed four matching chips to a Millstone to make sand and possibly more gravel. Search your rock type in Recipes for compatible cuts and paving mixes.
!Keep clear|The gap pulls in players and loose items. Unsuitable loose items can be destroyed. Use a chute to test a feed. If a second batch stalls, empty the receiver and leave space for bonus products.`,
  )

  k(
    'basin',
    'Mix, heat and compact batches',
    'Control heat, collect fluids and select one output from a Basin.',
    'Mixer|Basin|Burner|Press|Brass_.*|Zinc_.*',
    `
Build a stack|Place a @Kinetic_Burner, a @Kinetic_Basin above it, one clear block, then the @Kinetic_Mixer. Drive its top shaft or side cog at 30 RPM or faster. For a compacting recipe put a Press in place of the Mixer.
Set heat and supply|Use ~F~ with charcoal for heat, or fire essence for fierce heat. A fierce flame eventually drops back to regular heat. Wrench the Burner to limit automatic fuel intake. Add the ingredients and canisters to the Basin with ~F~ or use pipes and chutes.
Try smooth paving|Feed two matching gravel, one clay and 250 mB of water into the heated Basin. A full water canister supplies four such batches. For bronze, look up the heated copper and iron mix. Crouch and use a finished sample on the Basin to select the desired output. Repeat empty-handed to clear.
Collect the results|Wrench a side to send output one space out and one down. Put compatible storage there. Wrench the top or bottom to keep products in storage, or repeat the selection to return to automatic belt and Depot delivery.
!The whisk stopped|Restore the heat and speed, remove a signal at the Basin and check that both solid and fluid outputs have room. Empty-hand Use can recover solids waiting at a blocked outlet.`,
  )

  k(
    'fan',
    'Wash, cook and smelt with a fan',
    'Choose the right airflow for the material on your Depot.',
    'Fan(_Nozzle)?|Mist_Screen|Ember_Screen|Kiln_Screen|Veil_Brazier',
    `
Point the air|Connect a shaft to the back of a @Kinetic_Fan. Put a screen in front and a loaded Depot just beyond it. Look for particles passing over your ingredients. Reverse the drive if it draws air the wrong way. A solid wall cuts off the stream.
Choose a process|A @Kinetic_Mist_Screen or water washes. An @Kinetic_Ember_Screen or flame cooks. A @Kinetic_Kiln_Screen or lava blasts. A @Kinetic_Veil_Brazier haunts. Look up the input under that exact process. A kiln can destroy unsuitable items.
Allow time|Keep a full batch in treated air. A Depot makes this easy. On a moving Belt, slow the line or extend the airflow so the batch stays long enough. Many fan recipes take 7.5 seconds.
!Just moving items?|Fit a Fan Nozzle instead of the screen to draw items together or blow them apart. Remove it to resume processing.`,
  )

  k(
    'farm',
    'Plant a row and bake a meal',
    'Prepare a field, harvest ripe crops and process the grain.',
    'Harvester|Seed_.*|Grain_.*|Field_Dressing|Harvest_Box|Raw_.*|Filled_Tart|Corn.*|Rice_Flour|Pie_Crust|Potato_Starch|Root_Stew|Orchard_Tart|Deployer|Zinc_.*|Brass_.*',
    `
Set up the field|Put wheat seeds immediately after the @Kinetic_Seed_Wheel on your hotbar. Right-click the middle of a row of prepared beds to plant up to five. Use @Kinetic_Field_Dressing on a growing crop to advance a stage. A powered Deployer over a bed can use seeds and dressing.
Collect the crop|Face a @Kinetic_Harvester reel toward a plant at the same height. Connect a shaft at either side. Adjacent heads share power. A ripe crop drops produce, and the head replants an empty bed. Young plants remain in place.
Save seeds|Mill a hay bundle into Seed Meal. At the Farmer’s Workbench combine the meal with a harvested crop to save seed or with dirt and fibre to make Field Dressing. Check the crop’s tier in the recipe before planting a large field.
Cook a batch|At the Chef’s Stove combine one flour and two corn kernels for three Grain Mix. Combine a mix with dough in a Basin under a Mixer for two raw rolls. Cook in an Ember Screen’s airflow over a Depot. Hold right-click to eat cooked food.
>|Ingredient_Flour Kinetic_Grain_Mix Kinetic_Raw_Roll Kinetic_Grain_Roll
!Upgrading your tools?|Sort four calcite or calcite cobble at the Workbench for zinc grit. Smelt it and mix zinc and copper bars with heat for two brass billets. Press one into a Brass Plate. Press again for four Brass Ferrules.`,
  )

  k(
    'cut',
    'Drill, fell and cut to size',
    'Harvest in place or turn the saw into a cutting table.',
    'Mechanical_Saw|Drill|Stripped_.*|Deployer',
    `
Drill one face|Fit a @Kinetic_Drill to a shaft and point the bit directly at the block to break. Speed and material affect the time. Check for a sample restriction if the next material stays intact. Use the wrench to clear a restriction. Catch the drops at the cutting face.
Fell a tree|Place a @Kinetic_Mechanical_Saw on a horizontal shaft against the trunk. Leave space for falling materials. Check the ground for drops before starting a new pass.
Make a cutting table|Look down while placing the saw so the blade points up. Drive it from the side. Press ~F~ with a trunk, or drop it on the table. Use the Probe to find the discharge end. Reverse the shaft to switch ends. Feed stripped wood through again for planks.
Strip bark another way|Load a working hatchet into a Deployer over a Depot. Put a trunk on the Depot to use its bark-stripping recipe. The hatchet serves as the tool. Leave it in the hand for the next pass.
!Keep the tool area clear|Moving bits, blades and crushing wheels can hurt players. Cut the drive before clearing a jam. Recover a table load with an empty hand.`,
  )

  k(
    'belts',
    'Move stacks on a belt',
    'Connect two shafts and split a moving stream.',
    'Belt|.*Funnel|.*Tunnel|Depot|Belt_Side_Table|Inspection_Arch',
    `
Link two axles|Put two parallel shafts up to 20 blocks apart. Use the @Kinetic_Belt on the first, then the second. A level or 1:1 sloped belt carries items. A vertical belt transfers rotation. Drive one axle. Crouch on a running belt to stay still.
Load and collect|Mount a @Kinetic_Funnel on a raised supply chest so its mouth sits over the first belt block. For collection, mount one on a chest next to the belt. Press ~F~ or wrench an ordinary funnel to reverse it. A signal pauses transfer. A Filtered Funnel can wait for an exact stack.
Split a load|Put a Belt Tunnel on top of a level belt. Place outlets beside it at belt height. The tunnel takes one per branch and keeps at least one going straight. Use a Sorting Tunnel to set filters per face, then choose even shares, turns, nearest or random. Filtered exits take priority.
!Change the path|Add a Shaft to the belt to tap power. Wrench it to remove the extra axle. Breaking one belt segment dismantles the run and leaves the shafts.`,
  )

  k(
    'sorting',
    'Sort, lift and store items',
    'Use gravity, fan suction or a powered arm to feed machines.',
    '.*Chute|.*Filter|Routing_Wand|Mechanical_Arm|Weighted_Ejector|Item_Hatch|Item_Vault|Creative_Supply_Crate|Toolbox_.*',
    `
Drop or lift|Stack an input chest, @Kinetic_Chute and receiver. Wrench the side toward a chute one block over and down for a bend. A signal pauses traffic. For upward travel use an upward-blowing Fan at the bottom or a downward-facing Fan pulling from above. Collect beside that fan. Suction reaches loose items through four clear blocks.
Filter a batch|Press ~F~ on a Smart Chute. Pick a sample or filter card. *Exactly* waits for a full batch, *Up to* sends what fits. Right-click the Attribute Filter to require or exclude properties, combine all or any, and preview hotbar items. Sample a reference for quality or category. Reapply the card after editing. Incomplete rules can hold everything.
Program an arm|Power a @Kinetic_Mechanical_Arm from below. Leave two spaces overhead. Mark a nearby port with a left-click of the Routing Wand. Use the arm for pickup or crouch and use for delivery. Use the same wand on a Weighted Ejector to set its landing. Right-click to clear the mark.
Store the shipment|Feed a vault through funnels or pipes. Each block adds 20 slots. An Item Hatch deposits a held stack. Crouch and use it to unload your bag while keeping the hotbar. Wrench a Toolbox to select a drawer, then crouch and use it to link your slot for refills within ten blocks.
!Testing a filter?|Use a Creative Supply Crate to select one input. It stops supplying when someone leaves Creative. Check a filter’s Allow or Deny setting before connecting your main storage.`,
  )

  k(
    'ship',
    'Send packages and fill orders',
    'Ship between workshops and reorder from a live stock list.',
    '.*Package.*|Packing_Bale|Stock_.*|Address_Tag|Delivery_Port|Postbox|Repackager|Factory_Gauge|Shopping_List|Sale_Table|Parcel_Filter',
    `
Build the sending end|Place a @Kinetic_Packager with stock behind and a @Kinetic_Delivery_Port ahead. Right-click an Address Tag to cycle 1–16 or crouch to go back. Press ~F~ on the Packager with the tag. Use an empty hand or send a pulse to pack. A Parcel Filter can accept or reject one address.
>|Kinetic_Packager Kinetic_Delivery_Port Kinetic_Postbox Kinetic_Repackager
Receive a parcel|Within 64 blocks, set the same address on a Postbox facing a Repackager and storage. Remove any hold signal. Press ~F~ empty-handed to collect a parcel, or use the package on a Repackager to unpack. For a combined order, allow every partial shipment to arrive before collecting the bundle.
Order from stock|Fit a Stock Link above the supply Packager. Open its ledger with ~F~. Match a Stock Requester to that network with the wrench. Use a sample stack or written Shopping List, then tag the destination. A pulse or empty-hand Use orders once. A Factory Gauge watches its attached chest and orders to the target. Route returns into that chest.
Set up a shop|At a gauge or Sale Table record up to nine lines and Copy to a Shopping List. Right-click to review. At a table with stock behind it, Read the bundle, set the total price and Open. A buyer selects payment or a current priced list and presses Buy. Unpack the sealed bundle. The owner uses an empty slot and Collect for payments.
!No goods arrived?|Check address and stock network separately. Make room for the whole purchase, refresh a changed price and check the rear inventory. A powered Stock Link is paused.`,
  )

  k(
    'chains',
    'Carry goods overhead',
    'Run packages or loose items between two stations.',
    'Chain_(Conveyor|Station|Spool|Junction)',
    `
Hang the route|Mount two Chain Conveyors in a straight level line, 2–32 blocks apart. Right-click both wheels in order with a @Kinetic_Chain_Spool. Connect a shaft from above.
Choose endpoints|Fit a @Kinetic_Chain_Station directly below each wheel. Wrench the destination to receive. Crouch and wrench each station to choose parcels or loose goods. Match the modes.
Branch the line|A conveyor accepts two chains. A Chain Junction accepts four. Wrench the junction to pin a branch or return it to automatic routing.
!Wrong direction?|Positive rotation sends goods from the first wheel to the second. Reverse the shaft or switch a Gearshift to reverse travel.`,
  )

  k(
    'mechanical-fluid',
    'Pump water and industrial fluids',
    'Connect a drive and route a measured flow through pipes.',
    '.*Fluid_(Tank|Pipe|Valve)|Mechanical_Pump|Hose_Pulley|Spout|Item_Drain|Industrial_Filter',
    `
Build the line|Arrange two tanks with straight pipes between them. Put a @Kinetic_Mechanical_Pump between the pipes. The two end sockets carry liquid. Power it through a small parallel Cogwheel meshing with its brass ring. Wrench the pump or reverse rotation to change direction.
>|Kinetic_Fluid_Tank Kinetic_Fluid_Pipe Kinetic_Mechanical_Pump Kinetic_Fluid_Valve Kinetic_Spout
Extend the route|Keep each pump within 16 blocks of its next connection. Line up the arrows on relay pumps. At 64 RPM one can move up to 640 mB per second. Branches share capacity and a slow relay restricts the route. Wrench pipe joints to isolate branches. Wrench the middle of a filtered pipe to change the liquid.
Control the flow|Drive the steel shaft of a Fluid Valve at +16 RPM to open in a second. Reverse to close. Stopping holds its position. Wrench to rotate the openings. Build square tank layers up to 3 × 3 and 32 high for 8,000 mB per block. Wrench a blue tank to toggle windows. On a Creative Fluid Tank, crouch and wrench to change fluid groups.
Work with a pool|Drive a @Kinetic_Hose_Pulley down and stop at the desired depth. Pipe the opposite socket to a pump. Single-cell mode renews water and drains lava. Wrench the drum for Basin mode to fill a sealed pool up to the tip or drain connected sources from the top down. Both liquids are finite in Basin mode.
!No flow?|Stop the hose before transferring. One source takes 1,000 mB. A partial bucket can remain in the hose. Use the Probe to check the filter, mode, direction and pressure route.`,
  )

  k(
    'linear',
    'Move a platform and stop it',
    'Attach a load to a piston, pulley or gantry.',
    '.*Mechanical_Piston|Rope_Pulley|Gantry_.*|Extension_Pole|Sticker|Cabin_Glue|Adhesive_Block|Linear_Chassis|Motion_Control|Contact',
    `
Join the load|Use @Kinetic_Cabin_Glue on opposite corners of connected blocks. Click the first again to cancel. Crouch and right-click to release the group. A Linear Chassis carries a row on its green face. A Sticker grips the block at its face until a pulse or wrench toggles it.
Choose a motion|Drive a piston from the side with an Extension Pole behind it per block of travel. Reverse to retract. A sticky piston brings the load back. For a lift, hang a chassis or bonded cargo below a Rope Pulley. For horizontal travel, seat the Gantry Carriage on a row of Gantry Shafts.
Set stops|Wrench the drive to reverse, or wrench an extended section to choose a stop. Crouch and wrench a sticky arm or cable section to leave the cargo on that return. Use a Contact to detect a solid block touching its button. Wrench to invert the reading.
Park and dismantle|Attach a @Kinetic_Motion_Control with the button out. Press ~F~ to let the build settle. A red panel pauses it. A panel on the shaft stops all cars. Crouch and wrench a paused drive panel to dismantle its arm or cable. The bonded load stays where it stopped.
!No restart?|Release every paused panel, remove the drive signal and clear the path of players and blocks. A disturbed arm may need the wrench on its drive body.`,
  )

  k(
    'bearings',
    'Turn a platform or clock',
    'Program turns, swing a door and track world time.',
    'Mechanical_Bearing|Clockwork_Bearing|Radial_Chassis|Turntable|Sequenced_Gearshift|Windmill_Bearing',
    `
Attach a platform|Drive a @Kinetic_Mechanical_Bearing from below. Build out from a Radial Chassis in one plane, within eight blocks of the hub, or glue a connected panel. Use the bearing to attach it. Clear the swept area first. Wrench to change turn mode. In Signal door mode a signal opens a quarter turn and release closes it.
Step through a program|Open a @Kinetic_Sequenced_Gearshift with ~F~. Choose up to five Turn, Move, Delay, Wait or End steps. Set distance or angle, speed and direction. Try Turn 45°, Wait, Turn 45°, End. Run once. Pulse again or press Continue to pass the Wait. Stop before editing.
Tell time|Build hands north from separate layers on a Clockwork Bearing. Use stacked Radial Chassis or glue each hand separately. Power below and press ~F~. Wrench for a different hand arrangement or a 24-hour dial.
Spin an exhibit|Use ~F~ on a powered Turntable with an item and again empty-handed to retrieve it. Wrench to orbit the display. Step on off-centre for a ride and crouch to stop moving with it.
!The second step never fires|A steady high input is one command. Switch it off and back on to advance. Check for an obstruction around the entire arc.`,
  )

  k(
    'elevator',
    'Build a working elevator',
    'Align the car, floor contacts and gates before riding.',
    'Elevator_.*|Cabin_Glue',
    `
Hang the car|Power the axle of an @Kinetic_Elevator_Pulley. Leave three clear blocks above the highest stop. Centre @Kinetic_Elevator_Controls below it. Surround the controls with Elevator Platforms for a floor up to 3 × 3.
Enclose it|For a cabin, add posts at the corners and connect girders to an Elevator Anchor over the centre. Leave two blocks of clear headroom above the controls. Join solid walls and roof with Assembly Glue on the parked controls.
Mark each landing|Place an Elevator Contact just outside the car, at foot height in line with its centre. Place a gate two blocks from the centre on a different side. An Indicator on the contact shows direction and sends a signal when the car is present.
Call and ride|Press ~F~ on a contact or send a signal. In the car crouch and press ~F~ on the controls to choose a floor. Stand up and press ~F~ to ride.
!A landing is skipped|Check the contact’s height against your feet, not the floor block. Keep gates and contacts outside the moving car and leave the whole column free.`,
  )

  k(
    'mobile',
    'Run a moving workshop',
    'Mount harvesting, building or paving tools on a carriage.',
    'Work_Carriage|Mobile_.*|Portable_.*_Interface|Gantry_Shaft|Motion_Control',
    `
Park first|Set the wheels of a @Kinetic_Work_Carriage against a Gantry Shaft. Signal it to brake. Mount tools and a Mobile Chest or Mobile Tank on the red pads. Glue extensions to the stopped build. Use the wrench to aim working faces toward the route.
Move tools on a simpler drive|For a piston, pulley or ordinary Gantry Carriage, bond the mobile tool and storage into one load with Assembly Glue. Use one carrier per working assembly. Put a Mobile Drill at the leading edge and keep room in the Mobile Chest. Test a short outward pass, then reverse to bring the cargo back.
Prepare a strip|Set the plough for the soil. Stock paving material in the Mobile Chest for the roller. Allow extra blocks to fill dips. Try one short strip before extending the shaft. The mobile saw can collect logs, while a drill collects blocks and a harvester takes ripe plants.
Plant and water|Mount two Mobile Deployers behind a plough. Supply seeds in the chest and water in the tank. Set one to plant and the next to water. Use an empty hand to change a head’s mode, a sample to set its filter and crouch with ~F~ on a Deployer to change reach.
Unload at the end|Face a moving and a fixed Portable Item Interface across one clear space. Do the same with fluid sockets and put storage behind the fixed side. Signal the fixed socket to reverse transfer. Release the brake and power the shaft.
!A head skips work|Check its direction, filter and reach. Check chest space, seed stock and tank volume. Keep the path loaded. Pause motion before changing tools.`,
  )

  k(
    'trains',
    'Assemble, drive and ride a train',
    'Build a two-car train or put your own workshop body on a moving frame.',
    'Rail|Curved_Rail|Powered_Rail|Train_.*|Seat|Cart_Assembler|Workshop_Cart|Cargo_Wagon|Cabin_Glue',
    `
Park a frame|Join rails end to end. Crouch and press ~F~ on straight rail with a @Kinetic_Train_Bogie, Workshop Cart or Cargo Wagon. Use a second frame on the parked one to couple. To link or split a parked pair already in line, crouch and wrench the leading car.
Add seats|Press ~F~ with @Kinetic_Train_Controls on the rail under a bare parked car. Fit a Passenger Seat to the other. Leave headroom. You can also build a seat into a glued cabin. Place a spare seat in the workshop and use it to sit.
Drive manually|Use the rail under the controls with an empty hand on an unscheduled train. Choose Ahead, Full ahead, Brake, Reverse or Full back. Try Whistle. Brake centres the car. Exit parks it. A passenger can board an available seat at rest and crouch or use the rail again to leave. Scheduled controls act as passenger seats.
Fit a custom body|Join up to 32 connected plain building blocks in a 5 × 5 × 4 space, rooted one block over the centre. Use Assembly Glue on the parked rail to mount. Crouch with glue to restore the blocks. A Cart Assembler can clamp an arriving frame and release it with a pulse. Use an empty clamp to toggle through mode.
!Can’t edit the car?|Park on straight track, have all riders get off and clear the sides and headroom. Crouch and press ~F~ empty-handed to recover a direct fitting. Check clearance again at bends.`,
  )

  k(
    'routes',
    'Schedule freight and protect junctions',
    'Name stops, set departure rules and read signal lights.',
    '.*Rail.*|Cargo_Wagon|Train_Controls',
    `
Prepare the stops|Put a chest beside or below each @Kinetic_Rail_Stop. Use the empty stop to choose load or unload. Wrench to choose a line, crouch and use to change the wait. A steady signal holds the wagon. Use a @Kinetic_Rail_Timetable to name each stop. Crouch and use to rename beneath a parked train.
Make a timetable|Use the timetable on the stopped train with no riders. Add up to eight calls. Choose the station, action and delay of 0–60 seconds. Order with Earlier or Later. Choose loop or one trip and save. Close and use the rail empty-handed to depart.
Choose a condition|Visit waits only for time. Load waits for some cargo. Load all needs cargo in each car. Unload waits until all cars empty. Pulse needs a high signal followed by low. Delay starts after that condition. One trip parks at the last call. Remove all calls and choose Use line to restore line service.
Protect a merge|Point Rail Signal arrows with travel on each approach and exit. Green means clear, amber warns of a stop or end ahead, red means held or unavailable. Power or ~F~ on a vacant signal holds red. The rear car must clear a reserved section too.
!Train still parked?|Check brake rails and signals, the selected station name and the receiving chest. Duplicate names choose the nearest reachable stop. Use the Probe to see the pending condition.`,
  )

  k(
    'displays',
    'Send a remote command or live message',
    'Tune wireless links, clocks, bells and signs.',
    'Remote_Control|Clock|Display_.*|Number_Tube|Wireless_Link|Workshop_Bell|Indicator_Lamp|Smart_Observer',
    `
Tune a pair|Use ~F~ on a @Kinetic_Wireless_Link to swap sender and receiver. Crouch and use to select one of 16 channels. Feed the back of a sender and collect from the front of the receiver within 256 blocks. Choose a quiet channel for testing.
Use six commands|Right-click the @Kinetic_Remote_Control to name, tune or send keys A–F. Use a Link to copy its channel. Left-click for a 1.5 second pulse. Crouch and right-click for the next key. Use a Workshop Bell to test by ear. Press ~F~ to ring or wrench to tune.
Build the sign|Power the back of a Display Board at 30 RPM or faster. Arrange equal rows. Each board holds two digits or one letter. Use ~F~ to tune the sign, crouch to step back or wrench a single row. Number Tubes show a signal from behind until tuned to a link.
Link a source|Within 64 blocks press ~F~ on a Display Link. Pick the source, channel, row and message. Use # for the live value. Wrench to reset the pulse count. Drive a Clock at the back and set an alarm with ~F~ to signal below for one game hour.
!No change?|Check that the board has drive and the link shares its channel. For a Smart Observer, face the sensing side toward the block, crouch and use to choose what to watch and clear a sample with an empty hand.`,
  )

  k(
    'kinetic-control',
    'Time a mechanical action',
    'Use a pulse, a remembered setting or a fullness threshold.',
    'Analog_Lever|.*Latch|Pulse_.*|Timer|Threshold_Switch|Contact',
    `
Set the level|Press ~F~ on an Analog Lever for any strength from 0 to 15. Put a Signal Display against a side to confirm. For a position check, put the copper face of a Contact against the moving block’s stopping point.
Shape a pulse|Feed the back of a Pulse Repeater for one delayed flash. A Pulse Extender holds its output after release. A Timer pulses regularly until the back is powered. Press ~F~ to set the interval. Check the arrow with a lamp before connecting the machine.
Hold a state|A Powered Latch sets from behind and resets from either side. Reset wins on a tie. A Toggle Latch changes on each new rear pulse. Let the button pop up before pressing it again.
Control stock|Fit a Threshold Switch against an inventory with the output facing away. The standard setting turns on at 75% and stays on until 25%. Use ~F~ to change the limits, measurement or inversion.
!Surprising reading?|The fullness bars stay true to the measured value when inverted. If the target does not support the measurement, the output stays off.`,
  )

  k(
    'building',
    'Plan and copy a build',
    'Use blueprints, mirrors and building tools without wasting materials.',
    'Blueprint.*|Symmetry_Mirror|Terrain_Tool|Building_Guide|Workshop_Door|Workshop_Rack|Pickup_Tool|Work_Clipboard|Extension_Grip|Diving_Helmet|Engineer_Goggles',
    `
Record a plan|Right-click opposite corners with a Blueprint. Check it with another click or crouch and right-click to clear. Load it at a @Kinetic_Blueprint_Printer, supply the materials, Preview, then Print into open spaces. A signal pauses printing. The Recipes view saves up to four workshop crafts for reuse.
Reflect your work|Choose paired, crossed or rotating copies on a Symmetry Mirror. Set the offset, then Link. Place a test block away from the plane. Carry enough spares for every copy. Link again to finish. Link 45° rotates the planes.
Shape terrain|With a Terrain Tool or Building Guide, left-click to change mode. Crouch and left-click to sample, or crouch and right-click to resize. Right-click to preview. Repeat within eight seconds to commit. In Adventure each placement spends one block. Use a Pickup Tool on nearby ground for loose materials.
Reach and share|Put blocks after the Extension Grip on the hotbar. Right-click a distant block to place or operate it. Use a Work Clipboard on the ground for notes or on a device to copy settings. Crouch and right-click to apply. Put a blank clipboard after it to Share. Engineer Goggles show nearby loads. Right-click a turning drive to charge a Diving Helmet before equipping it.
!Finish with a door|Leave two blocks of height and place matching Workshop Doors side by side. Use ~F~ to slide them. A signal holds them open. With power off, wrench to change modes. Keep the doorway clear for closing. A Workshop Rack on the wall is decorative.`,
  )

  k(
    'book',
    'Use the in-game Field Guide',
    'Look up a lesson without leaving your world.',
    'Field_Guide',
    `
Craft the book|Open Workbench → Tinkering. Use a plank and two plant fibre. Select the Workshop Field Guide on your hotbar.
Open a lesson|Right-click in open air for the first lesson or a saved step. Aim within six blocks of a supported machine and right-click for its lesson. Choose a chapter or search by name or task.
Play the sequence|Select a topic, then choose one of three pictures, Back or Next. Play advances the diagram every six seconds. Pause to build along. Save stores a bookmark in this book.
!Lost your place?|Open the same book in open air. Looking up a different machine leaves its saved step alone.`,
  )
}
