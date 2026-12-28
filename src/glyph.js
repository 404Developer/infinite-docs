import groups from '../data/glyph.json' with { type: 'json' }
import topics from '../data/glyph-help.json' with { type: 'json' }
import { addLesson } from './glyph-lessons.js'

export const glyphMotion = [
  ['Terminal', 'Terminal startup', 'In the workshop previews, the switch presses in, two lamps rise and both side vents move as the computer starts. The Runic Terminal’s top seal also spins. The glass stays fixed.'],
  ['Rover', 'Rover tracks', 'Send go forward 1 or turn left on a Rover. On all four Rover models, the wheels turn and the tread plates move when the Rover moves or turns.'],
  ['Quarry_Rover', 'Rover tool swings', 'Each side can show one of ten attachment types. When a Rover digs or attacks, the active tool swings and the treads stay still. Try digging with the Quarry Rover’s right Pickaxe, then check that side after swapping it for a Chime.'],
  ['Press', 'Paper feed on the Press', 'When endPage() finishes a page, watch the paper feed in and a sheet slide out. Look in the output tray for the Print.'],
  ['Chime', 'Chime cone', 'The speaker cone pulses in and out when the Chime plays a note or sound. Watch it during the harp note in the wired Display example.'],
  ['Radio', 'Radio beacon', 'When an ordinary Radio transmits, the beacon dips and three indicator lights move. Wait for a reply to confirm delivery.'],
  ['Link_Port', 'Link Port contact', 'The contact lifts when the port transmits or you choose Hide or Share for a face.'],
  ['Rift_Radio', 'Rift Radio crystal', 'The crystal spins and floats up and down even when the radio is idle. Its movement alone can’t tell you whether a message arrived.'],
  ['Rune_Relay', 'Rune Relay dial', 'On this server-issued block, the front dial spins when an approved instruction is submitted. The spin marks submission. Check the result separately.'],
]

export const glyphShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Glyph shell commands',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['help', 'Open the introduction with a first program and common commands. Send help index to browse the handbook.'],
    ['help modems', 'Read the receiver and sender examples for the “north gate” message on channel 1761.'],
    ['help radio', 'Check antenna height, range and when to use a Rift Radio.'],
    ['help peripherals', 'Find nearby devices and network names, including devices supplied by a server add-on.'],
    ['help orchard', 'Till bare dirt, plant wheat and harvest it with the right Hoe.'],
    ['help pocket', 'Learn when a carried Pocket Terminal keeps running and how to use its back attachment.'],
    ['help printers', 'Check the Press tray and try a one-page print.'],
    ['programs', 'List the programs this computer can find, including local files in the current folder.'],
    ['alias show cat', 'Make show a shortcut for cat. Send show mill.lua to read that file.'],
    ['alias', 'List the current shortcuts. An entry like ls:list means that ls runs list.'],
    ['alias show', 'Remove the shortcut named show.'],
    ['lua print(6*7)', 'Run one line of Lua from the command field. This prints 42.'],
    ['id', 'Show this computer’s number and label.'],
    ['label Mill', 'Name this computer Mill. Use id to check the new label.'],
    ['time', 'Show the day and time in the world.'],
    ['peripherals', 'List the names and types of connected devices.'],
    ['monitor right id', 'Show the output of id on the Display to the right. Replace right with the connected side and id with any command or program file.'],
    ['monitor scale right 0.5', 'A single Display fits 15 columns and 10 rows on the normal grid or 58 by 24 on the fine grid. Changing scale clears the entire wall. Use half steps from 0.5 to 5.'],
    ['gps', 'Show this computer’s coordinates with a Radio or Rift Radio attached.'],
    ['gps host 100 80 100', 'Advertise the Radio’s X, Y and Z from a fixed station. Replace all three numbers with its actual position, or send gps host to read them automatically.'],
    ['repeat', 'Forward rednet messages through the attached radios and Link Ports. Use this on a powered middle station when the ends are out of direct range. Choose Stop to end the relay.'],
    ['redstone left 4', 'Set the output on that side to a level from 0 to 15. Omit the number to read the input and output.'],
    ['drive disk', 'Check the drive and free space for a path. Use drive alone for the current folder.'],
    ['eject left', 'Drop the Disk above the Dock. Use the side where the Dock is connected. Finish writing to it first.'],
    ['ls', 'List the current folder. Look for folders first, then files.'],
    ['mkdir jobs', 'Create a folder called jobs.'],
    ['cd jobs', 'Enter the jobs folder. Use cd / to return to the top of the drive.'],
    ['cat mill.lua', 'Show the contents of mill.lua without running it.'],
    ['edit mill.lua', 'Open the full text editor. Save your changes before leaving.'],
    ['import', 'Wait for Transfer and save the selection here. Press Q in Keys to leave while waiting. Read any replacement prompt first. Send no to cancel all files. Empty Enter accepts.'],
    ['cp mill.lua copy.lua', 'Copy mill.lua to a new file called copy.lua.'],
    ['mv copy.lua old.lua', 'Rename the copy to old.lua. A destination in another folder moves the file there.'],
    ['rm old.lua', 'Delete old.lua. With several paths, rm continues after a missing file. Removing a folder also deletes everything inside it.'],
    ['clear', 'Clear the screen and move the cursor to the top. Files stay on the drive.'],
    ['reboot', 'Show Goodbye for one second, then restart and run the boot program if present.'],
    ['shutdown', 'Show Goodbye for one second, then turn this computer off.'],
  ],
}

export const glyphNestedShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Try a temporary shortcut in a second prompt',
  headers: ['Copy in order', 'What to expect'],
  rows: [
    ['shell', 'Start a second shell on any computer. Wait for the new prompt.'],
    ['cd /rom', 'Switch to the read-only ROM folder.'],
    ['alias here list', 'Make here a shortcut for list in this shell.'],
    ['here', 'Look for the help and programs folders.'],
    ['exit', 'Run once to return to your previous folder and shortcuts. Exiting the last shell shuts down the computer.'],
  ],
}

export const glyphRomShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Commands for ROM, help and settings',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['help index', 'List the help topics on this computer.'],
    ['help help', 'Show the controls for reading a long topic.'],
    ['help whatsnew', 'Open Workshop notes. Try Right to jump to the Chat rooms heading.'],
    ['help index mod', 'Show topics starting with mod. Look for modems.'],
    ['help index r', 'List topics beginning with r, including radio, rednet and repeat.'],
    ['help fs', 'Read and write files, search with fs.find and choose between editing with r+ or appending with a.'],
    ['help io', 'Open a file as a stream and read it line by line.'],
    ['help rom', 'Learn where the built-in files live.'],
    ['list rom', 'From the top of the drive, show the contents of the read-only rom folder.'],
    ['type rom/help/intro.txt', 'Check that the introduction is a file. A folder reports directory.'],
    ['cat rom/help/intro.txt', 'Read the introduction from the top of the drive.'],
    ['help programs', 'Look up how to find and start a saved program.'],
    ['help rednet', 'Read the first steps for sending radio messages.'],
    ['help repeat', 'See how to start a relay on a third computer.'],
    ['help monitor', 'Check how to scale a Display and run programs on it.'],
    ['help motd', 'Read how to use your own messages for the workshop.'],
    ['help set', 'Read how to change a setting or restore its default.'],
    ['about', 'Read the scripting interface and host, followed by the Infinite Glyph release and Lua version.'],
    ['apis', 'List the API tables available on this computer.'],
    ['hello "two words"', 'Keep both words in one argument. The greeting reads “Hello, two words!”'],
    ['set motd.path', 'Check the message files. The default is /rom/motd.txt:/motd.txt. Each colon separates two paths.'],
    ['set motd.path /news.txt', 'Use the news.txt file at the top of the drive. Save one message per line first.'],
    ['motd', 'Show one random nonempty line from the message file. A seasonal greeting takes priority on certain dates.'],
    ['set motd.path nil', 'Remove the override. The built-in list includes /rom/motd.txt and /motd.txt. Your news.txt file stays on the computer.'],
    ['set motd.enable false', 'Skip the welcome message on the next boot. You can still send motd yourself.'],
    ['set motd.enable true', 'Show a message at boot, including on a Pocket Terminal.'],
    ['rename old.lua new.lua', 'Move old.lua to the unused name new.lua. Check both names before sending.'],
    ['label get', 'Show the computer’s current label.'],
    ['label set "North Mill"', 'Replace the computer’s label with North Mill.'],
    ['label clear', 'Remove the computer’s label.'],
    ['set', 'List settings and their current values.'],
    ['set test.mode', 'Check the value of test.mode.'],
    ['set test.mode false', 'Save the Boolean value false for test.mode. Use a spare setting name.'],
    ['set test.mode nil', 'Remove the saved value of test.mode and fall back to its default, if defined.'],
  ],
}

export const glyphEditShell = {
  className: 'glyphShell glyphFileCommands',
  copyInput: true,
  wrapArguments: true,
  caption: 'Choose where to edit',
  headers: ['Copy a command', 'Where the file opens'],
  rows: [
    ['edit hello.lua', 'Open the full text editor from the command prompt. Choose Save to keep changes.'],
    ['edit --screen check.lua', 'Edit check.lua inside the Terminal. Choose Keys to type and use F2 to save.'],
    ['edit --page hello.lua', 'Open hello.lua in the Tools editor beside the console.'],
    ['edit main', 'For a new name with no dot in its path, open main.lua by default. An existing main opens as it is.'],
    ['set edit.default_extension txt', 'Use txt for new names. With no existing notes file, edit notes opens notes.txt.'],
    ['set edit.default_extension nil', 'Remove the override. The built-in extension is lua.'],
    ['monitor right edit label.lua', 'Edit label.lua on a Display attached to the right. You can tap Save on a Gilded Display. The file stays on the computer.'],
  ],
}

export const glyphFocusedShell = {
  className: 'glyphShell glyphFileCommands glyphFocusedCommands',
  copyInput: true,
  wrapArguments: true,
  caption: 'Direct typing · Terminal, Rover or Pocket Terminal',
  headers: ['Copy at the shell prompt', 'What to expect'],
  rows: [
    ['cat > probe.lua', 'Start with a blank editor. Use a spare filename. Enter your text, check the name and click Save to create or replace the file.'],
    ['cat >> probe.lua', 'Enter just the extra text. Save appends it exactly. Include a line break yourself if you want one.'],
    ['cat probe.lua', 'Display the saved file without running it.'],
    ['edit probe.lua', 'Open the whole file in the multiline text editor.'],
    ['edit --classic probe.lua', 'Use the Lua editor with its F2 and F5 shortcuts.'],
    ['edit --page probe.lua', 'Open the paged editor in Tools.'],
  ],
}

export const glyphFileShell = {
  className: 'glyphShell glyphFileCommands',
  copyInput: true,
  wrapArguments: true,
  caption: 'File practice on a spare computer',
  headers: ['Copy a command', 'What to check'],
  rows: [
    ['cd /', 'Start at the top of the computer’s drive. The folder exercise works without a Dock. From id right onwards, use the practice files and a spare Disk mounted as disk2 on the right.'],
    ['mkdir jobs/north jobs/south "old logs"', 'Optional. On a fresh drive, make north and south inside jobs, plus one folder named old logs at the top of the drive.'],
    ['set list.show_hidden true', 'Include names starting with a dot in list and ls. Send list / to look for .settings.'],
    ['set list.show_hidden false', 'Hide those names in listings again. The files stay on the drive.'],
    ['list jobs', 'Check for north and south. Send list / to find old logs beside jobs.'],
    ['id right', 'Check the right Disk’s number and label before changing anything. A recording takes priority and shows its title.'],
    ['label set right Archive', 'Name the spare Disk Archive. This replaces its current label.'],
    ['label get right', 'Check the new label. The folder name stays disk2.'],
    ['ls source', 'Look for glass.lua, door 2.lua, beacon.lua and notes.'],
    ['type downloads', 'Check that the destination already exists. Expect directory.'],
    ['cp source/*.lua disk2/backups', 'Copy the three Lua files into the existing folder. A second copy with the same names is refused.'],
    ['ls disk2/backups', 'Check that the three files arrived and notes stayed behind.'],
    ['mv "disk2/backups/door 2.lua" disk2/backups/glass.lua downloads', 'Move the two named files into downloads. Leave beacon.lua on the Disk.'],
    ['rename downloads/glass.lua panel.lua', 'Move glass.lua to the top of the local drive under its new name.'],
    ['list /', 'Look for the folders first and panel.lua among the files. A colour screen shows folders in green.'],
    ['type panel.lua', 'Expect file.'],
    ['cat panel.lua', 'Read the file. Its contents still say return \'glass.lua\'.'],
    ['rm source/?????.lua source/beacon.lua', 'Optional. Only on the practice files, delete glass.lua and beacon.lua from source. Check the names first.'],
  ],
}

export const glyphSignalShell = {
  className: 'glyphShell glyphSignalCommands',
  copyInput: true,
  caption: 'Probe a side and pulse blue twice',
  headers: ['Copy a command', 'What changes'],
  rows: [
    ['redstone probe top', 'Read the top input and output. Active bundled input colours appear as a number. Use redstone probe all for the same details on every side.'],
    ['redstone set right 12', 'Set the right analogue output to 12.'],
    ['redstone set right blue true', 'Switch on the blue channel.'],
    ['redstone set right red true', 'Add red alongside blue.'],
    ['redstone set right blue false', 'Switch off only blue. Red stays on.'],
    ['redstone pulse right blue 2 0.1', 'Pulse blue twice. Red stays on and the analogue level stays at 12.'],
    ['redstone right 0', 'Clear the analogue output and show the readings. Red is still on.'],
    ['redstone set right red false', 'Switch off red to finish.'],
  ],
}

export const glyphStartupShell = {
  className: 'glyphShell glyphStartupCommands',
  copyInput: true,
  caption: 'Lua prompt and startup settings',
  headers: ['Copy a shell command', 'What it does'],
  rows: [
    ['lua', 'Start the interactive Lua prompt. Type exit() to return to the shell.'],
    ['set lua.function_args true', 'Show parameter names where available when you inspect a function at the Lua prompt. On by default.'],
    ['set lua.function_source true', 'Show where a Lua function was defined, when available. Use false to return to the usual view.'],
    ['set bios.strict_globals true', 'Catch accidental global assignments in programs started with the shell or os.run. Try this on a spare computer.'],
    ['set bios.strict_globals false', 'Allow implicit globals in new programs again.'],
    ['set shell.allow_startup false', 'Skip local startup files on the next boot and later boots. Disk startup has a separate switch.'],
    ['set shell.allow_startup true', 'Restore the default of running local startup files.'],
    ['set shell.allow_disk_startup true', 'Let a bootable Disk take priority over local files. Use only trusted Disks. This setting stays on until changed.'],
    ['set shell.allow_disk_startup false', 'Skip Disk startup. Use this before sharing a Dock. You can still open files on a mounted Disk.'],
  ],
}

export const glyphRunicShell = {
  className: 'glyphShell glyphRunicCommands',
  copyInput: true,
  caption: 'Runic Terminal block checks',
  headers: ['Copy a shell command', 'What to look for'],
  rows: [
    ['commands', 'List available command names. The four built-in queries work without enabling extra server commands.'],
    ['exec getpos', 'Read the Terminal’s block coordinates in X, Y, Z order.'],
    ['exec dimension', 'Read the name of the current world.'],
    ['exec getblock ~ ~ ~', 'Read the block at the Terminal’s position. Expect Glyph_Runic_Terminal.'],
    ['exec testforblock ~ ~1 ~ Water', 'Check for a pure Water source one block above the Terminal. A submerged Copper Sign keeps its own block name.'],
    ['exec testforblock ~1 ~ ~ Glyph_Rune_Relay', 'Check the next block toward positive X. A match prints Glyph_Rune_Relay. A mismatch reports the actual block ID as an error.'],
  ],
}

export const glyphEntitySelectors = {
  className: 'glyphShell glyphLibrary',
  caption: 'Choose an entity selector',
  headers: ['Selector', 'What to look for'],
  rows: [
    ['Player name or UUID', 'Use a username to find one player or a UUID to find one entity.'],
    ['@a, @p, @r', 'All players, the nearest player or a random player.'],
    ['@s', 'The player who booted this session, if still in the Terminal’s world. A boot without a player gives no match.'],
    ['@e, @n', 'All eligible entities or the nearest one. These include players, creatures, dropped items, projectiles, boats and Rail Karts.'],
    ['type', 'Try type=hytale:chicken for a type, type=Chicken for a native role or type=#hytale:npcs for a group. Use type=!hytale:player to exclude players.'],
    ['type=#hytale:vehicles', 'Find boats and Rail Karts together. For Rail Karts alone, use type=hytale:minecart.'],
    ['type=projectile', 'Find projectiles in flight. Add y_rotation=165..-165 to select directions within 15 degrees of the point where yaw wraps from 180 to −180.'],
    ['name, tag', 'The name filter matches displayName. Quote labels with punctuation, as in name="Fern, [Hen]". Use tag=hytale:living to include living entities.'],
    ['gamemode', 'Filter players by adventure or creative.'],
    ['distance, x, y, z', 'Measure from the centre of the Terminal or set a different origin with x, y and z. Use distance=2..10 for a range including both ends.'],
    ['dx, dy, dz', 'Extend a box from the origin. Negative values extend it in the opposite direction.'],
    ['x_rotation, y_rotation', 'Filter pitch and yaw in degrees. For example, x_rotation=-15..15 selects entities looking roughly level.'],
    ['sort, limit', 'Choose nearest, furthest, random or arbitrary. Set a positive limit to cap the results. Leave both out with @s.'],
  ],
}

export const glyphGameShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Games in the ROM',
  headers: ['Copy a command', 'Game and controls'],
  rows: [
    ['worm', 'Lantern Garden · Steer with the arrows or tap toward a seed. P pauses, R retries after a loss and Q quits.'],
    ['worm classic', 'Lantern Garden · Pick a fixed speed from 1 to 3, then press Enter.'],
    ['falling', 'Glassfall · Pocket Terminals only. Move with Left and Right, rotate with Up and drop with Space. P pauses, R retries after a loss and Q quits.'],
    ['falling classic', 'Glassfall · Pick a starting speed from 1 to 9. Down drops a piece. Space pauses or resumes.'],
    ['redirection 1', 'Beacon Run · Use a Gilded computer. Start puzzle 1. Tap to turn, right-click to erase, Space to launch, R to reset and Q to quit.'],
    ['adventure', 'Dawn Relay · Send one line at a time. Try look or map. Use save before quit and load to resume.'],
  ],
}

// Keep the solution outside the searchable guide text.
export const dawnRoute = [
  'west', 'punch tree', 'craft planks', 'east', 'take stone', 'take stone', 'craft sword', 'craft pickaxe',
  'north', 'mine coal with pickaxe', 'craft lamp', 'save', 'restart', 'load',
  'south', 'east', 'mine copper', 'south', 'mine sunstone', 'west', 'craft coil',
  'north', 'north', 'east', 'fight moth', 'take lens', 'east', 'repair relay',
]

export const glyphTransferSyntax = {
  className: 'glyphShell glyphTransferSyntax',
  caption: 'Web transfers on approved services',
  headers: ['Command syntax', 'What happens'],
  rows: [
    ['wget <url> [file]', 'Save a download under a fresh name. If you omit the name, Glyph uses the last part of the URL path.'],
    ['set pastebin.url <base>', 'Choose an approved plain-text service. An empty setting selects Pastebin, which also needs server approval.'],
    ['pastebin get <code> [file]', 'Save the text under a fresh name. The paste code is the default filename.'],
    ['pastebin put <file>', 'Upload the entire file. On Pastebin this needs an operator key and creates an unlisted paste that anyone with the link can read.'],
    ['wget run <url> [args]', 'Immediately run the download as this computer, passing any arguments. There is no review step.'],
    ['pastebin run <code> [args]', 'Immediately run the service’s copy as this computer, passing any arguments. Its contents may have changed.'],
  ],
}

export const glyphPromptLines = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'At the lua> prompt',
  headers: ['Copy a Lua line', 'What to look for'],
  rows: [
    ['x = 6', 'The prompt returns with x set to 6.'],
    ['x * 7', 'The next line prints 42.'],
    ['exit()', 'The computer returns to the shell prompt.'],
  ],
}

export const glyphScreenShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Display and painting commands',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['monitor right hello Ada', 'Run hello on the Display to the right. Look for “Hello, Ada!” on the Display.'],
    ['paint crest.nfp', 'Start or reopen crest.nfp on a Gilded computer. Press Ctrl then Enter to save. If the Disk is full, Paint keeps the saved picture intact. Free space and try again.'],
    ['set paint.default_extension', 'Check the suffix for new pictures. With nfp, paint crest opens crest.nfp when crest is unused.'],
    ['monitor right touch.lua', 'After saving touch.lua from the Display guide, run it on the Gilded Display to the right. A tap acts like a left click and release.'],
  ],
}

export const glyphTabShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Tab and shell commands',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['help tabs', 'On a Gilded computer, read the built-in guide to tabs.'],
    ['help multishell', 'Read how to run another group of tabs inside the current one.'],
    ['set bios.use_multishell false', 'Save your work and reboot a Gilded or Runic computer to start with a single shell and no tab controls.'],
    ['set bios.use_multishell true', 'Reboot to restore New tab and Next tab.'],
    ['hello Second', 'Try this after choosing New tab. Switch back to the first tab to compare the two screens.'],
    ['bg gps host', 'On a stationary Gilded Terminal with a Radio, run a GPS host in a new tab and keep your current tab focused.'],
    ['fg', 'On a Gilded computer, open a new shell and switch to it. Add a command after fg to run that command in the new tab.'],
    ['tabs', 'On a Gilded computer, list open tabs by number and title.'],
    ['tab 2', 'On a Gilded computer, switch to the second tab. Check its current number with tabs first.'],
    ['multishell', 'On a Gilded computer, open a separate set of tabs inside this one. Use fg or bg there.'],
    ['shell', 'Start another shell inside the current one on any model. Use exit to return to the previous prompt.'],
    ['exit', 'Close this shell. Closing the last inner tab returns to the outer prompt. Closing the last outer tab shuts down the computer.'],
  ],
}

export const glyphTabApi = {
  className: 'glyphShell',
  caption: 'Lua controls on Gilded computers',
  headers: ['Function', 'How to use it'],
  rows: [
    ['shell.openTab', 'Pass a command line or leave the arguments empty for a shell. Returns the new tab number without changing focus.'],
    ['shell.switchTab', 'Pass the tab number to give it focus. This call has no return value. Use multishell.setFocus if you need a success flag.'],
    ['multishell.getCurrent', 'Read the number of the tab running this code, even in the background.'],
    ['multishell.getFocus', 'Read the number of the tab currently receiving input.'],
    ['multishell.getCount', 'Count all open tabs, including this one.'],
    ['multishell.launch', 'Pass an environment table, a saved program path and any arguments. Returns the new task’s tab number.'],
    ['multishell.setTitle', 'Pass a tab number and its new title. Keep it short so the label fits.'],
    ['multishell.getTitle', 'Pass a tab number to read its title.'],
    ['multishell.setFocus', 'Pass a tab number to switch to that tab. Returns true if it exists and false if it has closed.'],
  ],
}

export const glyphGpsShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'GPS commands',
  headers: ['Copy a command', 'Where to use it'],
  rows: [
    ['help gps', 'Read the built-in setup instructions.'],
    ['gps local', 'Read this computer’s coordinates with a Radio attached. No hosts are needed. The shorter command gps works too.'],
    ['gps host', 'Use four stationary hosts with Radios. Terminals and parked Rovers can host. Pocket Terminals can locate only. Choose Stop before moving a Rover.'],
    ['gps locate', 'On the receiver, wait up to two seconds for host replies and measure the Radio’s position.'],
    ['gps locate 3', 'Allow up to three seconds for replies. Replace 3 with the number of seconds you want to wait.'],
  ],
}

export const glyphChatShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Chat commands at the shell prompt',
  headers: ['Copy a command', 'Where to send it'],
  rows: [
    ['help chat', 'Read the setup instructions before you join.'],
    ['chat host orchard', 'Start the room on the first computer. Keep it running while others chat.'],
    ['chat join orchard Ada', 'Join as Ada from a second computer.'],
    ['chat join orchard Ben', 'Join as Ben from a third computer. Each person needs a different nickname.'],
  ],
}

export const glyphChatLines = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Messages to send after joining',
  headers: ['Copy a line', 'What to look for'],
  rows: [
    ['Hello orchard', 'Send as Ada. Ben should see <Ada> Hello orchard.'],
    ['/me picks an apple', 'Describe an action to everyone in the room. As Ada, this gives “* Ada picks an apple”.'],
    ['/nick River', 'Change Ada’s nickname to River. Other people see the change.'],
    ['/users', 'Check who is online. After the name change, look for Ben and River.'],
    ['/nick Red Maple', 'Try a two-word name. Switch back to River before testing logout.'],
    ['/help', 'List the room commands on your screen.'],
    ['/logout', 'Leave the room and return to your shell. Ben should see that River left.'],
  ],
}

export const glyphSpeakerShell = {
  className: 'glyphShell glyphAudioCommands',
  copyInput: true,
  caption: 'Experimental Chime commands',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['help speaker', 'Read the built-in Chime and Disk Dock instructions.'],
    ['speaker sound SFX_Metal_Hit 0.4', 'Try the installed SFX_Metal_Hit effect at volume 0.4 on the first Chime. Replace the ID if that effect is unavailable.'],
    ['speaker sound SFX_Glyph_Note_Pling', 'Play the Glyph Pling effect on an idle Chime.'],
    ['speaker play disk/pulse.dfpwm right', 'From the top of the drive, play this raw DFPWM file through a Chime on the right. Check the mount name first. Omit right to use the first Chime.'],
    ['speaker play signal.wav right', 'Play a mono 48 kHz WAV file with unsigned 8-bit PCM or DFPWM through the Chime on the right.'],
    ['speaker stop', 'Cancel queued audio on all connected Chimes. A sound already sent to the client may finish.'],
  ],
}

export const glyphDjShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Experimental Disk Dock audio commands',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['dj play left', 'Play the first nonempty raw .dfpwm file on the Disk in the left Dock.'],
    ['dj play', 'Pick a connected Disk Dock with audio at random. The Dock plays its first nonempty raw .dfpwm file and skips WAV files.'],
    ['dj stop left', 'Cancel the remaining audio from the left Dock.'],
    ['dj stop', 'Stop all connected Disk Docks. Sound already sent to a client may finish.'],
  ],
}

export const glyphDigShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Rover turns and excavation',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['dance 4', 'Turn four times in place and finish facing the original direction. Turns use no fuel.'],
    ['dance 16', 'Keep the old 16 turns in place. Add the number to older scripts that need to finish on their own.'],
    ['dance', 'Start in the middle of a clear 5 × 5 area with one block of air overhead. Spins, jumps, sidesteps and reverse squares continue until a keypress. Choose Keys → Down to finish or Stop to interrupt. Check position and facing afterwards.'],
    ['excavate 2 1', 'Dig one 2 × 2 layer below the Rover, extending forward and right. Keep the final 1 for a single layer. Return and unload non-fuel items.'],
    ['excavate 2 below', 'Keep the surface intact. Dig 2 × 2 layers underneath until blocked or 4,096 layers down. This preserves the old route and keeps unused fuel in Cargo.'],
    ['excavate 2', 'Clear a 2 × 2 pit including the surface. Open the block below the start and work down until blocked. Move creatures away first. The last unload includes spare fuel.'],
  ],
}

export const glyphRoverPractice = {
  className: 'glyphShell glyphRoverPractice',
  copyInput: true,
  caption: 'Rover practice · send one command at a time',
  headers: ['Copy a command', 'What to check'],
  rows: [
    ['equip 1 left', 'Fit the Iron Pickaxe from slot 1 on the left. Look for “Item equipped”.'],
    ['refuel all', 'Use both Charcoal in slot 5. An empty tank reaches 160 fuel. Only the Link Plate should remain in Cargo.'],
    ['craft 1', 'Refit the plain Link Plate into one Link Port in slot 2. Take the Port out before excavating.'],
    ['turn left 2', 'Turn halfway around in place. Turns cost no fuel.'],
    ['go right 2 forward back', 'Face the original direction, move out one block and return. This uses two fuel, leaving 158.'],
    ['dance 2', 'Turn left and then right on the same spot. You can skip both digging commands and go straight to unequip.'],
    ['excavate 1 1', 'Optional. Check below and put storage behind the Rover first. Dig one block down, return and try to unload non-fuel Cargo behind. Look for “Home. Layers cleared 1”.'],
    ['tunnel 1 return', 'Optional. Check both sides and overhead first. Keep creatures clear. Dig one row three blocks wide and two high without filling the floor gap. Look for “Home. Tunnel rows 1”.'],
    ['unequip left 10', 'Select slot 10 and remove the Pickaxe. Leave that slot empty to receive it. Check Cargo after “Item unequipped”.'],
  ],
}

export const glyphRoverShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Extra commands on a Rover',
  headers: ['Copy a command', 'What it does'],
  rows: [
    ['refuel 1', 'Use one fuel item, checking occupied slots from 1 to 16. A lava canister counts once and returns an empty canister. The last slot checked stays selected.'],
    ['refuel all', 'Check occupied slots from 1 to 16 until the tank is full or fuel runs out. The last slot checked stays selected.'],
    ['refuel --selected 1', 'Use one fuel item. Start at the selected slot, wrap from 16 to 1 if needed and restore your selection.'],
    ['refuel --selected all', 'Use the same circular search for all available fuel. Stop at a full tank and restore the original slot.'],
    ['go forward 2 right up', 'Move forward twice, turn right and go up one block. This route needs three fuel.'],
    ['go f 2 r u', 'The same route in shorthand. The letters f, b, u, d, l and r mean forward, back, up, down, left and right.'],
    ['go forward 2 right forward', 'Clear two blocks ahead and one to the right of the second. This costs three fuel. If a block or Rover gets in the way, go waits and retries. Choose Stop to cancel.'],
    ['go fd 2 rt fd', 'The same three-block route. Directions ignore case. Use fd or forwards for forward, bk for back, dn for down, lt for left and rt for right.'],
    ['go --once forward', 'Try one forward step. Put --once immediately after go to end a route at the first failed step.'],
    ['go f b u d l r', 'Clear the block ahead and the space above the start. Move forward, back, up and down, then turn left and right. A complete trip uses four fuel and ends where it began.'],
    ['turn left', 'Turn left in place. Use turn right to face the original direction.'],
    ['turn left 2 right', 'Turn left twice, then right once. Finish facing left from the starting direction without spending fuel.'],
    ['turn lt 2 rt', 'The same turns in shorthand. Left and right are relative to the Rover.'],
    ['craft 0 Glyph_Logic_Core', 'Check the ingredients for one batch. Nothing is spent. Look for “Recipe available” if you have enough.'],
    ['craft 2 Glyph_Logic_Core', 'Spend materials on up to two batches. Two batches give four cores. The Rover tries the selected slot first, then wraps from slot 16 to 1.'],
    ['craft all Glyph_Logic_Core', 'Repeat this recipe while supplies and output space last. Remove materials you want to keep first. Two complete batches report “4 items crafted”.'],
    ['tunnel 3', 'Three wide and two high. Check both sides and overhead. Select building blocks for floor gaps and keep creatures clear. Ends two blocks ahead. Allow 8 fuel. Use the Quarry Rover’s starting Pickaxe. On a Gilded Rover, fit a Pickaxe on the left and keep the starting Sword on the right.'],
    ['tunnel 3 return', 'Clear the same three rows, leave floor gaps open and return to the start. Allow 10 fuel. Add return to older wide tunnel jobs that depend on coming home.'],
    ['tunnel 3 narrow', 'One wide and two high. Move three blocks forward and stay at the far end. Allow 3 fuel. If the Rover pauses for fuel, add Charcoal to Cargo. It continues automatically. Obstructions or denied access can leave a partial tunnel.'],
  ],
}

export const glyphFamilies = {
  className: 'glyphShell glyphFamilies',
  caption: 'Filter by item family',
  headers: ['Tag', 'What matches'],
  rows: [
    ['Glyph=Disk', 'All 16 Disk colours and the Archive Disk. A Disk Dock is a separate device.'],
    ['Glyph=Terminal', 'Terminal, Gilded Terminal and Runic Terminal.'],
    ['Glyph=Pocket', 'Pocket Terminal and Gilded Pocket Terminal.'],
    ['Glyph=Display', 'Display and Gilded Display.'],
    ['Glyph=Rover', 'Rover, Quarry Rover, Orchard Rover and Gilded Rover.'],
    ['Glyph=Print', 'Print, Folio and Journal.'],
    ['Glyph=Radio', 'Radio and Rift Radio.'],
    ['Glyph=Link', 'Link Plate, Link Port and Data Cable.'],
  ],
}

export const glyphRoverMaterials = {
  className: 'glyphShell glyphRoverMaterials',
  caption: 'Rover tools by block',
  headers: ['Target', 'Which tool to fit'],
  rows: [
    ['Wool block', 'Sword. Use shears on a sheep instead.'],
    ['Spider web', 'Sword. A web can disappear without leaving a drop.'],
    ['Cactus', 'Hoe.'],
    ['Pumpkin crop', 'Shovel or Hoe. Wait until the pumpkin is ripe.'],
    ['Carved pumpkin', 'Shovel or Hoe. The server test used a Shovel with the pumpkin switched off.'],
    ['Leaves, bamboo, grass or flowers', 'Pickaxe, Hatchet, Sword, Hoe or Shovel. This includes bamboo trunks and saplings.'],
  ],
}

export const glyphEquipmentShell = {
  className: 'glyphShell',
  copyInput: true,
  caption: 'Equipment commands for Rovers and Pocket Terminals',
  headers: ['Copy a command', 'Where to send it'],
  rows: [
    ['equip left 2', 'Rover · Fit one item from cargo slot 2 on the left. Try a Radio.'],
    ['equip left 4', 'Rover · Fit the item from slot 4 on the left. Leave room for the current attachment.'],
    ['equip 4 left', 'Rover · The same action with the slot first. Choose one form when fitting the item.'],
    ['equip right 3', 'Rover · Fit one item from cargo slot 3 on the right. Try a Pickaxe. Check Cargo for the previous tool.'],
    ['unequip right', 'Rover · Select the first empty Cargo slot and remove the right attachment. Use unequip left for the other side. Leave space for the part to avoid a drop.'],
    ['unequip right 10', 'Rover · Select slot 10 and start looking there. Leave it empty to receive the attachment. The search wraps from 16 to 1.'],
    ['unequip right selected', 'Rover · Start at the highlighted slot and keep it selected. The attachment can go into a compatible stack or an empty slot.'],
    ['equip Glyph_Chime', 'Pocket Terminal · Fit a Chime on the back. For a radio, use Glyph_Radio or Glyph_Rift_Radio in place of Glyph_Chime.'],
    ['unequip', 'Pocket Terminal · Return the attachment to your inventory. On the Gilded model this restores the built-in radio.'],
  ],
}

export const glyphDevices = {
  className: 'glyphShell',
  caption: 'Glyph peripheral types',
  headers: ['Type in Lua', 'What to look for'],
  rows: [
    ['monitor', 'A Display or Gilded Display.'],
    ['modem', 'A wired Link Port, a Radio, a Rift Radio or the radio in a Gilded Pocket Terminal.'],
    ['drive', 'A Disk Dock, even when its tray is empty.'],
    ['printer', 'A Press for printing pages. Its inventory has 13 slots for Ink, sheets and finished Prints.'],
    ['speaker', 'A Chime for playing sounds.'],
    ['redstone_relay', 'A Signal Relay with six faces.'],
    ['command', 'A server-issued Rune Relay. It stores an instruction and runs it from the relay’s own position.'],
    ['computer', 'Another placed Terminal, Gilded Terminal or Runic Terminal.'],
    ['turtle', 'Any of the four Rover models.'],
    ['inventory', 'Item slots accessible from the connected side.'],
    ['energy_storage', 'An energy store with a reading for charge and capacity.'],
    ['fluid_storage', 'One or more reservoirs on the connected face. Use tanks() to read them and pushFluid or pullFluid to transfer liquid. Check the Interface warning for mixed storage.'],
    ['kinetic', 'A machine or shaft that reports its rotation speed.'],
    ['workbench', 'A Workbench fitted to the left or right side of a Rover. Wrap that side to use its craft method. Remove it to free the side for another attachment.'],
  ],
}

export const glyphLibrary = {
  className: 'glyphShell glyphLibrary',
  caption: 'Lua tools in Glyph',
  headers: ['Name', 'When to use it'],
  rows: [
    ['io.open', 'Open a file on the computer or a mounted Disk. Close the handle when you finish writing.'],
    ['io.lines', 'Read a named file one line at a time.'],
    ['io.read', 'Read from the selected input. By default, send a line from the console.'],
    ['io.write', 'Write to the selected output without adding a newline. It starts at io.stdout.'],
    ['io.type', 'Check a stream. io.stdin, io.stdout and io.stderr each report file.'],
    ['io.stdin', 'Read a line from the console with io.stdin:read().'],
    ['io.stdout', 'Write to the screen even when io.write goes to a file.'],
    ['io.stderr', 'Write a warning. Colour screens use red and restore the previous ink.'],
    ['io.input', 'Check the selected input or choose a new input file.'],
    ['io.output', 'Save the selected output with io.output(). Passing a filename opens it for binary writing.'],
    ['io.close', 'Close the selected output file or pass a file handle to close it. Standard streams stay open.'],
    ['fs.find', 'Find paths matching a pattern such as programs/*.txt.'],
    ['fs.complete', 'Get possible endings for a partial path. In a folder called queue, fs.complete("", "queue") starts with . for this folder and .. for its parent. With include_dirs set to false, the parent appears as ../ so you can keep typing.'],
    ['vector', 'Use a three-dimensional position or offset. For example, vector.new(3, 4, 0):length() gives 5.'],
    ['paintutils', 'Draw a pixel, line, box or image on the current terminal.'],
    ['window', 'Draw in a rectangle with its own cursor and palette. Use term.redirect to send output there and save the previous screen.'],
    ['turtle.getItemDetail()', 'Read name and count from the selected cargo slot. An empty slot gives no item.'],
    ['turtle.getItemDetail(nil, true)', 'Add displayName, maxCount, tags, fuel, wear and itemGroups. Look for lore and potionEffects where available. Replace nil with a slot number to inspect another stack.'],
    ['chest.list()', 'On a wrapped inventory, use pairs to visit occupied slots. Empty slots are omitted.'],
    ['chest.getItemDetail(slot)', 'Read a stack’s full description. For variants compare name and the optional nbt identifier.'],
    ['turtle.getLastCraftCount()', 'Glyph addition. Count the primary items made by the last turtle.craft or fitted Workbench craft call. A dry run or failed craft gives zero.'],
    ['turtle.inspect()', 'Look ahead without digging. Check the first result before using the second as a block table. Use inspectUp or inspectDown for the other directions.'],
    ['shell.programs', 'List the program names available on the shell search path.'],
    ['shell.aliases', 'Get a table of shortcut names and the commands they represent.'],
    ['shell.setAlias', 'Create a shortcut. Supply the new name first and the command second.'],
    ['shell.clearAlias', 'Remove a shortcut by name.'],
    ['debug.getinfo', 'Find the source and line where a Lua function was defined.'],
    ['debug.traceback', 'Show the chain of calls that reached this point in your program.'],
    ['debug.getlocal', 'Read a parameter name from a function or inspect a local value in a running call.'],
    ['debug.getupvalue', 'Read the name and value of a variable captured by a function.'],
    ['debug.gethook', 'Check which debugging hook is active before changing it.'],
    ['debug.sethook', 'Run a diagnostic function on selected events such as function calls or line changes.'],
  ],
}

export const glyphModules = {
  className: 'glyphShell',
  caption: 'Lua modules in ROM',
  headers: ['Name for require', 'What it helps you do'],
  rows: [
    ['cc.strings', 'Wrap a line to fit a screen, split text or pad a short label with ensure_width.'],
    ['cc.expect', 'Check the type of an argument or table field, or check a number against a range.'],
    ['cc.base64', 'Encode bytes as text or decode them back to the original bytes.'],
    ['cc.require', 'Use make to create a module loader and package table for a chosen folder and environment.'],
    ['cc.completion', 'Suggest endings for partial input such as a side, setting or choice from a list.'],
    ['cc.shell.completion', 'Build suggestions for each argument of a shell command.'],
    ['cc.pretty', 'Format a value for the screen. When inspecting a Lua function, function_args can show its parameters and function_source can show where it was defined.'],
    ['cc.image.nft', 'Read a coloured text image. Each row has text, foreground and background strings. Draw the rows on a screen or in a window.'],
    ['cc.audio.dfpwm', 'Convert samples to DFPWM bytes or read samples back for a Chime. Keep one encoder or decoder per stream.'],
  ],
}

export const glyphChapter = {
  name: 'Glyph',
  start: 'glyph',
  version: 'v0.9.0',
  intro: 'Programmable computers for workshop automation.',
  requirements: 'Pack 0.0.10 includes Infinite Glyph 0.9.0 for Hytale 0.8.x. Use matching Infinite API and Signals versions for analogue and bundled wiring.',
  factsTitle: 'At a glance',
  limits: {
    'Mod name': 'Infinite Glyph',
    'Items and blocks': '50 total',
    'Placeable blocks': '24',
    'Other items': '26',
    'Workbench recipes': '42',
    Workbench: 'Tinkering',
    'Logic Cores per batch': '2',
    'Item ID prefix': 'Glyph_',
  },
}

const glyphTypedShortcuts = 'At the shell prompt, click beside ~>~ to refocus if needed. Type ~;;~ to complete, ~!!~ for the previous entry or ~!+~ for the next. Type each character separately at the end of an unquoted shell line. Pasted pairs stay literal. These shortcuts are inactive in ~read()~ and the file editor.'

export default function glyph(guide) {
  guide(
    'glyph',
    'Computers and Lua automation in Infinite Glyph',
    'Build a Terminal, run a Lua program and connect two computers by Radio. Find all the Workbench recipes and examples for your next project.',
    'Logic_Core|Terminal|Radio|Rover|Display|Disk_Dock|Disk',
    `
What can I build with Glyph?|Program a Terminal to write on a Display, collect a message on a Pocket or send a Rover to tend a field. Start with a [Logic Core](#item/Glyph_Logic_Core) at the Workbench.
Check your pack|[Hytale Infinite pack 0.0.10](#about) includes Infinite API, Kinetic, Circuitry, Signals, Rootstock and Glyph 0.9.0. In an existing world, check that Glyph is enabled.
Type your first command|Stand within four blocks of a placed Terminal and press the *Use* key, usually ~F~. At the prompt type ~help~ and press *Enter*. Rovers and Pocket Terminals also open at the prompt.
!Before upgrading a shared workshop|[Disk startup](#guide/glyph-startup) defaults to on except on Runic Terminals. To keep a computer starting locally, send *set shell.allow_disk_startup false* before upgrading. Check its *startup/* folder for hidden files. They run on local boots too.
Plan your first computer|Use the [Glyph crafting guide](#guide/glyph-recipes) to budget for a Terminal. The [console guide](#guide/glyph-console) starts with a one-line Lua program. Use the [shell reference](#guide/glyph-shell) to find files and [identify devices](#guide/glyph-devices).
Build a wireless pair|[Compare Radio and Rift Radio](#guide/glyph-wireless), make two computers and send “Radio online”. Two ordinary Radios work nearby. Fit one Rift Radio to reach other loaded worlds on the same server.
Find help while you play|Send ~help index~ on a computer or use the [in-game handbook finder](#guide/glyph-rom) to copy a topic command. Try ~help orchard~ on a Rover.
See the hardware|Open the [Glyph workshop](#guide/glyph-workshop) to compare the 50 items and blocks. Watch the Radio beacon dip, then try [hiding a Chime on a Link Port](#guide/glyph-sharing).
Check two neighbouring blocks|With server-issued equipment, [inspect a Rune Relay](#guide/glyph-runic) from a Runic Terminal and [save the return check](#guide/glyph-relay) on the relay.
Carry a radio receiver|[Save a message on a Pocket Terminal](#guide/glyph-pocket) while its window is closed and the computer is in your inventory.
Try an example in Lua|Use *Copy Lua* to [send a message between worlds](#guide/glyph-radio), [connect a Chime by cable](#guide/glyph-ports) or [drive a Rover](#guide/glyph-rovers). You can also [check a Disk at startup](#guide/glyph-disks), [work with JSON](#guide/glyph-json) or [print a page](#guide/glyph-press).
How to check your result|Read each setup first. Some examples rely on files from an earlier step. Compare the output with the expected result using your own coordinates, computer IDs and inventory slots.
Plant a wheat crop|See how an [Orchard Rover](#guide/glyph-wheat) uses an empty slot to till dirt and a seed packet to plant it. Try the harvest program when the wheat is ripe.
Try a tool swap|[Fit a Pickaxe and a Chime](#guide/glyph-equipment) in turn on a basic Rover. The same guide shows how to fit a Workbench and how to get the built-in radio back on a Gilded Pocket Terminal.
Send colours down a wire|With matching builds of Infinite API, Infinite Signals and Glyph, try [Bundled Wire between Terminals](#guide/glyph-bundles) or [read a Signal Relay over Data Cable](#guide/glyph-signals).
Play a built-in game|Try [Lantern Garden, Glassfall or Beacon Run](#guide/glyph-games), or explore the island in [Dawn Relay](#guide/glyph-dawn). All four run from the computer’s own drive without web access.
Check the server settings|Before running a shared program, review [web access](#guide/glyph-web), [Runic permissions](#guide/glyph-runic) and [file transfers](#guide/glyph-transfers). Check the [module guide](#guide/glyph-modules) and [text tools](#guide/glyph-textutils) for Lua helpers.
Try a rule with Signals|You can test a rule in Signals with two levers and a lamp. Imagine one lever means “the cart is here” and the other means “the cargo is ready”. Follow [Choose a logic gate](#guide/logic) to wire an *AND* gate. The lamp should light only when both levers are on.
!Looking for glyphs on gear?|See [Circuitry](#mod/circuitry) for equipment upgrades. Infinite Glyph is the computer chapter.`,
    { aliases: ['programmable computers', 'Infinite Glyph', 'Lua', 'tracked rover', 'Lua examples', 'Glyph programs', 'Glyph animations', 'rover wheels', 'rover treads', 'printing sheet', 'hovering crystal', ...glyphMotion.map(([, title]) => title)] },
  )

  guide(
    'glyph-workshop',
    'Explore the Glyph workshop',
    'Compare 50 items and blocks with four extra views of fitted Rovers. Play 23 silent clips, including startup previews for three Terminals. The game client has also shown the Rift crystal spinning and fitted tools on Rovers.',
    '.*',
    `
Fit a pair|The first four pictures show [equipment combinations](#guide/glyph-equipment) on existing Rovers. For a fresh setup, place the left item in Cargo slot 1 and the right item in slot 2. Choose *Terminal* and send ~equip left 1~, then ~equip right 2~. Leave room for any tool you replace.
Watch the working side|The tool swings while the tracks stay still. In a server test, a second simulated visitor arrived after the Pickaxe was fitted and received its resting position. Both visitors received the swing and the return to rest. The [Rover guide](#guide/glyph-rovers) covers fuel and movement.
Watch a Terminal start|Under *Computers and screens*, choose *Play* on the Terminal, Gilded Terminal or Runic Terminal. In the preview, the switch presses in, two lamps rise and both side vents move over half a second. The glass stays fixed. The Runic Terminal’s top seal also spins. Select the name below each clip to open its guide.
Repeat a motion|Load a blue Disk into a [Disk Dock](#guide/glyph-disks), take it out and load a red one. Watch the tray on each insertion. Try placing a Journal or either Pocket Terminal on a [Script Stand](#guide/glyph-stand), one at a time. Put a Print in a [Print Frame](#guide/glyph-frame) to trigger its clips.
Compare the connections|When a [Radio](#guide/glyph-radio) sends a message, its beacon dips and three lights move. A [Link Port](#guide/glyph-ports) lifts its contact on transmit or when you [hide or share a face](#guide/glyph-sharing). A [Link Plate](#guide/glyph-plate) pulses its four cyan lights in sequence when it sends a message.
Spot a loop|The [Lenskeeper and Archivist heads](#guide/glyph-collectibles) repeat their motions on their own. The Rift Radio crystal keeps floating and spinning while it listens. Check for a reply to know a message arrived.
Find the parts|Select a still picture to open a related guide. See [Workbench recipes](#guide/glyph-recipes) for material costs. The four fitted examples use the same Rover models you can already build. Try [Rover colours and bands](#guide/glyph-finishes) on all four models.
!Operator equipment|The [Runic Terminal](#guide/glyph-runic) has a colour screen and [tabs](#guide/glyph-tabs). The [Rune Relay](#guide/glyph-relay) spins its front dial when an approved instruction is submitted. Check [Runic permissions](#guide/glyph-operators) before connecting a relay.`,
    { aliases: ['Glyph workshop', 'Glyph preview', 'Glyph gallery', 'Rover previews', 'Rover tool clips', 'Rover equipment previews',
      'Terminal boot preview', 'Runic seal', 'Rift Radio and Pickaxe', 'Hoe and Chime', 'Workbench and Sword', 'Hatchet and Shovel'] },
  )

  addLesson(guide, 'wireless')
  // Keep broad searches like "press" and "display" pointed at the released equipment.
  const aliases = Object.values(groups).flat().flatMap(({ id, name }) =>
    ['Press', 'Display', 'Terminal', 'Paper'].includes(name) ? [id] : [id, name],
  )
  guide(
    'glyph-recipes',
    'Glyph hardware and Workbench recipes',
    'Plan terminals, rovers and accessories with 42 Workbench → Tinkering recipes. Choose a quantity to see the materials, batches and leftover items.',
    '.*',
    `
Open the recipe notebook|Type */glyph recipes* in game chat. Any player can open it empty-handed, even before making a computer. The first card shows the *Logic Core*. You can craft a recipe before you discover it. All 42 Workbench recipes use *Tinkering* at tier 1.
Find a recipe|Search by product, ingredient or item ID. Try *Glyph_Radio*. Choose *Workbench* for the 42 Tinkering recipes or *Cargo* for 42 more cards with steps for fittings, refits, books and decorations. Select the same filter again to clear it. Clear the search and filters to browse all 84 cards with *Next* and *Previous*.
!Workbench refits|Use */glyph refit* in game chat while aiming at an ordinary Workbench or choose *Refit at Workbench* on the selected Cargo card. Check the [three hotbar rows](#guide/glyph-refit) first.
Follow your discoveries|On a fresh character, picking up a Terminal records 18 recipes, including the Radio. Pick up a Disk Dock to add all 16 Disk colours. Teal marks show discoveries. Choose *All recipes* to see only the cards you have found. Choose *Found only* to show every card again.
Manage discovery notices|When you find several recipes at once, you get one notice with the count. Only you see it. A single discovery shows its name and icon. Picking up the same item again won’t repeat it. Select *Alerts on* to mute notices. You keep finding recipes quietly. Select *Alerts off* to resume notices. You won’t get old notices. Your discoveries and alert setting stay with your character after spending the materials or restarting the server. Choosing an icon in the notebook leaves your inventory alone.
Start with two Logic Cores|One batch costs *2 Copper Bars* and *1 Cyan Crystal*. A Terminal takes one of the cores, 3 Iron Bars and another Cyan Crystal. That leaves one core for a second machine.
Read ingredient names|The calculator links each ingredient to the item catalog. Look for Copper Ingot for Copper Bar, Iron Ingot for Iron Bar, Cyan Crystal Shards for Cyan Crystal and Plant Fiber for Fibre.
Keep your programs|Each craftable machine has its own recipe. A Gilded Terminal takes a fresh Logic Core, 3 Gold Bars and a Cyan Crystal. You keep your original Terminal, its programs and its serial number.
!Hardware stacks|Glyph sets a stack limit of *64* for matching items of these types. Computers include the Terminal, Gilded Terminal, Runic Terminal, Rover, Quarry Rover, Orchard Rover and Gilded Rover. Other blocks include the Display, Gilded Display, Disk Dock, Press, Signal Relay, Rune Relay and Link Port. Computers with distinct drives or labels stay separate.
Plan a wireless pair|[Compare Radio and Rift Radio](#guide/glyph-wireless) for a full shopping list. A single Rift Radio can talk to an ordinary Radio in another loaded world.
Plan a cable run|Data Cable comes in batches of six. For a run of eight, enter *8* below and search for *Data Cable*. Two batches use 4 Copper Bars and 2 Fibre, with four cables left over.
Make the paper items|The Workbench makes the *Press*, *Paper* and *Ink*. A *Print* is the finished page from the [Press tray](#guide/glyph-press). Open a Print to [combine pages into a Folio or bind a Journal](#guide/glyph-reader).
Craft a Script Stand|Start with a [Print Frame](#guide/glyph-frame), two Iron Bars, one Copper Bar and one Cyan Crystal. If you need to make the frame too, budget *two Copper Bars in total*, plus one Fibre and four Sticks. Use the [Script Stand](#guide/glyph-stand) to share a book or run a Pocket on top of a chest.
Choose another route|[Recolour Disks](#guide/glyph-colours) in a Dock or find [an Archive Disk](#guide/glyph-archive) in treasure. Use Cargo to [refit computers](#guide/glyph-refit), [add Rover bands](#guide/glyph-finishes), [bind and frame books](#guide/glyph-frame) or [make a collectible head](#guide/glyph-collectibles).
!Where do I get a Runic Terminal or Rune Relay?|Ask the server operator about these blocks. The [Runic Terminal](#guide/glyph-runic) supports colour and [tabs](#guide/glyph-tabs). The [Rune Relay](#guide/glyph-relay) stores a command. Watch its front dial in the [workshop previews](#guide/glyph-workshop). Neither block has a Workbench recipe. With a plain server-issued Rune Relay, you can [make the Terminal in Rover Cargo](#guide/glyph-refit) using seven Gold Bars and one Cyan Crystal.`,
    { aliases: [...aliases, 'Glyph_Print', 'operator blocks', 'server-issued blocks', 'glyph recipes', 'recipe notebook', 'Glyph discoveries', 'Found only'] },
  )

  guide(
    'glyph-console',
    'Use the Glyph console and save a program',
    'Type directly on a Terminal, Rover or Pocket Terminal. Complete a command, open Tools and save a program.',
    '.*Terminal|.*Rover',
    `
Open a placed Terminal|Stand within *four blocks* of the [Terminal](#guide/glyph-recipes), even in Creative. Aim at the block and look for *Open terminal*. Press the *Use* key shown in the hint, usually ~F~.
!Automatic power|When you place an ordinary or Gilded Terminal, it boots before you press *F*. Press *F* to open the screen. The operator can change *Auto-start* under *Tools*.
Type at the prompt|On a Terminal, Rover or Pocket Terminal, click beside ~>~ if the field loses focus. Type or paste one line. The game draws your text and cursor locally beside ~>~. The server handles the command, suggestions, history and program output. Interactive programs, masked replies and text on the block’s glass still use the server.
Find the controls|A placed *Terminal*, *Gilded Terminal* or *Runic Terminal* opens one centred screen over your current view. Your position, facing and camera stay unchanged. Terminals, Rovers and Pockets share *Copy*, *Tools* and *Esc*. Terminals and Rovers also have *Prev* and *Next*. Only a placed Terminal has *Hide UI*. On a Rover, choose *Cargo*, then *Terminal* to return.
Type a first command|Type ~help~ at the prompt and press *Enter*. No launcher setting or on-screen keypad is required. For an on-screen *Enter*, choose *Tools* → *Keys*, then choose *Terminal* to return.
Hide or restore the overlay|Choose *Hide UI* to hide the entire overlay, including the toolbar. Keep typing on the block’s glass. *Tab* and *Enter* still work while hidden. At an empty prompt, *Up* recalls the previous command there too. Click the centre of the screen to show the overlay again. If the glass lags behind your typing, check the line in the overlay before retyping anything.
Leave the Terminal|At the prompt, press *Esc* once or click *Esc* at the bottom right to return to the game. The next visit starts with the overlay visible.
Finish a command|Type ~periph~. Look at the bottom left for *Tab* followed by the suggested command. Press *Tab* or click the suggestion to complete ~peripherals~, then press *Enter* to run it.
Find the other controls|On the overlay, choose *Tools* for the command field, *Send*, *Keys*, the paged editor and *Run*. Choose *Terminal* to return. [Copy text from the screen](#guide/glyph-input) or [edit a whole file](#guide/glyph-editor) from the prompt. If you already see the command field and editor, use the instructions below.
!Recall the last command|At an empty prompt, press *Up* or *Shift+Tab* to recall the previous command. Press *Down* to return to a blank line. On a Terminal or Rover you can also click *Prev* or *Next*. On a Pocket, try the [typing shortcuts](#guide/glyph-input) or the on-screen keypad.
Resume an unfinished command|If you leave before pressing *Enter*, reopen the same Terminal to keep editing the active shell line. Only the current shell command returns to the field. It leaves out program input, including masked answers to *read()*.
Share a device|Two people can open the same block. Closing your page leaves the other player’s page open. Stay within four blocks of a placed Terminal while you work. If the page closes, move closer and use the block again.
!What worked in the game|At *1280 × 720*, Hytale 0.8.3 showed one *F Open terminal* hint at *3.85 blocks* and none at *8.5 blocks*. The grid was readable and the toolbar stayed attached. *Esc* returned to play without locking the camera. In a separate single-player check, pressing the physical *F* key opened a placed Terminal. Typing and *Tab* completion both worked.
!Typing on the glass|Face the front of the Terminal. Choosing *Hide UI* lets the server refresh the block for you every world tick. World ticks, network delay and client rendering can still affect when you see a letter.
Try another computer|In the Hytale client, a placed Terminal, a Gilded Rover and a held Gilded Pocket Terminal all opened directly at the prompt. The keyboard on a Pocket in a Script Stand has only been checked on the server.
Moving a Rover|The console follows the same Rover while you stay within eight blocks and have access. *Cargo* and *Power* follow it too. Moving out of reach or losing access closes the page. Get close and use the Rover again once you have access.
Read the screen up close|Stand near the front of a placed Terminal or Display to follow the live text, background and cursor. The Gilded console draws RGB text with 8 bits per colour channel. Read the [palette in Lua](#guide/glyph-panels) to check fractional values.
Open a Pocket Terminal|Hold it and use *secondary action*. Each Pocket has its own computer number, drive and programs. Switching to another slot closes the page. You can close the window, switch hotbar slots or move it to your normal inventory storage. A powered Pocket keeps running while carried. Reopen the same item to return to that session. See [Pocket mail and restart rules](#guide/glyph-pocket) before taking a powered Pocket out of your inventory.
Check the back|On a Gilded Pocket Terminal, look for the [built-in radio](#guide/glyph-devices) on ~back~. The [equipment guide](#guide/glyph-equipment) shows how to replace it with a Chime or Rift Radio.
Find the prompt|On startup, the *GLYPH* banner shows the computer model and ID. In *Tools*, wait for the shell prompt ending in ~>~ and type ~help~ in the command field on the lower left. Choose *Send* or press *Enter* in that field for a quick introduction. Send ~programs~ for the full list of [shell commands](#guide/glyph-shell) and local programs.
Watch the switch|The Terminal, Gilded Terminal and Runic Terminal have a short startup animation. The Runic Terminal also spins its seal. Compare the [workshop previews](#guide/glyph-workshop).
Run Lua from the side editor|Wait for *Ready* beside the computer number in *Tools*, then enter your Lua program in the editor on the right and choose *Run*. Each editor page holds up to *16,384 characters*. Use [editor pages and Transfer](#guide/glyph-input) for longer programs. If the program is waiting at *read()*, type your reply in the command field and choose *Send*. That submits the entire line. To edit an answer already on screen or accept a suggestion, open [Keys](#guide/glyph-input) and use the keypad. To interrupt a running program, choose *Stop*.
Find a typing mistake|When *Run* or the [Lua prompt](#guide/glyph-startup) reports an error, look for a numbered line and the *^* marks underneath it. Start at the marked word. A suggested fix may appear below. Edit the line and try again. If a function gives the wrong result, try [inspecting its inputs](#guide/glyph-lua).
Check a field name|For a table with a field called *items*, the editor can suggest “Did you mean items?” if you type *bins[i].itesm()*. Check the value too. Use *bins[i].items* for stored data and add *()* only to call a function. In a local server test, the editor suggested the spelling without a second lookup.
Too long without yielding|A loop doing only calculations can raise this error after about seven seconds of execution. To keep the program responsive, [split the work into batches](#guide/glyph-parallel) with ~sleep(0)~ between them. For a program that reacts to changes, use *os.pullEvent* to wait for the next event. Send ~help time~ at the prompt. If the loop ignores the warning, the computer may stop and need a *Reboot*.
Restart Lua|If Lua stops, you may see “Lua runtime unavailable. Reboot to retry.” Choose *Reboot* on the affected computer. This closes its tabs and runs any [enabled startup files](#guide/glyph-startup). If the message returns, tell the server host.
Check a command name|At the shell prompt, sending ~peripherlas~ can produce “Did you mean peripherals?”. Send ~peripherals~ to list connected devices. Use [Keys](#guide/glyph-input) and *Tab* to complete a name as you type.
Test the prompt|Put a Radio on the left and a Gilded Display on the right as you face a Gilded Terminal. Click the lower field, type ~peripherals~ and press *Enter*. Look for *left modem* and *right monitor*. The field cleared in the 0.8.3 client. Use *X* to close the page.
Check the screen size|Terminals default to *51 columns × 19 rows*, Rovers to *39 × 13* and Pocket Terminals to *26 × 20*. Use *term.getSize()* to get the full width and height, even when you pan. The [operator settings](#guide/glyph-operators) can change each dimension.
Pan a larger screen|Only a [wider or taller screen](#guide/glyph-operators) adds controls at the bottom of the console. Check the range of visible columns and rows. Choose *Left*, *Right*, *Up* or *Down* to move one page at a time. Each viewer pans independently.
Find the cursor again|*Auto* follows the blinking cursor until you pan. Choose *Follow* to return to it. In a local server test, one viewer reached the last cell while the other stayed on the first page.
Share the screen|Both viewers see the same output. Each has a separate choice of Keys or Editor and their own unsaved text. A visitor with claim access can type and use *Send* while the original program continues. The player who booted the computer controls the side editor and *Run*. Agree before rebooting, since that ends the session.
Use another prompt|On a [Gilded computer](#guide/glyph-tabs) or a server-issued Runic Terminal, choose *New tab* to open a shell while the first tab keeps running. Choose *Next tab* to cycle through tabs. Typing, *Run* and *Stop* go to the focused tab. If the tab buttons are missing, check *set bios.use_multishell* at the shell.
Control a running program|Open *Tools* and choose *Keys* for the on-screen keypad. The [controls guide](#guide/glyph-input) covers clicks, dragging, scrolling and sending editor text with *Transfer*. To edit with *F2* and run with *F5*, try [the on-screen editor](#guide/glyph-editor).
Save and reopen a file|Enter a filename such as ~mill.lua~ above the editor and choose *Save*. To bring that program back into the editor, enter the same filename and choose *Load*. Save your current edits before loading another file. If the path is read-only, choose a fresh name in a writable folder. The [Path field](#guide/glyph-paths) accepts *32,767 characters*. Each folder or filename keeps up to *255 Latin-1 characters*, including the extension.
Work on a Disk|Keep the Terminal powered on. For a [Disk mounted as disk](#guide/glyph-disks), use ~disk/check.lua~ in the filename field with *Save* or *Load*. If the mount is ~disk2~, start the path with ~disk2/~ instead.
Write to a screen|Try *hello.lua* first. It printed “visitor ok” in the server test. The second example wrote *Workshop* in yellow on an attached Gilded Display. For a larger screen, try the [Display wall planner](#guide/glyph-display).
Choose a boot program|Keep a separate copy of your program while you work on it. For a local boot, save it as ~startup.lua~ at the top of the drive. Check for a file named *startup* and any bootable Disk first. Both take priority. Saving the file does not restart the computer. Choose *Reboot* to run the new version. See the [Disk label check](#guide/glyph-disks) to try a program before using it at startup. Use the [startup guide](#guide/glyph-startup) to run several files in order.
Restart or switch off|Save your work first. At the [shell prompt](#guide/glyph-shell), ~reboot~ and ~shutdown~ show *Goodbye* and wait one second. The *Reboot* and *Power* buttons act immediately, as do *os.reboot()* and *os.shutdown()* in Lua. Use *Power* again to turn the computer back on. In the local server test, ~reboot~ ran the Terminal’s startup program again. After ~shutdown~, a Gilded Rover stayed off.
!Where did my command go?|Check whether a running program is asking for input. At a *read()* prompt, even the word ~help~ goes to the program. Wait for the shell prompt before sending a command. See [Lua input and file tools](#guide/glyph-lua) for submitted key events.`,
    { aliases: ['Run and Send', 'focused Terminal', 'Terminal overlay', 'Open terminal', 'direct typing', 'command line', 'typing focus', 'typing delay', 'delayed letters', 'Terminal freezes', 'Creative reach', 'unfinished command', 'reopen a command', 'resume typing', 'Hide UI', 'show UI', 'restore the overlay', 'Tools panel', 'Glyph Run', 'Glyph Send', 'Glyph Save', 'Glyph Load', 'startup.lua', 'read()', 'read() reply', 'boot program',
      'pan a larger screen', 'Follow the cursor', 'terminal dimensions', 'term.getSize()',
      'Pocket controls', 'editor limit', 'hello.lua', 'visitor ok', 'colour display', 'screen.write',
      'Goodbye', 'Power button', 'os.reboot()', 'os.shutdown()', 'Lua runtime unavailable', 'Lua runtime unavailable. Reboot to retry.',
      'Lua errors', 'Lua typo', 'syntax error', 'prnit', 'peripherlas', 'Did you mean print', 'Lua troubleshooting', 'bins[i].itesm()', 'Did you mean items', 'field name suggestion'] },
  )

  guide(
    'glyph-pocket',
    'Receive radio mail on a carried Pocket Terminal',
    'Leave a Gilded Pocket Terminal listening in your inventory. Send a message from your workshop, then reopen the same computer to read it.',
    '.*Pocket_Terminal|Radio',
    `
Keep a computer running|Hold either Pocket model and use *secondary action* to open it. You can dismiss the screen, choose another hotbar slot or move the powered Pocket into normal storage in your inventory. It keeps running even if you open a second Pocket. Stay in the same world and keep the item with you.
Find your files|Every Pocket has its own drive. At the prompt on each computer, run ~id~ to compare computer numbers, then ~cd /~ and ~ls~ to see the files at the top of that drive. If a program only appears on the placed Terminal, copy it to the Pocket to run it there.
Choose what to send|To copy a program, put the powered-off Pocket itself in a [Disk Dock](#guide/glyph-docked). For a message, keep both computers running and follow the Radio steps below. Radios don’t share drives. The receiving program decides what to save.
Type on a Pocket|Click beside ~>~ to refocus. Press *Tab* or click the suggestion at the bottom left. Use *Up* and *Down* for history. A Pocket has *Copy*, *Tools* and *Esc*. For on-screen arrows, choose *Tools* → *Keys*. The game check used a held *Gilded Pocket Terminal*. The mounted Pocket keyboard has only been checked on the server.
Watch the held screen|Keep the Pocket selected and close its console. The readout updates as you walk. Its default size is *26 × 20*. Gilded Pockets show colour. Switching slots hides it while the program continues. Select the Pocket again for the latest output. Open the console to type.
Read the indicator|Teal means powered. Amber means a receive channel is open, including one opened by rednet. The lamp pulses with a blinking cursor. Nearby players see the indicators. Only the holder sees the readout. Powering down hides it. The 0.8.3 client showed a live colour screen and amber lamp.
Change the back without a fresh boot|For a nearby powered Pocket use the [live refit steps](#guide/glyph-refit). Keep the same holder close to the Rover during the swap.
Set it on a chest|With a [Script Stand](#guide/glyph-stand), a Pocket can use the chest underneath and keep its back attachment. Save first. Remounting a powered Pocket restarts its boot program.
Change the casing|Save your work first. To [mix a Pocket colour](#guide/glyph-finishes), refit the packed Pocket in Rover Cargo with pigments. Use a separate refit for attachments.
Prepare the receiver|Start with a spare *Gilded Pocket Terminal*. Its built-in radio is on ~back~. [Remove any attachment](#guide/glyph-equipment) so the built-in radio is available. On a standard Pocket with an empty back, carry a Radio and send ~equip Glyph_Radio~ instead. At the [shell](#guide/glyph-shell), send ~peripherals~ and look for a *modem* on *back*. Use a drive with *startup*, *startup.lua* and *mail* free.
Save and start listening|On the Pocket, open *Tools* and paste the first example into the [editor](#guide/glyph-console). Enter ~startup.lua~ as the filename and choose *Save*. Saving does not restart the Pocket. With [local startup](#guide/glyph-startup) enabled, choose *Reboot* and wait for “Listening on 1761”.
Put it away|Close the window and move the listening Pocket from your hotbar to your inventory storage. Keep it within [radio range](#guide/glyph-radio) of the workshop. For a first test, stay close to the sender. You can open another Pocket while the first one waits.
Send from the workshop|Fit a Radio on top of a separate placed Terminal. Use just one modem. Send ~peripherals~ to check for a *modem* on *top*. Once the Pocket is listening, open *Tools* on the Terminal, paste the second example into the editor and choose *Run*. It sends “north gate” on channel *1761* with *13* as the reply channel. The receiver saves the text without sending a reply.
Read the file|Return the first Pocket to your hand and open it again. Look for “mail saved” in the same session. At the shell, send ~cat mail~ to read *north gate*. The sample listens for one matching message and leaves any existing mail file alone.
Prepare a return test|On the spare Pocket, check that ~listen.lua~ is free. Send *cp startup.lua listen.lua* to keep the receiver. Check the copy with ~cat listen.lua~. Save the third example as ~startup.lua~. This avoids running the receiver again with an existing mail file.
Return a powered Pocket|A powered Pocket keeps running for about five seconds (100 logical ticks) outside your inventory. Return the same Pocket to the same player in the same world during that window to keep the session. After the timeout it stops. Your saved files remain on the drive.
Try a fresh boot|Move the powered Pocket to a chest for longer than five seconds, then return it to your own hotbar or carried storage. It boots without opening the screen. With local startup enabled, *startup.lua* runs from the beginning. Open it to check for “Pocket woke”.
Keep it off|Send ~shutdown~ and wait for the one-second *Goodbye* message to finish before removing the Pocket. When the same player takes it back, the Pocket stays off. A Pocket edited in a Disk Dock also waits for you to open it. A different holder must open it explicitly with *secondary action*.
!Check the message|The restarted Pocket should still have its saved message. Send ~cat mail~ and look for *north gate*.`,
    { aliases: ['Pocket programs', 'Pocket radio', 'Pocket mail', 'Pocket transfer grace period', '100 logical ticks', 'carried Pocket', 'background Pocket', 'Pocket storage', 'Pocket files', 'connect Pocket to Terminal',
      'Pocket startup', 'Pocket inventory', 'north gate', '1761', 'cat mail', 'mail saved', 'Pocket woke', 'Pocket restart', 'Pocket shutdown'] },
  )

  guide(
    'glyph-input',
    'Use Keys, drag on the screen and transfer a file',
    'Use keys and mouse controls in the game, page through a long file and transfer several files together.',
    '.*Terminal|.*Rover|Disk_Dock|Disk',
    `
!Find the typing field|Open a [Terminal](#guide/glyph-console), Rover or Pocket Terminal and type at ~>~. Click beside the prompt to refocus. If you chose *Hide UI* on a placed Terminal, click the centre of the screen to restore the overlay first.
What other players see|With *Hide UI*, adding or deleting plain text at the end of a command can show you the edit on the first world tick if it fits on the row. Only you see this early update. Other viewers see the normal Terminal output. The shell still controls the command line, and programs handle their own input. Masked *read()* replies stay masked.
Complete a filename|After saving ~probe.lua~, type ~cat pro~ in the same folder. Look at the bottom left for *Tab* followed by *cat probe.lua*. Press *Tab* or click the suggestion. Check the line before submitting with *Enter*.
Browse suggestions and history|At an empty prompt, press *Up* to recall the last command and *Down* to return to the blank line. *Shift+Tab* also recalls the previous command. Terminals and Rovers have *Prev* and *Next* buttons that cycle through suggestions or history. Pockets use the keyboard for history.
Type a shortcut at the shell|${glyphTypedShortcuts}
Recall a command without running it|After reading ~probe.lua~, type ~!!~ at the empty prompt to bring back ~cat probe.lua~. Type ~!+~ to return to the empty line. If suggestions are showing, the pairs cycle through them like the *Prev* and *Next* buttons on Terminals and Rovers.
Correct part of a command|If you have *hello.txt* in this folder, type ~cat hello.tt~ without pressing *Enter*. Press *Left* once, type ~x~, then press *Right*. Check that the line reads ~cat hello.txt~ and press *Enter* to read the file. You can also replace a selection without changing the rest of the line. To replace the whole command, press *Ctrl+A* at the prompt and type or paste one line. Check it before pressing *Enter*.
Try reopening the field|At the shell prompt, type ~cat hello.txtx~. Press *Esc* before *Enter*, then reopen the same Terminal. Delete the extra *x* and check for ~cat hello.txt~. Server tests with an owner and a guest confirmed the edit. This restores only the active shell line. It skips input to running programs, including masked *read()* replies.
Find the keypad|Choose *Tools*, then *Keys* for the on-screen keypad. Click *Left* or *Right* to edit a recalled line, *Tab* to complete it or *Enter* to submit. Choose *Terminal* to return to direct typing. The single-line paste limit below applies to the *Keys* field.
Copy screen text|Choose *Copy* for a selectable snapshot called *Screen text*. Select your lines and try *Ctrl+C*. Choose *Back* to return. Copying this snapshot with *Ctrl+C* still needs a client check.
!Which keys worked|In a Hytale 0.8.3 single-player check, *Tab* completed a filename and *Enter* ran the command. With the typing field focused, *Up* recalled the command and *Down* cleared it. *Left* and *Right* let the player correct a filename. *Up* also worked with the overlay hidden. Clicking the centre restored the controls. If a key doesn’t respond, try *Tools* → *Keys*.
Use a modifier|The current client reports *Ctrl*, *Shift* and *Alt* as individual presses. Glyph releases each immediately. A single *Ctrl* can open a menu. For a held combination, open *Tools* → *Keys* and choose *Hold keys*.
Choose the input field|At the [shell prompt](#guide/glyph-shell), use *Enter* to send a line. Under *Tools*, use *Command or line* and *Send* for a whole line, or choose *Type live* for individual keystrokes in the [focused tab](#guide/glyph-tabs). Choose *Keys* for special keys.
Try a keystroke|Type ~a~ in the Keys field. The program receives ~key~, ~char~ and ~key_up~. Paste several characters at once to send a ~paste~ event. Use the keypad for the arrows, *Enter*, *Esc*, *Tab*, editing keys, *Ctrl*, *Shift*, *Alt* and *F1* through *F12*. Use *Send* for a complete reply to [read()](#guide/glyph-lua). Try [editing a file inside the Terminal](#guide/glyph-editor) with the same keypad.
Finish a Rover dance|During [a Rover dance](#guide/glyph-rovers), choose *Keys* → *Down* to finish or *Stop* to interrupt. The console follows within eight blocks while you have access. Check the Rover’s position and facing. A keypress during a jump can leave it one block up.
Hold a combination|Choose *Hold keys*, press *Shift* and type ~b~ for *B*. The last regular key repeats after about half a second. Repeated ~key~ events have *true* as their third value. *Release* lifts keys in reverse order. *Cancel* exits before any are held. Closing the page releases all keys. Try *Ctrl + Alt + Left* in a listening program.
!Save before shortcuts|In Hold keys, hold *Ctrl* with *T*, *R* or *S* for half a second to request Stop, Reboot or Shutdown respectively. Programs using *os.pullEventRaw* can handle the stop. Leave *Hold keys* off when editing. Click *Save* in the full text editor.
Paste one line|The Keys field takes the first line, up to *512 terminal bytes*. Use the editor and Transfer for longer or multiline files. The earlier client check showed key 65 with repeat false, char a and key_up 65 for one press. Hearts, arrows, accents and block symbols work with the Terminal API. Unsupported characters can appear as question marks.
At the shell prompt|Press *Tab* or click the suggestion at the bottom left. In *Keys*, click *Tab* on the keypad. The [Lua prompt guide](#guide/glyph-startup) covers completing names and recalling earlier commands.
Complete a reply|While *read()* waits, open *Keys*. A program can offer suggestions immediately from its default text. At the end of the answer, cycle with *Up* and *Down*, accept with *Tab* or *Right*, then press *Enter* to submit. With no suggestions, *Up* and *Down* recall earlier lines if the program supplies a history.
Edit in the middle|Click or right-click a character on the answer row to insert text before it. For a finer adjustment, choose *Drag*, use the left button to move the insertion point, then choose *Release*. A right drag leaves it in place. A long answer scrolls horizontally. Labels outside the answer stay put.
Try the last two examples|Use the keypad in the focused tab. With two tabs open, count row 1 immediately below the titles. Both examples ran on a Gilded Terminal on the local Hytale server. It checked masked suggestions, history and dragging inside an [eight-cell window](#guide/glyph-windows) with simulated input from keys, paste and mouse events. The same controls worked with the tab bar visible. Send ~help keys~ at the shell for a reminder.
Click a character|The top left of the full Terminal grid is column 1, row 1. If you see a tab bar, start counting rows below it. Click a cell for button 1 or right-click for button 2. A tap sends ~mouse_click~ followed by ~mouse_up~. Each includes the button number, column and row.
Click after panning|Read the column and row ranges at the bottom of a [larger console](#guide/glyph-console). The program receives coordinates across the full screen. On a *53 × 41* Pocket, the bottom-right page has just one cell. In the server test, a simulated tap sent column *53*, row *41*. Clicks in the blank padding do nothing.
Drag and scroll|Choose *Drag*, then click or right-click the start cell. Move across cells for ~mouse_drag~ events. Choose *Release* to send ~mouse_up~. Choose *Middle* for button 3 on the next click. *Scroll +* sends ~mouse_scroll~ with −1 and *Scroll -* sends 1 at the last pointer position. The client test used Middle at column 33, row 9, then Scroll + there.
Draw with either button|In [Gilded paint](#guide/glyph-paint), the left and right buttons have separate brushes. On a [Gilded Display](#guide/glyph-display), a tap in a program started with ~monitor~ sends a left click and release.
Work across pages|One editor page holds *16,384 characters*. Choose *Add page* to continue. Insert your own line break if the next page should start a new line. *Back* appears after page one. *Next* and *Back* keep changes within the session. *Save* and *Run* use the full program. *Load* returns to page one. Save before leaving.
Send the editor contents|Choose *Editor* and set a filename. *Transfer* sends the current text and the last part of the filename in a ~file_transfer~ event. For example, *jobs/sample.lua* arrives as *sample.lua*. A running program can read it with *batch.getFiles()* and decide whether to save it. For longer names use [Save and Load](#guide/glyph-paths).
!Transfer unread|If the editor shows “Transfer unread. Run import and try again”, check the destination with ~ls~ first. A program has five seconds by default to call *batch.getFiles()* before this reminder appears. Reading the batch cancels the reminder even if the program never saves a file. If the file is missing, return to the shell, check the folder and staged filenames, send ~import~ and choose *Transfer* again.
Stage several files|Enter a path and source. Choose *Add file* to keep a snapshot, then enter another file. Transfer sends the saved snapshots and the current editor together. Adding the same name again updates its snapshot. *Clear* empties the staged list and keeps the current editor text. See ~help import~.
Check the batch|Transfer up to *32 files*, each final filename at most *128 characters*. Keep the combined Latin-1 text strictly below *512 KiB* by default. The server accepted 524,287 bytes. A rejected extra file left earlier choices intact. Operators can adjust *infinite.glyph.uploadMaxSize*. For a full batch, stage 31 files with *Add file*, leave the last one in the editor and choose *Transfer*.
Save an incoming file|Open the destination folder at the shell and check ~ls~. Use a free name. Send ~import~ and then choose *Transfer*. To leave while waiting, open *Keys* and press *Q*. If you have already sent a batch and see *Overwrite?*, answer *no* to decline it. To write the file to a [mounted Disk](#guide/glyph-disks), send ~cd /disk~ first if that’s its mount name. Use ~cd /~ to return. Existing names trigger a confirmation. All files stay inside Glyph.
Check a Rover file|After importing *dig.lua*, send ~cat dig.lua~ to read it. If it calls ~tunnel~, check ~help tunnel~ and [compare the stopping points](#guide/glyph-tunnel). For a wide job that needs to unload at home or leave floor gaps open, change ~tunnel 3~ to ~tunnel 3 return~ before running it.
Check imported excavations|Look for one-number jobs such as ~excavate 2~. They now dig the surface. To preserve it, change that command to ~excavate 2 below~ before you run the file. For [one layer below](#guide/glyph-excavate), use ~excavate 2 1~.
!Read the replacement prompt|A short list goes straight to *Overwrite?* even at the bottom of the screen. For a long list, press a key at *Press a key to continue* until you see *Overwrite?*. Send ~no~ to cancel the whole selection. Send ~yes~ to replace the listed files. *Enter on an empty answer accepts replacement*. Check all names before confirming.
Transfer at an idle prompt|When the shell is waiting for input, check the current folder and choose a free filename. Choose *Transfer* directly to save a new file there. In the Hytale test, the shell kept the command you were typing and the cursor position, even in the middle of a line.
Try a transfer while typing|On a spare Terminal, check that *direct.lua* is free in the current folder. Put *direct.lua* in the filename field and ~return 84~ in the editor. In *Keys*, type ~hello Aa~ and press *Left* once. Switch to *Editor*, choose *Transfer*, then return to *Keys*. Type ~d~ and press *Enter*. Look for “Hello, Ada!” and send ~cat direct.lua~ to check for ~return 84~.
Try the server example|Use a fresh Terminal with one tab. Send ~cd /~ and check that *sample.lua* is unused. Run the first example below. While it waits, put ~sample.lua~ in the filename field and replace the editor text with exactly ~return 72~. Leave it unsaved.
Repeat the input sequence|Choose *Keys*, type ~a~ and press the keypad’s *Up* arrow. If tab titles are visible, count row 1 immediately below them. Choose *Drag*, right-click column 4 of row 2, then move to column 5 of row 2. Choose *Release*, then *Scroll +*. Switch back with *Editor*.
Transfer twice|Choose *Transfer* once for the program to inspect the file. Wait for “controls ok” and the import prompt, then choose *Transfer* again to save it. Look for “transfer ok”. Send ~cat sample.lua~ to check the saved text. If a step goes wrong, choose *Stop* and check the folder before starting again.
Check a pair without saving|Run the second example with an empty staging list. Enter *north.lua* with ~return 72~ and choose *Add file*. Replace the name and text with *south.lua* and ~return 137~. Choose *Transfer*. With no line breaks at the end, expect *north.lua 9* and *south.lua 10*. Neither file is saved.
What the server checked|A simulated player ran both input examples on a Hytale server. The first saved *sample.lua*. The second read both files without saving them. A simulated transfer sent 32 files in one batch. Across repeated transfers the Terminal kept all filenames and contents intact. The client checks above covered separate gestures.`,
    { aliases: ['Glyph controls', 'typing shortcuts', 'double semicolon', 'previous command', 'next command', 'edit a selection', 'Tab not working', 'arrow keys', 'special keys', 'command history', 'Up and Down', 'edit a command', 'Shift+Tab', 'Shift Tab', 'Prev and Next', 'Prev button', 'Next button', 'click a suggestion', 'modifier keys', 'Complete button', 'highlighted suffix', 'Copy screen', 'Screen text', 'Type field', 'cancel import', 'import Q', 'No files to transfer', 'keyboard', 'Keys', 'keypad', 'live typing', 'mouse events', 'mouse_click', 'mouse_drag', 'mouse_up',
      'mouse_scroll', 'drag and release', 'scroll up', 'file_transfer', 'file transfer', 'Transfer', 'Glyph Transfer', 'batch.getFiles', 'sample.lua', 'import file',
      'Hold keys', 'Middle click', 'Ctrl Alt Left', 'Add page', 'Add file', 'multiple files', 'uploadMaxSize', 'Transfer unread', 'unread transfer', 'Transfer reminder',
      'idle prompt', 'transfer at prompt', 'direct transfer', 'direct.lua', 'help keys', 'read suggestions', 'masked input', 'read history', 'edit a reply', 'insertion point'] },
  )

  guide(
    'glyph-editor',
    'Edit, run and print Lua on a Terminal or Display',
    'Try the on-screen editor with a two-line program. Save it, run it to see 42, then print the source or edit a second file by touch.',
    '.*Terminal|.*Rover|.*Display|Press|Ink|Paper|Print',
    `
!Edit a whole file|Use the shell prompt on a computer that you booted. Submit ~ls~ at the shell prompt. Choose *Tools* → *Keys* for an on-screen *Enter*. Pick an unused name for this exercise. Keep important files backed up.
Save a first program|Enter ~cat > probe.lua~. The full text editor opens blank. Type both lines from the example below or paste the whole file with *Ctrl+V*. Check the filename, then click *Save*. Saving replaces an existing file with the same name. Run ~probe~ at the prompt and look for *42*. Use ~cat probe.lua~ to read it.
Add to a file|Type ~cat >> probe.lua~. The blank field is for new text only. Start with a line break and type ~-- suffix~. Choose *Save*, then ~cat probe.lua~. Glyph appends exactly what you entered without adding a newline.
Keep or discard changes|Use ~edit probe.lua~ to open the whole file. Click *Save* to keep the changes. To throw them away, choose *Back*, then *Discard* in the same spot. *Esc* discards unsaved changes immediately. Reopening a shell command won’t recover editor changes. The full editor accepts up to *512 KiB* of Latin-1 text. Use ~edit --page probe.lua~ for the *Tools* editor with *16,384 characters* per page.
Use the Lua editor|Send ~edit --classic probe.lua~ for the Lua editor. In the client check on a held Gilded Pocket, tapping *Ctrl* opened the menu with *Save* highlighted. *Right* moved the selection. Choose *Tools* → *Keys* for on-screen shortcuts. Click *F2* to save and *F5* to run.
!Use the Save button|In Hytale 0.8.3, *Ctrl+S* didn’t save the file. Click *Save*. In the full text editor, the client test selected all four lines of *trial.lua* with *Ctrl+A*, cut them with *Ctrl+X* and pasted them back with *Ctrl+V*. The file saved and ran. A separate simulated player pasted about 24 KB, ran the saved program, appended a comment and discarded a separate change.
Choose your editor|At the [shell prompt](#guide/glyph-shell), ~edit hello.lua~ opens the full text editor. Save your changes before switching files. Use ~edit --page hello.lua~ for the editor beside the console under *Tools*.
Use the on-screen editor|Send ~ls~ to check that *check.lua* and *label.lua* are free. Send ~edit --screen check.lua~ to work on the Terminal screen. The keyboard tips below apply to this editor and to ~monitor right edit label.lua~ on a Display.
Enter two lines in the Lua editor|For the regular controls, choose *Tools* → [Keys](#guide/glyph-input). Use the on-screen keypad for the shortcuts below. Type or paste one line at a time. Press *Enter* before the second line. The Keys field only takes the first line of a paste. Use the arrow keys or click inside the text to move the cursor.
Undo and redo|Press *Ctrl* to open the menu. Choose *Save*, *Run*, *Undo*, *Redo*, *Print* or *Exit* with a click, or use the left and right arrows and press *Enter*. Undo a paste, then open the menu again and choose Redo to restore both lines.
Save and run|Use *F2* to save. Press *F5* to run the current text. The two lines in *check.lua* printed *42* on the local server. Press a key to return to the editor. Save changes you want to keep before leaving.
Trace a syntax error|For an unfinished block or bracket, follow the *^* marks from where it opened to where Lua expected it to close. Check for the closing ~)~ after ~7~ on line 2. An ~if~ block needs ~end~. Separate table entries with commas. Use ~a = 6~ to assign a value, ~a == 6~ to test equality and *a ~= 6* to test inequality.
Print the source|Connect a [Press](#guide/glyph-press) with Ink in slot 1, blank Paper in slot 2 and room in slots 8 to 13. Keep existing Prints out of the input row. Open the menu with *Ctrl*, then press *P* or choose *Print*. Collect the Print and read the program lines on it.
Exit safely|Outside the menu, press *Esc* to leave. If edits are unsaved, the first press gives a warning. Choose *F2* to keep them, or press *Esc* again to discard them. At the prompt, ~cat check.lua~ reads your saved text.
Try the Display|Connect a [Gilded Display](#guide/glyph-display) on the right. Send *monitor right edit label.lua*. In Keys, type ~pr~ at the end of a line and press *Tab* to accept the suggestion ~print(~. Add ~'oak')~ and tap *Save* on the Display’s bottom row. Exit and send ~cat label.lua~ to check for *print('oak')* on the computer.
Choose a suggestion|With *edit.autocomplete* on, type ~pri~ on a blank line in a spare file. The first suggestion completes ~print(~. Press *Down* then *Tab* to insert ~printError(~. Use *Up* and *Down* to cycle through suggestions at the end of a line. Press *Right* or *Tab* to accept the selected one.
Keep indentation|With no suggestion, *Tab* inserts four spaces. *Enter* carries the current line’s leading spaces and tabs onto the next line. In leading whitespace, *Backspace* removes four spaces if they sit immediately before the cursor. A keypad Enter event sent by a program works like *Enter*.
Write a menu in Lua|If you use *cc.internal.menu*, pass each event to *handle_event* for the selected entry or *handle_index* for its position, counting from 1. For example, choosing Save from a list of strings returns *Save* with the first function. Older Glyph scripts that expect a number should use *handle_index*. Pressing *Ctrl* or *Escape* returns *false*. An arrow changes the highlight without making a choice.
Scroll and paste|Scrolling moves the view and keeps the insertion point in place. Type to return there or click a different line to edit it. Pasting with the *Ctrl* menu open closes the menu and inserts the text at the cursor.
Name a new file|With the default settings, *edit main* and *edit --screen main* open *main.lua* for a new file. Try *set edit.default_extension txt*, then *edit notes* to open *notes.txt*. Existing files and paths with a dot anywhere keep their names. Use *set edit.default_extension nil* to clear the override.
Keep a name without a suffix|At the [Lua prompt](#guide/glyph-startup), enter *settings.set("edit.default_extension", "")*, then *settings.save()* on the next line. Leave with ~exit()~. Now *edit plain* uses the exact name *plain*. The [picture editor](#guide/glyph-paint) has a separate setting.
!What the server checked|The local Hytale server confirmed syntax error positions and suggested fixes. Tests sent simulated input to *edit --screen* on a Terminal, Gilded Terminal, Gilded Rover and Gilded Pocket Terminal on a [Script Stand](#guide/glyph-stand). On a Gilded Terminal, a simulated player used *Down*, *Right* and *F2* to choose a suggestion and save it. Other physical shortcuts, wheel input and the layout on each device still need a client check.`,
    { aliases: ['screen editor', 'Ctrl+S', 'Ctrl+A', 'Ctrl+X', 'Ctrl+V', 'multiline paste', 'multiline editor', 'full text editor', 'edit --classic', ...glyphFocusedShell.rows.map(([command]) => command), 'terminal editor', 'cc.internal.menu', 'handle_event', 'handle_index', 'edit --screen', 'edit on a Display', 'edit.autocomplete',
      'missing end', 'closing bracket', 'table separator', 'assignment vs equality', 'Lua syntax',
      'edit.default_extension', 'file extension', 'extensionless file',
      'editor suggestions', 'printError(', 'editor indentation', 'editor scrolling', 'keypad Enter', 'F2 Save', 'F5 Run', 'print source', 'editor shortcuts', 'undo redo', ...glyphEditShell.rows.map(([command]) => command)] },
  )

  guide(
    'glyph-tabs',
    'Run programs in Gilded and Runic tabs',
    'Leave a GPS host running while you use another shell. A simulated visitor on the local Hytale server switched between two shells and confirmed that each kept its own output.',
    'Gilded_.*|Runic_Terminal',
    `
Open a second shell|Use a *Gilded Terminal*, *Gilded Rover* or *Gilded Pocket Terminal*. Open the [console](#guide/glyph-console) with one shell running. Choose *New tab*. The second shell gets focus. When two or more tabs are open, numbered titles appear along the top. You can have up to *32 tabs*.
Recognise a Runic Terminal|The [server-issued Runic Terminal](#guide/glyph-workshop) also supports colour and tabs. You can follow the tab example with a Gilded computer from the Workbench.
Check both screens|In the second shell, enter ~hello Second~ and choose *Send*. Look for “Hello, Second!” and choose *Next tab*. The first shell still has its own output. Choose *Next tab* again to return to the greeting. A simulated visitor used Next tab. The game client also showed New tab opening the second shell.
Use the title row|Click a title to switch tabs. Clicking the first title restored that shell’s previous output in Hytale 0.8.3. Use *Next tab* to cycle through the open tabs. The first row of a program starts just below the titles. Count from there when drawing in [paint](#guide/glyph-paint) or checking [mouse coordinates](#guide/glyph-input).
Keep colours with a tab|Each tab draws into its own [window](#guide/glyph-windows). A background tab can prepare its colours without changing the active screen. Switching back restores that tab’s palette.
Choose where to type|Only the focused tab gets your typing, *Send*, *Run* and *Stop*. Timers and hardware events still reach background programs that are waiting for them. A [carried Pocket](#guide/glyph-pocket) can keep listening with its screen closed.
Keep other tabs responsive|All tabs on one computer share its processing time, even when a loop runs in the background. If a calculation keeps the other tabs waiting, [split it into batches](#guide/glyph-parallel) and call ~sleep(0)~ between them.
Keep a host running|On a Gilded Terminal with a Radio, send ~bg gps host~. The [GPS host](#guide/glyph-gps) starts in a background tab. Send ~tabs~ at your original prompt to find its number. If it’s 2, send ~tab 2~ to see the host. Choose *Stop* there to end the task. Use *Next tab* if a program is busy and you can’t enter a shell command.
Open a foreground tab|Send ~fg~ to open and focus a new shell. Add a command, as in ~fg gps host~, to run it in a new focused tab. A tab started for one command closes when that command finishes. Use ~tabs~ again after closing one because the numbers can change.
Group tabs inside one window|On a Gilded computer, send ~multishell~. Inside this group, try ~fg~ for a second shell or ~bg~ followed by a program name to run it in the background. Use ~tabs~ and ~tab 2~ to switch inside the group. *New tab* and *Next tab* still control the outer tabs.
Return to a prompt|Send ~exit~ in each inner shell. When the last inner tab closes, you return to the original prompt. For a single extra prompt on any computer, ~shell~ starts another shell inside the current one. Send ~exit~ to go back. At the outer level, save your work before closing the final shell. When the last tab closes, the computer shuts down.
Follow a running program|During a shell command, the tab shows the program’s filename without *.lua*. A shortcut uses the title of its target. If a program starts a second one, the previous title returns when the second finishes. When a script starts with *#!*, the tab keeps the script’s title as its [interpreter](#guide/glyph-completion) runs.
Switch from Lua|*shell.openTab()* opens a shell and returns its number. To start a command in the background, use *shell.openTab("gps host")*. Pass the number to *shell.switchTab(n)* to bring it forward. The examples below use *multishell* to launch a saved program, change its title and follow a reply between tabs. Save the first program as *agent.lua* before starting the second one. In the server test the first tab got *Reply* and *42* back.
Start with one shell|On a Gilded or Runic computer, save your work, send *set bios.use_multishell false* and choose *Reboot*. The tab controls stay hidden. To bring them back, send *set bios.use_multishell true* and reboot again. This setting is on by default.
Share an event|Inside one program, *parallel.waitForAll* lets two functions wait for the same event. In the last example each receives the value 3, so the total is 6. For more, [start three listeners and pause a function](#guide/glyph-parallel).`,
    { aliases: ['Gilded tabs', 'Runic tabs', 'Runic Terminal tabs', 'New tab', 'Next tab', 'multitasking', 'tab switching', 'background programs', 'foreground tab',
      'bios.use_multishell', 'single tab', 'missing tabs', 'nested tabs', 'inner tabs', 'parallel.waitForAll', 'agent.lua', ...glyphTabApi.rows.map(([name]) => name),
      ...glyphTabShell.rows.map(([input]) => input).filter(input => input !== 'shell')] },
  )

  guide(
    'glyph-shell',
    'Look up Glyph shell commands',
    'Copy a command to find files, label a computer, check its devices or move a Rover.',
    '.*Terminal|.*Rover',
    `
Send one command at a time|Type a command from the tables below at the [console](#guide/glyph-console) prompt or choose one to copy it. Paste one line at a time. Press *Tab* or click the suggestion at the bottom left to complete it. At a blank prompt, *Up* or *Shift+Tab* recalls the previous command. *Down* returns to the blank line. Terminals and Rovers also have *Prev* and *Next*. Open *Tools* → *Keys* for an on-screen *Enter*. In the command field, choose *Send*. Start with ~id~ to identify the computer, then ~peripherals~ to see its devices.
Complete or recall a line by typing|${glyphTypedShortcuts}
Leave a command unfinished|Press *Esc* at the shell prompt before submitting the line. Return to the same running Terminal to edit it. The field restores only the active shell line and skips answers to *read()*, including masked input.
Restore the colours|Use ~clear palette~ to put all 16 colours back without erasing your text or moving the cursor. Use ~clear screen~ or ~clear~ to erase the text and move to the top left while keeping your colours. Use ~clear all~ to do both. Your files stay on the drive.
Browse the handbook|Send ~help index~ for all topics or ~help index mod~ to find ~modems~. Send ~help modems~ to read the page. On long pages, *Up* and *Down* move one line. Use *Right* and *Left* to turn pages or jump between headings. Press *Q* to return to the prompt.
Check a spelling suggestion|Send ~peripherlas~ to see “Did you mean peripherals?”. Correct it to ~peripherals~. For a Lua error such as *bins[i].itesm()*, see [how to check a field name](#guide/glyph-console) before using the suggestion.
Calculate in Lua|Send ~lua print(6*7)~ for a single calculation. Send ~lua~ on its own to enter the [Lua prompt](#guide/glyph-startup), which remembers values across lines.
!Write from the prompt|On the Terminal overlay, ~edit probe.lua~ opens the [full text editor](#guide/glyph-editor). Use ~cat > probe.lua~ to start blank or ~cat >> probe.lua~ to append. Check the filename, then click *Save*. Plain ~cat probe.lua~ still displays the file.
Edit on the Terminal|Use ~edit --screen check.lua~ for the on-screen editor. Press *F2* to save, *F5* to run and *Ctrl* for the menu. Use ~edit --page hello.lua~ for the editor beside the console.
Read the device list|Check the [peripheral types](#guide/glyph-devices) to match each name to a block. A *drive* is a [Disk Dock](#guide/glyph-disks) and a *printer* is a [Press](#guide/glyph-press).
Check a block|On a [Runic Terminal](#guide/glyph-runic), send ~commands~ to see available names. Try ~exec getpos~ to read the Terminal’s coordinates before placing a [Rune Relay](#guide/glyph-relay).
Send a message|For a direct link in range, put one Radio on each computer. To carry rednet messages farther, send ~repeat~ on the middle Terminal of a [three-station radio line](#guide/glyph-repeat). Choose *Stop* to end the relay. For [another world](#guide/glyph-radio), fit one Rift Radio at either end.
Chat with another player|Start a [chat room](#guide/glyph-chat) with ~chat host orchard~. On another computer with a radio or cable connection, send ~chat join orchard Ada~. Use ~/logout~ to return to the prompt.
Try local audio|Use [speaker commands](#guide/glyph-speaker) to choose a file and play it through a Chime. The [Disk Dock guide](#guide/glyph-dj) covers the new ~dj~ commands. Playback is experimental in the game client.
Find your coordinates|With a Radio attached, send ~gps local~ for the computer’s position. The [GPS planner](#guide/glyph-gps) shows how to place four stationary hosts and use ~gps locate 3~ to measure the Radio’s position in the same world.
Start a background program|On a stationary [Gilded Terminal](#guide/glyph-tabs), send ~bg gps host~ to keep using the prompt while a Radio answers requests. Use ~tabs~ to find the host and ~tab 2~ to focus it if it’s the second tab.
Try a Gilded screen|On a Gilded computer, send ~paint crest.nfp~ to [draw and save a picture](#guide/glyph-paint). To run a program on a [Display](#guide/glyph-display), put its side between ~monitor~ and the program name.
Play a game|Send ~worm~ for Lantern Garden or ~adventure~ for Dawn Relay. Check the [games guide](#guide/glyph-games) for the Pocket and Gilded games and their controls.
Work with your own files|The examples below show separate commands. Replace the sample names with your own. Use ~ls~ to check the current folder first. Choose a new destination name when copying or moving files.
Work with several files|Try [the two-Dock exercise](#guide/glyph-files) to copy files with a wildcard, move two names together and check the label on a Disk. Use ~type~ to check whether a path is a file or directory. Use ~cat~ to read a file.
Make several folders|The [folder exercise](#guide/glyph-files) uses one ~mkdir~ command for three paths. The local Hytale server confirmed the file commands, grouped listings and shortcut names.
Send a pulse|The [Signals exercise](#guide/glyph-pulse) shows how to probe a side, set a level and pulse one colour while another stays on.
Import editor text|Check the current folder and choose a free filename. At an idle prompt, choose *Transfer* directly. You can also send ~import~ first to wait for a file. The [controls guide](#guide/glyph-input) shows how to keep a partly typed command.
Inspect downloads first|[Web transfers](#guide/glyph-transfers) require a service approved by the server. Save a fresh copy and read it before running it. *put* sends the whole file. Both *run* forms execute remote code immediately.
Check the built-in shortcuts|The [ROM and help guide](#guide/glyph-rom) shows how to look up commands. Try ~help motd~ for custom workshop messages. The default shortcuts ~ls~, ~cp~, ~mv~ and ~rm~ stand for ~list~, ~copy~, ~move~ and ~delete~ respectively. See [more shortcuts and Tab suggestions](#guide/glyph-completion) for the new shell options.
Check your settings|The shell options below are in server testing. Send ~help set~ and check a setting by name before changing it. For example, *set list.show_hidden* shows the current value. Use *set list.show_hidden true* to list dot files, or *set motd.enable false* to skip the welcome message at boot. A change saved on [this computer](#guide/glyph-rom) takes priority over [server defaults](#guide/glyph-operators).
Make a shortcut|Use ~alias name command~ to create one and ~alias name~ to remove it. The [Lua library guide](#guide/glyph-lua) shows how to list commands and set shortcuts from a program.
Check the computer type|Send ~programs~ to see what’s available. A Rover adds movement, fuel and crafting commands. Check the ingredients for free with *craft 0 Glyph_Logic_Core*. See [Rover crafting](#guide/glyph-tools) before using *craft all*.
Plan a Rover route|Send ~help go~, ~help turn~ or ~help refuel~ on a [Rover](#guide/glyph-rovers). In Keys, try ~go --o~ or ~refuel --s~ and press *Tab* to complete the option. Check each direction before sending. A later typo leaves earlier moves in place.
!Check saved dance commands|Use ~dance 16~ for the previous sixteen turns in place. With no number, ~dance~ keeps moving until a keypress. Clear a 5 × 5 area with headroom first. Choose *Keys* → *Down* to finish or *Stop* to interrupt. Check height and facing before the next move.
!Check saved tunnel commands|Send ~help tunnel~ on the Rover. The default ~tunnel 3~ finishes two blocks ahead and tries to fill gaps under the centre of each row. Select building blocks and move creatures away. Use ~tunnel 3 return~ in older jobs that need to come home or leave floor gaps open. [Compare all three routes](#guide/glyph-tunnel) before digging.
Fit an attachment|The [equipment guide](#guide/glyph-equipment) explains ~equip~ and ~unequip~. Leave a slot free for the old part. On a Rover, ~unequip right~ selects the first empty Cargo slot. Use ~unequip right 10~ to start at slot 10 or ~unequip right selected~ to keep your current selection. A Pocket Terminal looks in your inventory for the item ID you give it.
!Check saved excavation commands|Send ~help excavate~ before running an older job. Plain ~excavate 2~ now clears the surface. Change it to ~excavate 2 below~ to keep the surface intact or ~excavate 2 1~ for one layer below. Fit a Pickaxe, remove valuables from Cargo and put a chest behind the Rover. [Check the digging area and return path](#guide/glyph-excavate).
!Before you restart|Save your edits first. Sending ~reboot~ or ~shutdown~ shows *Goodbye* for one second. The [console buttons](#guide/glyph-console) act immediately. Before sharing a Dock, send *set shell.allow_disk_startup false* to keep startup local. Use only trusted Disks.`,
    { aliases: ['shell', 'Lua shell', 'shell commands', 'mkdir', 'clear palette', 'clear all', 'clear screen', 'reset colours',
      ...[...glyphTabShell.rows, ...glyphChatShell.rows, ...glyphDigShell.rows, ...glyphSpeakerShell.rows, ...glyphDjShell.rows, ...glyphScreenShell.rows, ...glyphStartupShell.rows, ...glyphGameShell.rows, ...glyphRunicShell.rows, ...glyphTransferSyntax.rows]
        .map(([input]) => 'shell ' + input.split(' ')[0]),
      ...[...glyphShell.rows, ...glyphRoverShell.rows, ...glyphEquipmentShell.rows, ...glyphRomShell.rows].flatMap(([input]) => {
        const command = input.split(' ')[0]
        if (command === 'tunnel') return ['shell tunnel', 'Glyph tunnel']
        if (command === 'gps') return ['shell gps']
        return [input, 'shell ' + command, ...(['monitor', 'drive'].includes(command) ? [] : ['Glyph ' + command])]
      })] },
  )

  guide(
    'glyph-startup',
    'Try the Lua prompt and choose startup files',
    'Keep values across lines in the Lua prompt. Check which drive starts your computer, run files in order and keep shared Disks from taking over at boot.',
    '.*Terminal|.*Rover|Disk_Dock|Disk',
    `
Calculate across two lines|At the [shell](#guide/glyph-shell), send just ~lua~. Wait for ~lua>~. Send ~x = 6~ and then ~x * 7~ on separate lines. The result is *42*. Use ~exit()~ to leave Lua. Typing ~exit~ without parentheses shows a reminder and keeps your session open. At the regular shell prompt, ~exit~ closes the shell.
Fix a comparison|Before leaving Lua, try *if x != 3 then print(x) end*. Look for the marks under the operator. With *x* still set to 6, send *if x ~= 3 then print(x) end* to print 6. For a misspelled name, see the [console example](#guide/glyph-console).
Keep a value|A name like *x* lasts for this Lua session. A name declared with ~local~ lasts only for its own line. The setting *lua.warn_against_use_of_local* controls the reminder. Use a [saved program](#guide/glyph-console) if you want to run the same steps again after rebooting.
Find the line that failed|Start a fresh Lua session. Send *function price() return cost + 5 end* and then ~price()~. You haven’t given *cost* a value yet. Look for *lua[1]:1* and the marks under *cost* in the definition. The number in brackets identifies the input where you defined the function. The number after it is the line within that input. An entry with a syntax error doesn’t use up a number.
Fix it without starting over|Send *cost = 18*, then ~price()~. You should see *23*. Now try ~prcie()~. The suggestion *Did you mean price?* comes from the function in this session. Type ~price()~ to run it again. To repeat an entry, open *Keys* and press *Up*. Blank lines and repeated copies of the same command are skipped. Use *Tab* to complete names you’ve defined here.
Inspect a function|At the Lua prompt, enter *shell.resolve* without parentheses to inspect it. When available, *lua.function_args* shows parameter names by default. Source locations start hidden. To see them, leave with ~exit()~, send *set lua.function_source true*, then return to ~lua~ and inspect the function again.
Finish a command|Type ~periph~ at the shell prompt. Press *Tab* or click the suggestion at the bottom left to finish ~peripherals~. Terminals and Rovers have *Prev* and *Next* to browse suggestions. With no suggestions showing, *Up* and *Down* move through earlier lines. *Shift+Tab* does the same as *Prev*. For the on-screen keypad, open *Tools* → [Keys](#guide/glyph-input). Use *Up* and *Down* to select an ending, *Tab* or *Right* to accept it and *Enter* to run the command.
Tune suggestions|Send ~set~ at the shell to see your settings. *shell.autocomplete* and *lua.autocomplete* are on by default. *shell.autocomplete_hidden* starts off, so hidden files stay out of filename suggestions. Use ~set~ followed by the name to inspect one setting. Add ~true~ or ~false~ to change it. To offer choices for your own program, see [custom Tab suggestions](#guide/glyph-completion).
!Boot on area load|New ordinary and Gilded Terminals boot when you place them. On a placed computer, including a Rover, the computer’s operator can open *Tools* and toggle *Auto-start on* or *Auto-start off*. A Runic Terminal still needs approval. With Auto-start on, the computer tries to boot when its area loads. It cannot keep the area loaded. With Auto-start off, use *Power* after a shutdown.
Keep a computer off after a restart|Choose *Auto-start off* before shutting down. Even with Auto-start on, ~shutdown~ leaves the computer off until the area loads again or someone turns it back on. In server checks with an owner and a guest, the computers were powered off before the server restarted. When the area loaded again, the enabled Terminal ran *startup.lua* before anyone pressed *F*. The Gilded Terminal with Auto-start off stayed off.
Choose what runs at boot|Auto-start controls when the computer powers up. The shell settings below choose which files it runs. Check for shared Docks before placing a Terminal near one.
!Only boot from a trusted Disk|Disk startup defaults to *on* for ordinary and Gilded Terminals, Rovers and Pocket Terminals, and *off* for Runic Terminals. A saved setting overrides the default before boot. Send *set shell.allow_disk_startup* to check yours. Both Pocket models booted from a Dock below a [Script Stand](#guide/glyph-stand) in the local server test.
Share files without booting from them|Send *set shell.allow_disk_startup false* on each computer before connecting a [shared Dock over Data Cable](#guide/glyph-ports). With local startup enabled, choose *Reboot*. The Terminal starts locally and the Disk stays mounted. If you trust the Disk and everyone who can edit it, send *set shell.allow_disk_startup true* and reboot to start from the Disk again.
Choose the drive|When Disk startup is enabled, the first bootable Dock in peripheral order wins. With a Dock on either side, Glyph checks the right Dock before the left. In the server test the right Dock at *disk10* supplied the program and the left Dock at *disk9* was skipped. Use ~print(disk.getMountPath("right"))~ to check the folder before saving your startup file. Even an empty *startup/* folder on the selected Disk skips local files and later Docks. With no bootable Disk, the computer uses local files if enabled.
Check the file order|On the chosen drive, a file named *startup* takes precedence over *startup.lua*. If *startup/* is a folder, the computer runs *startup.lua* first when present, then files directly inside the folder in alphabetical order. This includes dot-prefixed files and names with spaces such as *30 end.lua*. It skips subfolders. Use numbered prefixes such as *10-start.lua* and *20-check.lua* to control the order.
Restart after saving|Choose *Reboot* to run a newly saved startup file. Saving it or reopening a running [Pocket Terminal](#guide/glyph-pocket) leaves the current session alone.
Try the three files|On a spare Terminal without a Disk, send ~cd /~ and ~ls~. Use a fresh drive so you keep your existing startup files. Send ~mkdir startup~. Save the three examples below under their exact paths, then choose *Reboot*. The server test ran *startup.lua*, then *startup/10-start.lua* and *startup/20-check.lua*. Look for “boot order ok”.
Pause automatic programs|Local startup is on by default. To skip both local and Disk startup files, send *set shell.allow_startup false* and *set shell.allow_disk_startup false* as separate commands. Both settings persist. Send *set shell.allow_startup true* to restore local startup only.
Catch accidental globals|On a spare computer, send *set bios.strict_globals true*. In a program launched by the shell or *os.run*, assigning *unplanned = 7* to a new global now gives “Attempt to create global unplanned”. Use *local unplanned = 7* for a private value or *_G.example = 77* for a deliberately shared one. Send *set bios.strict_globals false* to restore the usual behaviour.
Before upgrading|To keep a computer starting locally, send *set shell.allow_disk_startup false* before the upgrade, even if it already shows *false*. That may just be the old default. An explicit *true* or *false* survives the upgrade. Saving an unrelated setting such as *motd.enable* still leaves Disk startup at the [server default](#guide/glyph-operators).
Check hidden programs|Before rebooting, send *set list.show_hidden true* and then *list /startup* to check an existing folder. For a [Disk mounted as disk](#guide/glyph-disks), use *list /disk/startup*. In the server upgrade test, the local *startup/.hidden* ran only on local boots.`,
    { aliases: ['interactive Lua', 'Lua prompt', 'leave Lua', 'lua[1]', 'exit()', 'prompt error', 'price()', 'command history', 'Tab completion', 'startup folder', 'Auto-start', 'boot on area load',
      'startup order', 'Disk startup', 'boot order', 'Disk startup after upgrade', 'bootable Dock', 'shared Dock startup', 'boot from a wired Disk', 'Disk priority', 'local boot', 'shell.allow_startup', 'shell.allow_disk_startup', 'shell.autocomplete',
      'bios.strict_globals', 'strict globals', 'Attempt to create global', 'lua.function_args', 'lua.function_source', 'shell.autocomplete_hidden', 'lua.autocomplete', 'lua.warn_against_use_of_local', 'startup/10-start.lua', 'startup/20-check.lua'] },
  )

  guide(
    'glyph-rom',
    'Find ROM help and run a saved program',
    'Explore the read-only rom folder, find commands and pass a name with spaces to a program. The local Hytale server test confirmed help monitor, aliases and quoted arguments.',
    '.*Terminal|.*Rover',
    `
Open the handbook|At the [shell prompt](#guide/glyph-shell), send ~help index~ for all ${topics.length} named pages. The index itself is a separate entry. Send ~help~ to read the introduction. Use ~help help~ for the reader controls.
Check the version|Send ~about~ for the installed release and compatibility level. In Lua use *os.glyphVersion()* for the mod release and *os.version()* for the compatibility level. The host and boot banner say Infinite Glyph. A nested shell shows the compatibility level.
Check the Lua version|*_HOST* includes the Infinite Glyph version. Use *os.glyphVersion()* to read it directly. Older programs can use *bit.band*, *bit.bor*, *bit.bxor*, *bit.bnot*, *bit.blshift*, *bit.brshift* and *bit.blogic_rshift*.
Find a topic by its first letters|Send ~help index r~ to find *radio*, *rednet*, *repeat* and other names starting with r. Try ~help index mod~ and then ~help modems~. On a standard Terminal, look for the message “north gate” in the sender example on channel 1761. See the [carried Pocket example](#guide/glyph-pocket) to receive it.
Turn the page|Try ~help modems~ on a Terminal. Open [Keys](#guide/glyph-input). Press *Right* to see the packet limit on page two and *Left* to return to “north gate”. Type *Q* or press *Esc* to close the page. The server test used Right, Left and Q on a Gilded Pocket and then started another program.
Follow a line|Use *Up* or *Down* to move one line. *PgUp* and *PgDn* keep one line in view as the page turns. *Home* takes you to the first line and *End* shows the last lines. When the screen changes size, the reader wraps the text again.
Use the mouse|Click the right half of the output to turn a page or scroll down to advance one line. Click the left half to go back a page or scroll up to move back one line. A forward click on the last page returns to the prompt. A short topic prints directly.
Jump between headings|Send ~help whatsnew~. On a Terminal, press *Right* to jump from *Workshop notes* to *Chat rooms*. Press *Left* to go back. Arrow keys jump by heading when the page has sections. Use the mouse to turn a full page.
Add a workshop page|On a spare Terminal, send ~cd /~ and check ~ls~ for existing files. Use ~mkdir guide~ to make a new folder. Use the [editor](#guide/glyph-editor) to save *guide/harvest.md* with ~# Picking~ on the first line. Start a bullet with an asterisk and a space. Put backticks around a command to highlight it. A *.txt* file shows those marks as typed.
Read your page|In Lua, set *help.setPath("/guide:/rom/help")* and run *shell.run("help harvest")*. The computer checks your folder first. A file named *intro.txt* there also changes what *help* opens on its own. Use *help.setPath("/rom/help")* to restore the built-in path. The server test opened a custom harvest page, loaded a local introduction and restored the original path.
Choose a job|Try ~help radio~ to plan [wireless range](#guide/glyph-radio), ~help orchard~ to [plant wheat](#guide/glyph-wheat), ~help pocket~ for a carried computer or ~help printers~ for the [Press](#guide/glyph-press).
Write a workshop message|Send ~help motd~ and then ~set motd.path~. Note the old setting. On a spare Terminal, check ~ls /~ for a free name and save *news.txt* at the top of the drive. Put *East gate open* on one line and *Wheat ready at the mill* on the next.
Read a message|Send ~set motd.path /news.txt~ and then ~motd~. Each time you run it, the computer picks one line at random. Blank lines count. If there are no lines to choose from, you’ll see *missingno*. Some dates show a seasonal greeting instead. Send ~set motd.path nil~ to restore the default paths */rom/motd.txt:/motd.txt*. If you had a custom path, set it back to the value you noted.
Choose the welcome message|By default, computers show a message at boot except on Pocket Terminals. Use *set motd.enable true* to turn it on or *set motd.enable false* to skip it. Send *motd* to read a message at any time. To choose from two files, separate their paths with a colon, as in *set motd.path /news.txt:/tips.txt*.
Explore the built-in files|Send ~cd /~ to start at the top of the drive. Send ~list rom~, then ~type rom/help/intro.txt~ to check that it is a file. Send ~cat rom/help/intro.txt~ to read it. The *rom* folder contains built-in programs, help, APIs and modules. It’s read-only. [Copy files](#guide/glyph-files) to the computer’s own drive before editing.
Find the HTTP API|Programs can read *rom/apis/http/http.lua* even when web access is off. Try the [local file check](#guide/glyph-web) to see whether your build includes it.
Find a page from Lua|Use *help.lookup("rednet")* to get the path *rom/help/rednet.txt*. Use ~help.topics()~ for the list including the index.
Key names and help|*keys["return"]* matches *keys.enter*. The *cc.shell.completion* module includes *completion.help* for handbook suggestions. Look up topics with *help.topics()*.
Fit text to a Pocket screen|Load the helper with *local s = require("cc.strings")*. Call *s.wrap(text, width)* to get a list of lines. Use the first value from *term.getSize()* as the width.
Try a game from ROM|Send ~worm~ to play Lantern Garden. See [games and controls](#guide/glyph-games) for the other three games. Saving scores or a game needs write access to *.arcade/* on the computer.
Find a program|Send ~programs~ to list programs on the search path. Use ~lua print(shell.path())~ to see the folders in order. The default path starts in the current folder, then checks */rom/programs* and its *fun* and *rednet* folders. Rovers also check *turtle* and Pocket Terminals check *pocket*. Gilded computers also check *advanced* and *fun/advanced*. The latter holds [paint](#guide/glyph-paint). Start a saved program by name with or without its .lua ending.
Use a shortcut|Send ~alias~ to inspect the current shortcuts. The built-in ~ls~ alias means ~list~. On a fresh computer, *shell.resolveProgram("ls")* finds *rom/programs/list.lua*. To add a folder for the current session, pass a colon-separated path to *shell.setPath*. Keep the old path from *shell.path()* so you can restore it. See [local program names and interpreters](#guide/glyph-completion) for advanced examples.
Try a temporary shortcut|Start a second prompt with ~shell~. Send ~cd /rom~, then ~alias here list~. Send ~here~ to list the ROM folders. Use ~exit~ to return to your previous folder and shortcuts. Files you create in writable folders stay on the computer after you exit.
Keep words together|Send ~hello "two words"~. The double quotes keep the greeting in one argument. Use the same rule for filenames with spaces. From Lua, *shell.run* parses a command line while *shell.execute* takes each argument separately. Pass text to *shell.execute*. For a number, use *tostring(n)*. A blank command makes *shell.run* return false. Save *say.lua* before running the last example. In the server test, both calls printed *two words* on a Gilded Terminal.
Label a computer or Disk|Send ~label get~ to check the current name, ~label set "North Mill"~ to replace it or ~label clear~ to remove it. For a [Disk Dock](#guide/glyph-disks) on the left, use ~label get left~, ~label set left "Maps"~ or ~label clear left~. Check the side with ~peripherals~ first. A Dock can appear as *left (drive, inventory)*. Quote names with spaces. An unknown Dock name or an empty Dock leaves the computer and Disk labels alone. Labels keep the first 32 characters.
Choose a blank name or clear it|In Lua, ~os.setComputerLabel("")~ saves an empty string. To remove the label, call ~os.setComputerLabel()~ or pass ~nil~. Use ~disk.setLabel("left", "")~ for a blank Disk name and ~disk.setLabel("left", nil)~ to clear it. Passing a number, boolean or table raises an error and keeps the old name. A Terminal, a Disk and a docked Pocket kept their blank names through a local server restart. The [Archive Disk](#guide/glyph-disks) keeps its fixed name.
Read a Dock|Send ~id left~ to read a Disk’s number and label. If the Disk has a recording, the title takes priority. Use *disk.getID("left")* in Lua for the Disk number. An empty Dock reports *No disk in drive left*. You can also see that message with an unreadable item in the tray. Check for a red lamp. A docked Pocket reports *Non-disk data source*.
Change one setting|Send ~set~ to list settings and ~set test.mode~ to check a value. Choose an unused name before trying ~set test.mode false~. This saves a Boolean value in *.settings* at the top of this computer’s drive. At every boot Glyph applies the server defaults first, then the saved settings on this computer. Send ~set test.mode nil~ to remove the override. Look for *unset* to confirm it. When ~set~ fills the screen, press a key to keep reading. A server default can apply again on the next boot. See [settings and Lua modules](#guide/glyph-modules) for the details a program can read.`,
    { aliases: ['ROM', 'os.glyphVersion', 'os.version', '_HOST', 'legacy bit functions', 'bit32', 'bit.band', 'read-only rom', 'rom help', 'help topics', 'rom/help/intro.txt', 'help.lookup', 'help.topics', 'nested shell', 'temporary shortcut', 'alias here list',
      'in-game handbook', 'Glyph handbook', 'handbook finder', 'help pages', 'help pager', 'turn the page', 'help whatsnew', 'help help', 'help.setPath', 'handbook headings', 'help PgDn',
      '.settings', 'motd.enable', 'welcome message', 'motd.path', 'news.txt', 'workshop message', 'message of the day', 'seasonal greeting',
      'command search path', 'shell.path', 'shell.setPath', 'shell.resolveProgram', 'shell.execute', 'shell.run', 'quoted arguments',
      'say.lua', 'blank computer label', 'empty string label', 'Disk labels', 'label get left', 'label set left', 'label clear left', 'id left', 'No disk drive named', 'Non-disk data source'] },
  )

  guide(
    'glyph-completion',
    'Complete commands and run local scripts',
    'The local Hytale server confirmed aliases, Tab suggestions inside another command, local programs with ROM names and scripts that call one another.',
    '.*Terminal|.*Rover',
    `
Check the shortcuts|Send ~alias~ at the [shell prompt](#guide/glyph-shell) to see the shortcuts on your computer. Both ~dir~ and ~ls~ mean ~list~. Use ~cp~ for ~copy~, ~mv~ for ~move~ and ~rm~ for ~delete~. Review the [file list](#guide/glyph-files) before deleting anything.
Use shorter names|Try ~clr~ for ~clear~, ~rs~ for ~redstone~ or ~sh~ for ~shell~. On [Gilded models](#guide/glyph-tabs), ~background~ means ~bg~ and ~foreground~ means ~fg~.
Complete a command inside another|Attach a Display on the left. At the prompt, type ~monitor le~. Press *Tab* or click the suggestion at the bottom left to accept *left*. For the keypad, choose *Tools* → [Keys](#guide/glyph-input), type ~monitor le~ and click the on-screen *Tab*. Continue until the line reads *monitor left help mod*. Accept *modems* and submit with *Enter* to show the help page on the Display.
Preview a setting or action|Try ~rs pu~ to suggest *pulse*. Try *set shell.allow_startup f* to suggest *false*. Use *Tab* to accept a suggestion and clear the line before pressing *Enter* if you only want to see the choices.
Accept the next space|If Tab finishes a program name with argument suggestions, it also adds a space. In Lua, *shell.complete("rou")* can suggest *te* followed by a space once you register the route example. Use *shell.completeProgram("rou")* for just the missing letters. When a program has no argument suggestions, *shell.complete* can return *nil*. Use *shell.complete(line) or {}* before looping over the results.
Find which file will run|The shell checks folders in *shell.path()* order. By default the current folder comes first. A local *hello.lua* there can run instead of the ROM command. Check *shell.resolveProgram("hello")* or send ~/rom/programs/hello~ to choose the built-in program directly.
Give your program a suggestion|On a spare Terminal send ~cd /~. Save the first example below as *route.lua* on an empty drive. Run the second example to register a suggestion for this file. Look for *rth*, the missing letters the second program printed in the server test. In *Keys*, type ~route no~ and press *Tab* to finish *north*. Press *Enter* to see the argument printed.
Update a file or Disk|After you save, rename or delete a program, type its name again to get fresh suggestions. Ejecting a Disk removes its programs from the choices. A matching local file can hide a built-in command until you rename or move it.
Keep it after reboot|To register the suggestion each time the computer starts, save the second example under an unused name such as *startup/30-route.lua*. Create the [startup folder](#guide/glyph-startup) first if needed. The first argument to *shell.setCompletionFunction* is the program’s file path, including its extension.
Pass a script to a local program|Save a separate file named *gate* at the top of the drive with just ~#!route~ on its first line. Send ~gate "north field"~ at the shell. The shell starts *route.lua* and passes the absolute path */gate* followed by *north field* as one more argument. This example simply prints both lines.
Chain two scripts|In your example *gate* file, change the first line to *#!route "north path"*. Save another file named *outer* with ~#!gate~ as its first line. Send ~outer "one two"~. Look for four lines in order, *north path*, */gate*, */outer* and *one two*. Each quoted phrase stays together. Each script adds its own path before the arguments it received.
Check the script name|When you launch *outer* above, *shell.getRunningProgram()* inside the reader gives *outer*. The interpreter’s name is in *arg[0]*. Modules load relative to the reader’s folder. The [tab title](#guide/glyph-tabs) also shows *outer* until the script finishes.
Keep a phrase together|Use a space before and after a quoted phrase for clarity. Typing ~route a"north field"b~ sends three arguments, *a*, *north field* and *b*. A second shell parses the text again. Use *#!route* directly if a field name contains spaces.
Fix a startup error|For *Hashbang program not found*, check the name after *#!* with *shell.resolveProgram*. A line containing only *#!shell* points back to the same script. Choose the actual reader. A chain can have 99 interpreter lines. At the 100th, the error names the file to check for a loop.
Try an event inside one program|To start several functions and give them the same event, see [parallel tasks and coroutines](#guide/glyph-parallel).
!Check the first line|A line beginning with *#!* chooses the program that reads the script. Use a local interpreter you trust. To run the file by name, save it and use *Send* at the shell prompt.`,
    { aliases: ['shell shortcuts', 'shell aliases', 'shell.setCompletionFunction', 'shell.complete', 'shell.completeProgram',
      'shell.getCompletionInfo', 'custom completion', 'monitor left help mod', 'rs pu', 'dir', 'clr', 'sh', 'interpreter',
      'interpreter directive', 'interpreter chain', 'shell.getRunningProgram', 'Hashbang program not found', 'arg[0]', 'local shadowing', 'shebang', '#!route', 'route.lua'] },
  )

  guide(
    'glyph-games',
    'Play games on a Glyph computer',
    'Steer a glowworm, clear bands on a Pocket Terminal, light a beacon or play a text adventure. Each game comes with the ROM.',
    '.*Terminal|.*Rover',
    `
Start at the prompt|Open the [console](#guide/glyph-console), send ~programs~ and check which [ROM](#guide/glyph-rom) games your model has. Copy a command below and choose *Send* at the [shell prompt](#guide/glyph-shell). Use [Keys](#guide/glyph-input) for live controls. You can also send a key name such as ~space~ on its own line in the three arcade games.
Lantern Garden|Send ~worm~. Steer with the arrow keys or tap in the direction you want to turn. Each seed adds a glowing segment and speeds you up. Leave yourself room to turn around the tail.
Choose a garden speed|Send ~worm classic~ to start at a fixed speed. Use *Up* or *Down* to choose 1, 2 or 3, then press *Enter* or tap *Start*. Speed 1 is the slowest. In either layout you can steer with *W A S D*.
Glassfall|On a *Pocket Terminal*, send ~falling~. Fill a band all the way across to clear it. Use *Left* and *Right* to move, *Up* to rotate, *Down* to lower the piece one step and *Space* to drop it. You can also tap the top of the playfield to rotate or the side panel to drop.
Change the drop key|Send ~falling classic~ on a Pocket Terminal. Pick a starting speed from 1 to 9 with a number key or *Left* and *Right*, then press *Enter*. In this layout *Down* or *S* drops the piece. *Space* pauses or resumes. Use *A* and *D* to move and *W* to spin in either layout. After a loss press *Enter* to pick a speed again or *R* to retry. Send ~falling~ for the usual Space drop.
Pause or start again|In Lantern Garden and Glassfall, press *P* to pause or resume, *R* after a loss to retry and *Q* to quit.
Beacon Run|On a *Gilded* computer, send ~redirection 1~. Follow the spark’s path from the top left to the green beacon. Tap a square to place a turn, tap again to rotate it and right-click to erase it. Choose *Launch* or press *Space* to send the spark.
Control the spark|Tap the speed above the board or press *F* to cycle through Normal, Fast and Slow. Tap *Pause* or press *P* to stop a moving spark. Tap *Resume* or press *P* again to continue. The *X* in the upper right closes the game.
Try the next puzzle|If the spark gets stuck, tap to adjust your turns. *Reset* or *R* clears the board. After lighting the beacon, tap to continue. *Q* quits. There are *13 puzzles*. Send ~redirection~ without a number to start just past your best solved puzzle, up to puzzle 13.
When the board shrinks|If you see *Resize*, make the window at least as wide and tall as the numbers shown. The first number counts columns and the second counts rows. The board waits while it’s hidden. *Q* still quits. Lantern Garden needs the size you started with. Glassfall needs 26 columns and the original height. Beacon Run needs 24 columns and 12 rows. A paused game stays paused when it fits again.
Keep your record|Quit normally so the three arcade games can save a new best result in *.arcade/* on this computer’s virtual drive. Even if you retry and score less, the higher score from that session counts. If you see *Could not save record*, check the [free space on the drive](#guide/glyph-paths).
Dawn Relay|Send ~adventure~. Explore by sending short lines of text. The [Dawn Relay guide](#guide/glyph-dawn) explains the map, saving and a first trip from camp. The full solution stays folded away.
!Which parts have been checked?|The local Hytale server ran all four games, including pause and exit in Lantern Garden, rotation and drop in Glassfall and the first Beacon Run puzzle with a saved result. A separate Lua replay solved all 13 puzzles. The controls still need a check in a game client.`,
    { aliases: ['games', 'arcade', 'ROM games', 'Glyph games', 'Lantern Garden', 'Glassfall', 'Beacon Run', 'redirection', 'Resize game', 'Could not save record', 'arcade scores', 'WASD', 'game speed', 'change the drop key', 'pause the spark',
      ...glyphGameShell.rows.map(([command]) => command)] },
  )

  guide(
    'glyph-dawn',
    'Explore the island in Dawn Relay',
    'Find your way from Cinder Camp to the Star Spire, save your adventure and return later. Open the full route only if you want the solution.',
    '.*Terminal|.*Rover',
    `
Start at Cinder Camp|Send ~adventure~ at the [shell prompt](#guide/glyph-shell). Your goal is to bring light back to the Star Spire in the northeast. The island and everything you collect exist inside this [game](#guide/glyph-games).
Read the room|Choose *Send* after each line. Try ~look~ for nearby clues and exits, ~inventory~ to check your bag or ~map~ for a view of the island. On the map, ~@~ marks your position, ~*~ the spire, ~.~ a place you’ve seen and ~?~ an unexplored place.
Take a short trip|From camp, send ~west~, then ~punch tree~, then ~craft planks~. Send ~east~ to walk back to camp. Check your bag. You should have four planks. Use ~help~ for hints about what to do next.
Come back later|Send ~save~ before ~quit~. Start ~adventure~ again on the same computer and send ~load~. The game keeps one save in *.arcade/dawn*. Each successful save replaces the previous one. Wait for *Saved.* before you quit.
Recover a trip|If you see *No readable save.*, the game keeps your current trip open. Try ~inventory~ to check your bag. If you see *Could not save.*, check the computer’s free space before trying again.
!Keep an older save|If you want to keep an earlier adventure, skip the save, restart and load steps in the solution. The remaining steps work without them.`,
    { aliases: ['Dawn Relay', 'Dawn Relay walkthrough', 'Dawn Relay solution', 'text adventure', 'Cinder Camp', 'Star Spire', '.arcade/dawn', 'No readable save', 'adventure checkpoint'] },
  )

  guide(
    'glyph-lua',
    'Work with files, graphics and input in Lua',
    'Read local files, draw on the terminal and handle a submitted line one character at a time. File, input/output and signal functions passed checks in a fresh Hytale world.',
    '.*Terminal|.*Rover',
    `
Choose a file|The *io* functions use the computer’s virtual drive and [mounted Disks](#guide/glyph-disks). For a Disk file, include the mount name in the path, as in ~disk/hello.lua~. To store a Lua table or reuse a function, see [JSON and local APIs](#guide/glyph-json). See [text and binary file examples](#guide/glyph-paths) to compare writing the number 65 with writing the string "65".
Show a warning|The second example writes *E7* with *io.stderr:write("E", 7)*. On a Gilded Terminal it uses red, then restores the previous ink. A regular Terminal keeps white. There’s no added newline, so *io.stdout:write("ok")* completes *E7ok* on the same row.
Read from the console|Use *io.stdin:read()* for one line. Enter ~reader~ and choose *Send* to finish the example. Leave the three standard streams open. You can close files you open with *io.open*. Send ~help io~ for the in-game guide.
Check your output|The local Hytale server checked standard input and warning colours on regular and Gilded Terminals. All four examples below ran on a Gilded Terminal. The server supplied the reply to the second program. See [binary file examples](#guide/glyph-paths) to redirect output.
Use the interactive prompt|Try [calculations across several lines](#guide/glyph-startup) and [compact Lua data and paged tables](#guide/glyph-textutils).
Check a function’s inputs|The last example uses *debug.getinfo* to find a function, *debug.getlocal* to read its parameter name and *debug.getupvalue* to show the value it remembers. It calculates the expected [Logic Core count](#guide/glyph-tools) without using a Rover or spending materials.
Follow a call|Add *print(debug.traceback())* inside a function to see which calls led there. Remove the line when you finish. The diagnostic tools inspect your computer’s Lua scripts.
Inspect a function|Use *debug.getmetatable* and *debug.setmetatable* to work with metatables. *debug.setlocal* and *debug.setupvalue* can change your own functions. Test changes on a copy of your program.
Lua environments|Use *debug.getfenv* to inspect a function’s environment. *debug.setfenv* changes where it looks up global names. *debug.getregistry()* returns a table local to that Lua guest.
Catch a failed device call|With a [Link Port and a shared Press](#guide/glyph-ports), try *local ok, value = pcall(port.callRemote, name, "getPaperLevel")*. Pass the function first, then the device name and method as strings. When *ok* is true, *value* is the paper count. Otherwise it is an error message. Print it and refresh the device list. The local server test caught both a missing device and a missing method this way.
Inspect a Rover’s surroundings|The [Rover examples](#guide/glyph-rovers) compare a quick cargo count with the detailed fuel and wear data. [Inspect items](#guide/glyph-inspect) to compare variants or read potion durations. Use *turtle.inspect()* to check the block ahead. A [Runic Terminal](#guide/glyph-runic) can read the same block fields by coordinates.
Check a crop|The [Orchard Rover example](#guide/glyph-wheat) checks *crop.tags.Farming* and the block name before trying to harvest wheat.
Watch a remote signal|A ~redstone~ event tells you something changed. The [Signal Relay example](#guide/glyph-signals) reads the level and colours again after each event. To share one event between several listeners, try [parallel tasks](#guide/glyph-parallel).
Lay out text|Use *write* to wrap words and *term.write* to draw on one line. Try [an eight-cell window](#guide/glyph-windows) to see how *print* spaces its arguments.
Draw across tiles|The [Display wall guide](#guide/glyph-display) shows how to draw across a join, set the colour before creating a window and handle Touch and resize events.
Read a drawing|Make a picture in [Gilded paint](#guide/glyph-paint) and open *crest.nfp* with *paintutils.loadImage*. Index the row first and then the column. A transparent cell has value 0.
Load a helper|The [Lua module guide](#guide/glyph-modules) shows how to load a file next to a saved program, check settings and update binary files. See [ROM help](#guide/glyph-rom) for the command search path.
Read a clock|Use ~time~ at the shell prompt for the world’s day and hour. See the [Lua clock guide](#guide/glyph-time) for UTC, server time and date tables.
Send input to a program|At the shell, typed text and a single pasted line appear locally. A running program handles input on the server. Open *Tools* → *Keys* for an on-screen *Enter* to submit the line. In the [console](#guide/glyph-console), the command field waits for *Send* or *Enter*. To send each keystroke as you type, open [Keys](#guide/glyph-input) and use its typing field while a program is running.
Offer a default answer|The four arguments to *read* are the mask, history table, completion function and starting text. Use *nil* to skip an option. The function receives the current text and returns a list of possible endings. For example, return *o* and *uard* after *g* to offer *go* and *guard*. See the [Keys examples](#guide/glyph-input).
Mask the answer|Pass ~"*"~ as the first argument to hide both typed letters and the suggested ending on screen. The program still receives the original text.
Follow a single character|Send ~a~ to a program waiting for events. Expect ~key~, ~char~ and ~key_up~ for the letter, then the press and release of Enter, followed by the complete ~line~. Use ~keys.enter~ to recognise Enter.
Check key timing|On a Terminal, Rover or Pocket, the focused text field reports a key press. Glyph sends the matching ~key_up~ immediately for keys handled through this field. A program can’t use that event to measure how long you held the physical key.
!Reading a longer reply?|For more than 64 characters, or when the event queue has little room, a program listening for events receives ~paste~ followed by ~line~. A program waiting on *read()* or on a *line* event gets the line submitted with *Send* directly.`,
    { aliases: ['Lua libraries', 'debug.getregistry', 'debug.getfenv', 'debug.setfenv', 'debug.setlocal', 'debug.setupvalue', 'debug.getmetatable', 'debug.setmetatable', 'pcall with a device', 'key events', 'keys.enter', 'key_up', 'paintutils.drawPixel',
      ...glyphLibrary.rows.map(([name]) => name).filter(name => !/^(?:turtle|chest)\./.test(name))] },
  )

  guide(
    'glyph-parallel',
    'Share one event and pause a Lua function',
    'Run these advanced examples in a single shell. On the local Hytale server, three functions received one event and a wrapped coroutine checked the drive before pausing.',
    '.*Terminal|.*Rover',
    `
Run one example at a time|Open a [Terminal](#guide/glyph-console), paste one example into the editor and choose *Run*. All three examples work in a single shell. The local server ran each on a Gilded Terminal. Use [tabs](#guide/glyph-tabs) if you want separate programs with their own screens.
Start three listeners|The first example passes a function to *parallel.waitForAll*. It receives *spawn*, which starts a new function for each number from 1 to 3. The number after the function is the argument that listener receives.
Send one event|Each listener pauses at *coroutine.yield("roll_call")*. The program queues *roll_call* once with *os.queueEvent*. All three waiting listeners receive that event. They add their own numbers to the shared total, so you should see *Total* and *6*.
Wait for everyone|*parallel.waitForAll* returns when all three listeners have finished. Use *spawn* only while that call is active. Calling a saved copy after it returns raises an error.
!Parallel Rover actions|Separate tasks can issue Rover commands while another task waits for a reply. The Rover carries out queued actions in turn. In the server trial a timer kept running while the Rover turned. Keep moves that depend on each other in one task and check each result. See [Rover replies](#guide/glyph-rovers) for the event.
Pause and continue|The second example uses *coroutine.wrap* to make a function you can resume. Its first call checks whether *startup.lua* exists on the virtual drive, then yields *pause*. The next call passes *continue* back to the paused line. The function returns that word and this computer’s ID.
Check the result|Either *true* or *false* is a valid file check. The example leaves your [startup files](#guide/glyph-startup) untouched. Send ~id~ at the shell to compare the number with the last line of output.
Work on two computers|A regular Terminal can answer a ping while a Gilded Terminal is still calculating. All [tabs](#guide/glyph-tabs) on the same computer share its processing time.
!Shared workers|Several computers can share a Lua worker. If the worker stops, other computers in its group can be affected. See the [worker settings](#guide/glyph-operators).
When a world action waits|The [server timing settings](#guide/glyph-operators) allow time for game actions across all worlds and for each computer. If either allowance runs out, the computer keeps its next request until both have time available. Input polling, timers and animations continue while it waits.
Check the order of calls|In a local server test, eight Terminals shared three Lua workers with both time allowances set to *1 ms*. Each Terminal finished its four delayed calls in order and kept its timer. Reading local ROM files and updating the Terminal screen stayed responsive.
Wait for a reply|Response times vary. In the [radio mail example](#guide/glyph-rednet), the sender waits up to four seconds for a receipt. “No receipt” means it didn’t get the expected reply in time. Check the receiver before sending again.
Recover from a long loop|A loop doing only calculations can raise *Too long without yielding* after about seven seconds of execution. Waiting for input or a timer can take much longer. If a shell program doesn’t catch the error, it stops and you return to the prompt. If the message points to ~startup.lua~, fix the loop before rebooting.
!File and signal loops|A loop calling *fs.exists* without a pause and another calling *redstone.getInput* each raised *Too long without yielding* after about seven seconds. Call ~sleep(0)~ between batches or wait for input with ~read()~ or ~os.pullEvent~.
Handle a failed calculation|A protected call with *pcall* can catch the error so you can report it and stop. In the server test the program caught the warning and returned to the shell. A separate calculation inside a wrapped coroutine resumed with the correct sum and return values. Try [catching a failed Link Port call](#guide/glyph-ports) with *pcall* before using a remote device.
If the computer stops|In a local test, a script ignored the warning and kept calculating. The computer stopped it after about eight and a half seconds of active calculation in total. The other computer kept running. Choosing *Reboot* on the affected computer worked. Reboot closes its tabs and runs any [enabled startup files](#guide/glyph-startup).
Fix a repeating startup error|If the shell still works, edit the faulty file before restarting. If you can’t reach the prompt on a craftable computer, use a [Disk Dock on a second computer](#guide/glyph-docked) to back up and fix the boot program.
Pause between batches|In a loop that counts with *i*, try *if i % 100 == 0 then sleep(0) end* to pause every 100 iterations. Use smaller batches if each step takes longer. For a [Signal Relay](#guide/glyph-signals), use *os.pullEvent("redstone")* to wait for a change before reading the input again.
Try the third example|Add the numbers 1 to 3,000,000 and keep only the last six digits of the total. The example pauses between groups of 100,000 simple additions. Look for *500000*. The [timer guide](#guide/glyph-time) explains how even a zero delay gives other work a turn. Send ~help time~ for a reminder.`,
    { aliases: ['parallel tasks', 'spawn', 'parallel spawn', 'coroutines', 'coroutine.wrap', 'coroutine.yield',
      'Too long without yielding', 'sleep(0)', 'long loop', 'pause between batches',
      'busy loop', 'separate computers', 'Lua timeout', 'processing time', 'pcall',
      'os.queueEvent', 'roll_call', 'parallel Rover actions', 'event listeners', 'shared event', 'pause a function'] },
  )

  guide(
    'glyph-modules',
    'Load Lua modules and update binary files',
    'Load a helper beside your program, inspect a setting and update one byte in a file. Examples for all nine built-in modules below passed local Hytale server tests. Coverage is partial.',
    '.*Terminal|.*Rover|Disk',
    `
Start with a built-in module|In the [editor](#guide/glyph-console), load a helper with *local str = require("cc.strings")*. Call *str.ensure_width("Glyph", 7)* for a seven-character label. The first example also turns a short message into Base64 text and back.
Keep a helper with your program|Save *jobs/title.lua* and *jobs/sign.lua* as shown below. At the top of the drive, send ~jobs/sign~. Inside that saved program, *require("title")* looks beside *sign.lua* for *title.lua* and then *title/init.lua*, before trying the built-in module folders in [ROM](#guide/glyph-rom). Each program has its own *require* cache. A second call in the same program reuses the loaded module. The server test printed *[Mill]* with both files in *jobs*.
Use a server library|These libraries are optional. A server add-on can provide a global API, a module for *require*, or both. Check the add-on’s guide for the exact names and functions. If the server removes a library, its calls stop working immediately, even through functions you saved. Choose *Reboot* on your Glyph computer to load a new or replacement library.
Read a setting|Pass ~test.mode~ to *settings.getDetails* to get the setting’s *value*, *default*, *type*, *description* and *changed* flag. A saved value of *false* still counts as an override. Use ~set test.mode nil~ to remove a value you created for this example.
Save one value|To set a phrase on a spare computer, send ~set test.sign "North Mill"~. Without the quotes, only *North* is saved. Send ~set test.sign nil~ to remove it. The command reads *true* and *false* as Booleans and numbers as numbers. To store a table or the word *true* as text, use *settings.set* in Lua, then *settings.save()*.
Watch a setting|After the ~setting_changed~ event name, read the setting key, new override and previous value in that order. Setting the same number, text or Boolean twice sends just one change. When you remove an override, the event carries *nil* in its place. Use *settings.get(name)* to read the restored default. For example, a switch with a default of *false* can send *nil* on reset while *settings.get* returns *false*.
Change a table safely|Use *settings.get(name)* to work on a copy. Make your changes, call *settings.set(name, copy)*, then *settings.save()* to keep them after a reboot. Editing a table override through *settings.getDetails(name).value* changes it in memory without sending a change event.
Check a mixed settings file|Even when *settings.load(path)* returns *true*, an invalid entry may have been skipped while other values loaded. In the local Hytale test, *settings.get("x")* returned *7* and *settings.get("msg")* returned *gate*. Glyph skipped the invalid entry between them. Check the values you rely on and keep a [backup](#guide/glyph-files) while fixing the file.
Inspect a helper|When a saved function takes the wrong arguments, load *cc.pretty* as *p*. Try *p.print(p.pretty(job, {function_args=true, function_source=true}))* with your function in place of *job*. Look for its parameter names and the file where it was defined, when available.
Draw a sign|The [Gilded paint guide](#guide/glyph-paint) shows the three fields of a *cc.image.nft* row and how to put the letters inside a coloured frame.
Check a picture|Try the [painting examples](#guide/glyph-paint) to draw a coloured *GATE* sign and load a saved picture.
Load separate copies of ROM helpers|Most programs can use *vector*, [gps](#guide/glyph-gps) and [rednet](#guide/glyph-repeat) directly. For a program that needs its own copies, the last example passes a fresh environment to *loadfile* for each ROM file. It measures a five-block gap and shows which channels GPS and repeaters use without sending anything.
Check a file|*fs.attributes(path)* reports the size in bytes, whether the path is a directory or read-only, and the *created* and *modified* timestamps in milliseconds. Check for a missing file before using the result. In the local server test, *data.bin* kept its creation time after a restart.
Write or update bytes|Open a new file with ~w+b~ to read and write bytes. This mode clears an existing file. Use ~r+b~ to open an existing file and preserve its contents until you write. Use *seek("set", 0)* to return to the start. Close each handle before checking the file again. The [file handle examples](#guide/glyph-paths) show what happens when you seek beyond the end or open in append mode. For the difference between a number and its digits, try [writing bytes and text with io](#guide/glyph-paths).
Work with audio bytes|The [Chime guide](#guide/glyph-speaker) shows how to use *cc.audio.dfpwm* for whole files and for a stream split into smaller pieces.
!Keep your files safe|The binary example stops if *data.bin* already exists. Run it on a spare computer or change the filename in the first line to an unused name. Leave [startup.lua](#guide/glyph-console) and your other programs in place.`,
    { aliases: ['Lua modules', 'require', 'package.loaded', 'program relative require', 'binary files', 'w+b', 'r+b', 'data.bin',
      'file timestamps', 'fs.attributes', 'settings.getDetails', 'settings.load', 'setting_changed', 'settings.unset', 'settings.define', 'settings.save', 'reset a setting', 'mixed settings', 'settings recovery', 'function_args', 'function_source', 'file attributes', 'module loader',
      'server library', 'add-on Lua library', 'require cache', 'global API', 'Lua environments', 'rom/apis/gps.lua', 'rom/apis/rednet.lua', 'rom/apis/vector.lua',
      ...glyphModules.rows.map(([name]) => name).filter(name => name !== 'cc.audio.dfpwm')] },
  )

  guide(
    'glyph-time',
    'Read the world clock and format dates in Lua',
    'Compare world time, UTC and the server’s local time. The local Hytale server test confirmed the leap day example and converted a local date back to the original timestamp.',
    '.*Terminal|.*Rover',
    `
Read the world clock|Send ~time~ at the [shell prompt](#guide/glyph-shell) to check the world’s day and time. In the [Lua editor](#guide/glyph-console), *os.day()* counts days from 1 and *os.time()* gives the hour as a number. For example, 13.5 means half past one in the afternoon.
Wait for seconds|Use *os.startTimer(seconds)*. Delays round to the nearest 0.05 seconds and fire on a later tick. Even zero yields. Timers registered together run in deadline order. Cancel one with *os.cancelTimer(id)*.
Let a loop pause|Use ~sleep(0)~ between batches of work. Waiting for a timer gives other tasks time to run. Send ~help time~ for a reminder or see [how to recover from a long loop](#guide/glyph-parallel).
Wait for a clock hour|Use *os.setAlarm(hour)* for world time from 0 up to, but excluding, 24. A past hour can mean tomorrow. Use *os.cancelAlarm(id)* for an alarm. A timer and an alarm can have the same number. Always match the event name (*timer* or *alarm*) as well as the number.
!Timers and queued events|Use *os.cancelTimer* and *os.cancelAlarm* to cancel scheduled events you no longer need. A program can have *256 pending events*. If the queue is full, *os.queueEvent* drops the new event. Active timers and alarms do not count towards that limit until they fire. Use ~sleep(0)~ between batches of calculations.
Choose a clock|Use *os.time("utc")* for the hour in UTC and *os.time("local")* for the hour in the server’s time zone. This can differ from the time on your own device. Use *os.time("ingame")* for the same result as *os.time()*.
Print a date|*os.date* uses the server’s local time by default. Put an exclamation mark at the start of the format for UTC. Use ~%F~ for year, month and day, ~%T~ for hours, minutes and seconds, and lowercase ~%z~ for the numeric offset from UTC. With ~!%z~ the offset is always *+0000*. The first example checks leap day in 2000.
Read the fields|Ask *os.date* for a table as in the examples below. Read *year*, *month*, *day*, *hour*, *min* and *sec*. The *wday* field counts from 1 for Sunday. *yday* counts from 1 on January 1 and *isdst* indicates daylight saving time.
Convert a local date|Pass a local date table to *os.time* to get seconds since the Unix epoch. Provide the year, month and day. Without an hour, the time defaults to noon. Set *hour* to 0 for midnight. A UTC table passed here would be interpreted in the server’s local time zone. Invalid dates such as 29 February 2021 raise an error.
Tell two readings apart|When clocks go back, a time such as 01:30 can happen twice. Keep *isdst* in the table from *os.date* so *os.time* can recover the right instant. In the Chicago example, the offset changes from *-0500* to *-0600* an hour later.
Find the server’s time zone|The Glyph helper *os.zone(seconds)* returns the local abbreviation and the offset as a string for that instant. Use *os.zone()* for the current time. Uppercase ~%Z~ in *os.date* gives the calendar identifier *ISO*. For a zone name such as *CDT*, use the first result of *os.zone*.
Label a weekly log|Pair ~%V~ (ISO week) with ~%G~ (ISO week year). January 1 can still belong to the previous year’s last week. To count within a calendar year, ~%W~ uses ISO rules and can start at 00. Use ~%U~ for groups of seven days starting January 1.
Compare times|Use *os.difftime(later, earlier)* to subtract two timestamps in seconds. For a timestamp to share across servers, *os.epoch("utc")* gives milliseconds. Divide by 1,000 before passing that value to *os.date*. The [file timestamps](#guide/glyph-modules) also use milliseconds.
Compare the two clock readings|All five examples ran on a Gilded Terminal on the local Hytale server. With the server set to *America/Chicago*, the two visits showed *01:30:00 CDT -0500 true* and *01:30:00 CST -0600 false*. Other zones can give different local times.`,
    { aliases: ['help time', 'os.startTimer', 'os.setAlarm', 'os.cancelTimer', 'os.cancelAlarm', 'pending events', 'timer limit', 'alarm limit', '500 timers', '500 alarms',
      'date table', 'time table', 'UTC', 'local time', 'server time', 'world clock', 'Lua calendar',
      'os.date', 'os.time', 'os.day', 'os.epoch', 'os.difftime', 'os.zone', 'isdst', 'UTC offset', 'ISO week', 'time zone', 'Unix time', 'daylight saving', 'leap day'] },
  )

  guide(
    'glyph-json',
    'Use JSON and load a local Lua API',
    'Save settings for two gates, read them back and load a reusable function from the computer’s drive.',
    '.*Terminal|.*Rover|Disk',
    `
Convert a table to text|Use ~textutils.serializeJSON~ to turn a Lua table into a JSON string. Save that string in a [local file](#guide/glyph-lua) or send it in a [radio message](#guide/glyph-radio). To turn the text back into a Lua value, use ~textutils.unserializeJSON~.
Keep empty values distinct|Use ~textutils.json_null~ for an explicit JSON null. Pass ~{parse_null=true}~ when reading it back. Otherwise null becomes Lua *nil* and the field can disappear. Use ~textutils.empty_json_array~ for an empty list ~[]~. An empty Lua table produces an empty object ~{}~.
Choose a spelling|The British spellings ~textutils.serialiseJSON~ and ~textutils.unserialiseJSON~ work too. The first example mixes the two spellings so you can see both in use.
Save settings for two gates|The second example writes ~gate.json~ on the computer. It uses *unicode_strings=true* to keep the accent in Café and *allow_repetitions=true* to save the same starting settings twice. When you read the file, each gate gets an independent copy. See [more text tools](#guide/glyph-textutils) for NBT-style data.
Load a helper by path|Give ~os.loadAPI(path)~ the file path, including its folder. A file named ~programs/pulse.lua~ makes its functions available under *pulse*. Pass just the name to ~os.unloadAPI(name)~ to remove it from memory. The file stays on the drive. Save the fourth example before running the fifth. With that file in place, the server test printed *12* and unloaded the helper.
!Does this connect to a website?|These examples work with local game data. *textutils.urlEncode* formats a string without sending it anywhere. See [HTTP and WebSockets](#guide/glyph-web) to check the services your server allows.`,
    { aliases: ['JSON', 'Lua API', 'local API', 'os.loadAPI', 'os.unloadAPI', 'parse_null', 'gate.json', 'save program settings',
      ...['serializeJSON', 'serialiseJSON', 'unserializeJSON', 'unserialiseJSON', 'json_null', 'empty_json_array', 'urlEncode']
        .flatMap(name => [name, 'textutils.' + name])] },
  )

  guide(
    'glyph-textutils',
    'Save Lua tables and page through long lists',
    'Read a Rover route, fit a long list on screen and finish a function name. All four examples ran on the local Hytale server.',
    '.*Terminal|.*Rover',
    `
Pick a format|Use [JSON](#guide/glyph-json) to exchange a list or object. Use *textutils.serialize* for Lua tables with a mix of numbered entries and named fields. Pass *compact=true* to keep the result on one line. The default layout indents entries.
Read values back|*textutils.unserialize* reads literal values such as numbers, strings and tables. It accepts positional entries, named fields and explicit keys. It treats the input as data and never runs it as a program. Check the result before using it. The spellings *textutils.serialise* and *textutils.unserialise* also work.
!Reading saved tables|For a hand-written configuration, *textutils.unserialize* accepts comments starting with *--* and arithmetic in table fields such as ~{a=1+2}~. Put the next field on a new line after a comment.
Repeat a row|If two entries point to the same table, the default encoder reports an error. Pass *allow_repetitions=true* to *serialize* or *serializeJSON* to write both copies. A table that points back to itself is still rejected.
Read NBT-style text|Pass *nbt_style=true* to *textutils.unserializeJSON* for data with an unquoted name, a typed array or a number with a type suffix. Leave it off for standard JSON.
Read a route|In the last example, the *I* introduces an array of integers. The underscore in ~0b10_01~ groups the binary digits for readability. The result is 9. The suffix *sb* marks a signed byte and *ub* an unsigned byte. Values from 128 to 255 in an unsigned byte come back as negative numbers. Use *value % 256* to read them as 0 to 255. In the server test, the byte *240ub* printed as *−16*. Taking the remainder gave *240*.
Preserve Unicode|Pass *unicode_strings=true* to *textutils.serializeJSON* to read UTF-8 characters as whole characters when escaping them. The second example checks that the same character comes back.
Fit a list on screen|*textutils.tabulate* arranges rows in columns. Use *textutils.pagedTabulate* for a longer list or *textutils.pagedPrint* for a message. When the screen pauses, press a key or click to continue. The list can use up to eight columns. A short row can scroll past old text without waiting for a key. The third example printed the orders in columns and finished with *mill.pulse(* in the server test.
Complete a name|*textutils.complete* returns possible endings for a partial name. A function suggestion includes the opening parenthesis. Join the ending to the text you’ve typed. For keyboard completion, see the [Lua prompt](#guide/glyph-startup).`,
    { aliases: ['textutils', 'compact Lua', 'allow_repetitions', 'unicode_strings', 'nbt_style', 'NBT-style data', 'paged output',
      'typed arrays', 'grouped binary', 'signed byte', 'unsigned byte',
      ...['serialize', 'serialise', 'unserialize', 'unserialise', 'pagedPrint', 'tabulate', 'pagedTabulate', 'complete']
        .map(name => 'textutils.' + name)] },
  )

  guide(
    'glyph-web',
    'Check web access from a Glyph computer',
    'Check a website address before you use it. Learn how server rules affect downloads, redirects and WebSockets.',
    '.*Terminal|.*Rover',
    `
Stay in the game|[Radio and Rift Radio](#guide/glyph-radio), *rednet*, [GPS](#guide/glyph-gps) and [Data Cable with Link Ports](#guide/glyph-ports) work with web access off. You can send messages between worlds with a Rift Radio on either end while both worlds are loaded on the same server.
!Web defaults|Public destinations are available by default. Local and other private addresses are blocked by default. Server owners can restrict access to selected services or disable the HTTP API. The examples below check addresses without fetching a page.
Follow redirects|Glyph checks the destination at each redirect. A same-origin redirect keeps *Cookie* and *Authorization* headers. When the origin changes, Glyph removes both. If a download fails after a redirect, check the final address with the server operator. Keep private values out of shared programs.
Check an address|Use *Copy Lua* below and choose *Run* in the [Terminal editor](#guide/glyph-console). *http.checkURL* checks an HTTP or HTTPS address against the server’s rules without opening a connection to the website. The example uses a fictional address. A true result means the address is permitted. It says nothing about whether the service is running.
Understand a false result|“Web access disabled” means the server has disabled destinations. “Domain not permitted” means this address is outside the allowed list or blocked by a rule. Your in-game links still work.
!Check the server rules|*http.checkURL* can report “Domain not permitted” for an approved service if a [server rule](#guide/glyph-operators) blocks it. If the Lua *http* table is missing, ask the operator whether the HTTP API is enabled. Radio and Data Cable work independently of these settings.
Wait for a check|With destination rules, the server may need a DNS lookup to match a name to an IP address. *http.checkURL* waits for the result. *http.checkURLAsync* puts the answer in an ~http_check~ event. Read the address, the decision and any reason from that event. The immediate return value tells you the check was queued. The second example shows the difference.
Find the HTTP file|The [read-only ROM](#guide/glyph-rom) includes *rom/apis/http/http.lua*. The third example uses *fs.exists* and *loadfile* to check that the file is present and compiles. You can run it with web access off. Having the file gives you no extra network permissions. The local server ran all three examples with web access disabled. None opened an internet connection.
Troubleshoot a secure connection|If you see “Could not create a secure connection”, check the hostname against the approved address. Ask the server operator to check the certificate. Even for an approved numeric IP address, the certificate must cover the hostname in your URL. In a local test, HTTPS and secure WebSockets (WSS) both rejected a mismatch and worked again with a matching hostname.
When an approved service fails|An address can pass *http.checkURL* even if the server’s proxy is offline. In a local server test, a Terminal read an HTTP response through the proxy. The next request failed when the proxy stopped. Glyph won’t retry a failed proxy connection directly. Tell the operator which service failed and what error appeared. In-game Radios and Data Cable work independently of the proxy.
Read a response|On a server with an approved service, *http.get* reads data and *http.post* sends a body. Use *getResponseCode()* and *getResponseHeaders()* on the reply, then *readAll()* and *close()*. If a request fails, check the reason. An HTTP error such as 404 can also return a third value with a readable response body. Close it after reading.
Keep a program running|*http.request* starts a request without waiting for the reply. Match the address on ~http_success~ or ~http_failure~ to the request. A success includes a response handle. On failure, look after the address and reason for an optional response handle. The local test service returned a readable 404 body there. Close the handle after reading it.
Read WebSocket headers|When you connect to an approved service with *http.websocket*, keep the returned handle in *socket*. Use *local headers = socket.getResponseHeaders()* to read the server’s connection response without sending another request. Check *headers.Upgrade* for “websocket” and *headers.Connection* for “upgrade”, ignoring letter case.
Read repeated values|The test service sent two *X-Workshop* headers. Glyph joined them with a comma and a space, so *headers["X-Workshop"]* returned “red, blue”. Other services can return different headers. Glyph omits *Set-Cookie*, so *headers["Set-Cookie"]* returns *nil*.
Exchange messages|Use *socket.send* for text or pass *true* as the second argument for binary data. *socket.receive* returns the message and a binary flag. Pass a timeout in seconds to limit the wait. Use *socket.close()* when finished.
Read WebSocket events|With *http.websocketAsync*, look for the address and a handle on ~websocket_success~ or the address and a reason on ~websocket_failure~. On ~websocket_message~, read the address, message and binary flag. The local server test received both text and binary data. On ~websocket_closed~, the address came first, then the reason and close code *1000*.
!WebSockets disabled|An [operator can turn off WebSockets](#guide/glyph-operators) independently of HTTP. In the local server test, *pcall* caught “Websocket connections are disabled” from both *http.websocket* and *http.websocketAsync*. Both calls raise the error immediately. If *pcall* returns *false*, skip the wait for ~websocket_failure~. The server still checks HTTP addresses against its approved origins.
Download a file|At the shell, [wget and pastebin](#guide/glyph-transfers) can save a file from an approved service. Inspect that copy before running it. The *run* variants execute the download immediately.
Budget for a request|Allow up to *4 MiB* for the upload including headers and *16 MiB* for a response after decompression. The timeout defaults to 30 seconds. A request can follow at most five redirects.
Check a size error|Operators can lower the limits for individual services. In a local server test, a Terminal received “Request body is too large” before its upload reached the service. Allow room for headers. A compressed reply counts at its full size after decoding, and the WebSocket limit applies to the whole message sent or received.
Share the connection|By default each computer can have *16 active requests*, *512 waiting* and *four WebSockets*. All computers share 32 connections, so you may reach that limit first. The default bandwidth is *32 MiB/s* in each direction. Operators can change *infinite.glyph.uploadBandwidth* and *infinite.glyph.downloadBandwidth* in bytes per second.
Free a socket|If you see “Too many websockets already open”, close an unused connection on this computer with *socket.close()* before trying again. Each computer has its own WebSocket limit.
Handle a quiet socket|*socket.receive(3)* gives *nil* and “Timed out” when nothing arrives. Keep messages within *128 KiB*. A too-large send raises an error. After handling it you can send a smaller message on the same socket. The local service tested text and binary messages, lost connections and a peer that left closure unanswered for five seconds. No public service was used.
!For server owners|Leaving both *infinite.glyph.origins* and *infinite.glyph.destinations* unset allows public addresses. Set both to empty values to block destinations. For specific services, set *infinite.glyph.origins* to a comma-separated list of exact trusted origins before *-jar* in the Java startup command. Each origin includes the scheme, host and any non-default port. List HTTPS and WSS separately. Leave out paths and queries. Replace the placeholders before use. *-Dinfinite.glyph.origins=https://trusted-service.example,wss://trusted-service.example*
Choose services carefully|Every Glyph computer can request any path at an approved origin, including paths that accept writes. Use a dedicated service. Keep private data and admin controls off those origins.
Choose a destination rule|The optional *infinite.glyph.destinations* setting accepts a comma-separated list of numeric IP addresses or *public*, each with its own protocol and port. Omit the port to use the protocol default. A hostname can match a listed IP address when the protocol and port also match. An exact origin takes priority.
Limit the scope|For example, *https://public* allows ordinary public HTTPS destinations on port 443 only. Secure WebSockets need a separate WSS rule. Public rules exclude local services. Check the [operator guide](#guide/glyph-operators) to narrow access further.
Check the port|The local Hytale server allowed *localhost* on the approved port and rejected it on a different port. The computer followed a same-origin redirect and received a WebSocket echo from the local service. Separate URL checks accepted public IP addresses and rejected special-use addresses without contacting those destinations.`,
    { aliases: ['HTTP', 'HTTPS', 'WebSocket', 'WebSockets', 'Glyph web', 'web access', 'web access disabled', 'service not allowed',
      'http.get', 'http.post', 'http.request', 'http.checkURL', 'http.checkURLAsync', 'http.websocket', 'http_check', 'http_success',
      'http_failure', 'getResponseCode', 'getResponseHeaders', 'socket.getResponseHeaders', 'WebSocket headers',
      'http.websocketAsync', 'websocket_success', 'websocket_failure', 'websocket_message', 'websocket_closed',
      'Websocket connections are disabled', 'WebSockets disabled', 'Too many websockets already open', 'proxy offline', 'proxy connection failed',
      'HTTP redirects', 'same-origin redirect', 'blocked redirect', 'Request body is too large', 'Glyph upload limit', 'Glyph download limit',
      'Could not create a secure connection', 'WSS', 'certificate', 'X-Workshop', 'Set-Cookie', 'rom/apis/http/http.lua', 'HTTP API', 'infinite.glyph.origins', 'infinite.glyph.destinations', 'Domain not permitted', 'destination rules', 'public HTTPS', 'certificate hostname'] },
  )

  guide(
    'glyph-transfers',
    'Save and inspect files with wget and pastebin',
    'Download a file, inspect it before running and share a copy with a server-approved service.',
    '.*Terminal|.*Rover',
    `
Choose how to move the file|For text already in the editor, use [import and Transfer](#guide/glyph-input). To carry files between computers, use a [Disk](#guide/glyph-disks). Both options work without web access.
Check the service|Ask the server operator which services are approved. [Check an address](#guide/glyph-web) first. At the [shell prompt](#guide/glyph-shell), replace each placeholder below with your own value. Square brackets mark optional arguments. Leave out the brackets when typing.
Save a fresh copy|Send ~ls~ in the folder where you want the file. For a direct download, use *wget* followed by the approved URL and an unused filename such as *notes.lua*. Always supply a name if the URL path ends in a slash. Both *wget* and *pastebin get* refuse to overwrite an existing file.
Read before running|Send ~type notes.lua~ to check that the path is a *file*. Use ~cat notes.lua~ to read its contents or choose *Load* with that path to inspect it in the editor. If you trust the code, run the saved copy by name. Fetching it again could give you different code.
Check a transferred Rover job|Read the saved file and send ~help tunnel~ on the receiving Rover. The default ~tunnel 3~ ends two blocks ahead and can place the selected item in floor gaps. If a later step expects a chest at home or needs those gaps left open, change the command to ~tunnel 3 return~. Keep the original length when editing a longer job. See [tunnel routes](#guide/glyph-tunnel).
Keep a script moving|Check for ~dance~ without a number. It waits for a keypress and can move the Rover. Use ~dance 16~ for the old sixteen turns in place so the next line can run on its own.
Check the depth|Before starting a transferred script, send ~help excavate~ on the receiving Rover. Plain ~excavate 2~ includes the surface. Use ~excavate 2 below~ for the old deep cut underneath or ~excavate 2 1~ for one layer. Keep the original width when editing other jobs. [Check the starting corner and chest](#guide/glyph-excavate).
Check where pastes go|Send ~set pastebin.url~ to see the current setting. With an empty setting, *pastebin get* and *pastebin run* use *pastebin.com* over HTTPS only if the server allows it. A paste code can contain letters, digits, hyphens and underscores.
Use a custom service|If your operator supplies a plain-text service, use *set pastebin.url* followed by its approved base address. Glyph requests text with *GET* at *base/code* and sends uploads with *POST* to the base address. Changing this setting grants no extra permissions.
!Before you share|*pastebin put* sends the entire file. Check it for private information first. On Pastebin the upload is *unlisted*. Anyone with the link can read it. For a custom service, check who can read uploads with your operator.
For server operators|Public Pastebin uploads require access to the service and the operator’s own *GLYPH_PASTEBIN_KEY* environment variable on the server. Never type the key into a Terminal. [Check your server’s web rules](#guide/glyph-web).
!What does run do?|Both *wget run* and *pastebin run* execute downloaded code immediately as your Glyph computer, with any arguments you supply. There’s no pause for inspection. Download and review the file first.
Check a saved download|In a local Hytale server test, a Runic Terminal downloaded two files from an approved temporary service. *wget* saved *guide.txt* with the text “lantern bay”. With *pastebin.url* set to that service, *pastebin get* saved *note.txt* with “blue marker”. Use ~cat~ with your own filename to check what arrived.
Where was this checked?|Separate local tests covered overwrite protection and program arguments. Tests of the public Pastebin interface used simulated replies. No public service was contacted in those Pastebin tests.`,
    { aliases: ['web transfers', 'download a file', 'wget', 'wget run', 'pastebin', 'pastebin.url', 'set pastebin.url',
      'pastebin get', 'pastebin put', 'pastebin run', 'plain-text service', 'pastebin.com', 'GLYPH_PASTEBIN_KEY', 'unlisted paste'] },
  )

  guide(
    'glyph-devices',
    'Connect Glyph devices and identify their types',
    'Identify connected devices, move Water between tanks, check radio range and set Signal Relay outputs.',
    'Link_Port|Data_Cable|.*Radio|Chime|.*Display|Press|Disk_Dock|Signal_Relay|Field_Case',
    `
Identify a neighbour|Place a Display against a Terminal’s left side. At the [shell prompt](#guide/glyph-shell), send ~peripherals~. Look for ~left~ and ~monitor~ on the same line. The first is the device name and the second tells you what it does. One name can have several types.
Plan a larger screen|Use the [Display wall planner](#guide/glyph-display) to compare text scales and find where a Gilded Display sits in the wall’s Touch coordinates.
Reach a device by cable|Place a *Link Port* against the Terminal and another against the device. Join the ports with *Data Cable*. Send ~peripherals~ again and use the name shown for the remote device. See [the wired Display and Chime](#guide/glyph-ports) for an example. If a device is missing, check the [Hide and Share controls](#guide/glyph-sharing) on the port touching it. For a single face, [fit a Link Plate](#guide/glyph-plate).
Check for missing methods|Send ~peripherals~ to see the available types. Check *peripheral.getMethods(name)* for the device’s calls or *port.getMethodsRemote(name)* on a Link Port. A [server setting](#guide/glyph-operators) can hide individual methods or a whole type.
Check a Press|In the local server test, a directly connected Press and a cabled Press both kept their *printer* functions when *inventory* was hidden. Both reported ink and paper levels. Hiding only *pushItems* and *pullItems* left *size* and *list* available.
Find add-on devices|If a server add-on connects a block to Glyph, send ~peripherals~ to see sides, network names and types. A ~peripheral_hub~ can provide extra named devices. Glyph’s own [Link Port and Link Plate](#guide/glyph-ports) also have this type. Use *peripheral.find(type)* to find matches or *peripheral.wrap(name)* to select one by name. The add-on defines each device’s types and methods.
Optional sensors and manuals|A server add-on can supply Rover sensors and read-only folders. Run ~peripherals~ to find devices and ~ls~ to check mounted files. If the add-on mounts *manuals/help*, use *fs.copy("manuals/help","notes")* to copy that folder. Use a free destination on a writable drive.
Use a returned function|An add-on can return a function or a table of methods. Only call values the add-on identifies as functions. Read ordinary data directly. Glyph checks access each time you call one, even if you saved the function earlier. In a local server test, a claim blocked saved calls. They worked again when access returned and failed once the device was removed.
Handle a device error|If an add-on says “Gauge is busy”, wait a moment before trying another reading. A device can still answer the next call after an error. For “Peripheral call failed”, tell the server host which device you used and what you tried to do. The server log normally includes details. The host can [turn off logging for unexpected add-on errors](#guide/glyph-operators). Your Lua error stays the same.
Reconnect a device|If you lose access, your program receives ~peripheral_detach~. Calls through the old peripheral wrapper return ~nil~ while the name is missing. A separate function returned by an add-on can still raise an error. When access returns, wait for the ~peripheral~ event and call *peripheral.wrap(name)* again. Removing the add-on also detaches its devices. Send ~help peripherals~ for in-game tips.
Identify an audio device|A [Chime](#guide/glyph-speaker) appears as ~speaker~. A [Disk Dock](#guide/glyph-dj) appears as ~drive~. Check which side holds each one before choosing a playback command.
Set up a Basin|Face a spare Terminal. Place an empty @Kinetic_Basin on its left and a @Kinetic_Fluid_Tank with at least *1,250 mB* of Water on its right. Send ~peripherals~ and check both sides for ~fluid_storage~. At the [Lua prompt](#guide/glyph-startup), enter *basin = assert(peripheral.wrap("left"))* and then *water = assert(peripheral.wrap("right"))* on separate lines.
Fill two feeds in one call|Enter *water.pushFluid("left",1250,"Water")*. The return value is the total moved in millibuckets (mB). In this orientation the Basin stored *1,000 mB* in slot 3 and *250 mB* in slot 4. Both output slots, 1 and 2, stayed empty.
Read occupied slots|Try *for slot, tank in pairs(basin.tanks()) do print(slot, tank.name, tank.amount, tank.capacity) end*. Each number identifies a physical slot on the connected face. Empty slots are *nil*, so *ipairs* would stop at the first gap. Read *amount* and *capacity* in mB.
Check the Basin’s orientation|Slot numbers depend on which face you connect to relative to the Basin’s own orientation. A Terminal above the Basin sees the two feeds in slots *1 and 2*. A Terminal below sees them in slots *3 and 4*. After rotating the Basin or moving the Terminal, run the loop again and check *tank.name*. If several Terminals draw at once, use the amount each call actually returns.
Pull Water back|Enter *water.pullFluid("left",nil,"Water")* to retrieve as much Water as the tank can accept. The *nil* leaves the amount uncapped. In a separate test, a Circuitry @Circuitry_Fluid_Tank supplied Lava to slot 3. The same call skipped the Lava and drew Water from slot 4. Omit the third argument to accept any compatible liquid. A call can draw one liquid from several slots.
Draw from mixed storage|You can now keep Water and Lava together in a powered Drive behind a Lattice Interface if you have the optional Lattice mod. If a call empties the first liquid, it stops there. An uncapped draw of *600 mB of Lava* left all *800 mB of Water* in storage. Make a second call to move the Water.
Read an Interface after power changes|For a separate setup, put the Interface on the Terminal’s left and an empty Basin on its right. Enter *grid = assert(peripheral.wrap("left"))*. With the Interface offline, use *pairs(grid.tanks())* to find occupied slots. The test found liquid in slots 2, 4 and 9. Once the Drive was powered, the same connection showed a single fluid port in slot 1.
Choose a liquid by name|Each call moves one liquid, with or without a name. A powered Drive can hold several liquids even when the Interface lists only one. If it shows Lava first and you also have Water stored, use *grid.pushFluid("right", 125, "Water")* to send up to *125 mB* of Water to the empty Basin. Slot 1 can still show Lava.
Check the next liquid|After draining the first liquid, read *grid.tanks()[1]* again. The same slot can show a different liquid. Check for *nil* before reading its *name* and *amount*.
Check a stalled transfer|A full or incompatible destination returns *0*. If the tank you call is still connected, a missing target, a device without tanks, an invalid fluid name or a limit of zero or less raises a Lua error. A claim can block transfers in both directions.
Check which tank disappeared|If you lose access to the Basin itself, its saved *tanks*, *pullFluid* and *pushFluid* methods each return one ~nil~. Check the result before using *pairs*. For example, when a claim hid the Basin on the left, *basin.pullFluid("right",150)* returned ~nil~. Calling *water.pushFluid("left",150)* on the accessible tank raised an error.
Check the amount moved|Check the target with *peripheral.hasType("left","fluid_storage")*. Access can change between calls. In a program, use *local ok, moved = pcall(water.pushFluid, "left", 150)*. Only count the transfer if *ok and type(moved) == "number"*. A positive number tells you how many mB moved. A successful *pcall* with ~nil~ means the tank you called disappeared.
Check shared pipes|On the outlet face of an assembled Circuitry @Circuitry_Refinery with shared pipes, slot 1 can be empty while slot 2 holds the feed. Call *tanks()* again after changing the pipes. Closing the shared connection hid slot 2 in the server test. Reopening it revealed the same *300 mB* of Water. For a remote tank, try [filling a Basin over Data Cable](#guide/glyph-ports).
Choose a radio|By default, two ordinary Radios reach *64 blocks* in the same world when both antennas are at Y 96 or lower. The higher antenna sets the range, up to *384 blocks* at Y 319. A *Rift Radio* at either end removes that limit and can reach another world on the same server. Both computers must be active in loaded worlds. [Check your radio pair](#guide/glyph-radio).
Find the pocket radio|The [Gilded Pocket Terminal](#guide/glyph-console) starts with an ordinary radio named ~back~ with type ~modem~. It can [receive mail in your inventory](#guide/glyph-pocket) with its window closed. [Fitting a Chime](#guide/glyph-equipment) changes that type to ~speaker~ until you remove it.
Look for a Rune Relay|A [Rune Relay](#guide/glyph-relay) has type ~command~. The [Runic Terminal](#guide/glyph-runic) has its own *commands* API. Both blocks are server-issued. A [Signal Relay](#guide/glyph-signals) has type ~redstone_relay~ and reads signal levels and colours.
Send a coloured signal|Use [Bundled Wire](#guide/glyph-bundles) for up to 16 on or off channels. In the server test the receiver saw white and black together while its analogue input stayed at zero.
Try a shell command|Use [redstone probe and pulse](#guide/glyph-pulse) to check one side and send two short pulses without writing Lua.
!Separate analogue outputs|To set different signal strengths on different faces, you need both *Infinite API* and *Infinite Signals*. Each face takes a level from 0 to 15. Read a Terminal’s sides as you face its screen. A Signal Relay or Rover looks out from its front, so its right is on your left when you face it.`,
    { aliases: ['peripheral types', 'device types', 'analogue outputs', 'analog outputs',
      'peripheral_hub', 'device hub', 'add-on devices', 'compass_sensor', 'read-only mount', 'manuals/help/tips.txt', 'reconnect a device',
      'Gauge is busy', 'Peripheral call failed', 'missing methods', 'generic peripheral methods',
      'redstone_relay', 'energy_storage', 'fluid_storage', 'modem', 'turtle',
      'pushFluid', 'pullFluid', 'fluid_storage.tanks', 'basin.tanks', 'Glyph tanks', 'Glyph Basin', 'Glyph fluid transfer', 'Glyph shared pipes', 'missing tank', 'stalled fluid transfer',
      'grid.tanks', 'Glyph Interface fluids', 'one liquid per call', 'Glyph mixed storage', 'grid.pushFluid', 'choose a liquid by name',
      ...glyphDevices.rows.map(([type]) => 'Glyph ' + type)] },
  )

  guide(
    'glyph-runic',
    'Inspect blocks with a Runic Terminal',
    'Check a neighbouring Rune Relay and inspect blocks in loaded worlds. Learn which permissions you need to run a game command.',
    'Runic_Terminal|Rune_Relay',
    `
Start with server-issued hardware|The Runic Terminal and [Rune Relay](#guide/glyph-relay) have no Workbench recipes. Ask your server operator about availability. You can also [refit a plain server-issued Rune Relay](#guide/glyph-refit) with seven Gold Bars and one Cyan Crystal. This uses up the relay and grants no command permissions. The Terminal has a colour screen, [tabs](#guide/glyph-tabs) and the *commands* Lua API. Open the [console](#guide/glyph-console) with ~F~. You need *infinite.glyph.commands* to open the Runic Terminal. The server may also require Creative mode.
Find the right computer|The Runic Terminal controls its own devices. Neighbours and shared Link Ports cannot discover it as a computer. For chat events, remote access and activity counters see [the operator guide](#guide/glyph-operators).
Find positive X|Send ~exec getpos~ at the shell to see the Terminal’s X, Y and Z. Place the Rune Relay at *X + 1*, keeping Y and Z the same. Use the coordinate axis even if you turn the Terminal. The diagram shows an example with X starting at 17.
Check the block|Choose the last command in the table below and use *Send*. The three coordinates are relative to the Terminal. *~1 ~ ~* means one higher on X, unchanged on Y and Z. Check the returned block ID. In Lua, *commands.exec* returns success, a list of output lines and a count of 1 on success.
See what’s available|Send ~commands~ or use *commands.list()* in Lua. The built-ins are *getpos*, *dimension*, *getblock* and *testforblock*. The last two accept whole block coordinates or offsets. For these commands, choose accessible blocks in the Terminal’s world. Y runs from 0 to 319. X and Z run from −30,000,000 to 30,000,000.
Inspect nearby blocks|*commands.getDimension()* returns the Terminal’s world name. Omit the world name for local reads. Use *commands.getBlockInfo* for one block and *commands.getBlockInfos* for an area. The second example starts at the Terminal and ends at the Rune Relay at *X + 1*. Both corners count.
!Read another loaded world|A Runic Terminal can inspect blocks in another loaded world on the same server. Pass the world name as the last argument to *commands.getBlockInfo(x, y, z, world)* or *commands.getBlockInfos(x1, y1, z1, x2, y2, z2, world)*. These read-only calls need no Radio. They leave the Terminal in its own world.
Choose opposite corners|Give the two corners in either order on each axis. Select up to *4,096 blocks*, including both corners. The list starts at the lowest X, Y and Z. X changes first, then Z, then Y. In a *2 × 2 × 2* box the first four entries form the lower layer.
Check access before reading|Every block must be loaded and accessible to the original operator in the target world. In another loaded world, a single protected cell blocked both a direct read and a box containing it. After the claim was lifted, the same Terminal read all eight blocks with the higher corner first. Its local world name stayed the same. Native command permissions are unchanged.
Handle an unavailable block|Use *pcall* if the program should keep running after an error. With *local ok, block = pcall(commands.getBlockInfo, x, y, z, world)*, read *block.name* only when *ok* is true. Otherwise, print *block* for the reason.
Read the error|For *Invalid dimension name* or *Unknown dimension*, check the name and make sure that world is loaded. *Block unavailable* means a block is missing or access was denied. For *Co-ordinates out of range*, check the X, Y and Z limits above. For *Too many blocks*, split the area into smaller boxes.
Read a block|Both calls give you the same fields as a [Rover inspection](#guide/glyph-rovers). Use the single result or one entry from the list as *block*. Read *block.material*, *block.opacity* and *block.group*, then *block.state.rotation* and *block.state.facing*. Test the material tag with *block.tags[block.material]*.
Check Water above the Terminal|Start with an empty cell one block above the Runic Terminal. Add a Water source there and send the Water command below. In Lua use *commands.exec("testforblock ~ ~1 ~ Water")*. The local Hytale server confirmed that *commands.getBlockInfo*, *commands.getBlockInfos* and *testforblock* all identified the source as *Water*.
Read a shared cell|A solid block keeps its name when it shares a cell with liquid. The server returned *Rock_Stone* when stone was already there. With the Terminal’s coordinates in *x, y, z*, read *local block = commands.getBlockInfo(x, y + 1, z)*. Check *block.name* for the block and [block.fluid](#guide/glyph-liquids) for the liquid.
Wait for a result|*commands.execAsync* and *commands.async.dimension()* return a task number. Match that number in the ~task_complete~ event. Check both the task status and the command result before reading the output. Keep at most *16 commands* in progress per computer.
Read a rejection|In the local test, an unlisted command called *not-enabled* returned *false*, “Command not permitted” and *nil* for the count. Check the command list first. Use a single line of at most *512 characters*. Leave out control characters, semicolons and vertical bars.
!Choose permitted commands|If the server owner leaves *infinite.glyph.commands* unset, an approved Runic Terminal can use registered commands allowed by the operator’s permissions. Use an empty value to disable native commands or [set a list of command names](#guide/glyph-operators) to restrict automation.
Run after logout|A Runic Terminal that an authorised player booted locally can keep running permitted commands after that player signs out. A visitor typing at the console cannot grant new permissions.
!Approve each placed Terminal|Approval for native commands belongs to the placed Runic Terminal. Have an authorised operator boot it once at its console. Approval survives *os.reboot()*, a section unload and reload, and a server restart. Every command checks the operator’s current permissions.
!Moving a Runic Terminal|Placing the dropped computer elsewhere kept its serial and *startup.lua*. The item carried no approval. Have an authorised operator boot it again at the new location. A replacement at the original location also needs fresh approval.
Read RailSpeed as an operator|The optional last example uses Kinetic. In the local Hytale test, the server allowed the *kinetic* command. A simulated player with *infinite.glyph.commands* and *kinetic.inspect* booted the Runic Terminal locally. The Terminal read the server’s *RailSpeed* setting. The first three examples work with extra commands off.
Check what this boot allows|*commands.list("kinetic")* lists the permitted subcommands. Look for *settings* before running the query. World commands use the Terminal’s world by default.
Check the limits|The Terminal waits up to 15 seconds for a native server command and collects up to 64 reply lines of 512 characters each.`,
    { aliases: ['Runic Terminal', 'Glyph_Runic_Terminal', 'Runic commands', 'commands', 'exec', 'exec getpos',
      'getpos', 'dimension', 'getblock', 'testforblock', 'commands.exec', 'commands.execAsync', 'commands.list',
      'commands.getBlockPosition', 'commands.getDimension', 'commands.getBlockInfo', 'commands.getBlockInfos',
      'commands.getEntities', 'entity selectors', 'Runic entities', 'hytale:chicken', 'hytale:player', 'entity tags',
      'entity worlds', 'entity dimension', 'distance=0..', 'help commandsapi',
      'exec testforblock ~ ~1 ~ Water', 'Runic Water check', 'Runic world reads', 'opposite corners', 'Block unavailable',
      'commands.async.dimension', 'task_complete', 'Command not permitted', 'infinite.glyph.commands',
      'commands.kinetic.settings', 'kinetic.inspect', 'Runic RailSpeed', 'Runic after logout', 'Runic approval', 'moving a Runic Terminal', 'offline Runic commands', 'operator commands', 'native server commands'] },
  )

  addLesson(guide, 'operators')

  guide(
    'glyph-relay',
    'Save a block check on a Rune Relay',
    'Use a Rune Relay to check for the Runic Terminal next to it. The local server restored the saved command after restart and ran it successfully.',
    'Runic_Terminal|Rune_Relay',
    `
Use a fresh relay|Both blocks require server-issued hardware. If you [made the Terminal in Rover Cargo](#guide/glyph-refit), you need a second Rune Relay for this example. Place a single Rune Relay next to a [Runic Terminal](#guide/glyph-runic), one block toward positive X. Keep their Y and Z coordinates equal. At the Terminal, send ~peripherals~ and look for the type ~command~.
Check the starting point|The Terminal looks toward positive X to find the relay. The relay runs its own instruction from *its own block*. To look back at the Terminal, it uses *~-1 ~ ~*. Turning a block does not change these offsets.
Read before replacing|In the Terminal’s [Lua editor](#guide/glyph-console), use *peripheral.find("command")* to find the relay. *getCommand()* reads its saved line. *setCommand(line)* replaces it without running it. The first example protects a different line already on the relay. Use an empty relay if the check stops.
Watch the dial|*runCommand()* submits the stored instruction. The [front dial spins](#guide/glyph-workshop) on an approved submission. Check the result to see whether the block matched. Expect *true* on a match or *false* and a reason on failure. The server test also confirmed that the relay rejected a command outside the permitted list.
Check it after restart|Keep the blocks in place and run the second example. It reads the saved instruction and checks the Terminal again without saving a new line. The same test passed after a full server restart. You can repeat the read on a running server.
!Which permissions carry over?|Only the command text is saved on the relay. The [Terminal permission rules](#guide/glyph-runic) apply when the computer submits it. Saving a command or restarting the server grants no operator access. For native commands on an ordinary Terminal, the operator must set an explicit command list. The authorised player must be online in that world.
Choose the right relay|A [Signal Relay](#guide/glyph-signals) has type *redstone_relay* and handles signal levels. To pass radio messages between stations, use [repeat](#guide/glyph-repeat).`,
    { aliases: ['Rune Relay', 'Glyph_Rune_Relay', 'saved relay', 'command peripheral', 'peripheral.find("command")',
      'setCommand', 'getCommand', 'runCommand', 'relay restored', 'relay ok'] },
  )

  guide(
    'glyph-pulse',
    'Probe a signal and pulse one colour',
    'Use shell commands to flash blue twice while red stays on and the right analogue output holds at 12.',
    'Terminal|Gilded_Terminal|Signal_Relay',
    `
Start with a clear side|Use a spare Terminal with no machinery attached to its right side and all outputs off. Use matching builds of *Infinite API*, *Infinite Signals* and *Infinite Glyph*. To carry the colours to another Terminal, connect [Bundled Wire](#guide/glyph-bundles) to the right.
Read a side|At the [shell prompt](#guide/glyph-shell), send ~redstone probe top~ for the top input and output. The probe also shows the incoming colour mask when any colours are on. Send ~redstone probe~ for active inputs and incoming colour names. Use ~redstone probe all~ for all six sides with levels and masks.
Set the outputs|Use the commands below in order. Set the right analogue output to *12*, turn on blue and red, then switch blue off. The right side is now sending red and level 12.
Pulse blue|After *redstone pulse*, give the side, an optional colour, the number of pulses and the length in seconds. The example uses two pulses of *0.1 seconds* each with the same time off between them. The local Hytale test confirmed red and level 12 stayed on as blue pulsed and went off.
Time a plain pulse|Leave out the colour for the analogue output. With no timing arguments you get one half-second period, from 15 and back to 0. The first 0.25 seconds are on and the next 0.25 seconds are off. Try ~redstone pulse right 2 1~ on a spare side. Each one-second period has half a second on and half a second off. The command waits through the last off interval. Check older programs that used this number for the time on.
Stop a pulse|In the two-Terminal server test, *Stop* returned a plain pulse to zero. During a blue pulse it switched off just blue. The receiving Terminal still read red and level 12.
Clear the side|Send ~redstone right 0~ to clear the analogue level. Red stays on until you switch it off separately with the last command. Check for other active colours before reconnecting equipment.
Finish a command|In [Keys](#guide/glyph-input), type ~redstone pu~ and press *Tab* to complete *pulse*. To watch an input from a program, try the [Signal Relay loop](#guide/glyph-signals).`,
    { aliases: ['redstone probe', 'redstone set', 'redstone pulse', 'pulse blue', 'Glyph signal commands',
      'redstone probe top', 'redstone probe all', 'redstone pulse right 2 1', 'pulse period', 'stop a pulse', 'redstone set right 12', 'redstone pulse right blue 2 0.1', 'redstone right 0'] },
  )

  guide(
    'glyph-bundles',
    'Send colours between Terminals on Bundled Wire',
    'Connect two Terminals with three pieces of wire. The local Hytale server test confirmed a white and black signal, a red reply and a final lime signal.',
    'Terminal|Gilded_Terminal',
    `
Choose the connection|Use [Bundled Wire from Signals](#guide/bundles) for sixteen colour channels that switch on or off. Use [Data Cable and Link Ports](#guide/glyph-ports) for wired devices and messages, or [Radios](#guide/glyph-radio) for wireless messages. This example uses matching versions of *Infinite API*, *Infinite Signals* and *Infinite Glyph*.
Build the line|Place two fresh Terminals facing the same way. Leave three spaces between them. Put a stone block under each space and lay one @Signals_Bundled_Wire on each stone. The left Terminal connects through its *right* side. The right Terminal connects through its *left* side. Keep other signal sources off this wire.
Start on the right|Run the receiver first. It waits for a ~redstone~ event if the wire is quiet. Each change wakes the program so it can check which colours are on. The receiver reads the whole bundle with *rs.getBundledInput("left")* and checks for black with *rs.testBundledInput("left", colors.black)*.
Send from the left|Run the sender. *colors.combine* joins white (1) and black (32768). The receiver prints *32769* and *true*. Its *rs.getAnalogInput("left")* stays at 0. The number 32769 describes which colours are on. Ordinary analogue signals use a level from 0 to 15.
Watch the reply|The receiver switches on red. The sender sees that reply and replaces white and black with lime. The receiver sees red and lime together, then clears its red output. Look for “reply ok” on the left and “bundle ok” on the right. The wire now carries just lime (32).
Clear the line|Run the last example on the left. Passing 0 to *rs.setBundledOutput* switches off every colour sent from that side. The receiver clears its own red output. With both ends clear, the server test read *0* on the receiver. If you stopped the receiver while red was on, run the same line there with *left* in place of *right*.
Read the signal from further away|To monitor a device beside the wire, [connect a Signal Relay](#guide/glyph-signals) to a Terminal through two Link Ports and Data Cable.
Try a pulse at the prompt|On a separate Terminal, [send two short blue pulses](#guide/glyph-pulse) while leaving another colour and the analogue level alone.
!What is my Terminal sending?|Read *rs.getBundledOutput* for the colours this Terminal sends on one side. *rs.getBundledInput* reads the connected wire, which combines the active colours from both ends. A colour stays on while either end is sending it.`,
    { aliases: ['Glyph Bundled Wire', 'bundled signals', 'colour channels', '32769', 'colors.combine', 'redstone event',
      'rs.setBundledOutput', 'rs.getBundledOutput', 'rs.getBundledInput', 'rs.testBundledInput', 'bundle ok', 'reply ok'] },
  )

  guide(
    'glyph-signals',
    'Read a Signal Relay over Data Cable',
    'Watch a Signal Relay pick up level 11, then black, then two clear inputs. The same program works beside the relay or through Link Ports.',
    'Terminal|Gilded_Terminal|Signal_Relay|Link_Port|Data_Cable',
    `
Connect the sender|Use matching versions of *Infinite API*, *Infinite Signals* and *Infinite Glyph*. Stand facing the screens. Put the sending Terminal on your left with the *Signal Relay* beside it, both facing you. The Terminal’s *right* side touches the relay’s *right* side. Start with all outputs off.
Check the view|Read a Terminal’s sides as you look at its screen. A Signal Relay names its sides looking out from its front, like a [Rover](#guide/glyph-rovers). The relay’s right is on your left. Use *"right"* in both programs for the faces that touch.
Connect the reader|Put a [Link Port](#guide/glyph-ports) on the relay’s *left* side, to your right as you face it. Continue the row with one Data Cable, another Link Port and the reading Terminal. The cable carries calls to the relay. The sender and relay exchange signals directly where they touch.
Find the relay|Send ~peripherals~ on the reader. Look for one ~redstone_relay~. For a shorter setup, put the reader directly against the relay’s *left* side and leave out both ports and the cable. Keep the same programs.
Drive the next wire|A Terminal or Signal Relay reads a powered wire even if the switch was already on when you placed it. Neither repeats that input automatically. Set the output on the side facing the lamp from Lua. Breaking the device disconnects the signal.
Run the sender first|Use *Copy Lua* to put the first program in the left Terminal’s [editor](#guide/glyph-console). Choose *Run*. The sender waits for level 4. Run the second program on the reader to set that level on the relay’s right face.
Follow the replies|The reader asks for each change by sending 4, 6 and 9 in turn. It switches off its last output when it sees two zeroes.
Check both screens|The local Hytale server ran both programs with a direct connection and again over Data Cable. In both layouts the reader printed *11 0* for level 11, *11 32768* with black added, then *0 0*. Look for *sender cleared* and *relay cleared*. Both layouts still need a check in the retail client.
Read both inputs again|*os.pullEvent("redstone")* gives no side argument. The event can come from another input. Check the relay before waiting and after every event. *relay.getAnalogInput("right")* reads the level. *relay.getBundledInput("right")* reads all [colour channels](#guide/glyph-bundles). Use *relay.testBundledInput("right", colors.black)* to see whether black is among them.
Probe the Terminal itself|At the shell prompt, [redstone probe](#guide/glyph-pulse) reads the Terminal’s own sides. Keep using the relay object to read a remote face.
!Did you stop partway through?|Stop both programs before resetting them. On the sender, set the right analogue and bundled outputs to 0 with the last two output calls in its program. On the reader, find the relay again and call *relay.setAnalogOutput("right", 0)*.`,
    { aliases: ['Signal Relay events', 'wired Signal Relay', 'relay.getAnalogInput', 'relay.getBundledInput',
      'relay.testBundledInput', 'relay.setAnalogOutput', 'os.pullEvent("redstone")', 'relay cleared'] },
  )

  guide(
    'glyph-display',
    'Join Displays and read Touch coordinates',
    'Build a Gilded Display wall. Write across two tiles, read a touch on the second one and add a row while your program runs.',
    '.*Display|.*Terminal',
    `
Build a rectangle|Use matching [Displays](#guide/glyph-recipes) facing the same way, edge to edge, up to *8 wide × 6 high* by default. Fill every gap. Ordinary Displays are monochrome. Gilded Displays have colour and Touch. The two tiers stay separate, even when they touch.
Touch the front|Aim at a cell on the front of a *Gilded Display* within eight blocks and press *Use* to trigger *monitor_touch*. Crouch and press *Use* for the enlarged page. For a floor or ceiling, make both panels face up or down together.
Connect the first row|Start with two fresh Gilded Displays side by side and room for a row below. Place a Gilded Terminal against the left tile so that the wall is on the Terminal’s right. Send ~peripherals~ at the [shell](#guide/glyph-shell) and look for ~right~ and ~monitor~. In the server test, an ordinary Display beside the pair stayed separate.
Try the shell on a spare Display|Changing the text scale clears the whole wall. Send *monitor scale right 0.5* for small letters, then *monitor right hello Ada*. Look for “Hello, Ada!” on the Display. Replace *right* with the side or [network name](#guide/glyph-ports) shown by ~peripherals~. Use ~help monitor~ for commands and ~help monitors~ for Lua.
Return to the starting size|Send *monitor scale right 1* before the wall exercise. The planner can make a command for any of the ten scales, from 0.5 to 5 in half steps. Larger text leaves room for fewer characters.
Save a file by touch|Send *monitor right edit label.lua* to use the [on-screen editor](#guide/glyph-editor) on this wall. Type on the computer and tap *Save* on the Display.
Read the default grid|At scale 1, one Display holds *7 × 5* characters, two side by side hold *18 × 5* and three hold *29 × 5*. At scale 0.5 a single tile holds *15 × 10*. The wall rounds as one screen, so neighbouring tiles can have different numbers of cells.
Choose the fine grid|The first and third examples call *m.setFineGrid(true)* or its equivalent to use the older, denser layout. Check with *m.getFineGrid()* and restore normal spacing with *m.setFineGrid(false)*. Older saved screens can already be in fine mode.
Count characters|On the fine grid at scale 1 each tile holds *29 × 12* characters, so the pair holds *58 × 12*. At scale 2 each tile holds *14 × 6*, giving *28 × 6* for the pair. Each fine tile rounds down separately.
Change text size|Use ~m.getSize()~ for the wall’s width and height and ~m.getTextScale()~ for its scale. Choose half steps from 0.5 to 5. Changing scale with ~m.setTextScale(2)~ clears the text. Use a spare wall for the first example.
Write across the join|Run the first example in the [Lua editor](#guide/glyph-console). A window starts at column 10 and writes *leftRight* across the join. The left tile holds *leftR* and the right tile holds *ight*. The program turns on the blinking cursor with ~m.setCursorBlink(true)~. Read its setting with ~m.getCursorBlink()~.
Touch the second tile|After “joined ok”, open the right-hand Gilded Display and touch its top-left corner. The wall starts at *(1, 1)*. At scale 2 the second tile starts at *(15, 1)*. A simulated tap in the server test sent ~monitor_touch~ with ~right, 15, 1~. These values give the connection name, column and row. Look for “offset ok” on the Terminal.
Add a second row|Place a matching Gilded Display beneath each of the first two. On ~monitor_resize~, call ~m.getSize()~ again using the same connection. The wall now holds *28 × 12* characters at scale 2. In the server test the same program wrote “low” at the start of row 12 and printed “resize ok” on the Terminal. Use *Stop* to cancel the wait.
Redraw after resizing|A change in the number of rows or columns clears the Display wall. On *monitor_resize*, read *getSize()* and redraw. Breaking a panel changes the layout and can split the wall into independent screens. A [Rover](#guide/glyph-move) can fill the gap with a matching Display using *turtle.place()*.
Reconnect after an unload|If a chunk section unloads, leave the panels in place. The wall can disconnect even if part of it is still visible. A claim on a single panel can also block access. On *peripheral_detach* for your side, stop writing. Wait for *peripheral* on that same side, call *peripheral.wrap(side)* again and check the size and cursor before writing.
Share the glass|All Terminals on a wall share the cursor, blink, ink, background, palette and scrolling. Calling *clear()* erases everyone’s work. Use *peripheral.isPresent(side)* to check the connection.
Keep messages in order|Use one Terminal to write the whole message, or take turns. If each Terminal has its own row, let it finish both *setCursorPos* and *write* before the next one starts. In a server test, eight Terminals wrote one letter each at the shared cursor. All eight letters appeared, but their order varied.
Change the palette|*setPaletteColor* changes the colour of a palette entry everywhere it is used. *getPaletteColor* returns its red, green and blue components. A new [window](#guide/glyph-windows) copies its parent’s palette. That’s why the first example sets the wall’s white entry to blue before creating the window. Showing the window again restores its own colours to the wall. For the original value use *term.nativePaletteColor*. The spellings *setPaletteColour*, *getPaletteColour* and *term.nativePaletteColour* also work.
Check the live screen|Stand close to the front of a Terminal or Display. The screen shows text, backgrounds and the blinking cursor. Gilded screens draw RGB text with 8 bits per colour channel. Use *getPaletteColor* in Lua to check the original fractions. Ordinary screens use shades of grey.
What survives a restart|Leave the wall assembled and keep its grid size unchanged. Saves preserve text, ink, backgrounds and the cursor at all ten scales on both the normal and fine grids. In the local test, the wall kept its text and custom blue palette entry after a full server restart. The second example restored the original white and switched off the blinking cursor. To see two Terminals share one cursor, try [resuming on the far tile](#guide/glyph-panels) with a fresh pair of Displays on the normal grid.
Try the last cell|For the third example, use one spare Gilded Display on the right. On the fine grid at scale 0.5 the panel holds *58 × 24* characters. Open it and tap the *X* on red at the bottom right. The server received *(58, 24)* and sent the letter and red background to a simulated visitor. The program resets the scale to 1, which clears the panel.
Prepare for a tap|Use one spare Gilded Display on the right. Changing scale clears it. Send ~lua~ at the shell, then enter *m = peripheral.wrap("right")*, ~m.setFineGrid(true)~ and ~m.setTextScale(1)~ on separate lines. Check ~print(m.getSize())~ for *29* and *12*. Send ~exit()~ to return to the shell. The normal grid at scale 1 has only five rows, so it misses a tap on row 9.
Run a program on the Display|Save the fourth example as *touch.lua* on a fresh drive. Send ~monitor right touch.lua~ to run it on a single Gilded Display at scale 1 with the fine grid still enabled. Tap column 7, row 9, then add a matching tile alongside. The Terminal shows *Running touch.lua on monitor right*. Look for *Workshop* on the wall after both the tap and resize.
Handle a tap once|The program can read *monitor_touch* first. If it’s waiting for a click or any event, it also gets ~mouse_click~ and then ~mouse_up~ for button 1. Each tap starts its own 0.1 second timer for the release. Two quick taps can both land before the first release. Use one kind of press per action so one tap only buys one item or flips one switch.
Handle a resize during a tap|On the chosen Display, *monitor_resize* also triggers ~term_resize~. The last example uses queued events to resize before the release arrives. Place the new *touch.lua* on the drive first. It uses *parallel.waitForAll* so either event can come first. An older copy waiting for release before listening for a resize can get stuck. Use *Stop* and save the new version if that happens.
Recover a running program|When a *monitor* program gets *peripheral_detach* for its Display, pause drawing and save what you need to redraw. While disconnected, a redirected *term.write* returns one ~nil~ and draws nothing. *pcall* still succeeds because Lua raised no error. Wait for *peripheral* on the same side, check that the device is a *monitor*, then redraw.
Replace a panel|In the local server test, the app wrote to a second tile and saved when the first tile was removed. The same app resumed writing on the replacement wall and showed *Bridge* without a restart. A missing program name appears on the Terminal and leaves the Display alone.
Read a coloured cell|With the updated local Infinite API, a Terminal, Pocket Terminal or Display shows each character in its own fixed cell with a background. The Display uses a separate grid for each of the ten text scales. Try [drawing with two brushes](#guide/glyph-paint) on a Gilded Terminal.
If letters are missing|Glyph uses native text labels by default, keeping one character per cell. The placed Terminal’s grid was readable in the Hytale 0.8.3 client check. For missing text, check the [font setting](#guide/glyph-operators).
Check a full wall|An *8 × 6* Gilded wall holds *82 × 40* characters on the normal grid at scale 1 or *164 × 81* at 0.5. The fine grid at 0.5 holds *464 × 144*. The shared writing and scrolling tests ran on the server only.
Plan a larger wall|Server owners can set *infinite.glyph.displayWidth* and *infinite.glyph.displayHeight* from 1 to 32 tiles each. If you exceed either limit, the rectangle splits into separate walls. For example, a *3 × 2* rectangle splits under a *2 × 1* limit.
Raise the limit on an existing wall|In a local server upgrade, raising the limit from *8 × 6* to *32 × 32* left an isolated *8 × 6* wall intact. It kept both corner letters, the cursor position, ink and blink. Changing the wall’s actual dimensions clears its text. Save your drawing program before adding or removing tiles.
Find the last cell|In the wall planner, set both dimensions to 32 and scale to 0.5. Choose column 32 and row 32. A *32 × 32* wall holds *676 × 451* characters on the normal grid or *1,856 × 768* on the fine grid. On the normal grid a simulated tap at the bottom right of tile 1,024 sent *(676, 451)*. The server retained the corner letters and cursor across a restart. Client performance at that size remains unverified.
See the lettering|Face the front of the wall. The server sends text within *65 blocks* by default. Server owners can change *infinite.glyph.screenDistance* from 16 to 1,024 blocks. The area must be loaded. The client’s view distance can shorten that range. Stay within eight blocks to interact.
If text lags behind|On a busy server, wall lettering and the open Display page can lag behind Lua and saves. A queued wall keeps its place and shows the newest pending text. If you write A then Z before the update goes out, viewers may see Z directly. Redraw only when values change.
Compare two views|The server uses the same set of wall updates for everyone in a refresh. Two simulated viewers received matching text with both a one-byte allowance and no shared limit. The timing and appearance on physical screens still need a client check.
Set the update allowance|The default [startup setting](#guide/glyph-operators) is *-Dinfinite.glyph.displayBandwidth=1000000*. All worlds share *1,000,000 logical bytes every 50 ms*. A wall costs *2 × columns × rows + 48* bytes per update, counted once for all viewers. A *7 × 5* character grid costs *118 bytes*. The last wall can finish even if it exceeds the allowance. Set the value to *0* to remove the shared limit. Models can still arrive in stages for each player.
Read one tap from two Terminals|Place a Terminal at each end of an *8 × 6* Gilded wall, both facing the same way as the Displays. On the normal grid at scale 1, open tile 48 with *Use* and tap its bottom-right cell. Both Terminals receive *monitor_touch*. The left Terminal gets ~right, 82, 40~ and the right Terminal gets ~left, 82, 40~. The side identifies the connection. Both count from the wall’s top left.
What the server checked|Two simulated visitors tapped the first, middle and last cells of every panel of that 48-tile wall at normal scales 0.5, 1 and 5 and at fine scale 0.5. Both Terminals received the same coordinates. Key bindings, pointer reach and legibility still need a game client check.`,
    { aliases: ['Display wall', 'monitor wall', 'wall planner', 'Gilded Touch', 'Touch coordinates', 'monitor_touch', 'monitor_resize',
      'text scale', 'fine grid', 'setFineGrid', 'getFineGrid', 'setTextScale', 'getTextScale', 'm.getSize', 'cursor blink', 'setCursorBlink', 'getCursorBlink',
      'getPaletteColor', 'setPaletteColor', 'getPaletteColour', 'setPaletteColour', 'term.nativePaletteColor', 'term.nativePaletteColour',
      'joined ok', 'offset ok', 'resize ok', 'screen face', 'live screen', 'in-world lettering', 'missing letters', 'native text labels', '16 inks', 'RGB text', 'exact RGB lettering', 'aim at a cell',
      'half scale', 'last cell', 'fine touch', 'touch.lua', 'monitor right touch.lua', 'term_resize', 'Display background', 'tap timing', 'resize during a tap',
      'monitor scale', 'monitor scale right 0.5', 'monitor right hello Ada', 'help monitors', 'Display disconnect', 'reconnect a Display', 'unloaded wall', 'redirected write', 'replacement wall',
      'displayWidth', 'displayHeight', 'screenDistance', 'wall limits',
      'displayBandwidth', 'infinite.glyph.displayBandwidth', 'Display update limit', 'Display lag', 'infinite.glyph.displayWidth', 'infinite.glyph.displayHeight', 'infinite.glyph.screenDistance'] },
  )

  addLesson(guide, 'panels')
  addLesson(guide, 'windows')

  guide(
    'glyph-paint',
    'Draw and save a picture in Gilded paint',
    'Make a three-cell picture, undo an erasure and check the saved colours in Lua. The local Hytale server test confirmed the transparent cell, both colours and reopening the file.',
    'Gilded_.*',
    `
Start a new picture|Use a *Gilded Terminal*. Send ~cd /~ and ~ls~ at the [shell](#guide/glyph-shell). If *crest.nfp* is free, send ~paint crest.nfp~. If it already exists, use a fresh name in the command and the Lua example. The built-in program lives in *rom/programs/fun/advanced* on [Gilded computers](#guide/glyph-rom).
Choose a filename|For a new name with no dot in its path, *paint crest* adds *.nfp* by default. Existing files and paths containing a dot keep their names. Check with *set paint.default_extension*. For an exact name, use *settings.set("paint.default_extension", "")* and *settings.save()* at the [Lua prompt](#guide/glyph-startup). Keep *crest.nfp* for the example below.
Choose two brushes|The left button starts with white. The right button starts as an eraser. In the palette on the right, click a colour to set the left brush or right-click to set the right brush. Look for *L* and *R*. Draw on the canvas with the same button. The dotted swatch selects the eraser.
Copy the first row|Keep the default brushes for the first mark. Leave column 1 empty and left-click column 3 to draw white. Left-click the orange swatch at the top right of the palette. Left-click column 2, then right-click the same cell to erase it. Choose *Undo* to bring orange back. If a [tab bar](#guide/glyph-tabs) is visible, start counting rows below it.
Use the controls|Click *Save*, *Undo* or *Quit* along the bottom. With [Keys](#guide/glyph-input) open, use ~S~, ~Z~ or ~Q~ for those actions. To paint a line, choose *Drag*, click along the line and choose *Release*.
Use the menu|Tap *Ctrl* once to open the menu with *Save* highlighted. The arrow keys cycle through *Save*, *Undo* and *Quit*. Press *Enter* to choose or *Escape* to close the menu. With the menu closed, the arrows pan the canvas. For a quick undo, press *Ctrl*, *Right*, then *Enter*.
Save and reopen|Press *Ctrl* then *Enter* to save. Look for *Saved* before choosing *Quit*. Send ~paint crest.nfp~ again to reopen the picture. Quit before running the Lua check below.
Quit with changes|The choices are *Save*, *Discard* and *Back*. The confirmation starts on *Back*. Press *Enter* to return to the drawing. From *Back*, press *Left* then *Enter* to discard changes, or *Right* then *Enter* to save and quit.
!If the Disk is full|If a replacement picture exceeds the Disk’s capacity, Paint keeps the original file intact and leaves the drawing open. Undo a change that enlarged the picture or free up space, then choose *Save* again. Look for *Saved*. Older versions could leave an existing *.nfp* file empty after a refused save. Updating cannot restore those lost pixels. Use a backup if you have one.
Make a working copy|To edit a copy while keeping the original on a [Disk mounted as disk](#guide/glyph-disks), send ~cd /~ and ~drive /~ to check space on the computer. Use ~ls~ to find a free name. If *crest-work.nfp* is free, send *cp disk/crest.nfp crest-work.nfp*. Once the copy succeeds, send *paint crest-work.nfp* to edit it.
Read the picture in Lua|Run the first example from the top of the drive. *paintutils.loadImage* returns rows of colours. The first cell is transparent, with value 0. The next two hold *colors.orange* and *colors.white*. Use *paintutils.drawImage* to draw the picture over another background. Transparent cells leave the background visible.
Frame a sign|The second example works without a saved picture. *paintutils.drawFilledBox* fills the rectangle between two corners, including both endpoints. *paintutils.drawBox* colours just the border. Draw the lettering last because a fill replaces the cells it covers.
Read a coloured text row|The [cc.image.nft module](#guide/glyph-modules) keeps the letters in *text*. Each character has one ink digit in *foreground* and one paper digit in *background*. Here *0* means white and *b* means blue. Both examples ran on the local Hytale server. The second checked the four letters *GATE*, the white ink *0000* and the blue background *bbbb* before drawing the frame and sign.
!Painting by touch|A [Gilded Display](#guide/glyph-display) tap acts like the left button when you start a program with ~monitor~. Use a Gilded Terminal for the right-click eraser in this example.
What the server checked|In local Hytale tests, a Gilded Terminal and a Gilded Rover kept the original picture after a refused save and accepted a smaller edit. A simulated player used the Terminal menu to undo, save and reopen a picture. On a Gilded Rover, a client check confirmed that tapping *Ctrl* opened the Paint menu. *Q* returned to the prompt. Other shortcuts, pointer controls and final appearance still need checking.`,
    { aliases: ['Glyph paint', 'Gilded paint', 'paint program', 'paint crest.nfp', 'crest.nfp', 'nfp', 'paintutils.loadImage',
      'paintutils.drawImage', 'paintutils.drawBox', 'paintutils.drawFilledBox', 'nft.parse', 'nft.draw', 'coloured sign', 'NFT row',
      'rom/programs/fun/advanced', 'paint.default_extension', 'paint extension', 'two brushes', 'paint undo', 'Paint menu', 'Paint Disk full', 'Paint backup', 'Paint save failed', 'transparent cell'] },
  )

  guide(
    'glyph-radio',
    'Check radio range and send a Lua table',
    'Check radio range, download checkin.lua for two computers or send a Lua table between stations. Try a reply from another loaded world.',
    '.*Terminal|.*Radio|Signal_Relay',
    `
Send a message first|For two nearby computers try [Radio or Rift Radio](#guide/glyph-wireless). Use the read-only panel on a placed Radio to see the local range, position, active computers and open channels.
Check the height|With default settings, two ordinary Radios in the same world reach *64 blocks* when both antennas are at Y 96 or lower. Above Y 96, each extra block of height on the higher antenna adds about 1.435 blocks of range, up to *384 blocks* at Y 319. The planner uses the exact increase of 320 blocks over 223 levels.
Measure the gap|Take the difference between the radios’ X coordinates and do the same for Z. Enter each gap as a positive number or zero. Use the Y of each *Radio block*. The planner includes the vertical gap and compares the full straight-line distance before rounding.
Start with two Radios|If the link is in range, one Radio on top of each Terminal is enough. For a longer trip, the [ridge relay](#guide/glyph-repeat) found the host *weather* and carried its reply across two 144-block hops in the local server test.
Find a name|With rednet open, *rednet.lookup("mail", "quarry")* sends a network request to find another computer. Add *0* as the third argument to check direct links only. Try [finding a mail host and confirming delivery](#guide/glyph-rednet).
Watch a transmission|In the [workshop previews](#guide/glyph-workshop), the ordinary Radio’s beacon dips and three indicator lights move when it sends. The Rift Radio’s prism floats continuously. Check for a reply to confirm that the other computer heard you.
Cross between worlds|Put a *Rift Radio* at either end to reach another world or cover any distance. The other end can use any wireless radio, including the one in a Gilded Pocket Terminal. Keep both computers active in loaded worlds on the same server.
Send a message to your pocket|Try [the carried Pocket example](#guide/glyph-pocket). Start the listener on the Pocket’s back Radio on channel *1761*. Send “north gate” from a Radio on top of the workshop Terminal. The listener writes *mail* on the Pocket’s own drive. Reopen that Pocket and send ~cat mail~ to check delivery.
Read a modem’s range|Wrap a Radio as *modem* and call ~modem.getRange()~ for its own range in blocks. The larger of the two readings sets the range for both directions. A Rift Radio returns ~math.huge~ and a wired [Link Port](#guide/glyph-ports) returns ~0~. The server ran the range example with a Radio on top.
Check the weather|Rain and storms leave the default range unchanged. Server operators can set different low and high ranges for storms. If your link changes during a storm, run the *Read a Radio’s range* example at both ends and select *Radio readings* in the planner. Ordinary rain uses the usual range.
Compare two sites|Choose *Storm and rain* in the planner. A Hytale server test used simulated local weather reports at adjacent antennas. With custom settings the storm side read *16 blocks* and the side in ordinary rain read *64 blocks*. Swapping the reports swapped those readings. The planner uses the larger range in both directions. Forced rain overrode both reports, giving 64 blocks at both ends. A missing report used the ordinary range.
Reconnect after a swap|A Radio or Rift Radio placed on the same face starts with its channels closed. Check the side with ~peripherals~ and wrap the replacement again. For a Radio on top, run ~rednet.open('top')~ again and reopen any raw channels you use. Other Radios keep their channels.
Close one service|In a program, *rednet.close("top")* stops rednet on that Radio. A separate channel can still be listening. In the two-Terminal server test, channel *730* kept receiving and replying while the named host was unreachable. Use *rednet.open("top")* to reconnect. To retire only a host name, pass its protocol to *rednet.unhost*. Other channels stay open. See the [mail walkthrough](#guide/glyph-rednet) for an example.
Try two sides of one Terminal|For a short test, put one Radio on the left and another on the right. The local server delivered a raw message between them on channel *3741*. The receiver reported *right*, the message *nearby* and a distance of *2 blocks*. You can use the last example below without building another station.
Choose a channel|Use a whole number from *0 to 65535* inclusive for both the channel and the reply channel. Each modem can listen on *128 distinct channels* at once. Calling *modem.open(725)* twice uses just one slot, even if the modem is already full when you repeat the call.
Free a slot|Check *modem.isOpen(725)* and use *modem.close(725)* when you finish listening. Opening a new channel at the limit gives “Too many open channels”. Use *modem.closeAll()* only when you want to close every channel on that modem, including the ones [rednet opens](#guide/glyph-repeat).
!Opening Rednet|*rednet.open("top")* opens this computer’s channel first, then *65535*. If both are closed and only one of the 128 slots is free, the first channel stays open when the second fails. Close an unused raw channel, try again and check *rednet.isOpen("top")*.
Check the pairing|In a two-world server test, two ordinary Radios stayed local. With a Rift Radio on the sender, the receiver or both, the modem channel and *rednet* each delivered one message and one reply. Between worlds, the distance in ~modem_message~ is ~nil~. The event has five values including its name. Only a same-world message includes the sixth value, distance. Check before comparing distances.
Find a host across worlds|With a Rift Radio at either end, both a direct lookup with *rednet.lookup(protocol, name, 0)* and a normal [host lookup](#guide/glyph-rednet) found the same computer. Once the host released its name and closed its radio channels, neither lookup found it. If you get *nil*, check that the host is still running and advertising that name.
Check delivery after a change|Keep the receiver loaded and listening. If you close a channel or replace its Radio, open the channel again before sending. For important jobs, wait for a reply. A server test sent concurrent bursts of 256 small messages between worlds and tested closing channels and replacing the receiver. Delivery speed can vary.
Send a table|Raw messages and rednet carry numbers, booleans, strings including binary data, and tables up to *128 KiB* including encoding. References within a table and cycles survive in the received copy. Functions and metatables stay behind.
Read the lamps|A bright outer pair on a Radio, corner lights on a Link Port or strips beside a Link Plate socket mean a receive channel is open. Activity has separate moving parts. After a [Rover trip](#guide/glyph-rovers), each fitted radio’s gold lamp shows whether that side is listening. The game client showed the channel list and the rotating crystal. The new tuning lights were checked on the server.
Keep messages in game|Radio, Rift Radio and rednet work even when [external web access](#guide/glyph-web) is off.
Talk to another player|For a conversation without writing Lua, [host a chat room](#guide/glyph-chat). The host needs to stay active while the other computers exchange messages.
Locate a Radio|Use the [GPS station planner](#guide/glyph-gps) to put four hosts within range. GPS needs distances, so every station must be in the same world even with a Rift Radio.
Build the receiver|For the same-world example below, use matching versions of *Infinite API* and *Infinite Signals* for separate analogue outputs. Put an ordinary Radio on top of a Terminal, with a Signal Relay on the Terminal’s left and another on its right. Keep the sender nearby.
Build the sender|Put a Radio on top of a Gilded Terminal nearby to leave the console face clear. On each computer, send ~peripherals~ at the [shell prompt](#guide/glyph-shell). Check for ~top~ with type ~modem~. Both programs use ~rednet.open('top')~.
Prepare both programs|Use *Copy Lua* below to put each program in its own [editor](#guide/glyph-console). Start the receiver first, then run the sender within *15 seconds*. The word ~demo~ tells the receiver which messages to accept.
Read the result|The sender packages the number 42 and the text “hi” in one Lua table. The receiver checks both before printing a message on its own screen. The two signal levels are set before the message arrives. To react to changes, try the [Signal Relay example](#guide/glyph-signals) on a separate pair of Terminals.
Try the two-world pair|Keep both Terminals active in loaded worlds on the same server. Run the third example with an ordinary Radio on top. Allow up to two seconds for the name check and wait for “listening”. In the other world, put a Rift Radio on top and run the fourth example. It looks up the host named *farshore* once and sends 6 on channel 725.
Check the reply|In the local server test, the host saw *nil* for the distance between worlds and returned 7. The sender printed “across worlds”. If the lookup fails, check both top connections and wait for the host before trying again.
!If the receiver times out|Check the [device names](#guide/glyph-devices), range and protocol name at both ends. Run the receiver again before sending.`,
    { aliases: ['rednet', 'rednet.open', 'rednet.broadcast', 'rednet.receive', 'rednet.lookup', 'rs.setAnalogOutput', 'wireless ok',
      'modem.open', 'modem.isOpen', 'modem.close', 'modem.closeAll', 'Too many open channels', 'Too many channels', 'channel limit', '128 channels', 'opening Rednet', 'one free channel',
      'cross world', 'cross-world radio', 'radio range', 'radio distance', 'radio link', 'radio planner', 'host lookup', 'modem_message', 'channel messages',
      'radio message', 'rednet.close', 'close one service', 'channel 730', 'signal levels', 'table payload', 'radio example', 'antenna height', 'radio altitude', 'modem.getRange', 'radio.getRange', 'getRange', '3D distance',
      'storm range', 'radio weather', 'radio readings', 'replace a Radio', 'two Radios', 'channel 3741', 'checkin.lua', 'checkin', 'radio check-in', 'checkin 12', 'Rover report', 'No check-in received', 'No receipt'] },
  )

  addLesson(guide, 'rednet')

  guide(
    'glyph-chat',
    'Host a chat room over Radios or Link Ports',
    'Connect three computers, start the orchard room and exchange messages as Ada and Ben. The local Hytale server test confirmed typing, message history, nickname changes and logout with simulated controls.',
    '.*Terminal|.*Radio|Link_Port|Data_Cable',
    `
Connect the computers|Use three Terminals. Put a Radio on top of each, with both players within [range of the host](#guide/glyph-radio). For a wired room, connect all three [Link Ports](#guide/glyph-ports) with Data Cable. At each [shell prompt](#guide/glyph-shell), send ~peripherals~ and look for a *modem*.
Host the room|On the first Terminal, send ~chat host orchard~. Wait for “Hosting orchard”. Leave this computer running. Use the other two for conversation. On a [Gilded host](#guide/glyph-tabs) you can use *New tab* to open a separate shell.
Join as two players|Send ~chat join orchard Ada~ on the second Terminal and ~chat join orchard Ben~ on the third. To use another room, replace *orchard* on all three. After both join, the host shows *2 users connected*. Each nickname can have up to 32 letters, digits, underscores, hyphens or spaces between words. A name already in use stays taken if you change the capitalisation.
Send a message|After joining, use the command field and *Send* for each line. Send ~Hello orchard~ as Ada. Ben should see *<Ada> Hello orchard*. To describe an action, try ~/me picks an apple~. Use ~/help~ to list the room commands. Only you see the help and any command errors.
Edit a message|Choose *Keys* and type a message. Replies appear above the line you’re editing. Press *Enter* to send it. Press *Up* to recall a message, then edit and send it again. *Down* moves toward newer messages. Chat remembers up to 100 lines during this visit. If you see “at most 2048 bytes”, split your message and send it again. No part of the long line reached the room.
Change your name|As Ada, send ~/nick River~, then ~/users~. Look for *Ben* and *River* in the list. The host runs the room without taking a place in that list.
Leave the room|Send ~/logout~ as River. Ben should see that River left. Choose *Stop* on the host while Ben is still there. Ben should see “Room closed” and “Disconnected.” If the host lost power, the guest may have to wait for a timeout. Chat closes the rednet connection it opened for you. If rednet was already open, chat leaves it open. The Lua example printed “logged out” on the server after checking that the connection had closed.
!Room not found?|Check the room name, the host’s screen and each connection. For a cable setup, keep all three Link Ports on the same network. On the radio setup, make sure the host and both players are still loaded.`,
    { aliases: ['chat', 'chat room', 'orchard chat', 'chat host', 'chat join', 'nickname', 'chat logout', 'rednet chat', 'chat history', 'chat draft', 'room closed',
      '/nick', '/me', ...glyphChatShell.rows.map(([input]) => input), ...glyphChatLines.rows.map(([line]) => line)] },
  )

  guide(
    'glyph-gps',
    'Find your Terminal and Radio with GPS',
    'Check your computer’s coordinates directly or use four hosts to locate its Radio. The local Hytale server test gave two accurate readings. Terminals and parked Rovers can host together.',
    '.*Terminal|.*Radio',
    `
Check one computer|Put a Radio on top of a Terminal. At the [shell prompt](#guide/glyph-shell), send ~gps~ or ~gps local~. Both give the *computer’s* X, Y and Z. In Lua use ~gps.locateLocal()~. You need a Radio or Rift Radio but no hosts for this reading.
Check its antenna|Use ~modem.getPosition()~ on the attached Radio to read the *antenna’s* coordinates directly. For a Radio on top, X and Z match the Terminal and Y is one block higher. The first Lua example confirmed that one-block difference on the local server without any GPS hosts.
Build four hosts|Put a Radio on top of each of *four other Terminals*. The planner places the first three in a triangle at one height. The fourth sits three blocks higher so the receiver can tell which side of the triangle it’s on. Keep all five stations active and loaded. Each host needs a direct [radio link](#guide/glyph-radio) to the receiver. Four hosts in one plane can leave two mirror positions. Raise or lower one antenna.
Start each host|Send ~gps host~ on each stationary Terminal or parked Rover. Check the side after *GPS host* and the Radio coordinates after *Position is*. Wait until all four are listening before the first fix. The host shows a running count of replies it sends. Choose *Stop* on each host when finished.
Set coordinates by hand|To supply a position yourself, use ~gps host x y z~ with all three *Radio* coordinates. In the planner, open *Copy host commands with Radio coordinates* and choose the matching station. For Host A at 100, 79, 100 with its Radio on top, send *gps host 100 80 100*. Using the Terminal’s lower Y can shift the result.
Keep using a Gilded host|Start the host with ~bg gps host~ to keep the prompt free. If you already started it with ~gps host~, use *New tab* to open another prompt. [Switch back to the host tab](#guide/glyph-tabs) before choosing *Stop*.
Measure the receiver|On the fifth Terminal send ~gps locate~. Each host answers on channel *65534*. Read each distance in the *metres from* lines. Compare the coordinates after *Position is* with the receiver’s *Radio* column. With the starting positions, expect *104, 82, 103*.
Set a timeout|The shell waits up to two seconds by default. Send ~gps locate 3~ to allow three seconds. If you see *Could not determine position*, check that the hosts are running and within range.
Resolve two possible positions|*Ambiguous position* means the same distances fit two locations. The next line shows both. Put a fourth Radio above or below the triangle formed by the first three. Stop and restart any host you move. Then send ~gps locate~ again. Lua gets coordinates only when a single position fits.
Use Lua|Call *gps.locate(timeout, debug)* to measure the antenna position. The default wait is two seconds. Use ~gps.locate(3, true)~ for three seconds with beacon details. A result of ~nil~ means the computer couldn’t find a position. The call leaves channel *gps.CHANNEL_GPS* open only if it was already open.
Compare the two readings|The first server test used four in-world Radio hosts and a receiving Radio in front of the Terminal. Both calls to *gps.locate* matched *modem.getPosition()*. Channel *65534* started closed and stayed closed after the first call. The program opened it before the second call and it stayed open. The guide example also ran with a Radio on top, as shown in the planner. It matched the antenna at the test site. Compare the *Radio* line with your own receiver’s coordinates.
Use a parked Rover|Park a Rover, put a Radio on top or directly in front and send ~gps host~ to use the Radio’s position. To enter it yourself, send ~gps host x y z~ with the Radio’s coordinates. Choose *Stop* before moving, then start the host again at the new station. A Pocket Terminal can locate its Radio but cannot host. Even on a [Script Stand](#guide/glyph-stand), it showed “GPS Hosts must be stationary”.
Mix Rovers and Terminals|In one world, put ordinary Radios on top of a parked Rover and a parked Gilded Rover. Put Rift Radios on top of a Terminal and a Gilded Terminal. Arrange the first three antennas in a triangle at one height and raise the fourth by two blocks. Send ~gps host~ without coordinates on all four. Use a fifth Terminal with a Radio on top as the receiver. Send ~gps locate 4~ there to allow four seconds.
Check the mixed stations|In the local server test, each host showed “1 GPS request served”. The receiver ignored two sets of replies, one with the wrong reply channel and one with a fourth coordinate. It then found its own Radio’s exact position and closed the channel it had opened.
Check the Rover’s reply count|In a separate test, a parked Rover with a Radio in front ran *gps host 10 20 -30*. Those were test coordinates. A Terminal sent two *PING* requests with reply channel *867*. The Rover sent both answers to *867* and showed “2 GPS requests served”. This count tells you how many replies the host sent. A receiver may still need more hosts to find its position.
Write a custom beacon|For a beacon answering *gps.locate()*, send exactly three numbers in X, Y, Z order. Set both the destination and reply channels to *65534* (*gps.CHANNEL_GPS*). The receiver ignores messages with a different reply channel or extra coordinates. When a Terminal processed simulated Radio replies on the server, the GPS channel kept its original open or closed state.
!No position?|Check ~peripherals~ for the wireless modem. In the Terminal plan it’s on *top*. A [rednet repeater](#guide/glyph-repeat) forwards rednet messages. GPS needs direct distances to the hosts. Keep all five stations in the same world. A Rift Radio can carry [messages between worlds](#guide/glyph-radio), but those messages have no distance for GPS.`,
    { aliases: ['GPS', 'Glyph GPS', 'GPS station planner', 'Ambiguous position', 'Could not determine position', 'No wireless modem attached', 'GPS hosts', 'GPS coordinates', 'antenna position', 'computer coordinates',
      'gps host x y z', 'gps host 100 80 100', 'GPS Hosts must be stationary', 'parked Rover GPS', 'GPS host Rover', 'custom GPS beacon', 'GPS reply channel', 'GPS requests served', 'mixed GPS hosts', '1 GPS request served', 'gps host 10 20 -30', 'gps locate timeout', 'gps.locateLocal',
      'gps.locate', 'gps.CHANNEL_GPS', 'modem.getPosition', '65534', ...glyphGpsShell.rows.map(([command]) => command)] },
  )

  guide(
    'glyph-repeat',
    'Relay a rednet message across a ridge',
    'Three ordinary Radios carried a message and its reply over two 144-block hops on a local Hytale server. Find the far computer by name and check that the reply comes from its ID.',
    '.*Terminal|Radio|Link_Port',
    `
Check whether you need a relay|For a direct connection, one Radio on each Terminal is enough. Use a powered middle station running ~repeat~ if the two ends are beyond direct range. A repeater forwards rednet messages, including host lookups and replies. Raw modem messages and [GPS beacons](#guide/glyph-gps) still need a direct link. For different worlds, fit a Rift Radio at either end.
Line up three stations|Place three Terminals in the same world at Y 219, all at the same Z. Use X positions 0, 144 and 288, or shift all three by the same amount. Put one ordinary Radio on top of each Terminal so the console faces stay clear. Keep all three computers active and loaded.
Check both gaps|The antennas are at Y 220, with about 242 blocks of range by default. The middle station can reach each end. The two ends are *288 blocks* apart, too far for a direct link. Compare *Ridge hop* and *End to end* in the [radio planner](#guide/glyph-radio). If your server uses custom storm ranges, check the readings before testing the relay.
Start the middle station|At the [shell prompt](#guide/glyph-shell), use *Send* with ~repeat~. Wait for “Repeating messages”. Check the modem count at the top. If it says *No modems found*, attach a Radio or Link Port and try again. The command relays rednet packets through the radios and [Link Ports](#guide/glyph-ports) attached to this Terminal. Leave it running.
Read the message count|The counter starts at *0 messages repeated*. Each new rednet message adds one, even if it goes out on several ports. A second copy with the same message ID within 30 seconds adds nothing. A lookup and its reply are separate messages. A rising count confirms forwarding. Check the receiver for delivery.
Name the far station|Choose *Run* on the first example at the far end. Both ends use ~rednet.open('top')~. The far station calls *rednet.host("beacons", "weather")* to register *weather* under the *beacons* protocol. Allow up to two seconds for the name check. Wait for “listening”.
Look up the host|Run the second example at the near end. A normal lookup sends a network request. A timeout of *0* checks only direct links and finds nothing here. *rednet.lookup("beacons", "weather", 3)* gives the request up to three seconds to travel through the relay and return the far computer’s ID. Trying to register the same pair here gives “Hostname in use”. The example catches that error and prints “hostname protected”.
Check the reply|Seeing “hostname protected” means the far computer kept its name. Look for “ridge ok” to confirm the reply.
Check who replied|The near end broadcasts 5 with the protocol *ridge*. The far end adds one and sends 6 back through the same relay with *reply*. The near end checks that the sender’s ID matches the lookup result before printing “ridge ok”. Choose *Stop* on the middle Terminal when you finish.
Check the channels|*rednet.open(side)* needs two channels. They are the computer’s ID modulo *65500* and broadcast channel *65535*. Calculate the first channel with *os.getComputerID() % rednet.MAX_ID_CHANNELS*. See [what to do with one free slot](#guide/glyph-radio). The constant *rednet.CHANNEL_REPEAT* is *65533*. A relay listens there and filters duplicate packets.
Wait for one reply|In the near station’s example, *rednet.receive("reply", 4)* waits up to four seconds. When a matching message arrives, rednet cancels that timer. If the same packet reaches a computer by two routes, rednet filters the duplicate. Sending the same text twice creates two distinct messages. Local Hytale tests confirmed timer cancellation, duplicate filtering and forwarding through a repeater.
Span three hops|Place four Terminals in a line, 160 blocks apart, with ordinary Radios at Y 217. Run ~repeat~ on both middle Terminals. Keep every station loaded. Choose *Three hops* in the [radio planner](#guide/glyph-radio) to compare the direct distance with the default range. Then set the X distance to *160* to check one hop. A lookup with timeout *0* only checks direct links.
Keep a route open|For a backup, use two repeaters at each middle stop, four blocks to either side of the line. Run ~repeat~ on all four. Across *480 blocks* the receiver saw two radio packets for each send and delivered one rednet message. One working repeater at each stop was enough. Switching off both at the first stop broke the route. Restarting one restored host lookup and replies.
Recognise a repeated packet|Rednet checks *nMessageID* even if *nSender* changes. Each repeater remembers a message ID for *30 seconds*. Receiving computers clear old IDs in batches about every *ten seconds*. Let rednet assign a fresh ID for each send.
Reply to the full ID|Pass the sender’s full computer ID to *rednet.send*, even when it exceeds *65500*. For example, computer *70001* listens on channel *4501* and a reply still goes to ID *70001*. The local Hytale server confirmed that a repeater forwards messages between computers with high IDs.
Read a packet|A ~modem_message~ gives the receiving side, channel, return channel, payload and distance after the event name. For a rednet packet, look for *nMessageID*, *nSender*, *nRecipient*, *sProtocol* and *message* in the payload. In the server test the far Terminal received channel *65535* with the original sender’s ID and protocol *ridge*. The distance read *144 blocks* because it measures the last hop.
Check the address|A broadcast on *65535* can omit *nRecipient*. If *nSender* is missing, the return channel supplies the sender number. On the receiving computer’s own channel, *nRecipient* must equal its full computer ID. The [two-Radio mail exercise](#guide/glyph-rednet) shows how to check a reply.
Choose your own name|The name ~localhost~ returns your own ID only while you host that protocol. If *weather* is already taken, change it in both examples. A normal network lookup broadcasts a DNS request. On the far host use *rednet.unhost("beacons")* to release the name. For another world, use [a Rift Radio at either end](#guide/glyph-radio).
!Troubleshoot a missing reply|The sender first sends a message to its own ID. If that succeeds but the reply times out, check that all three stations are loaded, each Radio is on top and the middle Terminal is still repeating. Restart the listener before trying again.`,
    { aliases: ['rednet repeater', 'repeater', 'ridge', 'ridge relay', 'relay station', 'messages repeated', 'No modems found', 'repeat packets', 'rednet.CHANNEL_REPEAT',
      'rednet.MAX_ID_CHANNELS', 'rednet.CHANNEL_BROADCAST', 'rednet.host', 'rednet.send', 'rednet DNS', 'localhost',
      'weather host', 'beacons weather', 'hostname in use', 'hostname protected', 'host lookup over repeat', 'high computer IDs', 'three hops', 'backup repeater',
      'nMessageID', 'nRecipient', 'nSender', 'sProtocol', 'return channel', 'rednet packet', 'rednet self message', 'duplicate packets'] },
  )

  guide(
    'glyph-ports',
    'Connect a wired Display and move items between Rovers',
    'Use Link Ports to find a Display and Chime, move three Iron Bars between two Rovers or fill a remote Basin.',
    'Link_Port|Data_Cable|Display|Chime|.*Terminal|.*Rover',
    `
Run the cable|Put a Link Port in front of a Terminal. Extend the line with one Data Cable and a second Link Port. Face the far port’s copper socket away from the cable. Put a Chime on its *Front* and a Display on its *Left*. The two ports discover each other automatically. There’s no router to set up.
Try a shorter path|Two Link Ports touching can talk without Data Cable. You can even put one Link Port between two Terminals. They share its open channels. Opening or closing a channel on one changes *isOpen* on the other. They can send and reply through this one port. Use [Link Plates](#guide/glyph-plate) for individual faces. You can [convert a plain Link Port to a plate and back](#guide/glyph-refit) in Rover Cargo.
Count the connection steps|For wired *modem_message*, count one step per connection between network blocks, plus one at each computer. Two faces of one port give distance *2*. Two touching ports give *3*. With a Data Cable between those ports, the distance is *4*. Count every bend along the route.
Add a second cable route|Run two separate paths of Data Cable between the same Link Ports. Keep both paths loaded. In a server test across four loaded chunks, the shorter route measured *14 steps* and the other measured *18*. The receiver got each of seven messages once. Removing and reconnecting a Chime on the far port left the link working.
Bridge a break|For a longer line, place one Link Port above each Terminal, 128 blocks apart. Join them with 127 Data Cables. Beside three consecutive cables, lay a parallel row of three more. Keep the whole line loaded. With both paths intact the test message arrived once, at *130 steps*. Remove the middle cable of the original row and the reply takes *132 steps*. Cut the middle of the spare row too and both computers lose contact. The remote name disappears and a saved *getLabel* method gives ~nil~. Repairing the original row restored the same remote name across five loaded chunks. The saved method read the label again.
Recover a wired Disk|A [Disk Dock](#guide/glyph-disks) on the far port stayed connected when the shorter route broke. The open file still worked over the longer route. When both routes broke, the drive disconnected. After repairing one path, find the Dock again, check its mount path and reopen the file. The test program read back its earlier text.
Start from a wired Disk|A local server test connected a Terminal to one trusted Disk Dock through two Link Ports joined by Data Cable. With [Disk startup](#guide/glyph-startup) enabled, the Terminal ran the Disk’s program. When access to the Dock was denied or the only cable was cut, the next boot ran local files. Restoring access or repairing the cable brought back the same Disk’s program on the following boot.
Keep channels open|The port stays tuned while loaded even after both computers power down. Reopen channels after a world reload or hardware replacement. Each modem holds up to 128 distinct open channels.
Watch devices arrive|Devices already present at boot are available immediately. Listen for *peripheral* and *peripheral_detach* after that. A Rover can come back with the same ID. A lone port omits its host. A second shared socket on the network can make that computer visible. Sockets remember separate names even on one device.
Device discovery|Computers check for devices every game tick. Listen for *peripheral* and *peripheral_detach*. Wait for the device name to appear before wrapping it.
Recover missing devices|Check that the whole cable is loaded and permitted. One broken or blocked segment can cut off many names. After *peripheral_detach* or *peripheral*, refresh the list with *peripheral.getNames()*. Wrap the devices again when they return. Use the cable watcher below to compare all visible devices with those on the front port.
Reuse a saved method|A saved method follows the side or network name. While the name is missing it returns one ~nil~, even before you read the detach event. When the same type returns, you can call it again. If a different device takes that side, a method it lacks raises *No such method*. Check ~peripheral.hasType("left", "modem")~ before calling an old Radio method. The types stored on a wrapper describe the original device.
Try the cable watcher|For the fourth example use just a Link Port in front of the Terminal and a single shared Chime on the far port. *All visible* counts the port and Chime. *On cable* counts only the Chime. In the server test, hiding the Chime changed the counts from 2 and 1 to 1 and 0. Sharing it restored 2 and 1.
Trace a long cable|In the server test, three add-on hubs exposed 300 gauges over *2,435 loaded network blocks*. The packet travelled 2,434 connections plus the two computer leads, so *modem_message* reported *2,436 steps*. Treat this as a tested route length. Longer runs still depend on loaded blocks and access along the entire route. Cutting the cable or denying access to one bend stopped remote calls. Repairing it or restoring permission brought them back.
Start with both devices shared|Use the far Link Port with your configured *Use* key (default ~F~). All six faces start shared. Check the *Network Name* and *Access* columns for the speaker and monitor. After the first two examples, try [Hide and Share on the front face](#guide/glyph-sharing). The contact [lifts](#guide/glyph-workshop) when the port transmits or you change a face.
Listen for changes|To read signal levels and colours instead, [connect a Signal Relay](#guide/glyph-signals) at the far port. A ~redstone~ event wakes the listening Terminal through the cable.
Keep the connection local|Data Cable and Link Ports work with [external web access](#guide/glyph-web) off. All the devices in this example are in the game.
Add the local readings|Place a @Circuitry_Battery to the left of the Terminal and a @Kinetic_Fluid_Tank to its right. The first program checks battery capacity and asks the tank for its contents. An empty tank is fine. For a separate exercise, [move Water into a Basin](#guide/glyph-devices) with both devices beside the Terminal.
Check the names|Send ~peripherals~ at the [shell prompt](#guide/glyph-shell). Look for the [types](#guide/glyph-devices) ~monitor~, ~speaker~, ~energy_storage~ and ~fluid_storage~. The first program finds each device by type.
Find a wired modem|A Link Port or Link Plate has both *modem* and *peripheral_hub* types. A [Radio or Rift Radio](#guide/glyph-wireless) has only *modem*. With the Port in front, try ~print(peripheral.hasType("front", "peripheral_hub"))~ in Lua. Expect *true*. If you have several hubs, check for both types to skip add-on hubs without modems.
Read the scan order|*peripheral.getNames()* visits bottom, top, back, front, right and left. It skips empty sides and lists each hub’s remote names just after that hub. If two hubs reach the same device, check the name before sending a command twice. To target one device, wrap its name.
Check a missing device|For an unknown name, *peripheral.getType*, *peripheral.hasType*, *peripheral.getMethods*, *peripheral.wrap* and *peripheral.call* return one ~nil~. *peripheral.isPresent* returns ~false~. When nothing matches, *peripheral.find* returns no values. Check the name again after reconnecting.
Reload a device API|When you load *rom/apis/peripheral.lua* in your own Lua environment, provide the devices in *peripheral* and the sides in *rs.getSides*. The loaded API can find remote devices through those hubs. A separate copy of *rom/apis/disk.lua* uses that environment’s *peripheral* functions.
Check one cable network|Wrap the Link Port as *port*. Use ~port.getNameLocal()~ to read this computer’s name on the cable. ~port.getNamesRemote()~ lists only the devices on that port’s network. Use *port.hasTypeRemote(name, "speaker")* to pick out a Chime. In the local server test, the port found the remote Chime and excluded the Battery connected directly to the Terminal’s left side.
Read a remote Press|For the last two examples, connect one [Press](#guide/glyph-press) to the far port and share its face. Run ~peripherals~ and find the *printer* name. Pass this name to *port.getMethodsRemote(name)* to list the calls available through this port. Use *peripheral.getMethods(name)* for the computer’s list of methods on that device.
Choose the wired name|If the Press also touches the Terminal, ~peripherals~ can show it twice. One name is a side such as *right*. The other is the network name. The job example gets *wiredName* from the front port’s list and filters *peripheral.find* with *name == wiredName*. Both wrappers now refer to the same connection. With only one Press on the cable, the last example uses *port.isPresentRemote(name)* to skip the side name.
Keep a calculation local|Each *peripheral.wrap(name)* or *peripheral.find("printer")* result is a separate Lua table. Adding a field or replacing a method on one leaves the other table, *peripheral.call*, both method lists and *port.callRemote* unchanged. The two tables still use the same Press. The job’s two-sheet reserve only changes its calculation.
Handle a failed call|Use [pcall](#guide/glyph-lua) so a failed request leaves the program running. *No peripheral: lost* means the port cannot see the device named *lost*. Check its name, cable and sharing. *No such method lostMethod* means the device is there. Choose a method it lists. Use strings for the device name and method name. Later arguments depend on the method.
Check your paper count|Run both Press examples while the Press is idle. With nine sheets loaded, expect seven available to the job and nine for the other three readings. The local Hytale server confirmed these counts and both error messages. If the counts differ, check the paper tray and the Press’s network name.
Choose a chest slot|Use *src.size()* on a wrapped inventory. The small Crude Chest holds 18 slots and the large one holds 36. Either half addresses the whole large chest. After replacing a chest at the same base block, check its size again. This works directly and across shared ports.
!Inventory types|Look for both *inventory* and *Furniture_Crude_Chest_Small* for a small Crude Chest. A Furnace reported *inventory* and *Bench_Furnace* with seven slots. For a general-purpose program, look for *inventory* and call *size()* on the device.
Count occupied slots|Loop over *pairs(chest.list())*. Keys are slot numbers starting at 1. Empty slots are missing, so *ipairs* can stop at the first gap. A Rover read all 451 occupied slots in a 512-slot test chest, including slot 512 after an empty slot 510.
Match an item|Call *chest.getItemDetail(slot)* for the full description. To distinguish variants, compare both *name* and the optional *nbt* value. Treat *nbt* as an identifier. Its format can change and it reveals no private item data. Different stack counts and reordered field names can match. Reordering a list changes the variant. Try [comparing two slots](#guide/glyph-inspect).
Move a stack|For a source wrapped as *src*, use *src.pushItems("bottom", 1, nil, 36)* to send slot 1 into the last slot of a large chest below. Omit 36 for automatic placement. A full chest or a count of zero or less moves nothing. [Field Cases](#guide/glyph-case) also support named transfers.
Rearrange one inventory|Place a chest to the left of a Terminal. Fill slot 1 with Dirt, put Charcoal in slot 2 and leave slot 3 empty. Run ~local chest = peripheral.wrap("left")~ and ~print(chest.pushItems("left", 1, 7))~ in the same program. Expect *7*. The Dirt moves to slot 3 and the Charcoal stays put.
Choose where items land|When you omit the destination slot, *pushItems* and *pullItems* skip the source and try other slots in number order. A move can split across several slots. In the same program, run ~print(chest.pullItems("left", 3, 7, 1))~ to put the seven back. Expect *7* again. Choosing the source slot as the destination moves *0*. So does a move with no room in any compatible slot. A [Press](#guide/glyph-press) accepts Paper in input slots 2 through 7 and keeps the output slots for Prints.
Check an empty slot|After putting the Dirt back, ~chest.list()[3]~ is missing. ~chest.getItemDetail(3)~ returns one ~nil~. Try ~print(table.pack(chest.getItemDetail(3)).n)~ to see the result count of *1*. A slot outside *1* through *chest.size()* raises an error.
Count missing results|On a Rover, *turtle.getItemDetail* for an empty slot and *turtle.getEquippedLeft* or *turtle.getEquippedRight* for an empty side also return one ~nil~. For an unlabelled computer, a neighbour calling *getLabel()* gets one ~nil~. On the computer itself, *os.getComputerLabel()* returns no values.
Move a press between tool trays|Use the API bundled with Glyph and a powered Inscriber from the optional Lattice mod in *Sided* mode. Start upright with a Logic Press in the top tray and the bottom tray empty. Put one Link Port above and another below. Join them with Data Cable to the Link Port beside the Terminal. Make sure both tool faces are shared.
Find the loaded tray|Send ~peripherals~. Wrap the two inventory names and call *list()* on each. The one with *Lattice_Logic_Press* in slot 1 is your source. Keep its wrapper as *src* and the other inventory’s name as *target*. The names depend on your workshop.
Check both moves|Use *src.pushItems(target, 1, 1)* to move the press. Then use *src.pullItems(target, 1, 1, 1)* to bring it back. In the local server test both calls returned *1*. Sending the press back into its own slot moved *0*. If both directions return zero, check the Inscriber mode, which faces you connected and whether the other tray is empty.
Read the transfer call|The Rover example uses a separate setup. In *pushItems*, the four arguments give the destination side, source slot, quantity and destination slot. Slot numbers start at 1 in both Rovers.
Fill a Basin over Data Cable|For this separate exercise, put a Link Port below a Terminal. Connect it by Data Cable to a second Link Port beside an empty @Kinetic_Basin. Share the face touching the Basin. Use a @Kinetic_Fluid_Tank with at least *1,900 mB* of Water on the Terminal’s right. At the [Lua prompt](#guide/glyph-startup), set *water = assert(peripheral.wrap("right"))* and then *link = assert(peripheral.wrap("bottom"))*.
Find the Basin by name|Make the Basin the only remote tank for this exercise. Enter *for _, name in ipairs(link.getNamesRemote()) do if link.hasTypeRemote(name,"fluid_storage") then socket = name end end*. Check *print(socket)* against the name in the [Link Port](#guide/glyph-sharing). Set *remote = assert(peripheral.wrap(socket))*.
Send Water to the far end|Enter *water.pushFluid(socket,1900,"Water")*. In the local server test the Basin took *1,000 mB* in one feed and *900 mB* in the other. Read both with [the tank loop](#guide/glyph-devices), using *pairs(remote.tanks())*.
Check a broken cable|If the only route breaks, *remote.tanks()* and *remote.pushFluid("right",100)* on the missing Basin return one ~nil~ each. The local tank is still connected, so *water.pushFluid(socket,1)* raises an error when it cannot reach the Basin. [Check the transfer result](#guide/glyph-devices) with *pcall* before counting any Water.
Recover after a cable break|After repair, check *link.hasTypeRemote(socket,"fluid_storage")* and wrap the Basin again. In the server test the same name returned. One call to *water.pullFluid(socket,2100,"Water")* recovered all *1,900 mB*. The limit is a maximum across both feeds.`,
    { aliases: ['wired display', 'wired network', 'cable detour', 'bridge a break', 'peripheral_hub', 'wired modem', 'scan order', 'missing peripheral', 'move within a chest', 'empty inventory slot', 'same inventory', 'saved method', 'No such method', 'rom/apis/peripheral.lua', 'ports ok', 'transfer ok', 'peripheral.wrap', 'peripheral.find',
      'pushItems', 'playNote', 'move items', 'slot transfer', 'Inscriber transfer', 'move a Logic Press', 'two tool trays', 'getEnergyCapacity', 'getNameLocal', 'getNamesRemote', 'hasTypeRemote',
      'port.getNameLocal', 'port.getNamesRemote', 'port.hasTypeRemote', 'peripheral.getNames', 'wired distance',
      'wired Basin', 'remote Basin', 'remote.tanks', 'wired fluid transfer', 'Water over Data Cable',
      'port.callRemote', 'callRemote', 'getMethodsRemote', 'port.getMethodsRemote', 'peripheral.call', 'peripheral.getMethods',
      'peripheral wrapper', 'wiredName', 'two names for one Press', 'No peripheral', 'No such method',
      'cable watcher', 'cable repair', 'second cable route', 'wired Disk', 'alternate cable route', 'chest.list', 'chest.getItemDetail', 'empty slots', 'sparse inventory'] },
  )

  addLesson(guide, 'inspect')
  addLesson(guide, 'plate')

  guide(
    'glyph-sharing',
    'Hide or share a device on a Link Port',
    'Hide the front Chime while the left Display stays connected. Follow the change on a Terminal, then restore the Chime under the same network name.',
    'Link_Port|Data_Cable|Chime|Display|.*Terminal',
    `
Build one path|Use the [wired setup](#guide/glyph-ports) with a Terminal, Link Port, Data Cable and second Link Port in a straight line. At the far port, connect the cable to *Back*, the Chime to *Front* and the Display to *Left*. Leave an open side so you can reach the port.
Read the six faces|Press ~F~ on the far Link Port. The copper socket marks *Front*. Read left and right from the port’s point of view. All six faces start *Shared*. Look under *Device* for *speaker* and *monitor*. Note the *Network Name* for each and check its *Access*.
Watch the Chime|On the Terminal, send ~peripherals~ to see the two names. Run the example below. Once you see “watching port”, choose *Hide* on the *Front* row of the far port. The [contact lifts](#guide/glyph-workshop), access changes to *Hidden* and the speaker’s network name disappears from that row.
Check the Terminal|The computer receives ~peripheral_detach~ with the Chime’s name. The saved *playNote* method on the old speaker handle returns one ~nil~ while hidden. The program prints “speaker hidden” after checking that the Display is still connected.
Share it again|Choose *Share* on *Front*. The same name returns and the Terminal receives ~peripheral~. The example looks up the speaker again and sends a silent note through the saved handle. It prints “speaker returned” when the Chime accepts the note. Use ~peripherals~ once more to check it.
Check both faces now|Hide *Front* again and leave *Left* shared. Run the second example. Look for “privacy restored” while the Display remains available. A simulated player completed both examples in one session on the Hytale server.
Keep a face hidden|The port remembers each face after a server restart. A separate restart check confirmed the Chime stayed hidden and the Display was still available. In the Hytale 0.8.3 client, hiding the right speaker cleared its network name, changed access to Hidden and offered Share. The other faces stayed Shared.
!Still visible elsewhere?|Hide stops this port from listing a device through that face. Data Cable stays connected and messages still pass. Another shared port or a computer touching the device directly can still reach it. World permissions still apply. If a row reads *Restricted*, sharing the face won’t grant access.`,
    { aliases: ['Link Port sharing', 'Hide and Share', 'hidden face', 'copper socket', 'Network Name', 'Hide Chime',
      'peripheral_detach', 'port.isPresentRemote', 'speaker hidden', 'speaker returned'] },
  )

  guide(
    'glyph-rovers',
    'Fuel a Rover and choose a digging tool',
    'Load the 16 cargo slots, budget fuel for a return trip and drive one block with a Quarry Rover.',
    '.*Rover',
    `
Pick a model|The basic [Rover](#guide/glyph-recipes) starts without a tool. The *Quarry Rover* comes with a Pickaxe. The *Gilded Rover* starts with a Sword for attacks. Fit a Pickaxe for mining plain blocks. The *Orchard Rover* uses a Hoe to harvest ripe crops. Use ~turtle.dig()~ for the block in front. See [the equipment guide](#guide/glyph-equipment) to change tools.
Load the first slot|Use the Rover to open the command line, then choose *Cargo*. Count the 16 slots from left to right, starting at the top. Put @Ingredient_Charcoal in slot 1, then choose *Terminal* to return to the prompt. For crafting and NPC attacks, see [Rover tools](#guide/glyph-tools).
!Taking an item back|If you load the wrong item, move it from *Cargo* back to your inventory. Leave the Charcoal in slot 1 for the fuel example. In the Hytale client check on a Gilded Rover, the centred panel showed all 16 empty slots. The player moved a Pocket Terminal into slot 1 and back to their inventory.
Find the selected slot|The highlighted slot is the one *turtle.refuel(1)* uses. The 1 means one item. Try the Cargo example below with two Charcoal in slot 1. The 0.8.3 client highlighted *Selected slot 6* in row two, column two after the move to slot 6.
Face the route|Look out through the Rover’s eyes. When you stand in front of it, its right arm is on your left. From south, a right turn faces west. Attachments, signal and peripheral sides turn with it. A [Signal Relay](#guide/glyph-signals) uses the same viewpoint as a Rover. For a Terminal, read left and right while facing the screen.
Refuel from that slot|In the [Lua editor](#guide/glyph-console), enter ~turtle.select(1)~ to select slot 1. On the next line, enter ~turtle.refuel(1)~ to use one piece of Charcoal. Choose *Run* and check the fuel reading.
Check another fuel|Rovers accept Hytale furnace fuels. One @Ingredient_Stick gives *53 moves* and one Charcoal gives *80*. Use ~turtle.getFuelValue(1)~ for the value of one item in slot 1. A zero means the slot is empty or the item gives no fuel. Use ~turtle.refuel(0)~ to check the selected item without consuming it.
Check a full tank|With valid fuel selected and the tank full, *turtle.refuel(0)*, *turtle.refuel(1)* and *turtle.refuel()* return *true* and leave the fuel in Cargo. An empty slot or an item that cannot burn returns *false*. In the local Hytale test, a standard Rover started with 251 Charcoal and reached *20,000 moves* with one Charcoal left. All three calls left that last piece untouched.
Count a stack|Call *turtle.getItemDetail()* for the selected item’s *name* and *count*. An empty slot returns no item. Check the result before reading its fields.
Check fuel and wear|Use *turtle.getItemDetail(nil, true)* for the selected stack or *turtle.getItemDetail(1, true)* for slot 1. This adds *displayName*, the stack limit *maxCount*, *tags* and *fuel* per item. A Stick has *tags.Fuel* and gives 53 fuel. On an item that wears out, *durability* is the fraction remaining. *damage* is the amount used and *maxDamage* is the original total. Detailed inspections can include fields from add-ons. For a [printed sheet](#guide/glyph-frame), check *printout.pages*. Quick details omit these fields.
Read item details|Use *turtle.getItemDetail(slot, true)* or [inspect a chest slot](#guide/glyph-ports) for *itemGroups*, *displayName* and any *lore* lines. Display names use a custom name if present, otherwise the server’s default language. Compare *name* and *nbt* when sorting variants. To group all Disk colours and Archive Disks, use the [family filter example](#guide/glyph-inspect).
Check a potion|When present, *potionEffects* lists effects with a *name* and a *duration* in seconds. A Health Potion gave *Potion_Health_Instant* for 0.1 seconds and *Potion_Health_Regen* for 5.05 seconds. Antidote gave 120 seconds. These readings came from a Hytale server.
Refuel from the shell|Send ~refuel 1~ to use one fuel item. Use ~refuel all~ to fill the tank from Cargo. Both commands check occupied slots in order from 1 to 16. The last slot checked stays selected. Move any fuel you want to keep out of Cargo first. See ~help refuel~.
Keep your selection|Use ~refuel --selected 1~ or ~refuel --selected all~ to start at the selected slot, wrap once and restore your selection. From slot 15, the order is 15, 16, then 1 through 14. Automatic refuelling during mining follows this order too. In Lua, *turtle.refuel(1)* uses only the selected stack.
Try mixed fuels|With an empty tank, put one full lava canister in slot 1, two Dirt in slot 2 and three Charcoal in slot 3. Send ~refuel 1~. The canister counts as one item. In the local server test, the Rover gained *1,000 fuel*, returned the empty canister to slot 1 and kept all three Charcoal. To use one Charcoal first, start with the same supplies, select slot 3 and send ~refuel --selected 1~ for *80 fuel*.
Drive from the shell|Send ~go forward 2 right up~ to move twice, turn right and climb one block. Try ~turn left~ to turn in place or ~dance 4~ for four turns without moving. Watch the treads as the Rover moves or turns. [Copy these commands or their shortcuts](#guide/glyph-shell).
!Check saved dance commands|If a program needs sixteen turns and then another action, change ~dance~ to ~dance 16~. Numbered dances stay in place and use no fuel. Both ~dance 2~ and ~dance 4~ finish facing the original direction. See ~help dance~.
Dance until a keypress|Start in the centre of a clear *5 × 5* area with one open block overhead. Send ~dance~ without a number. The Rover can spin, jump or back around a square in either direction. A full jump uses *two moves* and a full square uses *four*. Turns are free. With no fuel it spins in place. A low ceiling can turn a jump into a spin.
Leave room for sidesteps|The Rover can turn and step sideways up to two blocks in either direction, then return to the centre. A full sidestep costs *four moves*. If the way out is blocked after one step, it only needs one step to get back. Keep the return path clear.
Play a recording|With no number, ~dance~ tries to play a recording from a connected [Disk Dock](#guide/glyph-dj). It stops only the recording it started, even after a move or turn. If another program starts a replacement, that recording keeps playing. Audio already sent may finish. The server test used silent data. The numbered ~dance 4~ left the Dock silent.
Finish the dance|Choose *Keys* → *Down* to finish or *Stop* to interrupt. A simulated player used each control during a jump on the server. A keypress can leave the Rover facing a different direction or one block up. Check its position, height and facing before sending another command. Physical input, movement and sound still need a client check.
Stay in reach|The console follows the same Rover within *eight blocks*. *Cargo* uses its current inventory. *Power* still controls that Rover if another takes the starting block. The page closes if you move out of reach or lose access at the destination. Get close and reopen it when you have access.
Watch the treads|Turns drive the treads in opposite directions. Most successful moves and tool strokes take about *0.4 seconds* on the server. Queued actions wait their turn while timers and radio messages continue. A Lua turn can return before the treads settle. Use the call’s result to decide what to do next. The timing in a game client still needs checking.
!Rover replies|A queued action sends *turtle_response* with the request ID, a success flag and any result or failure reason. The usual *turtle* call waits for its own ID, so use its return value without waiting for another event. If your program replaces a method, *turtle.native* keeps the original functions.
Try a short round trip|Leave one clear block ahead and one above the start. With at least four fuel, send ~go f b u d l r~ to move forward, back, up and down, then turn left and right. On the local server the Rover returned to the same block facing its original direction. It kept its serial and had *76 of 80 fuel* left. Only the four moves used fuel.
Go around a corner|Clear two blocks ahead and one to the Rover’s right at the far end. Send ~go forward 2 right forward~ or ~go fd 2 rt fd~. The Rover moves forward twice, turns right and moves forward once. The trip costs *three fuel*. The turn is free. See ~help go~ and ~help turn~.
Shorten a route|Directions ignore case. Use ~fd~ or ~forwards~ for forward, ~bk~ for back, ~dn~ for down, ~lt~ for left and ~rt~ for right. The letters ~f b u d l r~ still work. Try ~turn lt 2 rt~ for two left turns and one right. The Rover ends facing left from its starting direction.
Wait or stop|Check the whole route before sending it. Directions run in order, so a later typo can leave the Rover partway along. If a block or another Rover gets in the way, ~go~ waits and retries that step. Clear the path or choose *Stop* to cancel. Send ~go --once forward~ to stop on the first failed step. The route ends if fuel runs out, a claim blocks access or the Rover reaches a world boundary.
Cancel a blocked trip|Open the waiting Rover with *Use* and choose *Stop*. A simulated player cancelled a route this way on the local Hytale server. Physical input still needs a client check.
Check the radio lamps|With a [Radio fitted on the left](#guide/glyph-equipment), use *peripheral.wrap("left").open(711)* in Lua before moving. When the Rover stops, the gold lamp on that arm shows the Radio is listening. A second radio on the right has its own lamp. In the server test, channel *711* on the left and *713* on a second radio stayed open through all six actions, even on an [upside-down Rover](#guide/glyph-finishes).
Plan a round trip|Allow one unit of fuel per block each way. Stay in already loaded terrain. In a local server test a Quarry Rover moved forward, turned left, moved forward again and climbed one block. It crossed two horizontal chunk boundaries and one vertical section boundary. Don’t rely on the Rover to load chunks.
Plan for a restart|Save a marker on the Rover’s drive so *startup.lua* can tell when to run the return steps. At the overhead [Disk Dock](#guide/glyph-disks), the test Rover had *77* of its *80 fuel* left. It saved its serial on both drives. After the server restarted, the program checked the Disk, retrieved it and drove home with *74 fuel*, the original serial, Pickaxe, Rift Radio and all *13 Copper Bars*.
Leave room|Light grass can be crossed. At a stone wall, ~go~ waits for a gap. A passenger needs headroom to ride up, and a creature in the path may need a gap to move aside. A blocked lift or trapped chicken spent no fuel in server tests. Operators can disable pushing with *-Dinfinite.glyph.roverPush=false*.
!Occupied passages|A Rover can push people ahead of it in a one-block-wide tunnel. Leave room to step aside and use *Stop* before entering the route. Check the [PvP rules](#guide/glyph-tools) before running a job that may swing a tool.
Keep the route loaded|If *turtle.forward()* returns *false* and *Cannot leave loaded world*, bring the next area into load range before you retry. The Rover stays put and spends no fuel. A rock in a loaded area gives *Movement obstructed*. Clear the path or change direction.
!Placing and clearing blocks|Select a block and face a free cell. *turtle.place()* worked with stone, a small Crude Chest, a torch, a Workbench, stone stairs, a ladder, a bush, a Display, a fence, sand, a door and a Signals Lamp. A Quarry Rover also used *turtle.digUp()* to clear a Workbench, bush, small Crude Chest, door, fern, stone rubble and torch. A cleared block can leave no drop.
Stay in touch on the move|Fit a [Radio](#guide/glyph-wireless) on the left and open its channel before setting out. A Gilded Rover kept its serial, open channel, log file and seven Dirt in slot 16 through eight loaded sections. It received a reply at every stop. After eight moves it had *72* of *80 fuel* left. A blocked step against rock left it at *72*.
Read a height warning|At *Y 319*, *turtle.up()* returned *false* and *Too high to move*. At *Y 1*, *turtle.down()* returned *false* and *Too low to move*. Both Rovers kept all *80 fuel* in the local server test. Change direction before retrying.
Choose protection|Both tested chassis survived Goblin Lobber and Entombed Void Spawn blasts. Other explosions can break standard Rovers. A Gilded Rover survived a bench-breaking blast and kept its program, serial, Radio and Cargo. World rules and direct block removal can still matter.
Prepare a Pickaxe|The *Quarry Rover* starts ready to dig. On a fresh *Gilded Rover*, leave the Sword on the right. Put a Pickaxe in slot 2 of *Cargo*, choose *Terminal* and send ~equip left 2~. Check that the left side now holds the Pickaxe.
Look before digging|Use *turtle.inspect()* for the block ahead, *turtle.inspectUp()* above or *turtle.inspectDown()* below. Success gives *true* and a block table. If the space is empty you get *false* and a reason. The sixth example checks stone without digging.
Check a plant|Even with an empty Cargo slot selected, *turtle.detect()* can find a plant and *turtle.inspect()* can identify it. Use the [Rover tool chart](#guide/glyph-equipment) to choose a tool for the block ahead. A Radio or Chime alone cannot dig.
Inspect the dig site|With the Pickaxe fitted, check both sides and overhead along the whole route. *tunnel 3* clears three blocks wide and two high, including the starting row. It finishes two blocks ahead for *8 fuel*. Select building blocks for gaps beneath the centre of each row. Keep creatures clear because the Rover can swing at one blocking a step.
!Check old scripts|If a wide tunnel job needs to come home or leave floor gaps open, add ~return~ after the length. Use ~tunnel 3 return~ for the same cut with two steps back. Allow *10 fuel*. Check the [tunnel maps](#guide/glyph-tunnel) before running it.
Keep the side walls|Use ~tunnel 3 narrow~ for a one-block-wide, two-block-high path. The Rover moves forward three blocks and stays there. Allow *3 fuel*. If the Rover asks for fuel, put Charcoal in *Cargo*. It resumes the same run automatically.
Dig below the Rover|Try the [one-layer excavation](#guide/glyph-excavate) with a fresh Quarry Rover and one Stick. Keep both numbers in ~excavate 2 1~. Put a chest directly behind the Rover and move valuables out of Cargo. The Rover collects drops as it digs. Check the chest and the ground for loose drops before leaving. Use ~excavate 2 below~ for a deeper cut that leaves the surface intact.
Plant wheat|On an Orchard Rover, [till and sow a bed](#guide/glyph-wheat) with *turtle.place()*. Select an empty slot to use the Hoe, then select the seeds. Use *turtle.dig("right")* when the wheat is ripe.
!Check older excavation jobs|Plain ~excavate 2~ now clears the surface ahead and to the right, opens the block under the Rover and digs down. Move animals clear because the Rover can swing at a creature in its way. Leave the return path open. At *Waiting for fuel*, add fuel to *Cargo* to continue or choose *Stop*. The last unload includes spare fuel.
Try another job|[Inspect a liquid or fill a canister](#guide/glyph-liquids), [tend animals and an Apiary](#guide/glyph-farm) or [write a Copper Sign](#guide/glyph-sign). To change the machine itself, [refit a packed computer](#guide/glyph-refit) or [preview Rover colours](#guide/glyph-finishes).
Move a workshop computer|With the Quarry Rover’s Pickaxe, [move a programmed Terminal](#guide/glyph-move) and check its serial before switching it back on. To back up the boot file first, [mount the computer in a Disk Dock](#guide/glyph-docked).
Plan where pickups land|Collection starts at the selected slot. After slot *16* the search continues at *1*. Leave room for the block and any separate contents. Extra items fall into the world. Try the [Dock and Disk cargo preview](#guide/glyph-move).
Fill a partial stack|Face a chest containing Dirt. Select slot *16* with room for two more Dirt in its stack. Leave space for at least eight more in slot *1*. Calling *turtle.suck(10)* filled the two spaces in slot 16 and put the other eight in slot 1. The server tested this order from all 16 starting slots.
Skip a stack that won’t fit|If every Cargo slot holds Dirt, face a chest with Charcoal in slot 1 and three Dirt in slot 2 and six more in slot 4. Leave room in your selected stack. *turtle.suck(5)* skips the Charcoal, takes the three Dirt and stops before slot 4. Use *turtle.suckUp(5)* or *turtle.suckDown(5)* for chests above or below.
Check the count|A pickup or drop of *0* succeeds even at the edge of the loaded world. It spends no fuel and leaves the next area unloaded. It won’t tell you whether a chest is there. Try *turtle.inspect()* to check the block ahead.
Pick up one loose stack|Leave room in *Cargo*. *turtle.suck()* takes from one loose stack ahead, skipping stacks it cannot collect. Pass a count to limit how many items to take from that stack. Use *turtle.suckUp()* above or *turtle.suckDown()* below.
Collect several stacks|Use *turtle.sweep()* ahead, *turtle.sweepUp()* above or *turtle.sweepDown()* below. Both pickup commands default to 64 items in total. When facing storage, both methods use the normal inventory transfer. Choose *suck* for one loose stack or *sweep* to collect a mixed pile.
Compare the pickups|The local Hytale test dropped two Paper and two Ink on a solid floor. ~turtle.suck(0)~ took nothing. ~turtle.suck()~ collected one stack of two and left the other on the ground. After ~turtle.drop()~ put the stack back, ~turtle.sweep(3)~ took three items in total. A final ~turtle.sweep()~ collected the fourth.
Move part of a stack|Supply a count to *turtle.suck*, *turtle.sweep*, *turtle.drop* or *turtle.transferTo* to limit the transfer. Zero moves nothing. Cargo fills the selected stack first, then wraps after slot 16. A failed pickup returns *false* with a reason. “No items to take” means the chest is empty. “No space for items” means none of its stacks fit.
Larger stacks|For example, *turtle.transferTo(2)* can move 100 Dirt from slot 1 into empty slot 2. Select slot 2, send *turtle.dropUp()* to put the stack in a chest above and use *turtle.suckUp()* to take it back. Dropping against a solid block without storage leaves the items at the face nearest the Rover. Collect loose items before leaving.
Watch for Cargo changes|When a sorting program starts, [scan all 16 slots](#guide/glyph-inspect) once. Then wait with *os.pullEvent("turtle_inventory")* and scan again each time it returns. The event gives only its name. Two slots can change in the same tick and send just one event, so check every slot you track.
Know when to expect an event|Starting or rebooting a Rover sends no Cargo event, even with items aboard. Reading a stack, selecting a slot or writing back identical contents also sends no event. In a local server test, moving an item between slots and removing a stack each triggered one event. When the event queue was full, the change came through once after space opened up.
Budget for the trip home|One piece adds fuel for *80 moves* if there’s room in the tank. A trip of 35 blocks out and 35 back leaves 10 moves for detours. Each successful move costs one fuel. Turning costs none.
Check the server setting|In unlimited mode *turtle.getFuelLevel()* and *turtle.getFuelLimit()* return the string *"unlimited"*. Check before doing arithmetic. Refuelling leaves Cargo and stored fuel intact. Operators can set *infinite.glyph.roverFuelLimit*, *infinite.glyph.gildedFuelLimit* or *-Dinfinite.glyph.roverFuel=false*.
!Check the tank before topping up|By default the standard, Quarry and Orchard models hold *20,000* fuel each. The Gilded Rover holds *100,000*. Even one move short of full, topping up costs a whole fuel item. On a server with a *1,001* limit, a Rover at *1,000* spent one of three Charcoal and kept the other two. Another refuel at the limit kept both.
Try a fresh Rover|For the command table below, start with a basic Rover with an empty tank on a stone block you can remove. Leave a clear block in front. With normal fuel settings, press ~F~ and choose *Cargo*. Put a full-durability Iron Pickaxe in slot *1*, one plain [Link Plate](#guide/glyph-plate) in slot *2* and two Charcoal in slot *5*. Leave all other slots empty.
Send one line at a time|Choose *Terminal*. Copy each command into the command field and choose *Send*. Check the result and wait for the prompt before continuing. If the page closes, move within eight blocks and use the same Rover again. Check that you have access at its new position. The local server run used two fuel for the drive out and back.
!Before the optional digs|Take the Link Port and any valuables out of Cargo. Excavation tries to unload behind the Rover, so put a chest there or collect loose drops. Check below, above and to both sides. Keep creatures clear. Use ~tunnel 1 return~ to leave the hole made by ~excavate 1 1~ open. Plain ~tunnel 1~ tries to place the selected item there. To keep the ground intact, skip straight from ~dance 2~ to ~unequip left 10~.`,
    { aliases: ['Glyph rovers', 'rover fuel', 'rover cargo', 'rover charcoal', 'refuel', 'turtle.select(1)', 'turtle.refuel(1)',
      'turtle_inventory', 'turtle_response', 'turtle.native', 'Rover replies', 'Cargo changes', 'Rover inventory event', 'Cargo event',
      'Rover practice', 'equip 1 left', 'go right 2 forward back', 'unequip left 10', 'drive out and back',
      'Rover routes', 'go --once', 'Rover obstruction', 'occupied tunnel', 'Rover pushing', 'help go', 'help turn',
      'dance', 'dance 2', 'dance 16', 'help dance', 'Rover dance', 'Rover sidesteps', 'dance floor',
      'Rover fuel order', 'mixed fuels', 'keep the selected slot', 'help refuel',
      'turtle.dig()', 'turtle.select', 'turtle.refuel', 'turtle.getSelectedSlot', 'turtle.getFuelValue', 'turtle.getItemDetail', 'furnace fuels', 'Rover durability', 'tags.Fuel', 'mining rover', 'miner rover', 'rover harvest',
      'turtle.inspect', 'turtle.inspectUp', 'turtle.inspectDown', 'block.tags', 'block.state.facing', 'block.state.rotation', 'Rover inspection',
      'turtle.forward', 'turtle.getFuelLevel', 'rover ok', 'rover treads movement', 'Rover radio lamps', 'Rover round trip', 'channel 711', 'dig a tunnel', 'partly dug tunnel',
      'turtle.up', 'turtle.down', 'Too high to move', 'Too low to move', 'Rover height limits',
      'loose items', 'Rover pickup', 'turtle.suck', 'turtle.suckUp', 'turtle.suckDown', 'turtle.sweep', 'turtle.sweepUp', 'turtle.sweepDown',
      'loose stacks', 'Rover loose stacks', 'Rover sweep', 'full tank', 'Rover round trip', 'chunk boundaries', 'Rover return trip', 'channel 111', 'moving radio'] },
  )

  guide(
    'glyph-tunnel',
    'Check the tunnel width before digging',
    'Check old scripts before digging. Add return after the length if a wide tunnel job must come home or leave gaps in the floor untouched.',
    '.*Rover',
    `
!Update old scripts|Check saved jobs, including *startup.lua*, before powering the Rover. Change ~tunnel 3~ to ~tunnel 3 return~ if later steps expect it back at the start or need floor gaps left open. Keep the original length for other jobs. Use ~help tunnel~ for the three options.
Check the starting row|Inspect the blocks on both sides of the Rover and above all three spaces. Check the full route for storage, cables and other builds. Clear people, animals and valuables from the lane. A Rover on the default wide route can swing at a creature blocking a step. Leave room in Cargo.
Fit a Pickaxe|Use a [Quarry Rover](#guide/glyph-rovers) with its starting Pickaxe. A Gilded Rover starts with a Sword on the right. Put a Pickaxe in Cargo slot 2 and send ~equip left 2~ to fit it on the left.
Select building blocks|For the default wide route, highlight a stack of building blocks in Cargo. The Rover tries to place the selected item at a gap under the centre of each row, including the starting row. Check the highlighted slot again after refuelling. Choose *return* to skip floor placement.
Finish at the far row|Send ~tunnel 3~ to clear three rows, each three blocks wide and two high. The Rover starts at the bottom centre of row one. Three trips up and down plus two steps forward cost *8 fuel*. It ends two blocks ahead, facing the original direction.
Come home|Send ~tunnel 3 return~ to clear the same three rows and back up two blocks. Allow *10 fuel*. Keep the way back clear. In the server test it cleared 17 stone blocks, left the floor gaps open and returned with all six Dirt and *70 fuel* out of 80.
Keep the side walls|Send ~tunnel 3 narrow~ to clear one block across and two high, starting one step ahead. It costs *3 fuel*. The test Rover finished three blocks ahead with *77 fuel* out of 80. [Copy a command from the shell guide](#guide/glyph-shell).
Resume a paused dig|When the console says *Add fuel to cargo to continue*, open *Cargo* and add Charcoal. The running command resumes automatically. Choose *Stop* to cancel the wait. With ~tunnel 1 narrow~, adding one Charcoal let an empty Rover finish one block ahead with *79 fuel* and the side wall intact.
Check a small tank|The default route can refuel one step at a time. With a server limit of one move, ~tunnel 3~ used eight pieces of Charcoal for eight moves. The return route needs room in the tank for its reserve. If you see *Fuel limit too low for the return trip*, more fuel in Cargo cannot raise that limit. Check your position before choosing a different route.
Read the counter|On a wide route, each successful dig or hit adds one to the count. Progress appears every *25* and again at the end. Check Cargo separately to see what you collected.
Try five rows|The test Quarry Rover started with six Dirt in selected slot 1 and one Charcoal in slot 2. With ~tunnel 5~, it filled four centre gaps and kept the stone floor under row two. Two Dirt remained. The Rover finished four blocks ahead, facing the same way, with *66 fuel* left.
Check the count|Five rows of three blocks by two contain 30 spaces. The Rover already occupied one. With stone in the other 29 spaces, it printed “Mined 25 items.” and then “Mined 29 items total.”
!Check for completion|A protected block in row two stopped ~tunnel 2~ in row one with *78 fuel* left. The Rover printed “Aborting Tunnel. Protected” and a dig count. Look for “Tunnel complete.” before treating a wide job as finished. Check position and facing before restarting a partial tunnel.
What the server checked|With ~tunnel 3~ through stone, the server recorded 17 swings of the right Pickaxe for 17 blocks. The same Rover came to rest two blocks ahead with *72 fuel* out of 80. The appearance and timing of the swing still need a client check.`,
    { aliases: ['tunnel', 'help tunnel', 'tunnel 1 return', 'tunnel 2', 'tunnel 3', 'tunnel 3 narrow', 'tunnel 3 return', 'tunnel 5', 'Mined 25 items', 'Aborting Tunnel. Protected', 'tunnel return', 'tunnel floor gaps', 'tunnel progress', 'tunnel 1 narrow', 'wide tunnel', 'narrow tunnel', 'tunnel fuel', 'tunnel width', 'Add fuel to cargo to continue'] },
  )

  guide(
    'glyph-move',
    'Move a programmed Terminal with a Quarry Rover',
    'Pick up a Terminal, turn right and place it again. Check that it kept its serial and startup program, then try collecting a loaded Dock and loose items.',
    '.*Rover|Terminal|Disk_Dock|Disk',
    `
Set up a spare Terminal|Use a fresh [Quarry Rover](#guide/glyph-rovers) with its Pickaxe on the right and slot *16* empty. Place a spare Terminal directly ahead. Leave the block on the Rover’s right clear for the new location. Allow room to stand beside both.
Save a boot program|On the spare Terminal, check ~ls~ at the top of the drive and make sure *startup* and *startup.lua* are unused. Save the first example as ~startup.lua~ with [local startup](#guide/glyph-startup) enabled. Send ~id~ and note the computer number. Shut down the Terminal before moving it.
Move it to the right|Run the second example on the Rover. *turtle.select(16)* picks the empty slot. *turtle.dig("right")* uses the right tool to collect the Terminal in front. *turtle.turnRight()* turns the Rover towards the clear block. *turtle.place()* puts the same Terminal there.
Switch it back on|The placed Terminal is off. The Rover checks the serial before calling *turnOn()* on the computer now at *front*. Look for “Workshop restored” on the Terminal and “program moved” on the Rover. The local server test kept the original serial and ran the saved program. You can now [edit that computer in a Disk Dock](#guide/glyph-docked).
Collect a loaded Dock|For a separate test, put a Disk Dock above the Rover and insert a spare Disk. Clear slots *16* and *1*. Select 16 and dig upwards. The Dock lands in *16* and the Disk goes into *1*. To take just the Disk, use ~turtle.suckUp(1)~ instead of digging.
Leave space in Cargo|Pickups start at the selected slot, wrap after *16* and use empty slots or compatible stacks. Anything that won’t fit falls into the world. The preview above shows two separate items. Leave space for both before digging.
!Recover a filled chest|In one example, a Quarry Rover collected the chest, 77 Stone and three Iron Bars in one dig without calling *turtle.suck()*. It also recovered furnace input, fuel and output, and the contents of a Kinetic Item Vault and a Press. With full Cargo, all drops stayed on the ground. With one stack at 97 Stone and all other slots full, the Rover filled that stack to 100 and left 74 Stone on the ground. It ignored items already on the ground. Collect any overflow before leaving.
Keep the recovered computer|With normal block drops enabled, breaking each of the 24 Glyph blocks returned one matching item in a Hytale server test. Pick up the computer itself and place that same item again. All three Terminal models and all four Rovers kept their serial and the saved file *backup/job.lua*.
Creative recovery|Back up important files first. When breaking a computer in Creative, collect the recovered computer and check its serial with ~id~ after placing it again.
Collect loose contents|Check the ground before leaving. Rover Cargo, a Dock’s Disk, a Press’s Ink and Paper, a Journal on a Script Stand and a Print in a Frame drop separately. The Journal kept both pages and the Print kept its text. A Quarry Rover broken during mining also dropped the block it had just collected.
Recover two loose items|Use a level spot with a solid floor and empty space ahead. Clear away other drops and keep storage out of the target block. The last program drops two Copper Bars, waits 0.2 seconds and picks them up one at a time. See [one stack or several](#guide/glyph-rovers) to compare *turtle.suck()* and *turtle.sweep()* with Paper and Ink.
!Which blocks can I move?|Ordinary Glyph workshop blocks can be placed and collected with a suitable tool where building is allowed. Use a Pickaxe for these examples. The server-issued [Runic Terminal](#guide/glyph-runic) and [Rune Relay](#guide/glyph-relay) are excluded. Work with spare equipment and keep a backup of valuable files.`,
    { aliases: ['move a Terminal', 'Creative recovery', 'Creative break', 'program moved', 'Workshop restored', 'Rover pickups', 'turtle.digUp', 'turtle.drop',
      'cargo wrap', 'dock collected', 'loose goods', 'turtle.turnRight', 'terminal.turnOn', 'slot 16'] },
  )

  guide(
    'glyph-wheat',
    'Grow wheat with an Orchard Rover',
    'Till bare dirt, sow one packet and keep the spare. Run the harvest program separately when the wheat is ripe.',
    'Orchard_Rover',
    `
Line up the Rover|Use an [Orchard Rover](#guide/glyph-rovers) with its starting [Hoe on the right](#guide/glyph-equipment). Leave the space directly ahead empty. Put bare @Soil_Dirt one block below that space. The Rover stays in place for the whole job.
Load two packets|Press ~F~, choose *Cargo* and put two @Plant_Seeds_Wheat in slot 1. Keep slot 2 empty. Leave room for the harvest, then choose *Terminal* to return to the [editor](#guide/glyph-console).
Till before sowing|Run the first program once. With slot 2 selected, *turtle.place()* uses the Hoe to till the dirt. With slot 1 selected, the same call plants one packet. Trying to plant again in the occupied space returns *false*. One packet stays in slot 1.
Till with a fitted Hoe|On an Orchard Rover, use *turtle.dig("right")* facing bare dirt or *turtle.digDown()* to reach down through one empty space. The Hoe cannot reach through an empty space in front. For the setup above, keep the empty-slot *place* method.
Check the plant|Read both results from *turtle.inspect()*. If the first is *true*, the second holds the block details. *crop.tags.Farming* identifies a plant. Check *crop.name* for wheat. The farming tag alone can’t tell you whether the crop is ripe. You can [check a plant](#guide/glyph-rovers) even with an empty slot selected.
Harvest with the right Hoe|Run the second program. On an unripe crop, *turtle.dig("right")* returns *false* and leaves the plant alone. Wait and try the second program again. On a ripe crop, the right Hoe swings and the treads stay still.
Find the wheat|Look in *Cargo* for @Plant_Crop_Wheat_Item. The Rover collects what fits. Check the ground for any extra drops. The program lists every slot holding wheat. If a pumpkin gives *No ripe crop*, wait for it to ripen and [check which tool to fit](#guide/glyph-equipment).
!How long does wheat take?|The local Hytale test advanced the plant to its final stage by hand. It confirmed planting and harvesting without measuring a growth time or establishing a fixed yield.`,
    { aliases: ['Orchard Rover wheat', 'plant wheat', 'till soil', 'Rover seeds', 'turtle.place', 'crop.tags.Farming',
      'Plant_Crop_Wheat_Block', 'No ripe crop', 'wheat planted', 'Wheat harvest'] },
  )

  guide(
    'glyph-excavate',
    'Excavate one layer and bring the Rover home',
    'Use excavate 2 1 for one layer below a Quarry Rover. In an isolated Hytale server test, one Stick brought it home with 47 fuel and left the second layer untouched.',
    '.*Rover',
    `
!Check saved jobs before booting|Look in *startup.lua* and any transferred scripts. Plain ~excavate 2~ now clears the surface. Change it to ~excavate 2 below~ to keep the old deep cut underneath. Keep the original width for other jobs. Send ~help excavate~ to check the options on your Rover.
Choose the starting corner|Use a fresh [Quarry Rover](#guide/glyph-rovers) with its Pickaxe on the right. Face the direction shown in the route above. The first stone is directly *below* the Rover. The other three lie one block ahead, one block right and diagonally ahead to the right. Check all four before you dig.
Protect your items|Take valuables out of *Cargo*. Put a chest with free slots directly *behind* the Rover at its starting height. With a depth or ~below~, the Rover unloads non-fuel items on return, including any you packed. Without storage, items can drop on the ground. Check the chest and Cargo afterwards.
Load one Stick|Start with zero fuel. Put one @Ingredient_Stick in slot 1 and leave slots 2 to 16 empty. Choose *Terminal*. At the [shell prompt](#guide/glyph-shell), send ~refuel all~. Check for *53 fuel*. The example below is an alternative way to run the whole sequence on a fresh Rover.
Check its facing|Send ~dance 4~. Four turns leave the Rover on the same block, facing the original direction, with 53 fuel. Use ~dance 16~ for 16 beats in place. Keep the number for this job. Plain ~dance~ can move the Rover away from the starting corner. Check position and facing before digging.
Set a depth|Send ~excavate 2 1~. The first number is the square’s side length and the second is the number of layers. The Rover digs down one layer, crosses the square, returns to the starting corner and climbs out. You should see one completed layer and *47 fuel* left. Run *print(turtle.getFuelLevel())* in the editor to check.
Allow for the return trip|This route took six moves on the server. In a larger pit allow fuel for the trip back and any unloading trips. The Rover can use fuel from Cargo. Keep the path home open. The appearance of turns and digging still needs a visual check in a real client.
!Blocked return path|An excavating Rover retries a blocked return and may dig its way through. Keep people, animals and equipment away from the route. Stop the Rover before approaching a blockage.
!Counting a new obstruction|For example, a fresh Quarry Rover ran ~excavate 2~ with two Charcoal and 15 Dirt. A new stone block covered the starting corner while the Rover was below. It cleared the block and returned facing forward with *70 fuel*. The chest held eight @Rock_Stone_Cobble, 15 Dirt and one spare Charcoal. The message “Mined 24 items total.” includes the supplies and the extra block.
Keep the surface intact|For a deep cut, send ~excavate 2 below~. The Rover starts underneath and continues until blocked or it has cleared *4,096 layers*. In a server test, protected stone two blocks down stopped the dig after one layer. The Rover brought four drops home and left the surface intact.
!Clear the site for a surface pit|With just one number, ~excavate 2~ opens the block under the starting corner, clears a *2 × 2* square at Rover height and works down until blocked. Check the starting corner, the block ahead, the one on the right and the one diagonally ahead to the right. Move people, animals and valuables clear. The Rover may swing at a creature blocking its way.
Resume a surface pit|When Cargo fills or fuel runs low, the Rover returns to the surface. Leave room in the chest behind it. The Rover can keep one fuel stack for the trip back down. At *Waiting for fuel*, add fuel to *Cargo* to resume the same cut. Look for “Resuming mining...” as the Rover heads back down. To cancel the wait, choose *Stop*.
Count what reached the chest|A surface pit’s final unload includes unused fuel. Its total counts all items delivered, including supplies. For example, seven @Rock_Stone_Cobble and one spare Charcoal give “Mined 8 items total.”
Compare the routes|For the table below, each fresh Quarry Rover started with two Charcoal in slot 1 and a chest behind it. One Charcoal gave *80 fuel*. Stone filled the first underground layer and every surface space except the starting corner. Protected stone two blocks down stopped both deep cuts. Both Rovers returned home facing their original direction. Without any fuel, ~excavate 2~ reported *Out of Fuel* and left the stone untouched.
Refuel a small tank|On a server with the tank capped at *eight moves*, a fresh Rover started ~excavate 2~ with one Charcoal over the same protected floor. It came home, deposited six @Rock_Stone_Cobble and waited. Adding one more Charcoal to Cargo let it finish with seven in the chest and *two moves left*.
Start with full Cargo|A surface job makes room before digging the first block. With the same eight-move cap, a Rover started ~excavate 2~ with two Charcoal in slot 1 and one Dirt in each of slots 2 to 16. It unloaded the Dirt before opening the pit. The chest received all *15 Dirt* and *7* @Rock_Stone_Cobble, including the first drop. The Rover reported “Mined 22 items total.”`,
    { aliases: ['excavate', 'excavation', 'excavate 2 1', 'dance 4', 'Rover quarry', 'Quarry Rover route', 'Rover unloading',
      'help excavate', 'excavate 2', 'excavate 2 below', 'excavate 3', 'Mined 8 items total', 'Mined 18 items total', 'surface cut', 'surface pit', 'excavate below', 'deep cut', 'Waiting for fuel', 'Resuming mining', 'Mined 22 items total', 'Mined 24 items total', 'blocked return path', 'eight-move tank', 'dig down', 'excavation depth', 'Rover storage', 'one Stick', 'return trip'] },
  )

  addLesson(guide, 'refit')
  addLesson(guide, 'finishes')
  addLesson(guide, 'case')
  addLesson(guide, 'liquids')
  addLesson(guide, 'farm')

  guide(
    'glyph-equipment',
    'Fit Rover tools and Pocket Terminal attachments',
    'Fit tools, Radios and Chimes on Rovers and Pocket Terminals. Choose the right tool for each block and leave room for returned equipment.',
    '.*Rover|.*Pocket_Terminal|.*Radio|Chime',
    `
Check the starting tools|A basic [Rover](#guide/glyph-rovers) starts empty. The other models start with an iron tool on the right. The *Quarry Rover* carries a Pickaxe, the *Orchard Rover* a Hoe and the *Gilded Rover* a Sword. The left side starts free.
Fill an empty arm|Any Rover accepts the supported tools, Radio, Rift Radio, Chime, Workbench or [Field Case](#guide/glyph-case) on either empty side. Installed packs can add more tools. For a packed machine use [Cargo → Refit](#guide/glyph-refit).
Compare four combinations|The [workshop previews](#guide/glyph-workshop) show which attachment swings on each Rover. Check the side labels to tell the slots apart when the Rover faces you.
Fit a Radio on the left|Press ~F~ on the Rover and open *Cargo*. Put one [Radio](#guide/glyph-recipes) in slot 2. Choose *Terminal*, copy ~equip left 2~ from the table below and choose *Send* at the [shell prompt](#guide/glyph-shell). Send ~peripherals~ and look for ~left~ and ~modem~ together.
Put the slot first|With a Workbench in slot 4 and the left side free, send ~equip 4 left~ or ~equip left 4~ once. Both commands fit the Workbench on the left. The slot-first form passed the local Hytale test. Leave it fitted to try [crafting Logic Cores](#guide/glyph-tools).
Keep a channel open|A fitted radio keeps its open channels as the Rover moves and turns. In the [channel 111 example](#guide/glyph-rovers), a Quarry Rover carries a Rift Radio on the left and a Pickaxe on the right. Both attachments stayed in place after a full server restart. After a move or turn, check the gold lamp on each arm. It lights when that radio has an open channel. See the [short round trip](#guide/glyph-rovers) to check both sides. Refitting closes them. Use *modem.open* or *rednet.open* again.
Choose a tool|A Pickaxe mines plain blocks. A Hatchet cuts wood and plants. A Shovel digs soil, sand and snow. A Hoe harvests ripe crops and [tills a wheat bed](#guide/glyph-wheat). A Sword cuts wool and webs. All five tools worked for [NPC attacks](#guide/glyph-tools) on the local Hytale server. For [tunnelling on a Gilded Rover](#guide/glyph-rovers), fit a Pickaxe on the left and keep the Sword on the right.
!Choosing a tool|A Quarry Rover with a Hoe on the left and Pickaxe on the right dug Dirt below with *turtle.digDown()*. Leaving out the side lets the Rover try the other tool. Use *turtle.digDown("right")* to choose the Pickaxe explicitly on this setup.
Watch durability|Wood and crude tools lose one point per successful action. A miss or a blocked attack costs no durability. In the local server test, a wooden Pickaxe with one use left survived a miss and broke on its next hit. Other standard tools must be fitted at full durability and then do not wear.
Check add-on tools|A pack can set different rules for wear, damage, allowed modifications and which blocks each tool can mine. In a local test, the Rover refused to fit a modified custom Pickaxe. The unmodified one dug soil tagged *RoverTool=Shovel* and left stone intact.
Choose the working side|With a Pickaxe on the right, face a plain block you want to remove. Run ~turtle.dig("right")~ to dig straight ahead with that Pickaxe. The Rover’s facing determines the target. On a successful dig or attack, look for the [active tool to swing](#guide/glyph) while the treads stay still.
Read tool hints|To check a block’s [tags](#guide/glyph-inspect), use *local ok, block = turtle.inspect()* and check *ok* first. On light plants, *block.tags["RoverTool=Any"]* means any of the five digging tools can work. Look for *RoverTool=Hoe*, *RoverTool=Shovel*, *RoverTool=Sword* or *RoverTool=Axe* on other materials. Axe means Hatchet. A pumpkin can have both the Hoe and Shovel hints.
Check the result|A tag suggests a tool. Growth and claims can still block the action. With the tool fitted on the left, run *local dug, reason = turtle.dig("left")* and check *dug* before moving. If it’s false, use *print(reason)* to see why. For using a machine or placing an item, see [action tags](#guide/glyph-farm).
Cut wool or a web|On a regular Rover, put an Iron Sword in Cargo slot *2*. Send ~equip left 2~ at the shell. Face a wool block or a spider web, then run *turtle.dig("left")* in the [Lua editor](#guide/glyph-console). The left arm cuts straight ahead. A claim can block the cut with *Protected*. A web can leave no drop, so check the space with *turtle.detect()*.
Harvest a pumpkin|Fit a Shovel or Hoe. If you get *No ripe crop*, the plant stays in place. Wait for it to ripen before trying again. A carved pumpkin can be cut with either tool.
Clear one block|In the local server tests, a Shovel cleared oak leaves, a Hoe cut a bamboo trunk, cactus and grass, a Sword cut a bamboo sapling and a Hatchet cut a flower. These tools clear one block at a time.
Swap or remove a tool|Send ~equip right 3~ to fit one item from slot 3. The old tool goes into that slot if it’s now empty. If the new item came from a stack, leave another slot free for the old tool. An Iron Bar is rejected and the current tool stays fitted. Send ~unequip right~ to take the tool off. Radios, Rift Radios and Chimes stack to 64 and fit one at a time. Even a full hold can take a removed Chime into a stack of 63.
Choose where an attachment goes|Send ~unequip left~ or ~unequip right~. The Rover selects the first empty slot, starting at slot 1, even if that arm is bare. When every slot is occupied, a Chime can still join a matching stack with room. Leave space for the returned part or collect it from the ground.
!Check saved equipment commands|Use ~unequip right selected~ to start at the highlighted slot as before. For a specific slot, use ~unequip right 10~ to start at 10. Leave it empty to receive the tool there. Otherwise the search wraps from 16 to 1. Extra words after ~equip~ or ~unequip~ are rejected before any equipment changes.
Use a selected slot in Lua|Choose a slot with ~turtle.select(2)~, then call ~turtle.equipLeft()~ or ~turtle.equipRight()~. Selecting an empty slot first brings the attachment back into it. The Lua methods ~turtle.unequipLeft()~ and ~turtle.unequipRight()~ still start at the selected slot and leave it highlighted.
Check either side|*turtle.getEquippedLeft()* and *turtle.getEquippedRight()* return item details or ~nil~ for an empty side. Read the item’s *name* for its ID. Send ~peripherals~ to check [device types](#guide/glyph-devices). A Radio or Rift Radio appears as ~modem~, a Chime as ~speaker~ and a Workbench (~Bench_WorkBench~) as ~workbench~. Each uses its fitted side.
Fit a Chime to a Pocket Terminal|Hold the [Pocket Terminal](#guide/glyph-console) and use *secondary action*. Send ~equip Glyph_Chime~ to fit a Chime on ~back~. Both Pocket models also accept a Radio or Rift Radio. In Lua, use *pocket.equipBack(itemID)* to choose an item. With no argument, ~pocket.equipBack()~ takes the first suitable item from your hotbar, then storage. Restore the radio before [listening in storage](#guide/glyph-pocket).
Get the built-in radio back|Send ~unequip~ or call ~pocket.unequipBack()~. Check your hotbar for the returned Chime. If it’s full, check storage. The Gilded model’s [built-in radio](#guide/glyph-radio) resumes when you remove the attachment. *pocket.getEquippedBack()* reports only the fitted item. With the back free it returns ~nil~, even while the built-in radio is active. The last example printed “pocket ok” on the server after the Chime came off and the radio returned.
!No room for the old part|Leave space in Rover Cargo or, for a Pocket Terminal, in your inventory. A Rover drops the returned part if it won’t fit after a swap or removal. Check the ground before leaving.`,
    { aliases: ['Glyph equipment', 'rover equipment', 'rover attachments', 'rover upgrades', 'pocket equipment', 'pocket attachments', 'pocket upgrades',
      'Rover tool chart', 'Rover digging tools', 'cut wool', 'cut a web', 'harvest a pumpkin', 'carved pumpkin', 'pumpkin harvest', 'bamboo sapling', 'cut cactus',
      'Rover tool hints', 'RoverTool=Any', 'RoverTool=Hoe', 'RoverTool=Sword', 'RoverTool=Axe', 'RoverTool=Shovel',
      'equip', 'unequip', 'unequip right selected', 'no room for the old part', 'unequip left 4', 'first empty slot', 'Bench_WorkBench', 'turtle.equipLeft', 'turtle.equipRight', 'turtle.getEquippedLeft', 'turtle.getEquippedRight',
      'turtle.unequipLeft', 'turtle.unequipRight', 'pocket.equipBack', 'pocket.unequipBack', 'pocket.getEquippedBack'] },
  )

  guide(
    'glyph-tools',
    'Craft Logic Cores with a Rover',
    'Check the ingredients, make two batches and find all four cores in Cargo. Learn how to choose a fitted tool for an NPC attack.',
    '.*Rover|Logic_Core',
    `
Load the materials|Open a [Rover](#guide/glyph-rovers) with ~F~ and choose *Cargo*. Start with an empty inventory. Load *4 Copper Bars* and *2 Cyan Crystals*. Choose *Terminal* to go back to the editor.
Check before crafting|Send *craft 0 Glyph_Logic_Core* or run the first Lua example. A batch limit of *0* checks for ingredients for one batch without consuming them. The second argument, ~Glyph_Logic_Core~, selects the recipe by its output ID.
Count batches|A limit of *2* requests up to two batches. Each [Logic Core recipe](#guide/glyph-recipes) gives two cores. With the materials above and enough room, expect four cores. Use the Lua example below or send ~craft 2 Glyph_Logic_Core~ at the [shell](#guide/glyph-shell). Either choice spends the materials.
Try another recipe|All *42* [Workbench recipes](#guide/glyph-recipes) use basic *Tinkering*. They require no extra Memories or recipe knowledge. Load the ingredients for one batch, leave slot 16 empty and run *turtle.select(16)*. Replace *Glyph_Logic_Core* with the output ID. Use *craft 0* with that ID to preview, then *craft 1* with the same ID to make one batch. In the local server test, every preview left the bill intact and one batch of each recipe gave the listed yield.
Count newly crafted items|*turtle.getLastCraftCount()* is a Glyph addition. It returns the number of primary output items from the last *turtle.craft* or fitted Workbench *bench.craft* call. Two batches of Logic Cores return *4*. A dry run or failed craft resets the count to *0*. Read it before you check another recipe.
Find the output|Check all 16 slots in *Cargo*. Cores can fill a free slot or join a compatible stack. Count the cores across all stacks before ordering another batch.
Use all available supplies|Send *craft all Glyph_Logic_Core* to repeat the recipe while ingredients and output space last. Keep spare materials out of Cargo. In the local Hytale test, *craft 0* spent nothing and reported zero. Then *craft all* made four Logic Cores and *turtle.getLastCraftCount()* returned *4*.
Look up the recipe|Send ~help craft~ on a Rover for batch limits and output slots or ~help workbench~ for Tinkering recipes.
Choose a batch limit|*turtle.craft()* defaults to at most *64 batches*. Use *turtle.craft(0)* to check without spending anything, or pass a number from *1 to 64* to cap the batches. Use *turtle.craft("all")* for all available batches or *turtle.craft("all", "Glyph_Logic_Core")* to name the output. A limit of 65, a negative count or a quoted number such as *"1"* raises an error before spending materials.
Choose the first output slot|For an ordinary recipe, the Rover and a fitted Workbench both try the selected slot first. Leave slot *16* empty and put ~turtle.select(16)~ before the craft call in the second example to put the cores there. If the result won’t fit, the search wraps from slot *16* to slot *1* and continues through Cargo.
Try the fitted Workbench|As an alternative to the second example, [fit a Workbench](#guide/glyph-equipment) on the left. At the [Lua prompt](#guide/glyph-startup), enter *bench = peripheral.wrap("left")*. Run *bench.craft(1, "Glyph_Logic_Core")* to make one batch, then read *turtle.getLastCraftCount()*. Expect *2*. Both crafting methods update the same count, so read it before another check.
Check the wrap in the preview|The local Hytale server started with 98 Logic Cores in slot 16. The fitted Workbench added two, filling that stack to 100. The next *turtle.craft* used the last ingredients and placed two more in the newly empty slot 1. Slot 16 stayed selected.
Read a failed craft|With the ingredients gone, the next call returned *false, "No matching recipes"* and reset the count to *0*. Check the recipe ID and supplies. If you see “No room for result”, free enough slots for all outputs and try again.
Try a different recipe|Select an empty slot with ~turtle.select(15)~. Use five Iron Bars, two Light Leather and two Linen Scraps for an Iron Pickaxe. All four placements of the 3 × 3 recipe in Cargo produced the pickaxe in slot 15 in the server test. A Milk Bucket makes Cheese and returns the empty Bucket. Leave room for both. If they don’t fit the ingredients stay in place.
Use a special Cargo recipe|The selected-slot rule leaves the layouts for [refitting a computer](#guide/glyph-refit), [binding a Journal](#guide/glyph-frame), [making or recolouring a Disk](#guide/glyph-colours) and [crafting the two heads](#guide/glyph-collectibles) unchanged. Keep unrelated stacks out of Cargo.
Choose the tool for an NPC|A Gilded Rover starts with a Sword on the right. Base damage for standard [fitted tools](#guide/glyph-equipment) is *9* for a *Sword*, *6* for a *Hatchet* (axe) and *3* for a *Pickaxe*, *Hoe* or *Shovel*. Successful hits use the tool’s normal wear rules.
Compare damage|Standard tools gain *0–6* base damage according to their material. Iron adds *2*, so the Gilded Rover’s Iron Sword starts at *11* before damage adjustments. Add-on tools keep their configured damage. Check ~help turtle~ on your Rover.
!Player safety|A Rover can hit a player only with PvP enabled, the player in Adventure mode, no spawn protection and the claim allowing the attack. Keep [travel lanes clear](#guide/glyph-rovers) even when combat is disabled.
Choose the target|Use ~turtle.attack()~ for an NPC directly ahead, ~turtle.attackUp()~ above or ~turtle.attackDown()~ below. All three accept *"left"* or *"right"* to choose the arm. Look out through the Rover’s eyes to identify its left and right.
Choose the arm|If both arms carry tools and you omit the side, the Rover tries the left tool first. If you fitted a Pickaxe on the left for tunnelling and kept the Sword on the right, use *turtle.attack("right")* to swing the Sword straight ahead, as in the last example. On a fresh Gilded Rover, *turtle.attack("left")* returns *false* and “No tool to attack with” because that arm is empty.
Compare three directions|In the local server test, a Rover carried an iron Hatchet on the left and an iron Hoe on the right. *turtle.attackUp()* used the Hatchet against the NPC above. *turtle.attackDown("right")* used the Hoe below and *turtle.attack("right")* used it straight ahead. Only the NPC in the chosen direction lost health.
Check the swing|The server recorded the selected arm swinging and returning to rest after each hit. The animation still needs a check in the game client.
!If the result is Protected|A claim can prevent an attack. Stop if you get *false* and *Protected*. In the server test, a claim stopped *turtle.attackDown("right")* without damage or an arm swing. A blocked attack costs no durability. With the space ahead empty, the last example returned “Nothing to attack here”.`,
    { aliases: ['rover crafting', 'turtle.craft', 'turtle.getLastCraftCount', 'turtle.getLastCraftCount()', 'getLastCraftCount', 'items crafted',
      'help craft', 'help workbench', 'bench.craft', 'No matching recipes', 'No room for result', 'Rover output slot', 'crafting batches',
      'turtle.attack', 'turtle.attackUp', 'turtle.attackDown', 'Rover tools', 'NPC attacks', 'Gilded Rover sword', 'Protected attack',
      'Rover attack damage', 'Rover tool tiers', 'Rover PvP', 'No tool to attack with', 'Nothing to attack here', 'help turtle', 'Rover attack side', 'attack above', 'attack below', 'Rover arm swing'] },
  )

  guide(
    'glyph-speaker',
    'Send sound and audio samples to a Chime',
    'Playback is experimental. The Hytale server sent Ogg audio, a sound event and its position to a simulated visitor. Listening in a real game client still needs testing.',
    'Chime|.*Terminal|Disk_Dock|Disk',
    `
Connect a Chime|Place a [Chime](#guide/glyph-recipes) against the right side of a Terminal. Send ~peripherals~ at the [shell prompt](#guide/glyph-shell) and look for ~right~ and ~speaker~ together. Stay close to the Chime.
Stay in range|The server checks who’s nearby when each part of the stream starts. Come closer before the next part starts and you can still receive it. Walk out of range and you’ll miss that part, even if your client has already loaded it.
Chime range|The server sends notes within *16 blocks* at volume 1 or lower, *32 blocks* at 2 and *48 blocks* at 3. Playback also depends on the listener’s game settings.
Try a sound effect|Send the *speaker sound* example below. The arguments are an installed SFX ID, then optional volume, pitch and side in that order. For the right Chime at normal pitch, try *speaker sound SFX_Metal_Hit 0.4 1 right*. Volume runs from 0 to 3. The command accepts pitch from 0 to 2. The game plays it in the range 0.5 to 2. A successful command prints the effect, device, volume and pitch. Wait for any stream to finish first.
Try an instrument|Start with *local s = assert(peripheral.find("speaker"))*, then call *s.playNote("bell", .4, 12)*. Instrument names ignore case. The 23 original instrument sounds use volume 0–3 and note pitch 0–24, including fractions. Use *speaker sound SFX_Glyph_Note_Pling* for the Pling effect.
Share a Chime|Allow up to eight notes and one effect per Chime per game tick by default. Server owners can set *infinite.glyph.maxNotesPerTick* to one or more. If *playNote* returns *false*, try again on the next tick. Notes can play during sample streaming. *playSound* returns false if an effect is pending, samples are playing or a record was requested. Some old sound names map to Glyph instruments. An unmapped name may be silent. Malformed names, bad instruments and nonfinite values cause errors.
Choose a file|Send *speaker play* followed by a path on the computer’s virtual drive or a mounted Disk. For a raw *.dfpwm* file, try the [Disk example](#guide/glyph-dj) after sending ~cd /~.
Play your own file from the web|On a server with [web access](#guide/glyph-web), you can use a direct HTTP or HTTPS URL in place of the path. The same server permissions and download limits apply. The computer reads the file into memory without saving a copy. If the address returns a web page or an unsupported file, check the link. The command recognises HTML, Ogg, FLAC and MP3 files with an ID3 header and skips playback.
Try your own WAV file|Use a mono *48 kHz* WAV containing *unsigned 8-bit PCM* or *DFPWM*. If *signal.wav* is in the current folder, send *speaker play signal.wav right*. Replace the filename with your own path. If the format is rejected, export a new copy with those settings.
Choose the Chime|If you see *Attach a Chime at right*, send ~peripherals~ and check the device name. Both *speaker play* and *speaker sound* require a Chime at the named location. An empty side or a Disk Dock gives an error. Replace *right* with the connected Chime’s name or omit it to use the first Chime.
Send a buffer from Lua|Use *speaker.playAudio(samples, volume)* with a table of *1 to 131,072* signed 8-bit samples. Each value runs from *−128 to 127*. Use one channel at *48,000 samples per second* (48 kHz mono). The volume is optional and runs from 0 to 3. The server test rejected an empty table and the value 128.
Wait for room|A result of *true* means the Chime accepted the buffer. If it returns *false*, keep the same samples, wait for ~speaker_audio_empty~ from that Chime and try again. The event gives the device name, such as ~right~. It means another buffer can fit. The previous sound may still be playing. Each listening Terminal receives the refill event under its own device name. With two Chimes, match the event name to the output you’re feeding. Each has its own queue.
Convert DFPWM data|Load *cc.audio.dfpwm* with [require](#guide/glyph-modules). Use *encode* for a table of samples and *decode* for a string of DFPWM bytes. For a stream, call *make_encoder()* or *make_decoder()* once and reuse the returned function for each chunk. Start fresh for a different file. Each byte decodes to eight samples.
Stop a stream|If a program is still feeding the Chime, focus its tab and choose *Stop*. At the shell, send ~speaker stop right~ to clear only the right Chime. Send ~speaker stop~ to clear every connected Chime. From Lua, use ~speaker.stop()~ for one Chime. It returns no values and cancels the queued clip for everyone, even if it has already loaded. A sound already sent to the client and playing may finish. You can start a new stream on the same Chime.
!What did the test confirm?|The local Hytale server tested both Lua samples and a .dfpwm file from a Disk through the right Chime. For the Lua example, the Chime accepted two buffers and sent the refill event. Look for “samples ok” on the Terminal. The test signal is a short pulse surrounded by silence. The server sent both WAV formats to the right Chime and confirmed the refill events. Packet delivery alone can’t confirm what you’ll hear. Listening, timing and final controls still need a game client check.`,
    { aliases: ['Chime audio', 'speaker', 'speaker play', 'speaker stop', 'speaker stop right', 'speaker URL', 'play a recording', 'speaker sound', 'speaker.playAudio', 'speaker.stop', 'speaker_audio_empty',
      'maxNotesPerTick', 'infinite.glyph.maxNotesPerTick', 'Chime note limit', 'Chime range', 'simultaneous Chimes', 'cc.audio.dfpwm', 'DFPWM', 'DFPWM audio', 'WAV', 'WAV audio', 'signal.wav', 'unsigned 8-bit PCM', 'WAV playback', 'make_encoder', 'make_decoder', 'signed samples', '48 kHz', 'SFX_Metal_Hit',
      ...glyphSpeakerShell.rows.map(([command]) => command)] },
  )

  guide(
    'glyph-dj',
    'Play a Disk in a Dock or through a Chime',
    'The Hytale server test confirmed title detection, starting and stopping a Disk Dock, and playing a named file through a Chime. Playback remains experimental until checked by ear in a real client.',
    'Disk_Dock|Disk|Chime|.*Terminal',
    `
Set up the two sides|Put a Disk Dock to the left of a Terminal and a Chime on the right. Insert a spare, unlabelled [Disk](#guide/glyph-disks) in the Dock. Send ~peripherals~ to check for a *drive* on the left and a *speaker* on the right.
Check the mount|Send ~cd /~ and ~ls~. This example uses the mount ~disk~. If the Disk is mounted as ~disk2~, change the path in the playback command. The Lua example below checks its mount and stops before overwriting a file.
Pick the Dock’s file|The Dock picks the first nonempty raw *.dfpwm* file in alphabetical order by path. It skips WAV files even when they contain DFPWM. A nonempty Disk label supplies the title. If the label is blank or cleared, the Dock uses the filename without the extension. For *disk/pulse.dfpwm* the title is *pulse*.
Play at the Dock|Send ~dj play left~. Omit the side to choose at random among Docks with audio. Try ~dj stop left~ to clear playback on that Dock or ~dj stop~ for every connected Dock. Leave the Disk in place while playing.
Play at the Chime|To select a particular file instead, send *speaker play disk/pulse.dfpwm right*. The path identifies the file. The final word selects the Chime. Use the [Chime guide](#guide/glyph-speaker) for WAV requirements and sample sizes. For your own file on an approved server, *speaker play* also accepts a direct URL. The *dj* command always uses the Disk in a Dock.
Read the title result|An empty Dock returns ~false~ from *disk.getAudioTitle("left")*. A Disk without audio returns ~nil~. A missing Dock also returns ~nil~, so use *peripheral.hasType("left", "drive")* to check the connection and *disk.isPresent("left")* to check whether the tray holds an item. Replace *left* with your Dock’s name.
Check a red lamp|An unreadable item also gives ~false~ for the title. Check *disk.isPresent("left")* and *disk.hasData("left")*. If the first is true and the second false, [check the tray](#guide/glyph-disks) before trying to play anything.
Control the Dock in Lua|Call *disk.hasAudio("left")* to check for a file and *disk.getAudioTitle("left")* to read its title. Use *disk.playAudio("left")* and *disk.stopAudio("left")* to control this Dock. Use ~disk.stopAudio()~ to stop all Docks.
Play along with a Rover|The [Rover dance](#guide/glyph-rovers) looks for a recording on a connected Dock when you send ~dance~ without a number. Choose *Keys* → *Down* to finish. The Rover stops its own recording even after a move or turn. If another computer has started a replacement on that Dock, the replacement continues. The server test used silent data.
Check the two examples|The first program saved a *2,048-byte* file and displayed *pulse*. The second used the same Disk and printed “dock audio ok” when the Chime could accept more samples. The server sent audio and playback positions for both the Dock and the Chime to a simulated player. Check each output by ear in the game client.
!Why can I still hear a sound?|Stop clears queued data. Sound already delivered to the client may finish. Use ~speaker stop~ for the Chime and ~dj stop~ for the Docks.`,
    { aliases: ['Disk Dock audio', 'play a Disk', 'Disk playback', 'dj', 'dj play', 'dj stop', 'disk/pulse.dfpwm',
      'disk.hasAudio', 'disk.getAudioTitle', 'empty dock title', 'no audio title', 'rom/apis/disk.lua', 'disk.playAudio', 'disk.stopAudio', ...glyphDjShell.rows.map(([command]) => command)] },
  )

  guide(
    'glyph-docked',
    'Back up and edit a computer in a Disk Dock',
    'Mount a spare computer as a drive, preserve its startup file and change its label. A Quarry Rover can put it back in the world and check its serial before booting.',
    'Disk_Dock|Disk|.*Terminal|.*Rover',
    `
Choose one item|A Disk Dock takes one [Disk](#guide/glyph-disks) or one ordinary Terminal, Pocket Terminal or Rover at a time. Gilded models work too. Server-issued equipment such as the Runic Terminal is excluded. Use a spare computer and turn it off first.
Find the drive|On the host computer, send *set shell.allow_disk_startup false* before connecting the Dock. Place the Dock on top of the host and insert the item. A docked computer keeps its label and its own drive. The *1,000,000-byte* default can vary by server. The first example shows the mount path, total space and free space. *disk.hasData("top")* returns *true* and ~local id = disk.getID("top")~ leaves *id* set to ~nil~. A computer keeps its own serial. Only a writable Disk supplies a Disk number. An [Archive Disk](#guide/glyph-archive) also passes the number check, so verify what’s in the tray before editing.
Check the name on each computer|In the local server test, a Terminal beside a Dock saw the Pocket at *disk*. A second Terminal reached the same Dock over [Data Cable](#guide/glyph-ports). It already had an internal folder named *disk*, so the Pocket appeared at *disk2*. Both *disk/notes/page* on the first computer and *disk2/notes/page* on the second opened the same file.
Copy a file to a Pocket|For this exercise the powered-off Pocket goes in the Dock’s *Device* slot without a separate Disk. On the Terminal, send ~cd /~ and ~ls~. If the Pocket mounted as *disk*, use ~ls disk~ to check for an unused name. Substitute *disk2* throughout if that’s the mount you found.
Check the copy|For a file named *hello.txt* on the Terminal, send ~cp hello.txt disk/hello.txt~ and ~cat disk/hello.txt~. For a program, try ~cp mill.lua disk/mill.lua~ with your own filename. The original stays on the Terminal. Later edits to one copy leave the other alone.
Read it on the Pocket|Finish writing, remove the Pocket from the Dock, hold it and use *secondary action*. Send ~cd /~ and ~cat hello.txt~ or ~cat mill.lua~. The *disk/* prefix belongs to the Terminal. The file is at the top of the Pocket’s own drive.
Move a protected Pocket|Close files before moving the Pocket. In a second Dock at a third Terminal, the Pocket kept the original text and its read-only folder. An operator [removed the mark](#guide/glyph-operators) using the new Terminal’s serial and mount path. Writes then worked again.
Back up the original|On the host, send ~cd /~ and ~ls~. Check *disk.getMountPath("top")* for the Dock above you. With the other computer mounted as *disk*, use *cp disk/startup.lua before.lua* to back up its boot file locally. Choose a fresh name if *before.lua* exists. Check the copy with ~cat before.lua~. If the mounted computer has no startup file, leave that backup step out.
Work on a copy|Keep *before.lua* unchanged. Make another copy with *cp before.lua work.lua*. Send ~edit --page work.lua~ to open *Tools* so you can change the destination. Check your edits before changing the filename to *disk/startup.lua* and choosing *Save*. For a mount called *disk2*, use *disk2/* throughout. Finish writing before you remove the item.
Check the label|Use *disk.getLabel("top")* to read the computer’s label. *disk.setLabel("top", "Survey")* changes it on the mounted computer. To save a blank name on a docked Pocket, use ~disk.setLabel("top", "")~. To clear it, use ~disk.setLabel("top", nil)~. Both choices survived a server restart. In the local server test a Terminal kept the label *Survey* after placement. A Pocket Terminal and a Rover each kept the label *Assigned*. The test also copied a *130,000-byte* file onto the Terminal.
Try it with a Rover|Use the second program as a separate exercise after [moving the Terminal](#guide/glyph-move). Leave that Terminal labelled *Replanted* in front of the Quarry Rover. Put an empty Dock directly above the Rover. The Rover shuts the Terminal down, picks it up and uses ~turtle.dropUp(1)~ to put it in the Dock.
Place and boot|The Rover keeps its backup on its own drive. It writes the new startup file, takes the Terminal out with ~turtle.suckUp()~, places it and checks its serial and label while it is off. After *turnOn()* look for “Provisioned” on the Terminal.
!When a Pocket leaves the Dock|An edited [Pocket Terminal](#guide/glyph-pocket) waits for its holder to open it with *secondary action*. Returning it to the hotbar alone won’t start the edited program.
!For server owners|To change computer capacity, add *-Dinfinite.glyph.computerSpace=<bytes>* before *-jar* in the server’s Java startup command. Replace *<bytes>* with the number of bytes. This setting leaves Disk capacity unchanged.`,
    { aliases: ['docked computer', 'computer in a Disk Dock', 'docked Terminal', 'docked Pocket', 'computer drive', 'disk.hasData', 'copy a file to a Pocket', 'copy a program to a Pocket',
      'disk.getID', 'disk.setLabel', 'backup startup.lua', 'turtle.dropUp', 'Provisioned', 'computer media', 'shared Pocket', 'protected Pocket', 'disk2/notes/page'] },
  )

  addLesson(guide, 'colours')
  addLesson(guide, 'archive')

  guide(
    'glyph-disks',
    'Copy a program to a Disk',
    'Copy a file between computers, label a Disk and check its contents in the same session. You can also run the check at startup.',
    'Disk|Disk_Dock|.*Terminal',
    `
Prepare the file|[Save a program](#guide/glyph-console) as ~mill.lua~ at the top of a Terminal’s drive. Send *set shell.allow_disk_startup false* before connecting a shared Dock. Use only trusted Disks. Place a *Disk Dock* next to the Terminal, open the Dock and insert one Disk.
Use a computer as a drive|A Dock also accepts one ordinary Terminal, Pocket or Rover in place of the Disk. Follow [the computer backup guide](#guide/glyph-docked) to check the mount and make a safe copy before editing *startup.lua*.
Read the tray|A Disk slides into the *Device* slot. Green means supported media. A red lamp means *Unreadable item*. With the unreadable item in place, *disk.isPresent(side)* is true and *disk.hasData(side)* is false. Remove it manually or use *disk.eject(side)*. Automatic insertion filters unsupported items. In an earlier client check, clicking the Disk returned it to inventory.
Read a label in Lua|Check ~peripheral.hasType("left", "drive")~ first. With no Dock, *disk.getLabel("left")* returns one ~nil~. With the Dock connected, try ~print(table.pack(disk.getLabel("left")).n)~. An empty Dock or a red lamp gives *0*. A readable Disk gives *1* even when its label is ~nil~. A [blank name](#guide/glyph-rom) is an empty string. It survives a server restart.
Choose media|Try [16 writable Disk colours](#guide/glyph-colours) or look for an [Archive Disk](#guide/glyph-archive) with Firefly and Survey. A standalone Dock gives a new writable Disk its ID even without a computer. The ID, label and files stay with it on reinsertion.
Keep IDs separate|On a fresh server, computer serials begin at *0* across worlds. Writable Disks count from *0* separately. Disk 0 and Terminal 0 keep separate files. Assigned drives keep their numbers.
Find the disk name|At the [shell prompt](#guide/glyph-shell), send ~cd /~ and then ~ls~. Look for ~mill.lua~ and the Disk’s folder. The Dock tries ~disk~, ~disk2~, ~disk3~ and so on. It skips names already in use. Two computers can use different names for the same drive.
Check both Docks|Read *disk.getMountPath("right")* each time the computer boots. In the [two-Dock example](#guide/glyph-files), ejecting the left Disk kept the right Disk at *disk2*. Its open file stayed writable. Listen for ~disk_eject~ and check the side before closing or reopening files. *disk.isPresent("top")* safely returns *false* on an empty side.
Use a Dock overhead|Park a [Quarry Rover](#guide/glyph-rovers) under an empty Dock. Select a spare Disk in Cargo and call *turtle.dropUp(1)* to insert it. Read *disk.getMountPath("top")* before opening files and check it again after a restart. Close the files, select an empty slot and use *turtle.suckUp(1)* to take the Disk back. The Dock stays in place.
Reopen after swapping|Removing media closes its readers and writers, even when the next item has the same number. Check the side on *disk_eject*, wait for *disk*, then read the new mount path and open the file again. The other Dock’s open files keep working.
Keep a wired Disk connected|A [second Data Cable route](#guide/glyph-ports) can keep a file open if one path breaks. If the Dock disconnects completely, the old file handle stops working. Wait for the Dock to return, check the mount path and reopen the file.
Close finished files|All tabs on one running computer share *128 open files* by default. Call ~f.close()~ when done. An extra open can return *nil* and a reason without truncating the target. Completed writes are visible immediately. Operators can set *infinite.glyph.maximumOpenFiles* to 0 for unlimited handles. See [editing and appending in Lua](#guide/glyph-paths) for the difference between *r+* and *a*.
Check a mount in Lua|Use *fs.isDriveRoot(path)* to check whether a path is the top of a drive. It returns *true* for ~/~, ~/rom/~ and ~disk~ while mounted. It returns *false* for ~rom/apis~ and ordinary files. *fs.getDrive(path)* gives the drive name even for a file inside it.
Check available space|The default capacity is *1,000,000 bytes* for a computer and *125,000 bytes* for a Disk. Servers can change the computer and Disk limits separately. Use ~drive disk~ or compare *fs.getCapacity(path)* with *fs.getFreeSpace(path)* before a big copy.
Identify the media|First use *disk.hasData(side)* to check for a mounted drive. Only a writable Disk gives you a number from *disk.getID(side)*. A [docked computer](#guide/glyph-docked) and an Archive Disk both give no values, so a variable assigned the result gets ~nil~. A computer and a writable Disk can have the same capacity. The local server checked this with both limits set to *125,000 bytes*.
Recover after a smaller limit|The server options *infinite.glyph.diskSpace* and *infinite.glyph.computerSpace* each accept 500 to 10,000,000 bytes. Existing files stay readable when a limit drops below their size. Free space shows zero. Back up your files on another drive, then shrink, move or remove files to make room.
Check the path first|Use *fs.exists(path)* to spot a missing file or a removed Disk. If a local folder is named *disk*, it exists but isn’t a drive root. Check the actual mount name before writing. *fs.getDrive(path)* returns no values for a missing path, so a variable assigned its result gets *nil*. *fs.isDriveRoot(path)* returns *false*.
Build a path|*fs.combine* joins path parts and resolves relative steps. For example, *jobs/../mill.lua* becomes *mill.lua*. At the computer’s root, *fs.getName("/")* gives *root* and *fs.getDir("/")* gives *..*. A leading *..* can stay in the path, but you can’t open files above the computer’s root. The filesystem checks passed on a local Hytale server.
Save directly to the Disk|With the Terminal powered on, enter ~disk/check.lua~ in the filename field. Choose *Save* to write the editor contents to the mounted Disk. Use the same path with *Load* to reopen the file. Check the mount name first and use a fresh filename to keep existing work.
Check a protected Disk|With [operator protection](#guide/glyph-operators), a file marked read-only on *disk* keeps that protection if the Disk remounts at *disk2*. Check write access with *fs.isReadOnly(path)* at the new path even if there’s plenty of free space. When protection blocked a move between drives on the local server, the original stayed in place and no extra copy appeared.
Copy and check|Send ~ls disk~ to check the destination first. If the name is free, send ~cp mill.lua disk/mill.lua~. Use ~cat disk/mill.lua~ to read the copy. Substitute the actual disk name in all three commands.
Rename an open file|Two Terminals can share one Disk Dock. When either Terminal renames a file or moves its parent folder on the same Disk, open readers and writers follow the file and keep their positions. Use the new path the next time you open it.
Rename on a full Disk|If *disk/mill.lua* is the copy you just made and *disk/grain.lua* is free, send *mv disk/mill.lua disk/grain.lua*. Renaming a file in the same folder needs no extra space. Use the new name when opening it.
Move a folder|Use *fs.copy* to keep the source or *fs.move* to transfer it. Choose an unused destination outside the source folder. Glyph checks the whole folder before changing either drive. Even empty subfolders come along. The sixth example copies a file from [read-only ROM](#guide/glyph-rom), takes a folder to the Disk and moves it back. Look for “Folder restored” and check *restored/empty*.
Choose what to back up|Copy selected files or a folder. The computer’s root includes its mounted Disks. Copying the entire root into one of them fails with “Can't copy a directory inside itself”.
Share a log|Two programs can open a log in append mode. Each write starts at the current end, even after the other program adds a line. A copy is independent. In the local server test, the original became *start+north* after a rename and an append. The copy still read *start*.
!When to close a shared file|Finish writing and close the file on each Terminal before deleting it, moving it to another drive or ejecting the Disk. Use *f.close()* for *fs.open* and *f:close()* for *io.open*. An old writer cannot overwrite a replacement at the same path. Reopen the file you want to use.
!What if the Disk is too small?|A failed move to a Disk without enough room keeps the source and leaves no partial destination. Check *fs.getFreeSpace("disk")* in Lua, or use a Disk with more room. Each file and folder needs at least 500 bytes, including an empty folder.
Import the editor contents|With the Disk mounted as *disk*, send ~cd /disk~ and check ~ls~. At the shell, send ~import~ and choose [Transfer](#guide/glyph-input). This uses the filename without its folder. If a name exists, send *no* to keep all originals. An empty confirmation accepts replacement. Send ~cd /~ when you finish.
Use a Disk for audio|The [Disk Dock audio guide](#guide/glyph-dj) explains how the Dock picks a raw *.dfpwm* file and how to send a particular file to a [Chime](#guide/glyph-speaker). Sound playback is experimental.
Check the Workshop Disk|On a spare Terminal with one blank Disk mounted as *disk* on the left, run examples 3 and 4 in order. Keep the same Disk in place. The second program printed *restored* in the same session because it found the *Workshop* label and *disk/hello.lua* returned *42*. No reboot is needed.
Try the check at startup|For an optional boot check, back up any existing *startup.lua* and save example 4 as *startup.lua* on the Terminal itself. Send *set shell.allow_disk_startup false* to skip [Disk startup](#guide/glyph-startup). Keep your own Workshop Disk in the left Dock and choose *Reboot*. An earlier server test also ran this check after a world reload. The Terminal runs its own startup file and reads the program on the Disk.
Take the Disk with you|Once the copy is complete, open the Dock and click the Disk to retrieve it. At the next computer, insert it in a connected Dock and check ~ls /~ for its name there.`,
    { aliases: ['Glyph disks', 'disk mount', 'disk2', 'copy to disk', 'disk files', 'disk/mill.lua', 'disk/check.lua', 'save to disk',
        'disk label', 'red Dock lamp', 'unreadable Disk label', 'disk.getLabel', 'setDiskLabel', 'dofile', 'fs.open', 'restored', 'fs.copy', 'fs.move',
        'fs.getFreeSpace', 'fs.getCapacity', 'fs.combine', 'fs.getName', 'fs.getDir', 'relative path', 'Disk capacity',
        'diskSpace', 'infinite.glyph.diskSpace', 'computerSpace', 'infinite.glyph.computerSpace',
        'fs.isDriveRoot', 'fs.getDrive', 'drive root', 'check a mount', 'Disk full', 'Drive full',
        'empty folders', 'shared Disk', 'shared file', 'shared log', 'rename an open file', "Can't copy a directory inside itself", 'rename on a full Disk', 'Folder restored'] },
  )

  guide(
    'glyph-files',
    'Manage files with two Disk Docks',
    'Keep a file open on the right Disk as you eject the left one. Then copy three Lua files and move two of them together.',
    'Terminal|Gilded_Terminal|Disk|Disk_Dock',
    `
Try it on one computer|You can do the folder exercise on a spare Terminal without a Dock. The local Hytale server confirmed multiple folders in one command, grouped listings, alias output and file conflict messages.
Read a file safely|Plain ~cat panel.lua~ displays the contents. On the Terminal overlay, a separate ~>~ before the name opens the [text editor](#guide/glyph-editor) for replacement. Check the path before choosing *Save*.
Make several folders|Send ~cd /~ and check ~ls~ for existing work. On a fresh drive, send *mkdir jobs/north jobs/south "old logs"*. The quotes keep *old logs* together. Send ~list jobs~ to see *north* and *south*, then ~list /~ to see *jobs* and *old logs*.
Show hidden files|By default, *list* hides files and folders whose names start with a dot. Send *set list.show_hidden true*, then *list /* to find *.settings* on a computer with saved settings. The *ls* shortcut uses the same choice. Use *set list.show_hidden false* to hide them again. This leaves [Tab suggestions](#guide/glyph-startup) and the startup file order unchanged.
Try Tab on a second path|Open [Keys](#guide/glyph-input). With those folders in place, type *mkdir jobs/north/a jobs/so* and press *Tab*. Look for *jobs/south/* so you can add another folder name. The shell offers folder suggestions for each path. Clear the line before pressing Enter if you only want to try completion.
Prepare two Docks|For the Disk exercise, start with a spare Terminal, a [Disk Dock](#guide/glyph-disks) on each side and two blank Disks. Keep the top clear. Power on with both Disks inserted. In the local Hytale test, the left Disk mounted at ~disk~ and the right at ~disk2~.
Check each boot|Use *disk.getMountPath("right")* to find the current folder. An ordinary folder can take a mount name. If your right Disk has a different name, replace *disk2* in the commands below. A call to *disk.isPresent("top")* returns *false* even with no Dock there.
Eject just the left Disk|Close any files on the left first. The first program below opens a new file on the right and ejects the left Disk. The ~disk_eject~ event gives the side. After the left Disk came out, the right one stayed at *disk2* and the program could still write through its open file.
Make the practice files|Keep the right Disk mounted and run the second program once. It checks for name conflicts, creates *source* and *downloads* on the Terminal and makes *backups* on the Disk. The local server ran this example with four practice files. Check ~ls source~ for *glass.lua*, *door 2.lua*, *beacon.lua* and *notes*. Use the path the program prints in place of *disk2/backups* if it differs.
Identify the right Disk|At the [shell prompt](#guide/glyph-shell), use *id right* before relabelling. *label set right Archive* gives that Disk a new label. Check it with *label get right*. The label and the mount path are separate.
Share a Disk between Terminals|Renaming a file or its folder on the same Disk preserves the position of each open reader and writer. Close the file on both Terminals before deleting it, ejecting the Disk or moving it to another drive.
Choose files with a pattern|In ~source/*.lua~, the star matches any number of characters within one name. This selects all three Lua files, including *door 2.lua*, and skips *notes*. A question mark matches exactly one character. In ~source/?????.lua~, the five question marks match *glass*. In Lua, use ~fs.find("library/*.lua")~ to search. Glyph strips stars and question marks from names when opening or writing, so leave them out of filenames.
Copy or move several files|The last argument must be an existing folder when there are multiple sources. Check the destination first. A second copy to the same names reports “Destination exists”. Put double quotes around a filename containing a space, as in the move command below.
Read the listing|Send ~list /~ after renaming the file. Look for folders first, then files such as *panel.lua*. On a colour screen, folders appear in green and files in white. Send ~alias~ to see shortcuts such as *ls:list*. The shortcut comes first, followed by the program it runs.
Resolve a conflict|For “Destination exists”, check the target folder and choose a fresh name. If you see “Cannot overwrite file multiple times”, give the sources an existing folder as their destination. For “No matching files”, check the spelling and pattern with ~ls source~.
!Deleting several paths|*delete* and its alias *rm* continue to later paths after reporting “No matching files” for a missing one. Check every name and pattern before pressing Send. An error on the first path can still leave the rest deleted.
Work with read-only files|If you see “Destination is read-only”, [check the path](#guide/glyph-paths) and choose a writable folder on the computer or a mounted Disk. To change a file from [ROM](#guide/glyph-rom), an [Archive Disk](#guide/glyph-archive) or a protected folder, copy it to a free name in that folder and edit the copy. Leave the original in place.
Read the result|Use *type downloads* to see *directory* and *type panel.lua* to see *file*. Use *cat panel.lua* to read the text without running it. The new filename leaves its contents unchanged.
!Before using rm|Skip the last command unless these are your practice files. Check *ls source* again. The pattern and the second argument together remove *glass.lua* and *beacon.lua* from *source*. The originals of *door 2.lua* and *notes* stay in that folder. Removing a folder also removes everything inside it.`,
    { aliases: ['file wildcards', 'wildcard', 'multiple files', 'quoted filename', 'two Disk Docks', 'disk.getMountPath',
      'list.show_hidden', 'show hidden files', 'hidden files', 'dot files', 'disk.isPresent', 'disk_eject', 'id right', 'label set right Archive', 'type downloads', 'cat panel.lua',
      'cp source/*.lua disk2/backups', 'delete multiple paths', 'Already exists', 'Destination exists', 'Destination is read-only', 'No matching files',
      'Cannot overwrite file multiple times', 'mkdir jobs/north jobs/south "old logs"', 'multiple folders', 'list jobs', 'drive names'] },
  )

  addLesson(guide, 'paths')

  guide(
    'glyph-press',
    'Load the Glyph Press and read a Print',
    'Load the 13-slot tray, add text to a Print and finish a page after a server restart. The local Hytale server confirmed reprinting, full trays and saved pages.',
    'Press|Ink|Paper|Print',
    `
Connect the Press|Place a [Press](#guide/glyph-recipes) next to a Terminal. Send ~peripherals~ at the shell prompt and look for the [printer type](#guide/glyph-devices).
Grow printing supplies|At the [Rootstock Grafting Bench](#guide/rootstock-recipes), choose *Produce*. Combine 1 Charcoal Essence and 1 Nature Essence for 3 @Glyph_Ink, or 3 Nature Essence and 1 Wood Essence for 8 @Glyph_Paper. Under *Craft*, trade 1 Ink Sac for 1 Ink or exchange Ink for an Ink Sac.
Load the tray|Put *Ink* in slot *1*. Slots *2 to 7* take blank *Paper* or an existing *Print*. The Press uses the first occupied input slot, starting at 2. Leave slots *8 to 13* free for finished Prints. Keep pages you want to preserve out of the input row.
Read the model|A sheet on top means Paper or a Print is available in slots 2–7. A sheet sticking out at the front means finished Prints in slots 8–13. Both can show at once. The 0.8.3 client test collected the new Print by clicking slot 8 and selected Orange for the next page.
Automate three sides|From a Rover above, use *turtle.dropDown(1)* to feed Paper. Insert Ink from a side. From below, *turtle.suckUp(1)* takes a finished Print and leaves unused Paper alone. Sided item transport follows the same rules. Lua inventory calls can address all 13 slots.
Measure the tray|Face a Signals Comparator away from the back of a Press or Disk Dock. The server read *1* for one Ink plus one Paper in the Press, *15* for a Disk in the Dock and *0* for either tray empty.
Check an older Press|If your Press had eight slots, Ink and Paper stay in slots 1 and 2. The six old output slots move from *3 to 8* into *8 to 13* in the same order. The local server test kept all six Prints. Update programs that collect finished pages by slot number.
Start a page|Find the Press with *local p = peripheral.find("printer")*. A successful ~p.newPage()~ takes one Ink and one sheet. When a page is already open, it finishes that page first if there are fresh supplies and an output slot. Check for *true* before writing anything.
Read the cursor|Only call ~p.getPageSize()~ after opening a page. It gives 25 columns and 21 rows. The tray shows *Page in progress* with the cursor’s column and row. Use *p.getCursorPos()* to read them from Lua. The top left is *1, 1*.
Print symbols|A Print uses *25 × 21* cells. Bytes 10 and 13 stay on the same line. Use *p.setCursorPos(1, 2)* to start row two and *p.setPageTitle("")* to clear the title before finishing. On screen, direct *term.write* and Display *blit* also draw byte 10. Global *print* and *write* still handle newlines.
Choose an ink colour|Pick one of the 16 swatches beside Ink. *Next page* shows the choice. To select red from Lua, call *p.setInkColour(colors.red)* or *p.setInkColor(colors.red)* before *p.newPage()*. Read the selection with *p.getInkColour()* or *p.getInkColor()*. A page already in progress keeps its original ink until you finish it.
Finish a page|Use ~p.write("Line one")~ to add text and ~p.endPage()~ to finish. The Print goes into the first free output slot. With no page open, calling *getPageSize* or *endPage* raises an error.
Add to a Print|Put a spare Print in slot 2 with fresh Ink in slot 1. Start a page and use *p.setCursorPos(1, 2)* to write on line two. The original title and text carry over. Only cells you write over change, so check that the destination is blank first.
Mix two ink colours|In the tray example, *Oak* starts in red. Choose blue before opening the Print. Set the cursor to column 4 on line 1 and write a space followed by *gate*. The finished Print keeps the red *Oak* and adds *gate* in blue. The local server test confirmed both colours survived [joining and binding the pages](#guide/glyph-reader).
Print a program|In the [on-screen editor](#guide/glyph-editor), open the menu with *Ctrl*, then press *P* or select *Print*. The Press prints the lines you’re editing.
Read a page|When the Press finishes a page, watch the sheet feed through. Collect the finished *Print* from the tray. Hold it in your hand and use *secondary action* to read it.
Compare the two Prints|Run the first two examples in order. Leave *Log* in slot *8* while printing *Notes*. The server test found “Line one” on *Log* in slot *8* and “Second page” on *Notes* in slot *9*.
Reprint or bind|To add a line, move the loose *Log* to slot 2, collect *Notes* and add one Ink. The third example kept the title and first line, then added “Open at dawn” in blue on line two. To join both pages, follow [Folio and Journal binding](#guide/glyph-reader). A Rover can [bind and frame pages](#guide/glyph-frame). A [Copper Sign](#guide/glyph-sign) is a reusable alternative for short messages.
Check stock from Lua|*p.getInkLevel()* counts Ink. *p.getPaperLevel()* counts both Paper and Prints in the input row. The fifth example lists occupied slots across all 13 positions. Each output holds one Print. When moving items by cable, send supplies to slots 1 to 7 only.
Check a page in progress|The sixth example reads the cursor and supplies without printing or starting a page. On the test page it reported *Column 1 Row 1*, *Ink 1* and *Sheets 1*. Your results depend on where you stopped and how much you loaded.
Resume after a server restart|Look for *Page in progress*. The Press keeps the unfinished page’s title, text, ink colour and cursor position, along with the exact supplies left in the tray. Check the cursor before writing. Skip *p.newPage()* to keep working on this page.
Check where to continue|In the local server test, a page titled *Saved* had a yellow *x* in column 4 of line 3. After restart the cursor was at *5, 3*, with one Ink and one Paper left. Writing *y* there produced *xy* in yellow, even though the next page was set to green.
!If the output is full|If ~p.endPage()~ returns *false*, leave the current page open. Collect one finished Print from slots 8 to 13 and retry *p.endPage()* on the same page. In the server test the fourth example finished the waiting page in slot 8 once it was free. The retry used no more Ink or Paper. Starting another page or rerunning the original program can spend more supplies.`,
    { aliases: ['Press tray', 'printed pages', 'read a print', 'printing from Lua', 'newPage()', 'endPage()', 'Press inventory',
      'p.newPage', 'p.endPage', 'getPageSize', 'getPaperLevel', 'p.getCursorPos', 'setInkColour', 'setInkColor', 'getInkColour', 'getInkColor',
      'colour printing', 'ink swatches', 'old Press', 'reprint', 'add to a Print', 'Page in progress', 'unfinished page', 'Press restart'] },
  )

  addLesson(guide, 'sign')
  addLesson(guide, 'frame')
  addLesson(guide, 'stand')
  addLesson(guide, 'collectibles')

  guide(
    'glyph-reader',
    'Join Prints in a Folio and bind a Journal',
    'Turn two Prints into a readable book. A simulated player on the Hytale server opened the first Print from the Press, joined the pages, read both and sealed the Journal.',
    'Print|Folio|Journal|Press',
    `
Open a page|Collect a *Print* from the [Press](#guide/glyph-press). Hold it in your hotbar and use *secondary action*. The same control opens a Folio or Journal. Use *Previous* and *Next* to read the pages. Only available arrows and binding controls appear. Mount a book in a [Print Frame](#guide/glyph-frame) to share the open page.
Read a colour page|Each page has *25 columns and 21 rows*. Every letter keeps its own colour. The local Hytale server test followed the red *Oak* and blue *gate* from a [two-colour Print](#guide/glyph-press) into a Folio and then a sealed Journal.
Line up two items|Hold the Print or Folio you want first. Put another Print or Folio in the very next hotbar slot. If you hold the last slot, the next one is the first slot. Check the slot number, first title and page count shown in the reader.
Add pages|Keep at least 1 @Ingredient_Fibre in the hotbar. *Add pages* spends one Fibre and consumes the item in the next slot. Its pages follow all the pages in your hand. The new Folio replaces the held item and opens at the first added page. A Folio holds up to *16 pages*.
Read together|Use a [Script Stand](#guide/glyph-stand) to show a page to other readers. Each page turn sends a short signal.
Check the order|For example, hold a Print titled *Log* with *Notes* in the next slot. After *Add pages*, the Folio should show *Notes* on page 2. Choose *Previous* to check that *Log* comes first.
Missing Leather?|If you try *Bind journal* without Leather, you can still gather your supplies and try again. In the server test, both Prints and both pieces of Fibre stayed in the hotbar.
Bind just the held pages|Put 1 Fibre and 1 Leather, such as @Ingredient_Leather_Light, in the hotbar. *Bind journal* seals only the Print or Folio you’re holding. Any Print or Folio in the next slot stays separate. You can bind a single Print. To include another page, choose *Add pages* before binding.
!Check before sealing|You can read a sealed Journal, but you can’t add pages to it or use it as the next item. The server test confirmed both pages stayed in order and the sealed copy refused another Print. Two loose Prints take a total of *2 Fibre and 1 Leather* to join and then bind. Keep the materials in the hotbar for both steps.`,
    { aliases: ['Folio', 'Journal', 'Glyph_Folio', 'Glyph_Journal', 'reader', 'bind journal', 'add pages', 'combine pages',
      'hotbar order', 'sealed Journal', '16 pages', 'leather cover', 'bind a Print', 'mixed ink', 'colour pages', 'coloured letters'] },
  )
}
