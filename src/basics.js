export default function basics(guide) {
  const player = (id, title, summary, body) => guide('general', id, title, summary, '', body)
  const api = guide.bind(null, 'api')

  player(
    'setup',
    'Set up Hytale: Infinite',
    'Install the pack, pick a world and find the Infinite tab.',
    `
Get ready on Windows|On Windows 10 or 11, install [Hytale](https://hytale.com) and sign in through the official Hytale Launcher. Close the game. Infinite manages packs and leaves game installation and sign-in to the official launcher.
Open Infinite|Use the [Hytale: Infinite project](https://github.com/404Developer/hytale-infinite) for the launcher and installation instructions. If the project has no packaged release available, its README explains how to build it. Already have Infinite? Start it and open the selector beside *Play*.
Install the pack|Choose *Browse modpacks*, find *Hytale: Infinite* and select *Install*. After installation, check that the selector shows the pack. Selecting plain *Hytale* starts your separate unmodded game.
Check your version|Pack *0.0.10* for Hytale 0.8.x includes Infinite API, Kinetic, Circuitry, Signals, [Rootstock](#mod/rootstock) and [Glyph](#mod/glyph) at version *0.9.0*. Check that the mods you want are enabled in your world.
Launch a test world|Press *Play* once. If the official launcher comes forward, finish signing in there. Choose a new Creative world for your first experiment. The pack enables its mods by default. In an existing world check the *Mods* tab in world settings.
Find your first machine|Open the Creative library and select *Infinite*. Look for the @Infinite_Probe, a @Kinetic_Hand_Crank and a @Kinetic_Millstone. In Adventure start with the Workbench, using Tools for the Probe and Tinkering for machinery. Try [making flour](#guide/rotation).
!Can’t find a block?|Check the instance and world settings. The older chapters compare their items with a previous release. [Check the version labels](#about) before reinstalling.`,
  )

  player(
    'worlds',
    'Worlds and updates',
    'Keep saves separate and check which mods are enabled.',
    `
Know your instance|An instance is one playable copy of a pack with its own worlds, mods and configs. Choose it beside Play. Infinite sets your regular worlds aside while the pack is running and restores them when you quit. Let the launcher finish before switching packs.
Choose mods in two places|Open *Library* and the mods for the selected pack. Optional mods can be disabled here. Required dependencies stay on. When creating a world, tick *All mods* on its Mods tab to change individual choices. For an existing world, check that world’s own settings too.
Update between sessions|Close Hytale first. Use the Update option for the installed pack. Infinite preserves your extra mods, toggles and edited settings. A new game version may temporarily leave a mod behind. Review the compatibility prompt before continuing.
Protect a long-running save|Keep a backup before changing a pack. If a required mod is unavailable, cancel and wait for a compatible build before opening a world full of its blocks. Use a disposable world to try a different lineup.
!World missing?|Check the active instance first. A different pack or plain Hytale shows a different world list. Exit through the game and wait for the previous session to finish.`,
  )

  player(
    'packs',
    'Add mods or share a pack',
    'Create a separate instance, install extras and export your choices.',
    `
Create a workspace|From Library choose *New instance* for a fresh setup. Select its name beside Play, then open the gear button for mods and instance settings. Keep your main world in its original instance while testing.
Add one mod at a time|Browse CurseForge from the instance, select a compatible file and check the required dependencies. If browsing asks for a key, use Library → Settings → CurseForge and keep your key private. If an author requires manual download, follow the file prompt. You can also add a local mod file or drop it into the mod list.
Install the Infinite family separately|Use compatible files from the [mod releases](https://github.com/404Developer/infinite-mods/releases). Include Infinite API with any of Kinetic, Circuitry and Signals that are available for your build. In plain Hytale install them in the Mods folder under UserData, then enable them in the world’s Mods tab.
Share a setup|From the instance, export an *.infpack* and review which mods and configs it includes. Install a received pack by opening that file, or use Browse modpacks to install from a link or pack folder. Check the selected instance before pressing Play.
!Need a dependency?|Open the affected mod’s details. Match its version to both your Hytale build and the other Infinite mods. Avoid installing two copies of Infinite API.`,
  )

  player(
    'problems',
    'Troubleshooting',
    'Trace a stalled build from the source to the output.',
    `
The pack will not start|Check that the official launcher can install and sign in to Hytale. Finish any sign-in prompt there. Close existing sessions and retry from Infinite. If an update blocked a mod, check the pack update and test a new world before using the old one.
The item is missing|Check the instance, mod list and world settings. Some entries describe newer development builds. For alternate methods open the item and compare the station and category under *How to make it*. Creative sources can stop when an Adventure player joins.
The machine never starts|Right-click the controller with the @Infinite_Probe. Finish its outline, then check the rotating shaft or incoming cable. A lit wire often pauses an electric machine or opens a clutch. Disconnect the signal for a test. Keep both ends of long lines near players.
It stops partway through|Clear all output trays, including space for possible extra products. Empty liquid outlets. Look for a blocked movement path or a mismatched sample. Try one complete batch, using the exact ingredients, heat level and order on the recipe page.
Nothing moves down the line|Look for an extracting end on the source and a receiving end at the destination. A closed joint, a full destination, a second liquid or an exact batch filter can block the path. Try two adjacent containers before adding branches.
!Still stuck?|Record the game, pack and mod versions, the smallest build that fails and the reading from the Probe. Report [mod issues](https://github.com/404Developer/infinite-mods/issues) or [launcher issues](https://github.com/404Developer/hytale-infinite/issues) without account information.`,
  )

  api(
    'controls',
    'Controls and tools',
    'Read a block before changing its settings.',
    'Probe|Wrench',
    `
Use the face you mean|Aim at the exact port, joint or controller. ~F~ means Use with the default key binding. “Empty-handed” means select an empty slot. Crouching often changes the action. A held sample can set a filter instead of opening the usual menu.
Inspect first|Select the @Infinite_Probe and right-click a block. Look for speed, load, energy, stored fluid, side direction or the current job. Read a second block across a joint to locate a break.
Change one connection|Select the @Infinite_Wrench and right-click. On an energy face, cycle through allowed import, export, both and off. On a pipe joint, disconnect or reconnect. On a pipe end, choose delivery or extraction. A machine can restrict the available directions.
Turn or recover a part|On a stopped Kinetic drive, right-click a free shaft, cogwheel or gearbox to change its orientation. To take a supported part back in Adventure, crouch and wrench twice. Stop the drive and detach loads first. Attached, occupied or glued parts can refuse removal. A block’s own wrench controls take priority.
Read the feedback|Look for a changed arrow or band, then check the Probe again. A wrench can also rotate a logic plate, reverse a drive or change a machine mode. Crouch actions differ by block, so open the item page before trying to remove a part.
!Testing in Creative?|Give yourself both tools and a stack of one material. Empty the output after each change. This makes it easy to see which setting helped.`,
  )

  api(
    'units',
    'Units and measurements',
    'Read RPM, stress, energy, fluid volume and signal levels.',
    'Probe',
    `
Speed and direction|RPM means revolutions per minute. A negative value means reverse. A line at −32 RPM turns as quickly as one at +32. Gears can change the speed at a machine, so measure the shaft next to it.
Stress units|SU measure how much work one rotating network can support. Multiply the supply or load per RPM by the local speed, ignoring the sign. A Millstone at 32 RPM draws 4 × 32 = 128 SU. A Hand Crank at the same speed supplies 256 SU.
Electrical energy|E measures stored energy. E per tick measures how much a machine produces or spends each simulation step. A large battery can have plenty in reserve and still charge a line too slowly. Compare transfer limits along the whole route.
Liquid volume|1,000 millibuckets (mB) fill one bucket or canister. A recipe using 250 mB can run four times on that much liquid. A recipe showing a whole canister as an item instead needs the filled container itself.
Control levels|A signal ranges from 0 (off) to 15. A pulse is a short signal. Some devices act only when the value rises from zero, so switch off between commands. Signals carry instructions. A generator or rotating drive still has to supply the work.`,
  )

  api(
    'canisters',
    'Fill and empty canisters',
    'Move one bucket of fluid without a long pipe.',
    'Canister.*',
    `
Fill one|Feed a @Kinetic_Spout from a tank. Put an @Infinite_Canister on a Depot or Belt beneath the spout. Supply 1,000 mB and collect the filled item. Search for a fluid name to compare its production routes.
>|Infinite_Canister Kinetic_Spout Infinite_Canister_Water Kinetic_Item_Drain Fluid_Water
Drain one|Place the filled canister on an @Kinetic_Item_Drain. Pipe the liquid out to a compatible tank. Retrieve the empty canister for another pass. A Signals Utility Dispenser can also fill or empty a container on a pulse.
Use a measured amount|Use a filled canister on a Basin for fluid recipes. A quarter bucket can stay in the Basin for the next batch. In a Centrifuge recipe that lists a filled canister, leave space in the output for the returned container.
!Wrong liquid?|Clear the drain and destination before changing types. Check both with the Probe. Industrial fluids such as heavy oil and naphtha have separate canisters.`,
  )
}
