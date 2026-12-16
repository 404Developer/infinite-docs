export default function signals(s) {
  s(
    'signals',
    'Wire your first lamp',
    'Build a switch, test it and measure the line.',
    'Lever|Button|Lamp|Wire|Constant|Display|Torch|Soldering_Bench',
    `
Make a test strip|On solid ground, place a Signal Lever, three pieces of wire in a straight row and a Signal Lamp. Use ~F~ on the lever. The wire brightens and the lamp lights. Switch off and the lamp goes dark after a short delay.
>|Signals_Lever Signals_Wire Signals_Display Signals_Lamp
Read the number|Replace the lamp with a Signal Display. The first wire receives 15 and the next two read 14 and 13. The display shows 13. A Signal Source supplies 15 on all six sides. For a one-second pulse replace the lever with a Signal Button.
Send the command|Run the same line into a Kinetic Clutch to disconnect its shafts, or aim it at a Powered Furnace to pause smelting. The machine still needs its usual drive or power supply. A Signal Torch reverses the state of its support block.
!Out of wire?|Compare the Workbench and Soldering Bench recipes. The Soldering Bench can stretch your materials further. Run a repeater before an ordinary line falls to zero.`,
  )

  s(
    'wiring',
    'Climb walls and cross lines',
    'Keep runs separate around corners, stairs and long spans.',
    'Wire|Surface_Wire|Junction|Crossing|Wire_.*|Tripwire_Hook',
    `
Lay a supported line|Place wire on floors, walls or ceilings. For full steps, put a piece on each tread and keep the space above the lower wire open. Full block stairs conduct both ways. Stair-shaped blocks carry the signal uphill. Removing a support can drop its wire.
Keep paths separate|A Crossing connects opposite ends without merging the two routes. A Junction joins branches. Wrench an end to close or reopen it. For Surface Wire, wrench another supported face with spare wire in your bag. Opposite faces stay separate. Crouch and wrench to remove one run.
Bridge a gap|Right-click two Wire Posts with a Wire Spool up to 32 blocks apart. Repeat to disconnect. Feed the back and collect at the arrow. A post supports four links. Use ~F~ to inspect. Wrench a post to clear links. A relay lets you set delay with ~F~ and toggle a full-strength boost with a wrench.
!Power stops behind a block?|A lever strongly powers its mounting block, so wire on another face can receive 15. Wire pointing into a solid block can light a lamp on the far side but will not start another wire there. Use a repeater for a new line.`,
  )

  s(
    'bundles',
    'Separate sixteen channels',
    'Carry independent signals along one shared cable.',
    'Insulated_.*|Bundled_.*|Channel_Tap|Ribbon_Display',
    `
Assign colours|Connect a lever to one colour of Insulated Wire. Join a Bundled Wire, then bring out the same colour to a lamp. Repeat with a different colour and a second lamp. Insulated runs carry their own level without ordinary wire loss.
Read a channel|Press ~F~ on a Channel Tap to choose one colour. Its striped end receives the bundle. Its arrow sends that channel to ordinary wire. A Ribbon Display shows four channels at once. Use again for the next four.
Combine two buses|Connect bundles on both sides of a Bundled Gate. Choose an operation with ~F~. The result at the arrow applies that rule separately to every colour.
!Wrong lamp lights?|Probe the bundle for all sixteen values. Check the tap’s selection, which end has stripes and whether a plain wire has joined two outputs.`,
  )

  s(
    'logic',
    'Choose a logic gate',
    'Test a decision with two levers and a lamp.',
    'AND3?|NAND3?|OR3?|NOR3?|XNOR|XOR|NOT|Diode|Multiplexer|Bundled_Gate',
    `
Set the direction|Place the plate with its arrow toward a Signal Lamp. Use a wrench to turn it without changing settings. Mount it on any supported face. For a two-input gate connect levers to its left and right. A three-input gate also reads the back.
Choose a rule|AND requires every input on. OR needs at least one on. XOR needs exactly one of two. For example, use AND to require both “tank ready” and “operator enabled” before lighting a ready lamp.
Reverse a rule|NAND lights unless every input is on. NOR needs all inputs off. XNOR lights when two inputs match. A single NOT gate lights while the rear input is off. A Diode passes a rear signal forward at 15 and prevents it returning.
Select one path|On a Multiplexer the rear input is the selector. Looking along the arrow, off selects right and on selects left. Read the amber mark to see which side is being forwarded.
!Quick check|Try both off, left only, right only and both on. In that order AND gives off, off, off, on. XOR gives off, on, on, off. Probe an input before blaming the output.`,
  )

  s(
    'timing',
    'Delay pulses and remember a state',
    'Make a timer, toggle a lamp or save one reading.',
    'Repeater|Pulse_.*|Timer|Latch|Toggle_Gate|Data_.*',
    `
Delay a change|Point a Repeater down the line. Press ~F~ to cycle 0.1, 0.2, 0.3 and 0.4 seconds. Each white mark is one tenth. An active repeater or comparator aimed into its side locks the current output. Release that side to resume.
Generate a pulse|A Pulse Gate produces one 0.1-second flash on a new high input. A Pulse Extender lengthens a pulse. A Timer repeats at the interval set with ~F~. Power its back to pause. Release for a new interval.
Remember a choice|The Toggle Gate changes state once per rear pulse. On a Signal Latch, look along the arrow. A right signal selects the front, a left signal selects the back. Powering both mutes both ends. Release both together to restore the previous choice.
Store a value|Set a lever behind a Data Latch. While either side is on, the output follows the lever. Switch both sides off to hold. A Data Register samples only as a side turns on.
!Only works once?|Release both side inputs between samples. A held input gives one rising edge. Check for an accidental lock from an adjacent repeater.`,
  )

  s(
    'sensors',
    'Detect light, movement and stock',
    'Turn a changing world into a pulse or a measured level.',
    'Comparator|Daylight_Sensor|Observer|.*Pressure_Plate|Trapped_Reader|Tripwire_Hook|Target_Pad|Vibration_Sensor',
    `
Measure storage|Point a Comparator away from a chest, battery, tank or machine. In compare mode the rear value passes if at least as high as both sides. Press ~F~ for subtract, which removes the stronger side. Feed its sides with wire or directed repeaters or comparators. Check all three values with the Probe.
Notice a change|Place an Observer lens against a block to pulse from the opposite end on replacement. A Daylight Sensor under open sky reads light. Press ~F~ to read darkness. Give it a second after adding a roof. A Trapped Storage Reader can watch viewers, additions, removals or changes. Use a sample to narrow it.
Count visitors|An ordinary pressure plate responds to players or creatures. A light weighted plate adds one level per matching visitor or drop. Heavy adds one per ten, rounded up. Use ~F~ to filter. Link two level Tripwire Hooks in a straight line with a Wire Spool to detect a crossing.
Tune a trigger|A Vibration Sensor notices events up to eight blocks away. Crouch to move quietly. Choose a filter or use a sample for matching drops. A Target Pad reads 15 at the centre and 1 at the rim. Use ~F~ to test a spot or wrench it to change the pulse length.
!Unexpected reading?|Put a Signal Display right against the output. A long ordinary wire reduces strength. Check sensor filters and give plates time to update.`,
  )

  s(
    'actuators',
    'Move a door or play a note',
    'Choose a piston return, pair doors and make an arrival chime.',
    'Piston|Sticky_Piston|Bonding_Block|Resin_Block|Automatic_.*|Gate|Trapdoor|Bell|Note_Block',
    `
Move a load|Wrench the idle base to aim a Piston. Signal any face except its tip to push up to twelve blocks one step. Bonding and Resin Blocks carry neighbours touching their faces, but the two materials slide past one another. Count the whole moving group.
Choose the return|A Sticky Piston brings the nearest block back after a sustained signal. A short pulse from an Observer or Pulse Gate leaves the load extended. Try a lever first if you need a reliable return.
Pair an entry|Match the facing on adjacent Automatic Doors or Gates. Power opens the pair. Use ~F~ to latch or release, and wrench to set hold time. A plain Gate or Trapdoor also opens by hand while unpowered.
Sound a chime|Connect a pressure plate to a Bell or Note Block. Each new pulse plays once. Use ~F~ to ring the Bell or tune the Note Block. Leave its top clear and change its supporting material to try another voice.
!No movement?|Clear the destination and count attached blocks. A door can be latched, and a short pulse can be too brief for a sticky return.`,
  )

  s(
    'tubes',
    'Sort items with tubes and pulses',
    'Load from storage and send one item on demand.',
    '.*Tube.*|Distributor|Hopper|Dropper|Utility_Dispenser',
    `
Load a tube|Put a Loading Tube against a supply chest, point the output with the wrench and run Item Tubes to a second chest. Power pauses loading. Use ~F~ to send one manually or use an empty hand on a tube to recover an item.
Separate destinations|Plain tubing joins all colours. Keep coloured branches distinct. Tube routes favour nearby open inventories. A Distributor takes turns among open exits. Wrench unused ends closed. Use a sample on a Filter Tube to allow only that item toward the arrow, then clear it with an empty hand.
Choose a feeder|A Hopper collects loose items or pulls at the wide end and feeds through its spout every 0.4 seconds. Power locks it. A Dropper sends one item per pulse, even into open space. Use ~F~ to load and wrench to aim.
Automate a task|Load a Utility Dispenser with ~F~. Wrench to choose transfer, drop, planting or filling and emptying canisters. Give one pulse per item. Empty-hand Use retrieves a load.
!Nothing arrived?|Test with one unfiltered line, two chests and a single item. Check the arrow at every filter and confirm that the loading end is unpowered.`,
  )
}
