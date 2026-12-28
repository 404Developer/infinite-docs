# Glyph

[Infinite Field Guide](README.md) · Infinite 0.9.0 · Launcher pack 0.0.10 · Hytale 0.8.x

Build a Terminal, send your first wireless message and give a Rover a short route. For all 42 Workbench recipes, the material calculator and more programs, [start the guide](README.md#open-the-guide) and choose **Glyph**.

## Start a Terminal

<img src="data/glyph/Glyph_Terminal.png" alt="Terminal" width="96">

1. Open **Workbench → Tinkering**. Make two Logic Cores with 2 Copper Bars and 1 Cyan Crystal. Combine one core, 3 Iron Bars and 1 Cyan Crystal to make a Terminal. Keep the second core for a Radio. In game chat, `/glyph recipes` shows the recipe notebook.
2. Place the Terminal with its screen facing you. Stand within four blocks and press **Use** (usually **F**). Click beside the prompt if you need to focus it. Type `help` and press **Enter**.
3. At the prompt, enter `edit hello.lua`. Put `print("Workshop online")` in the editor, click **Save** and return to the prompt. Enter `hello`. If the message appears, your first program is ready. Use `ls` to see your files.

Each computer has its own drive, including a Pocket Terminal. To move a program, put a writable Disk or the packed Pocket into a Disk Dock beside the Terminal. Check the mount with `ls`. If it is `disk`, use `copy hello.lua disk/hello.lua`. Close files before taking the device out.

**Check shared Docks before rebooting.** An accessible Disk can supply startup files over a cable. Disk startup defaults to on except on Runic Terminals. For local startup only, type `set shell.allow_disk_startup false` on the computer. Its saved setting takes priority over the server default.

## Connect two computers

<img src="data/glyph/Glyph_Radio.png" alt="Radio" width="88"> <img src="data/glyph/Glyph_Rift_Radio.png" alt="Rift Radio" width="88">

| Use | What you need |
| --- | --- |
| Nearby in one world | One Radio on each computer. The default range is 64 blocks at or below Y 96 and increases with height. |
| Far apart or in different worlds on the same server | Replace either Radio with a Rift Radio. Keep both computers running in loaded areas. |

For two ordinary Terminals and two Radios from scratch, gather **10 Copper Bars, 6 Iron Bars and 6 Cyan Crystals**. Craft four Logic Cores first. Each ordinary Radio takes one core, 3 Copper Bars and 1 Cyan Crystal. A Rift Radio takes one core, 2 Gold Bars and 2 Purple Crystals.

1. Start with the Terminals a few blocks apart. Place a Radio on top of each. Run `peripherals` on both and check for a modem on `top`.
2. Open [checkin.lua](data/glyph/examples/checkin.lua). On **each** Terminal, enter `edit checkin.lua`, paste the file contents and click **Save**.
3. Type `checkin` on the receiving Terminal. It shows its computer number and listens for 90 seconds.
4. On the sender, type `checkin 12`, replacing `12` with the receiver’s number. Look for **Online** on the receiver and a receipt on the sender. If the listener timed out, start it again before sending.

For a broadcast and a Display receiver, follow [Radio or Rift Radio?](http://127.0.0.1:4173/#guide/glyph-wireless) in the running guide. Those programs use the **left** side and can run from the editor. Radio links work with web access disabled.

## Send out a Rover

<img src="data/glyph/Glyph_Quarry_Rover.png" alt="Quarry Rover" width="96">

Open **Cargo**, put one Charcoal in slot 1 and choose **Terminal**. Enter `refuel 1` for 80 moves on a fresh Rover with default settings. Clear two spaces in front of its eyes. Enter `go forward 2 back 2` to move out and back. The trip costs four moves. If something blocks the path, the Rover waits. Choose **Stop** to cancel.

Before digging, inspect the sides and ceiling and move animals and valuables away. **`tunnel 3`** clears three rows including the starting row, tries to fill gaps below the centre using the selected item and finishes two blocks ahead. Use **`tunnel 3 return`** to come home and leave floor gaps untouched. For a first bounded excavation, put a chest behind the Rover and use **`excavate 2 1`** for one layer. Omitting the depth also cuts at the Rover’s height and continues down until blocked.

## Choose your next project

- [Displays](http://127.0.0.1:4173/#guide/glyph-display) explain how to join panels and read touches.
- [Rootstock](Rootstock.md) can grow materials for Glyph. At the Grafting Bench, choose **Produce** and search for **Glyph** to make Ink and Paper.
- [Signals and Glyph](http://127.0.0.1:4173/#guide/glyph-signals) use matching versions of Infinite API and Signals for analogue outputs and bundled colours.
- [Server settings](http://127.0.0.1:4173/#guide/glyph-operators) cover shared drives, Runic permissions and web access. Inspect a downloaded script with `cat` before you run it.
