// Lua programs for the Glyph player guides.
// Keep the setup and observations with each excerpt, outside the text players copy.
import { glyphPractice } from './glyph-practice.js'

export const glyphPrograms = {
  ...glyphPractice,
  'glyph-console': [
    {
      title: 'Save and run hello.lua',
      setup: 'On a Terminal, put this line in the editor. Enter hello.lua as the filename, choose Save, then Run.',
      code: "print('visitor ok')",
      result: 'The console prints “visitor ok”. Load hello.lua to see the saved line again.',
    },
    {
      title: 'Write to a colour display',
      setup: 'Put a spare Gilded Display against the right side of a Gilded Terminal. Use one panel. Changing scale clears it.',
      code: `local screen = peripheral.find("monitor")
assert(screen.isColor())
screen.setTextScale(0.5)
screen.setCursorPos(1, 1)
screen.setTextColor(colors.yellow)
screen.write("Workshop")`,
      result: '“Workshop” appears in yellow at the top left of the Display. The colour check needs the Gilded model.',
    },
  ],
  'glyph-signals': [
    {
      title: '1. Send a level and a colour',
      setup: 'Face the screens. Start on the left Terminal. Its right side touches the Signal Relay’s right side when both face you. Leave this running while you start the reader.',
      code: `local function waitFor(level)
  while rs.getAnalogInput("right") ~= level do
    os.pullEvent("redstone")
  end
end
waitFor(4)
rs.setAnalogOutput("right", 11)
waitFor(6)
rs.setBundledOutput("right", colors.black)
waitFor(9)
rs.setAnalogOutput("right", 0)
rs.setBundledOutput("right", 0)
print("sender cleared")`,
      result: 'The sender keeps level 11 on while it adds black. It prints “sender cleared” once it has switched both outputs off.',
    },
    {
      title: '2. Watch the relay’s right side',
      setup: 'Run this on the reader. Connect it to the relay’s left side directly or by cable. Use right in the code because the sender touches the relay’s right side. Keep just one Signal Relay in reach.',
      code: `local relay = assert(peripheral.find("redstone_relay"))
local function waitFor(level, colours)
  while true do
    local n = relay.getAnalogInput("right")
    local mask = relay.getBundledInput("right")
    if n == level and mask == colours then
      print(n, mask)
      return
    end
    os.pullEvent("redstone")
  end
end
relay.setAnalogOutput("right", 4)
waitFor(11, 0)
relay.setAnalogOutput("right", 6)
waitFor(11, colors.black)
relay.setAnalogOutput("right", 9)
waitFor(0, 0)
relay.setAnalogOutput("right", 0)
print("relay cleared")`,
      result: 'Read each pair as level and colours. Expect “11 0”, “11 32768” and “0 0”, then “relay cleared”. A change on another face can wake the loop, but the next step waits for both readings to match.',
    },
  ],
  'glyph-bundles': [
    {
      title: '1. Receive on the right Terminal',
      setup: 'Use the right Terminal with Bundled Wire on its left. Start with both outputs off. Run this first, then leave it waiting while you start the other Terminal.',
      code: `while rs.getBundledInput("left") == 0 do
  os.pullEvent("redstone")
end
print(rs.getBundledInput("left"))
print(rs.testBundledInput("left", colors.black))
assert(rs.getBundledInput("left") == 32769)
assert(rs.getAnalogInput("left") == 0)
rs.setBundledOutput("left", colors.red)
repeat
  os.pullEvent("redstone")
until rs.testBundledInput("left", colors.lime)
local both = colors.combine(colors.red, colors.lime)
assert(rs.getBundledInput("left") == both)
rs.setBundledOutput("left", 0)
print("bundle ok")`,
      result: 'Expect 32769, then true for black. The red reply stays on until lime arrives. After “bundle ok” this Terminal is sending no colours.',
    },
    {
      title: '2. Send from the left Terminal',
      setup: 'Run this on the left Terminal with Bundled Wire on its right. The receiver should already be waiting.',
      code: `local pair = colors.combine(colors.white, colors.black)
rs.setBundledOutput("right", pair)
assert(rs.getBundledOutput("right") == pair)
assert(rs.getBundledOutput("left") == 0)
repeat
  os.pullEvent("redstone")
until rs.testBundledInput("right", colors.red)
assert(not rs.getInput("right"))
rs.setBundledOutput("right", colors.lime)
print("reply ok")`,
      result: '“reply ok” means red reached the sender. This Terminal keeps lime on until you clear it.',
    },
    {
      title: '3. Clear the sender',
      setup: 'Wait for both success messages, then run this on the left Terminal.',
      code: 'rs.setBundledOutput("right", 0)',
      result: 'The last colour switches off. With both ends clear, the receiver reads 0 on its left side.',
    },
  ],
  'glyph-display': [
    {
      title: 'Write across two tiles and grow the wall',
      setup: 'Use two spare Gilded Displays at scale 1 to the right of a Gilded Terminal. Running this clears the wall and changes its white palette entry to blue. Have two more matching tiles ready.',
      code: `local m = assert(peripheral.wrap("right"))
m.setFineGrid(true)
m.setTextScale(1)
local w, h = m.getSize()
assert(w == 58 and h == 12)
m.setTextScale(2)
w, h = m.getSize()
assert(w == 28 and h == 6)
local white = colors.white
m.setPaletteColor(white, 0x1945c7)
local pane = window.create(m, 10, 1, 10, 1)
local r, g, b = pane.getPaletteColour(white)
assert(colors.packRGB(r, g, b) == 0x1945c7)
pane.write("leftRight")
m.setCursorBlink(true)
print("joined ok")
local _, side, x, y =
  os.pullEvent("monitor_touch")
assert(side == "right" and x == 15 and y == 1)
print("offset ok")
repeat
  local _, name = os.pullEvent("monitor_resize")
  w, h = m.getSize()
until name == "right" and h == 12
assert(w == 28 and m.getTextScale() == 2)
m.setCursorPos(1, 12)
m.write("low")
print("resize ok")`,
      result: 'After “joined ok”, touch the top-left corner of the second tile. After “offset ok”, add the two tiles below. “resize ok” confirms that the same program wrote “low” to the new bottom row.',
    },
    {
      title: 'Restore the native white and stop blinking',
      setup: 'Use the same wall once you have finished checking the custom colour. This changes every character that uses the white palette entry.',
      code: `local m = assert(peripheral.wrap("right"))
local white = colors.white
local r, g, b = term.nativePaletteColour(white)
m.setPaletteColour(white, r, g, b)
m.setCursorBlink(false)
assert(not m.getCursorBlink())`,
      result: 'The text stays in place. The white palette entry returns to its original colour and the cursor stops blinking.',
    },
    {
      title: 'Tap the last cell at half scale',
      setup: 'Use one spare Gilded Display on the right. Changing scale clears the screen. Run this on the Terminal, open the Display and tap the red cell in the bottom-right corner.',
      code: `local screen = assert(peripheral.wrap("right"))
assert(screen.isColor())
screen.setFineGrid(true)
screen.setTextScale(0.5)
local w, h = screen.getSize()
assert(w == 58 and h == 24)
screen.setBackgroundColor(colors.red)
screen.setCursorPos(58, 24)
screen.write("X")
repeat
  local _, side, x, y = os.pullEvent("monitor_touch")
until side == "right" and x == 58 and y == 24
screen.setBackgroundColor(colors.black)
screen.setTextScale(1)
screen.setCursorPos(1, 1)
screen.write("Workshop")
print("fine touch ok")`,
      result: 'The X disappears when the scale returns to 1. Look for “Workshop” on the Display and “fine touch ok” on the Terminal.',
    },
    {
      title: 'Save a program for monitor right touch.lua',
      setup: 'Check that touch.lua is free at the top of the drive. Save this as touch.lua without running it. Use one Gilded Display on the right with the fine grid at scale 1. Send monitor right touch.lua for a manual test, or skip the manual test and use the replay below.',
      code: `local _, button, x, y = os.pullEvent("mouse_click")
assert(button == 1 and x == 7 and y == 9)
parallel.waitForAll(
  function()
    local _, b, u, v = os.pullEvent("mouse_up")
    assert(b == 1 and u == x and v == y)
  end,
  function() os.pullEvent("term_resize") end
)
term.setCursorPos(1, 1)
term.write("Workshop")`,
      result: 'For the manual test, tap column 7 of row 9 and then add a matching Display alongside. The program writes “Workshop” on the wall and returns to the Terminal prompt.',
    },
    {
      title: 'Replay the tap and resize in Lua',
      setup: 'Save touch.lua first. Send cd / and check ls for that file. Use one Gilded Display on the right. Enable the fine grid at scale 1 so the tap reaches row 9. The normal grid has only five rows at this scale. Choose Run in the Terminal editor.',
      reminder: 'Before replay, check for a 29 × 12 fine grid at scale 1.',
      code: `local console = term.current()
os.queueEvent("monitor_touch", "right", 7, 9)
os.queueEvent("monitor_resize", "right")
assert(shell.execute("monitor", "right", "touch.lua"))
assert(term.current() == console)
print("back on terminal")`,
      result: 'The server test supplied the tap and resize as queued events. It wrote “Workshop” on the attached Display and printed “back on terminal” on the computer. Leave the panel in place.',
    },
  ],
  'glyph-paint': [
    {
      title: 'Check the first row of crest.nfp',
      setup: 'On a Gilded Terminal, save the three cells shown above in crest.nfp at the top of the drive. Quit paint, then run this in the editor.',
      code: `local picture = assert(paintutils.loadImage("crest.nfp"))
local row = assert(picture[1])
assert(row[1] == 0)
assert(row[2] == colors.orange)
assert(row[3] == colors.white)
local old = term.getBackgroundColor()
paintutils.drawImage(picture, 1, 1)
term.setBackgroundColor(old)
term.setCursorPos(1, 2)
print("picture ok")`,
      result: '“picture ok” confirms the order. The first cell keeps its previous contents. The second turns orange and the third turns white.',
    },
    {
      title: 'Frame a GATE sign',
      setup: 'Use a Gilded Terminal with the top five rows free. The drawing replaces the top left 8 by 5 cells. The example uses no files.',
      nftRow: { text: 'GATE', foreground: '0000', background: 'bbbb' },
      code: `local nft = require("cc.image.nft")
local sign = nft.parse(string.char(30) .. "bGATE")
local row = sign[1]
assert(row.text == "GATE")
assert(row.foreground == "0000")
assert(row.background == "bbbb")
local old = term.getBackgroundColor()
paintutils.drawFilledBox(1, 1, 8, 5, colors.blue)
paintutils.drawBox(1, 1, 8, 5, colors.orange)
nft.draw(sign, 3, 3)
term.setBackgroundColor(old)
term.setCursorPos(1, 6)`,
      result: 'Look for white letters on blue inside an orange frame. The control character from string.char(30) sets the background to the next digit, b. The four letters start at column 3 of row 3.',
    },
  ],
  'glyph-pocket': [
    {
      title: 'Pocket · 1. Listen from inventory storage',
      setup: 'Use a spare Gilded Pocket with its built-in radio available and no startup.lua or mail file. Save as startup.lua and choose Reboot. After the listening message appears, close the screen and move the Pocket to inventory storage.',
      code: `assert(not fs.exists("mail"), "Keep your old mail")
local radio = assert(peripheral.wrap("back"))
assert(radio.isWireless())
radio.open(1761)
print("Listening on 1761")
local _, side, channel, reply, payload
repeat
  _, side, channel, reply, payload = os.pullEvent("modem_message")
until side == "back" and channel == 1761
  and reply == 13 and payload == "north gate"
radio.close(1761)
assert(not fs.exists("mail"), "Keep your old mail")
local f = assert(fs.open("mail", "w"))
f.write(payload)
f.close()
print("mail saved")`,
      result: 'After the workshop sends the matching message, reopen this Pocket. Look for “mail saved” and send cat mail to read north gate.',
    },
    {
      title: 'Workshop · 2. Send north gate',
      setup: 'On a nearby placed Terminal with one Radio on top, choose Run after the Pocket is listening.',
      code: `local radio = assert(peripheral.find("modem"))
assert(radio.isWireless())
radio.transmit(1761, 13, "north gate")
print("sent")`,
      result: '“sent” confirms transmission. Check the Pocket’s own mail file to confirm delivery.',
    },
    {
      title: 'Pocket · 3. Check for a fresh boot',
      setup: 'After checking mail, keep a copy of the listener as listen.lua. On the same spare Pocket, save these two lines as startup.lua. Leave the Pocket powered on when you take it out of your inventory.',
      code: `assert(fs.exists("mail"))
print("Pocket woke")`,
      result: 'Put it back in your own hotbar or storage. It boots before you open the screen. Look for “Pocket woke” and use cat mail to confirm the file survived. Shut down before the next removal to keep it off.',
    },
  ],
  'glyph-editor': [
    {
      title: 'Two lines for check.lua',
      setup: 'On the Terminal overlay, check that probe.lua is free. Enter cat > probe.lua. Type both lines or try pasting with Ctrl+V. For the Lua editor, send edit --screen check.lua with a fresh filename. Use the on-screen Keys for Enter between lines.',
      code: `local a = 6
print(a * 7)`,
      result: 'In the full text editor, click Save. Run probe at the prompt to see 42. In the Lua editor, use the keypad buttons F2 to save and F5 to run. Choose a key to return. Use Print in the menu to put the two lines on paper.',
    },
  ],
  'glyph-runic': [
    {
      title: 'Check for the Rune Relay',
      setup: 'Use Run on the Runic Terminal. Place the Rune Relay one block toward positive X at the same Y and Z.',
      code: `local ok, lines, count =
  commands.exec("testforblock ~1 ~ ~ Glyph_Rune_Relay")
print(ok, lines[1], count)`,
      result: 'A match prints true, Glyph_Rune_Relay and 1. If the block differs, check the returned ID and the direction of positive X.',
    },
    {
      title: 'Read both blocks in order',
      setup: 'Run this on the same Runic Terminal. The coordinates come from the Terminal itself.',
      code: `local x, y, z = commands.getBlockPosition()
local world = commands.getDimension()
local here = commands.getBlockInfo(x, y, z, world)
assert(here.name == "Glyph_Runic_Terminal")
local pair = commands.getBlockInfos(x, y, z, x + 1, y, z)
print(pair[1].name)
print(pair[2].name)`,
      result: 'The first line is Glyph_Runic_Terminal. The second is Glyph_Rune_Relay. Both corners count toward the size of the selection.',
    },
    {
      title: 'Wait for the matching world query',
      setup: 'Run this by itself on a Runic Terminal. The request returns a task number immediately.',
      code: `local task = commands.async.dimension()
while true do
  local _, id, worked, success, log, n = os.pullEvent("task_complete")
  if id == task then
    assert(worked and success)
    assert(log[1] == commands.getDimension() and n == 1)
    print(log[1])
    break
  end
end`,
      result: 'The Terminal prints the current world name after the matching task completes. A completed task can still report a failed command.',
    },
    {
      title: 'Optional · Read RailSpeed as an operator',
      setup: 'Use a Runic Terminal you booted locally with the operator permissions above. This example reads a setting without changing it.',
      serverOption: '-Dinfinite.glyph.commands=kinetic',
      code: `local allowed = false
local names = commands.list("kinetic")
for _, name in ipairs(names) do
  if name == "settings" then
    allowed = true
  end
end
if not allowed then
  print("Settings unavailable")
  return
end
local ok, lines = commands.kinetic.settings(
  "RailSpeed"
)
if not ok then
  print(lines[1])
  return
end
for _, line in ipairs(lines) do
  print(line)
end`,
      result: 'Look for “RailSpeed =” followed by the server’s value. If settings is missing from the list, the program stops before making the query. A remote boot also makes it unavailable.',
    },
  ],
  'glyph-relay': [
    {
      title: 'Store the check on a fresh Rune Relay',
      setup: 'Use a Runic Terminal with one adjacent Rune Relay at X + 1. The program checks the stored line first and stops if the relay already holds a different command.',
      code: `local relay = assert(peripheral.find("command"))
local line = "testforblock ~-1 ~ ~ Glyph_Runic_Terminal"
local old = relay.getCommand()
assert(old == "" or old == line, "Use an empty relay")
relay.setCommand(line)
assert(relay.getCommand() == line)
local ok, why = relay.runCommand()
assert(ok, why)
print("relay ok")`,
      result: 'Watch the dial on the relay. “relay ok” confirms that the block one step back toward negative X matched the Runic Terminal.',
    },
    {
      title: 'Read and run the saved check',
      setup: 'Leave both blocks in place. Run this from the same Terminal now or after a normal server restart. It checks the saved text before running it.',
      code: `local relay = assert(peripheral.find("command"))
assert(relay.getCommand() ==
  "testforblock ~-1 ~ ~ Glyph_Runic_Terminal")
assert(relay.runCommand())
print("relay restored")`,
      result: '“relay restored” confirms the saved line still works without another setCommand call. The local server repeated this check after restart.',
    },
  ],
  'glyph-radio': [
    {
      title: 'One world · 1. Start the receiver',
      setup: 'Run this on the Terminal with an ordinary Radio on top and a Signal Relay on each side. Have the other computer ready to send from within range.',
      code: `rednet.open('top')
rs.setAnalogOutput("left", 4)
rs.setAnalogOutput("right", 12)
local sender, message = rednet.receive("demo", 15)
assert(sender and message.n == 42 and message.text == "hi")
print("wireless ok")`,
      result: 'The left side outputs 4 and the right side outputs 12 while the receiver waits up to 15 seconds for the message.',
    },
    {
      title: 'One world · 2. Send the table',
      setup: 'Run this on the Gilded Terminal with the ordinary Radio on top while the receiver is waiting.',
      code: `rednet.open('top')
sleep(0.15)
rednet.broadcast({n = 42, text = "hi"}, "demo")`,
      result: 'The receiver prints “wireless ok” after checking both fields. The sender has no print statement.',
    },
    {
      title: 'Two worlds · 1. Listen on channel 725',
      setup: 'Keep both computers active in two loaded worlds on the same server. Start here with one ordinary Radio on top of a Terminal. Use Stop if you need to cancel the wait.',
      code: `local radio = peripheral.wrap("top")
radio.open(725)
rednet.open('top')
rednet.host("test", "farshore")
print("listening")
local _, side, channel, reply, data, distance
repeat
  _, side, channel, reply, data, distance =
    os.pullEvent("modem_message")
until channel == 725
assert(reply == 95 and distance == nil)
rednet.send(data.sender, {value = data.n + 1}, "return")
rednet.unhost("test")`,
      result: 'Wait for “listening”. On channel 725 the host checks for nil distance, adds one to the number and sends the reply over rednet.',
    },
    {
      title: 'Two worlds · 2. Find the host and send a number',
      setup: 'On the other computer, put a Rift Radio on top. Start this program once the host prints “listening”.',
      code: `rednet.open('top')
local target = assert(rednet.lookup("test", "farshore"))
local radio = peripheral.wrap("top")
radio.transmit(725, 95, {sender = os.getComputerID(), n = 6})
local sender, reply = rednet.receive("return", 4)
assert(sender == target and reply.value == 7)
print("across worlds")`,
      result: 'The sender tries one lookup. A reply of 7 prints “across worlds”. If the name is missing, check the top radios and make sure the host is listening before trying again.',
    },
    {
      title: 'Read a Radio’s range',
      setup: 'Put a Radio on top of a Terminal. Run this at each end before choosing Radio readings in the planner.',
      code: `local radio = assert(peripheral.wrap("top"))
print(radio.getRange())`,
      result: 'An ordinary Radio reports its own range in blocks. Use the larger reading for the link. For a Rift Radio, select Rift Radio in the planner instead of entering a number.',
    },
    {
      title: 'Send between two Radios on one Terminal',
      setup: 'Use a spare Terminal with ordinary Radios on the left and right. Leave channel 3741 free. Both Radios must stay in place during this test.',
      code: `local left = assert(peripheral.wrap("left"))
local right = assert(peripheral.wrap("right"))
assert(not right.isOpen(3741))
right.open(3741)
left.transmit(3741, 4, "nearby")
repeat
  local _, side, channel, reply, text, distance =
    os.pullEvent("modem_message")
  local match = side == "right" and channel == 3741
    and reply == 4 and text == "nearby"
  if match then print(side, text, distance) end
until match
right.close(3741)`,
      result: 'Look for right, nearby and 2. The two antennas are two blocks apart. The program closes its listening channel when the message arrives.',
    },
  ],
  'glyph-input': [
    {
      title: 'Read live controls and import sample.lua',
      setup: 'Open a fresh Terminal at the top of its drive with sample.lua unused. Choose Run once, then follow the keystroke, mouse and Transfer steps above. Keep the same tab focused.',
      code: `assert(shell.dir() == "")
assert(not fs.exists("sample.lua"))
local _, code, held = os.pullEvent("key")
assert(code == keys.a and held == false)
assert(select(2, os.pullEvent("char")) == "a")
assert(select(2, os.pullEvent("key_up")) == keys.a)
assert(select(2, os.pullEvent("key")) == keys.up)
local _, button, x, y = os.pullEvent("mouse_click")
assert(button == 2 and x == 4 and y == 2)
local _, drag, u, v = os.pullEvent("mouse_drag")
assert(drag == 2 and u == 5 and v == 2)
assert(select(2, os.pullEvent("mouse_up")) == 2)
assert(select(2, os.pullEvent("mouse_scroll")) == -1)
local _, batch = os.pullEvent("file_transfer")
local file = batch.getFiles()[1]
assert(file.getName() == "sample.lua")
assert(file.read() == 114)
assert(file.seek("set") == 0)
assert(file.readAll() == "return 72")
file.close()
print("controls ok")
assert(shell.run("import"))
local saved = assert(fs.open("sample.lua", "r"))
assert(saved.readAll() == "return 72")
saved.close()
print("transfer ok")`,
      result: 'The first message confirms the input events and the contents of the transferred file. The second confirms that the saved copy contains return 72. The file stays on the virtual drive.',
    },
    {
      title: 'Inspect a batch before saving anything',
      setup: 'Choose Run. Put return 72 in north.lua, then choose Add file. Put return 137 in south.lua and choose Transfer. Leave off the final line breaks.',
      code: `local _, batch = os.pullEvent("file_transfer")
for _, f in ipairs(batch.getFiles()) do
  print(f.getName(), #f.readAll())
  f.close()
end`,
      result: 'Look for north.lua 9 and south.lua 10. The numbers are byte counts. This program reads both files without saving either one.',
    },
    {
      title: 'Complete a reply and recall an earlier line',
      setup: 'Choose Run, then Keys. At Order press Down, Tab, Enter. At Mask press Right, Enter. At History press Up twice, then Enter. Use the on-screen keypad for each step.',
      code: `local function endings(text)
  if text == "g" then return {"o", "uard"} end
end
write("Order ")
local order = read(nil, nil, endings, "g")
write("Mask ")
local masked = read("*", nil, endings, "g")
write("History ")
local old = read(nil, {"first", "g"}, endings)
print("Order " .. order)
print("Matched go " .. tostring(masked == "go"))
print("Recalled " .. old)`,
      result: 'The first g offers go immediately. Down switches to guard. The second prompt masks both the starting g and its suggested o with stars. Expect “Order guard”, “Matched go true” and “Recalled first”.',
    },
    {
      title: 'Edit a long answer in eight cells',
      setup: 'Use a spare Terminal. Run this and open Keys. Row 1 starts below any tab titles. In row 1 press Left once. Choose Drag, left-click column 4, move to column 3 and choose Release. Type a capital X and press Enter. In row 2 right-click column 2, paste mid and press Enter.',
      code: `local view = window.create(term.current(), 1, 1, 8, 3)
local previous = term.redirect(view)
local ok, digits, word = pcall(function()
  term.write(">")
  local line = read(nil, nil, nil, "0123456789")
  local other = read(nil, nil, nil, "ab")
  return line, other
end)
term.redirect(previous)
assert(ok, digits)
term.setCursorPos(1, 4)
term.clearLine()
print(digits)
term.clearLine()
print(word)`,
      result: 'The > stays in column 1 while the digits scroll. After editing, the first row shows >4X56789. The complete answers below the window are 01234X56789 and amidb.',
    },
  ],
  'glyph-tabs': [
    {
      title: '1. Save the second tab’s program as agent.lua',
      setup: 'Start with one shell on a Gilded Terminal. Send cd / and ls. Check that agent.lua is unused, then save this code as agent.lua. Leave it for the next example to launch.',
      code: `assert(multishell.getCurrent() == 2)
assert(argValue == 13)
multishell.setTitle(2, "Assistant")
local _, value = os.pullEvent("go")
print("in the second tab")
os.queueEvent("answer", value * 2)
os.pullEvent("finish")`,
      result: 'The program will wait in tab 2 for a number, send back twice that number and wait for the first tab to tell it to finish.',
    },
    {
      title: '2. Start the task and switch between tabs',
      setup: 'Keep just tab 1 open. Replace the editor text with this example and choose Run. Leave agent.lua saved as it is. Let the program switch tabs on its own.',
      code: `assert(multishell.getCount() == 1)
assert(multishell.getCurrent() == 1)
assert(multishell.getFocus() == 1)
assert(fs.exists("agent.lua"))
local tab = multishell.launch(
  {argValue = 13}, "agent.lua"
)
assert(tab == 2 and multishell.getCount() == 2)
os.queueEvent("go", 21)
local _, value = os.pullEvent("answer")
assert(value == 42)
assert(multishell.getTitle(tab) == "Assistant")
assert(multishell.setFocus(tab))
sleep(0.4)
shell.switchTab(1)
os.queueEvent("finish")
sleep(0.2)
assert(multishell.getCount() == 1)
assert(multishell.getFocus() == 1)
print("Reply", value)`,
      result: 'The Assistant tab briefly takes focus so you can see “in the second tab” on its screen. The first tab gets focus back and prints Reply and 42. The second tab closes when its program ends.',
    },
    {
      title: 'Let two functions hear the same event',
      setup: 'Choose Run for this independent example. Both functions run in one program. No saved file or second tab is needed.',
      code: `local total = 0
local function count()
  local _, value = os.pullEvent("fanout")
  total = total + value
end
os.queueEvent("fanout", 3)
parallel.waitForAll(count, count)
assert(total == 6)
print(total)`,
      result: 'The program prints 6. One event reached both waiting functions and each added 3.',
    },
  ],
  'glyph-parallel': [
    {
      title: 'Wake three listeners with one event',
      setup: 'Run this on one computer. It queues its own event, so you can leave the keyboard alone.',
      code: `local total = 0
parallel.waitForAll(function(spawn)
  for i = 1, 3 do
    spawn(function(number)
      local event = coroutine.yield("roll_call")
      assert(event == "roll_call")
      total = total + number
    end, i)
  end
  os.queueEvent("roll_call")
end)
assert(total == 6)
print("Total", total)`,
      result: 'The total is 6 because each listener adds its own number once, 1 + 2 + 3.',
    },
    {
      title: 'Check the drive, pause and return the computer ID',
      setup: 'Run this separately. You can leave startup.lua in place if you have one. The program only checks whether the file exists.',
      code: `local check = coroutine.wrap(function()
  print("startup.lua", fs.exists("startup.lua"))
  local reply = coroutine.yield("pause")
  return reply, os.getComputerID()
end)
print(check())
local reply, serial = check("continue")
assert(reply == "continue" and serial == os.getComputerID())
print(reply, serial)`,
      result: 'Expect the file check, then pause, then continue and your computer ID. The second call resumes the function immediately, without waiting for a key.',
    },
    {
      title: 'Add numbers in batches',
      setup: 'Choose Run on a Terminal. Each batch adds 100,000 numbers. The pause between batches gives the computer a chance to run other work.',
      code: `local total = 0
local limit, batch = 3000000, 100000
for i = 1, limit do
  total = (total + i) % 1000000
  if i % 1000000 == 0 then print("Added " .. i) end
  if i < limit and i % batch == 0 then sleep(0) end
end
assert(total == 500000)
print("Last six digits " .. total)`,
      result: 'Expect a progress line after each million numbers and “Last six digits 500000” at the end. Try reducing batch to 50000. The program pauses more often and the sum stays the same.',
    },
  ],
  'glyph-chat': [
    {
      title: 'Join as Ada and check the connection after logout',
      setup: 'Use this instead of typing the join command on Ada’s Terminal. Start the orchard host first. Use a fresh Terminal with a Radio and no other programs using rednet. Choose Run and send messages as usual.',
      code: `assert(not rednet.isOpen())
assert(shell.run("chat join orchard Ada"))
assert(not rednet.isOpen())
print("logged out")`,
      result: 'Send /logout to leave the room. The program checks that chat closed the connection it opened and prints “logged out”.',
    },
  ],
  'glyph-gps': [
    {
      title: 'Compare the computer and its antenna',
      setup: 'Use one Terminal with a single Radio on top. Choose Run before starting any hosts. This only reads the two blocks’ coordinates.',
      code: `local modem = assert(peripheral.wrap("top"))
assert(modem.isWireless())
local x, y, z = gps.locateLocal()
local a, b, c = modem.getPosition()
print("Terminal", x, y, z)
print("Radio", a, b, c)
assert(a == x and b == y + 1 and c == z)`,
      result: 'With the planner’s starting values, Host A should print 100, 79, 100 for the Terminal and 100, 80, 100 for the Radio.',
    },
    {
      title: 'Measure the receiving Radio',
      setup: 'Keep gps host running on the four other Terminals. Choose Run on the receiver with one Radio on top. This checks both the position and whether the GPS channel was left as it started.',
      code: `local modem = assert(peripheral.wrap("top"))
local channel = gps.CHANNEL_GPS
local wasOpen = modem.isOpen(channel)
local x, y, z = gps.locate(3, true)
assert(modem.isOpen(channel) == wasOpen)
assert(x, "Check the four hosts")
local a, b, c = modem.getPosition()
assert(a == x and b == y and c == z)
print("Radio", x, y, z)`,
      result: 'Look for the distance beside “metres from” and the result after “Position is”. The final Radio line should match the planner’s receiver antenna. With the starting values, that is 104, 82, 103.',
    },
  ],
  'glyph-repeat': [
    {
      title: '1. Listen at the far end',
      setup: 'Start repeat on the middle Terminal first. Use an unused host name. Allow up to two seconds for weather to register, then wait for “listening”.',
      code: `rednet.open('top')
local radio = peripheral.wrap("top")
local mine = os.getComputerID() % rednet.MAX_ID_CHANNELS
assert(radio.isOpen(rednet.CHANNEL_BROADCAST))
assert(radio.isOpen(mine))
rednet.host("beacons", "weather")
assert(rednet.lookup("beacons", "weather") == os.getComputerID())
print("listening")
local _, side, channel, reply, packet, dist
repeat
  _, side, channel, reply, packet, dist =
    os.pullEvent("modem_message")
until type(packet) == "table" and packet.sProtocol == "ridge"
assert(channel == 65535 and dist == 144)
assert(packet.nMessageID and packet.nRecipient == 65535)
assert(packet.nSender % 65500 == reply)
local sender, msg = rednet.receive("ridge", 3)
assert(sender == packet.nSender and msg.value == 5)
assert(rednet.send(sender, {value = msg.value + 1}, "reply"))
rednet.close()
assert(not radio.isOpen(65535))
print("wire ok")`,
      result: 'The far Terminal prints “wire ok” after checking the 144-block hop, sending the reply and closing its rednet channels. Use Stop to cancel the wait.',
    },
    {
      title: '2. Send from the near end',
      setup: 'Wait for “listening” at the far end. Use an ordinary Radio on top at Y 220. The program checks the range, sends a message to its own ID before broadcasting and looks up weather through the relay.',
      code: `rednet.open('top')
local modem = peripheral.wrap("top")
local range = modem.getRange()
assert(range > 144 and range < 288)
local mine = os.getComputerID()
assert(rednet.send(mine, "local", "loop"))
local id, msg = rednet.receive("loop", 1)
assert(id == mine and msg == "local")
assert(not rednet.lookup("beacons", "weather", 0))
local station = assert(rednet.lookup("beacons", "weather", 3))
local ok, why = pcall(rednet.host, "beacons", "weather")
assert(not ok and why:find("Hostname in use",1,true))
print("hostname protected")
rednet.broadcast({value = 5}, "ridge")
local sender, data = rednet.receive("reply", 4)
assert(sender == station and data.value == 6)
print("ridge ok")`,
      result: 'Look for “hostname protected” when the second registration returns “Hostname in use”. The near Terminal prints “ridge ok” when 6 comes back through the relay from the ID it found. It waits up to four seconds for the reply.',
    },
  ],
  'glyph-ports': [
    {
      title: 'Reach a Display and Chime over cable',
      setup: 'Use the two Link Ports and cable above. Keep the Battery and Fluid Tank beside the Terminal so the last two checks can read them.',
      code: `local screen = assert(peripheral.find("monitor"))
screen.write("Wired")
assert(peripheral.find("speaker").playNote("harp", 1, 12))
assert(peripheral.find("energy_storage").getEnergyCapacity() > 0)
assert(type(peripheral.find("fluid_storage").tanks()) == "table")
print("ports ok")`,
      result: 'Look for “Wired” on the Display. The Chime cone vibrates when the harp note plays. The Terminal prints “ports ok”.',
    },
    {
      title: 'Find the Chime on this Link Port',
      setup: 'Use the same cable run with the Link Port in front. Keep the Chime connected at the far end.',
      code: `local port = peripheral.wrap("front")
assert(not port.isWireless())
print(port.getNameLocal())
local names = port.getNamesRemote()
for _, name in ipairs(names) do
  if port.hasTypeRemote(name, "speaker") then
    print(name)
  end
end`,
      result: 'The first line shows the Terminal’s network name. Each following line names a Chime on that cable network.',
    },
    {
      title: 'Move three Iron Bars between Rovers',
      setup: 'Use a separate Terminal with a Rover on each side and an optional Lattice Energy Cell in front. This example also needs the local Lattice build. Put seven Iron Bars in slot 1 on the left and leave slot 4 on the right empty.',
      code: `local a, b = peripheral.wrap("left"), peripheral.wrap("right")
assert(a.size() == 16 and a.list()[1].count == 7)
assert(a.pushItems("right", 1, 3, 4) == 3)
assert(b.getItemDetail(4).count == 3 and a.getItemDetail(1).count == 4)
assert(peripheral.wrap("front").getEnergyCapacity() > 0)
print("transfer ok")`,
      result: 'Slot 1 on the left keeps four bars. Slot 4 on the right gets three. The Terminal prints “transfer ok” after it also reads the cell’s capacity.',
    },
    {
      title: 'Watch devices leave and rejoin the cable',
      setup: 'Use only a Link Port in front and one shared Chime on the far port. Run this on the Terminal. Hide the Chime, then Share it again.',
      code: `while true do
  local port = peripheral.wrap("front")
  print("All visible", #peripheral.getNames())
  if port and port.getNamesRemote then
    print("On cable", #port.getNamesRemote())
  end
  local event
  repeat
    event = os.pullEvent()
  until event == "peripheral" or event == "peripheral_detach"
  sleep(0.1)
end`,
      result: 'With a single route to the Chime, each count drops by one and then recovers. Look for “All visible” changing from 2 to 1 to 2 and “On cable” from 1 to 0 to 1. Choose Stop to finish.',
    },
    {
      title: 'Count stacks across empty slots',
      setup: 'Use a chest on the left. Leave a gap before the last stack. This example reads the chest without moving anything.',
      code: `local chest = assert(peripheral.wrap("left"))
local total, last = 0, 0
for slot in pairs(chest.list()) do
  total = total + 1
  last = math.max(last, slot)
end
print("Occupied", total, "of", chest.size())
if last > 0 then
  local item = chest.getItemDetail(last)
  if item then print(last, item.displayName or item.name) end
end`,
      result: 'The total includes stacks after the gap. The second line shows the highest occupied slot and its item. An empty chest prints only the count.',
    },
    {
      title: 'Keep two sheets out of a job count',
      setup: 'Put a Link Port in front of the Terminal. Share one Press with nine Paper in slot 2 and the other paper slots empty. The Press can also touch the Terminal. Leave it idle.',
      code: `local port = assert(peripheral.wrap("front"))
local wiredName
for _, name in ipairs(port.getNamesRemote()) do
  if port.hasTypeRemote(name, "printer") then
    wiredName = name
    break
  end
end
assert(wiredName, "Share a Press on the front Link Port")
local press = assert(peripheral.find("printer", function(name)
  return name == wiredName
end))
local job = assert(peripheral.wrap(wiredName))
assert(job ~= press, "Update Glyph first")
job.reserve = 2
job.getPaperLevel = function()
  return math.max(0, press.getPaperLevel() - job.reserve)
end
print("For this job", job.getPaperLevel())
print("On the Press", press.getPaperLevel())
print("By name", peripheral.call(wiredName, "getPaperLevel"))
print("Over cable", port.callRemote(wiredName, "getPaperLevel"))`,
      result: 'The server test printed “For this job 7”, “On the Press 9”, “By name 9” and “Over cable 9”. Other programs can still use all nine sheets.',
    },
    {
      title: 'Check a wired call without stopping the program',
      setup: 'Use the same front Link Port and one shared Press with nine Paper. Leave the name lost unused. The last two calls deliberately ask for a missing device and a missing method.',
      code: `local port = assert(peripheral.wrap("front"))
local press = assert(peripheral.find("printer", function(name)
  return port.isPresentRemote(name)
end), "Share a Press on the front Link Port")
local name = peripheral.getName(press)
local function check(device, method)
  local ok, value = pcall(port.callRemote, device, method)
  if ok then
    print("Paper", value)
  else
    print(value)
  end
end
check(name, "getPaperLevel")
check("lost", "list")
check(name, "lostMethod")`,
      result: 'The server test printed Paper 9, then “No peripheral: lost” and “No such method lostMethod”. A file and line number can appear before the error. No paper is used.',
    },
  ],
  'glyph-sharing': [
    {
      title: 'Watch one Chime leave and rejoin',
      setup: 'Run on a Terminal with a Link Port in front. Use one remote Chime and one Display. Start with both shared. Change the far port’s Front row only when the program is ready.',
      code: `local port = assert(peripheral.wrap("front"))
local chime = assert(peripheral.find("speaker"))
local name = peripheral.getName(chime)
assert(port.isPresentRemote(name))
print("watching port")
repeat
  local _, lost = os.pullEvent("peripheral_detach")
until lost == name
assert(not peripheral.isPresent(name))
local muted = table.pack(chime.playNote("harp", 1, 12))
assert(muted.n == 1 and muted[1] == nil)
assert(not port.isPresentRemote(name))
assert(peripheral.find("monitor"))
print("speaker hidden")
repeat
  local _, found = os.pullEvent("peripheral")
until found == name
assert(port.isPresentRemote(name))
assert(peripheral.find("speaker"))
assert(chime.playNote("harp", 0, 12))
print("speaker returned")`,
      result: 'Choose Hide after “watching port”. The saved playNote call returns nil while hidden. Choose Share after “speaker hidden”. A silent note at volume zero checks the same handle again. Look for “speaker returned” on the Terminal.',
    },
    {
      title: 'Check the hidden Chime and shared Display',
      setup: 'Hide Front again and leave Left shared. Run this now on the same Terminal. You can repeat it after a server restart with the cable and devices still in place.',
      code: `assert(not peripheral.find("speaker"))
assert(peripheral.find("monitor"))
print("privacy restored")`,
      result: '“privacy restored” confirms the Chime stayed hidden and the Display is still visible here. Choose Share on Front when you want the Chime back.',
    },
  ],
  'glyph-move': [
    {
      title: '1. Give a spare Terminal a boot message',
      setup: 'Save this as startup.lua on the spare Terminal in front of the Quarry Rover. Choose a computer with no startup program. This example changes its label when it boots.',
      code: `os.setComputerLabel("Replanted")
print("Workshop restored")`,
      result: 'Leave this Terminal off. After the move, its boot program will set the label to Replanted.',
    },
    {
      title: '2. Move the Terminal and check its number',
      setup: 'Run on the Quarry Rover. Confirm the Terminal is directly ahead, the space to the right is clear and Cargo slot 16 is empty. This removes the block before turning.',
      code: `local ok, block = turtle.inspect()
assert(ok and block.name == "Glyph_Terminal")
local serial = peripheral.wrap("front").getID()
assert(turtle.getItemCount(16) == 0)
assert(turtle.select(16) and turtle.dig("right"))
assert(turtle.getItemDetail().name == "Glyph_Terminal")
assert(turtle.turnRight() and turtle.place())
local terminal = assert(peripheral.wrap("front"))
assert(terminal.getID() == serial and not terminal.isOn())
terminal.turnOn()
for i = 1, 20 do
  if terminal.getLabel() == "Replanted" then break end
  sleep(0.1)
end
assert(terminal.getLabel() == "Replanted")
print("program moved")`,
      result: 'Look for “program moved” on the Rover and “Workshop restored” on the Terminal. If placement fails, check Cargo and the space ahead before doing anything else.',
    },
    {
      title: 'Collect the Dock and Disk separately',
      setup: 'Separate setup. Place a Dock directly above a Quarry Rover and insert a spare Disk. Leave slots 16 and 1 empty. This removes the Dock.',
      code: `local ok, block = turtle.inspectUp()
assert(ok and block.name == "Glyph_Disk_Dock")
assert(disk.getID("top") ~= nil)
assert(turtle.getItemCount(16) == 0)
assert(turtle.getItemCount(1) == 0)
assert(turtle.select(16) and turtle.digUp())
assert(turtle.getItemDetail(16).name == "Glyph_Disk_Dock")
assert(turtle.getItemDetail(1).name == "Glyph_Disk")
print("dock collected")`,
      result: 'The Rover prints “dock collected”. Open Cargo to see the Dock at the end and the Disk at the beginning.',
    },
    {
      title: 'Pick up one Copper Bar at a time',
      setup: 'Use a clear block ahead with a solid floor underneath. Keep other players and loose items away. Put exactly three Copper Bars in slot 3 and leave slot 8 empty.',
      code: `assert(turtle.select(3))
local bars = assert(turtle.getItemDetail())
assert(bars.name == "Ingredient_Bar_Copper" and bars.count == 3)
assert(turtle.getItemCount(8) == 0 and not turtle.detect())
assert(turtle.drop(2))
assert(turtle.getItemCount() == 1 and turtle.select(8))
sleep(0.2)
assert(turtle.suck(1) and turtle.getItemCount() == 1)
assert(turtle.suck(1) and turtle.getItemCount() == 2)
assert(not turtle.suck(1))
print("loose goods ok")`,
      result: 'Slot 3 keeps one Copper Bar and slot 8 gets two. The last pickup finds nothing else. If a check stops early, look for items on the ground.',
    },
  ],
  'glyph-rovers': [
    {
      title: 'Drive one block and check the fuel',
      setup: 'With fuel enabled, start with a fresh Quarry Rover at zero fuel and a clear block ahead. Select slot 1 and put exactly two Charcoal there. Skip the earlier refuelling step because this program does it for you.',
      code: `assert(turtle.getItemCount(1) == 2 and turtle.refuel(1))
assert(turtle.forward())
assert(turtle.turnRight() and turtle.turnLeft())
assert(turtle.getFuelLevel() == 79 and turtle.getItemCount() == 1)
print("rover ok")`,
      result: 'Watch the treads during the move and turns. The Rover ends one block ahead facing its original direction, with one Charcoal and 79 fuel left. It prints “rover ok”. Its position and fuel survived a full server restart.',
    },
    {
      title: 'Keep channel 111 open on the move',
      setup: 'Use a fresh Quarry Rover with the left side free and one clear block ahead. Put two Charcoal in slot 1 and one Rift Radio in slot 2. This example uses one Charcoal and leaves the radio fitted.',
      code: `assert(turtle.select(1))
assert(turtle.refuel(1))
assert(turtle.select(2))
assert(turtle.equipLeft())
assert(turtle.select(1))
local wrap = peripheral.wrap
wrap("left").open(111)
assert(turtle.forward())
assert(turtle.turnRight())
assert(turtle.turnLeft())
assert(wrap("left").isOpen(111))
print("channel 111 open")`,
      result: 'The Rover prints “channel 111 open” after the move and both turns. In the local server test, the Rift Radio was still on the left and the Pickaxe on the right after a restart.',
    },
    {
      title: 'Select slot 6 and drive on a word',
      setup: 'Use a fresh Quarry Rover facing south. Check the step south and then west are clear. Put two Charcoal in slot 1 and leave slot 6 empty. Run, open Cargo and look at row two. Return to Terminal and send drive to this program.',
      code: `assert(turtle.select(1))
assert(turtle.transferTo(6, 2))
assert(turtle.select(6))
print("Type drive to start")
if read() == "drive" then
  assert(turtle.refuel(1))
  print("Fuel", turtle.getFuelLevel())
  assert(turtle.forward())
  assert(turtle.turnRight())
  assert(turtle.forward())
end`,
      result: 'Slot 6 is highlighted. With normal fuel settings one Charcoal gives 80. The Rover finishes one step south and one west. The console follows the Rover within eight blocks while you have access. If it closes, get close and use the same Rover again once you have access. The word drive here answers read(). Slot 6 still holds the second Charcoal. Before using tunnel, select building blocks for floor gaps. Use tunnel 3 return to leave gaps open and come home.',
    },
    {
      title: 'Inspect fuel and wear without using an item',
      setup: 'Put a Stick, Charcoal or a tool in the first cargo slot. Run this to inspect the contents without moving or consuming them.',
      code: `assert(turtle.select(1))
local quick = assert(turtle.getItemDetail())
print(quick.name, quick.count)
local item = assert(turtle.getItemDetail(nil, true))
print(item.displayName, item.maxCount)
print("Fuel", item.fuel)
assert(item.fuel == turtle.getFuelValue(1))
if item.tags.Fuel then print("Fuel tag") end
if item.durability then
  print("Wear", item.damage, item.maxDamage)
  print("Fraction left", item.durability)
end`,
      result: 'The first line gives the item ID and count. The next gives the display name and stack limit. A Stick prints “Fuel 53” and “Fuel tag”. Charcoal gives 80. Wear and the fraction remaining appear only for items that have durability.',
    },
    {
      title: 'Refuel from slot 1 with slot 15 selected',
      setup: 'With fuel enabled, use a Rover with an empty tank. Put one Stick in slot 1 and leave the other slots empty. This example spends the Stick.',
      code: `assert(turtle.getFuelLevel() == 0)
local item = turtle.getItemDetail(1)
assert(item and item.name == "Ingredient_Stick")
assert(item.count == 1)
for slot = 2, 16 do
  assert(turtle.getItemCount(slot) == 0)
end
assert(turtle.select(15))
assert(shell.run("refuel 1"))
print("Fuel", turtle.getFuelLevel())
print("Slot", turtle.getSelectedSlot())`,
      result: 'Look for “Fuel 53” and “Slot 1”. The shell finds the Stick in slot 1 and leaves that slot selected. To finish on slot 15, repeat the setup with a fresh Stick and use refuel --selected 1 in place of refuel 1. The search wraps through slot 16 and restores slot 15.',
    },
    {
      title: 'Inspect stone without digging',
      setup: 'Face a Rover towards a block of Rock_Stone. Run this again facing an empty space to see the reason it could not find a block.',
      code: `local ok, block = turtle.inspect()
if not ok then print(block) return end
print(block.name)
print(block.material, block.opacity, block.group)
print(block.state.rotation, block.state.facing)
print(block.tags[block.material])`,
      result: 'For Rock_Stone, the material and opacity both read Solid and the group is Stone. The next line gives the rotation number and facing direction. The last line prints true because Solid is one of the block’s tags.',
    },
    {
      title: 'Compare one stack with a sweep',
      setup: 'Use a Rover with the sweep function. Face an empty space with solid ground beneath it, away from storage, players and other drops. Put two Paper in slot 1 and two Ink in slot 2. Leave the remaining slots empty.',
      code: `assert(turtle.sweep, "Use a build with turtle.sweep")
local paper = assert(turtle.getItemDetail(1))
local ink = assert(turtle.getItemDetail(2))
assert(paper.name == "Glyph_Paper" and paper.count == 2)
assert(ink.name == "Glyph_Ink" and ink.count == 2)
local function count()
  return turtle.getItemCount(1) + turtle.getItemCount(2)
end
assert(turtle.select(1) and turtle.drop())
assert(turtle.select(2) and turtle.drop())
assert(turtle.select(1) and turtle.suck(0) and count() == 0)
assert(turtle.suck() and turtle.getItemCount(1) == 2)
print("One stack", count())
assert(turtle.drop() and turtle.sweep(3) and count() == 3)
print("Sweep", count())
assert(turtle.sweep() and count() == 4)
print("Recovered", count())`,
      result: 'The local Hytale server printed “One stack 2”, “Sweep 3” and “Recovered 4”. Either type can come back first. If the program stops after dropping the items, collect anything left on the ground before trying again.',
    },
    {
      title: 'Keep the last Charcoal in a full Rover',
      setup: 'Start with a full tank and fuel enabled. Put one Charcoal in slot 1 and Paper in slot 2. The program checks the tank before trying any fuel.',
      code: `local level = turtle.getFuelLevel()
assert(type(level) == "number" and level == turtle.getFuelLimit())
local fuel = assert(turtle.getItemDetail(1))
assert(fuel.name == "Ingredient_Charcoal" and fuel.count == 1)
local paper = turtle.getItemDetail(2)
assert(paper and paper.name == "Glyph_Paper")
assert(turtle.select(1))
assert(turtle.refuel(0) and turtle.refuel(1) and turtle.refuel())
assert(turtle.getItemCount() == 1 and turtle.getFuelLevel() == level)
assert(turtle.select(2) and not turtle.refuel())
print("Fuel", level)
print("Charcoal left", turtle.getItemCount(1))`,
      result: 'In the local Hytale test, the full Rover printed “Fuel 20000” and “Charcoal left 1”. The last check selects slot 2 and confirms that Paper fails the fuel check even when the tank is full.',
    },
  ],
  'glyph-wheat': [
    {
      title: '1. Till the dirt and sow one packet',
      setup: 'Use an Orchard Rover with its Hoe on the right. Put two Wheat Seeds in slot 1 and leave slot 2 empty. Face the empty space above bare Dirt. Run this once on the unplanted bed.',
      code: `local seeds = assert(turtle.getItemDetail(1))
assert(seeds.name == "Plant_Seeds_Wheat" and seeds.count == 2)
assert(turtle.getItemCount(2) == 0)
assert(turtle.select(2))
assert(turtle.place())
assert(turtle.select(1))
assert(turtle.place())
assert(not turtle.place() and turtle.getItemCount(1) == 1)
local ok, crop = turtle.inspect()
assert(ok and crop.tags.Farming)
print(crop.name)
print("Packets left", turtle.getItemCount(1))`,
      result: 'Look for Plant_Crop_Wheat_Block and “Packets left 1”. The extra attempt to plant in the occupied space fails and leaves the spare packet in slot 1.',
    },
    {
      title: '2. Check the wheat and harvest it',
      setup: 'Keep the same Rover facing the wheat. Leave room in Cargo. You can try this while the plant is young and run just this program again once it ripens.',
      code: `local ok, crop = turtle.inspect()
if not ok or not crop.tags.Farming or
   crop.name ~= "Plant_Crop_Wheat_Block" then
  print("Face the wheat")
  return
end
local picked, why = turtle.dig("right")
if not picked then print(why) return end
for slot = 1, 16 do
  local item = turtle.getItemDetail(slot)
  if item and item.name == "Plant_Crop_Wheat_Item" then
    print("Slot", slot, "Wheat", item.count)
  end
end`,
      result: 'An unripe plant gives “No ripe crop”. A successful harvest swings the right Hoe. Each printed count is the total wheat in that slot, including any you already had.',
    },
  ],
  'glyph-excavate': [
    {
      title: 'Dig four blocks with one Stick',
      setup: 'This digs real blocks. Keep the final 1 in excavate 2 1 for one layer below. Removing it also clears the surface. With fuel enabled, use a fresh Quarry Rover at zero fuel with its original Pickaxe. Leave only one Stick in slot 1. Check all four stones below, put storage behind the Rover and leave the route clear. Choose Run instead of sending the commands above.',
      code: `assert(turtle.getFuelLevel() == 0)
local tool = assert(turtle.getEquippedRight())
assert(tool.name == "Tool_Pickaxe_Iron")
assert(turtle.select(1))
local item = assert(turtle.getItemDetail(1, true))
assert(item.name == "Ingredient_Stick")
assert(item.count == 1 and item.tags.Fuel)
for slot = 2, 16 do
  assert(turtle.getItemCount(slot) == 0)
end
assert(turtle.getFuelValue(1) == 53)
assert(turtle.refuel(0))
assert(turtle.getItemCount() == 1)
assert(shell.run("refuel all"))
assert(turtle.getFuelLevel() == 53)
assert(shell.run("dance 4"))
assert(turtle.getFuelLevel() == 53)
assert(shell.run("excavate 2 1"))
assert(turtle.getFuelLevel() == 47)
print("quarry returned")`,
      result: 'Look for “quarry returned” and inspect the site. In the isolated server test the Rover returned to the starting block with 47 fuel, the four stones below were cleared and the next layer was untouched.',
    },
  ],
  'glyph-speaker': [
    {
      title: 'Send two short test pulses to the right Chime',
      setup: 'Use an idle Chime on the right and choose Run. Each buffer holds a quarter of a second of mostly silent samples. Use Stop if the program is still waiting after you disconnect the Chime.',
      code: `local speaker = assert(peripheral.wrap("right"))
local samples = {}
for i = 1, 12000 do
  samples[i] = i == 200 and -128 or 0
end
local function waitForRoom()
  repeat
    local _, side = os.pullEvent("speaker_audio_empty")
  until side == "right"
end
assert(speaker.playAudio(samples, 0.4))
waitForRoom()
assert(speaker.playAudio(samples, 0.4))
waitForRoom()
speaker.stop()
print("samples ok")`,
      result: 'Look for “samples ok” after both refill events. This checks that the Chime accepted the samples. It can’t tell you whether your client played them.',
    },
    {
      title: 'Check the DFPWM stream without playing sound',
      setup: 'Choose Run on any computer. This compares one continuous decode with two consecutive chunks. It needs no Chime and writes no files.',
      code: `local audio = require("cc.audio.dfpwm")
local bytes = string.rep(string.char(170), 256)
local whole = audio.decode(bytes)
local decode = audio.make_decoder()
local first = decode(bytes:sub(1, 80))
local second = decode(bytes:sub(81))
assert(#first == 640 and #second == 1408)
for i, value in ipairs(second) do
  assert(value == whole[#first + i])
end
local encode = audio.make_encoder()
local a = encode(first)
local b = encode(second)
assert(a .. b == audio.encode(whole))
print(#whole, #a + #b)`,
      result: 'Expect 2048 samples and 256 encoded bytes. Reusing the decoder keeps the second part in step with the first.',
    },
    {
      title: 'Ask a Chime for one bell note',
      setup: 'Connect a Chime to the computer. Stay close to it and start at a low listening volume.',
      code: `local s = assert(peripheral.find("speaker"))
print(s.playNote("bell", .4, 12))`,
      result: 'A true result means the note was accepted. Actual playback still needs a listening check in a game client.',
    },
  ],
  'glyph-dj': [
    {
      title: '1. Put a test file on a spare Disk',
      setup: 'Use an unlabelled Disk in the left Dock. Send cd / first. This creates disk/pulse.dfpwm and leaves it on the Disk. It stops if the mount is different, the Disk already contains audio or the filename is taken.',
      code: `local side = "left"
local path = "disk/pulse.dfpwm"
assert(disk.getMountPath(side) == "disk")
assert(not disk.getLabel(side))
assert(not disk.hasAudio(side))
assert(not fs.exists(path))
local file = assert(fs.open(path, "wb"))
file.write(string.rep(string.char(85, 170), 1024))
file.close()
assert(disk.hasAudio(side))
print(disk.getAudioTitle(side))`,
      result: 'Look for the title “pulse”. The test file contains 2,048 bytes. You can reuse it with the commands above.',
    },
    {
      title: '2. Try the Dock, then the right Chime',
      setup: 'Keep the same Disk in the left Dock and attach an idle Chime on the right. Run from the top of the drive. The program requests playback at each device in turn.',
      code: `assert(disk.getMountPath("left") == "disk")
assert(disk.hasAudio("left"))
assert(peripheral.getType("right") == "speaker")
assert(shell.run("dj play left"))
sleep(0.4)
disk.stopAudio("left")
assert(shell.run("speaker play disk/pulse.dfpwm right"))
repeat
  local _, side = os.pullEvent("speaker_audio_empty")
until side == "right"
print("dock audio ok")`,
      result: 'Look for “dock audio ok” after the right Chime reports room for more samples. Use Stop to leave the program if the device is removed.',
    },
  ],
  'glyph-docked': [
    {
      title: 'Read the label and capacity without changing files',
      setup: 'Put one computer in a Disk Dock directly above the host. Run this on the host. A normal Disk has a Disk number and will stop the check.',
      code: `assert(disk.hasData("top"))
assert(disk.getID("top") == nil)
local path = assert(disk.getMountPath("top"))
print(path, disk.getLabel("top") or "No label")
print(fs.getCapacity(path), fs.getFreeSpace(path))`,
      result: 'A blank, unlabelled Terminal in the only Dock showed disk and “No label”, then 1000000 total and 1000000 free bytes with the default settings. A missing Disk number is normal for computer storage.',
    },
    {
      title: 'Back up Replanted and boot it as Survey',
      setup: 'Separate setup. Use the Quarry Rover facing your spare Replanted Terminal. Keep a single empty Dock above the Rover and slot 16 clear. Leave before.lua, survey.lua and disk unused on the Rover. This replaces the spare Terminal’s startup.lua and label.',
      code: `local ok, block = turtle.inspect()
assert(ok and block.name == "Glyph_Terminal")
local terminal = assert(peripheral.wrap("front"))
assert(terminal.getLabel() == "Replanted")
local serial = terminal.getID()
assert(peripheral.hasType("top", "drive"))
assert(not disk.isPresent("top") and not fs.exists("disk"))
assert(not fs.exists("before.lua") and not fs.exists("survey.lua"))
assert(turtle.getItemCount(16) == 0 and turtle.select(16))
terminal.shutdown()
assert(turtle.dig("right") and turtle.dropUp(1))
assert(disk.hasData("top") and disk.getID("top") == nil)
assert(disk.getLabel("top") == "Replanted")
assert(disk.getMountPath("top") == "disk")
local path = "disk/startup.lua"
local space = 2 * math.max(500, fs.getSize(path))
assert(fs.getFreeSpace("/") >= space, "Make room on Rover")
fs.copy(path, "before.lua")
fs.copy("before.lua", "survey.lua")
local draft = assert(fs.open("survey.lua", "w"))
draft.writeLine("print('Workshop restored')")
draft.writeLine("print('Provisioned')")
draft.close()
local f = assert(fs.open("survey.lua", "r"))
local text = f.readAll()
f.close()
fs.writeFile(path, text)
disk.setLabel("top", "Survey")
assert(turtle.suckUp() and turtle.place())
local rebuilt = assert(peripheral.wrap("front"))
assert(rebuilt.getID() == serial and not rebuilt.isOn())
assert(rebuilt.getLabel() == "Survey")
rebuilt.turnOn()
print("computer media ok")`,
      result: 'Look for “computer media ok” on the Rover. The Terminal prints “Workshop restored” and “Provisioned”. The original file stays in before.lua on the Rover. If a check fails, inspect the Dock and Cargo before trying again.',
    },
  ],
  'glyph-disks': [
    {
      title: 'Find the drives without writing a file',
      setup: 'Choose Run with a Disk mounted as disk. Try again after removing it, or change disk to the mount name you see in the shell.',
      code: `local function check(path)
  if not fs.exists(path) then
    print(path, "missing")
    return
  end
  print(path, fs.getDrive(path), fs.isDriveRoot(path))
end
check("/")
check("/rom/")
check("disk")
check("rom/apis")
check("rom/help/intro.txt")`,
      result: 'Read each line as path, drive name and whether it is a root. The first three show true with the Disk mounted. The subfolder and the help file show false. An absent path prints “missing”.',
    },
    {
      title: 'Check a Disk path and free space',
      setup: 'Insert a Disk in the Dock on the right. Run this on the attached Terminal. It only reads the drive.',
      code: `local drive = assert(
  disk.getMountPath("right")
)
local path = fs.combine(
  drive, "jobs", "../mill.lua"
)
print(path)
print(fs.getCapacity(drive),
  fs.getFreeSpace(drive))
local name = fs.getDrive(path)
print(name or "File missing")
print(fs.getName("/"),
  fs.getDir("/"))`,
      result: 'For a Disk mounted as disk, the path is disk/mill.lua. The next line gives total and free bytes. You’ll see the drive name if mill.lua exists, or “File missing” if it doesn’t. Look for “root” and “..” on the last line.',
    },
    {
      title: '1. Label the Disk and write two files',
      setup: 'Use a spare Gilded Terminal and a blank Disk in a Dock on its left. Check that it mounts as disk. This program changes the Disk label and overwrites programs/test.txt and disk/hello.lua if present.',
      code: `local f = assert(fs.open("programs/test.txt", "w"))
f.write("persist")
f.close()
local drive = peripheral.find("drive")
assert(drive.hasData() and drive.getMountPath() == "disk")
drive.setDiskLabel("Workshop")
local disk = assert(fs.open("disk/hello.lua", "w"))
disk.write("return 6*7")
disk.close()
assert(dofile("disk/hello.lua") == 42)`,
      result: 'The internal file contains “persist”. The Disk now has the label “Workshop” and a program that returns 42. A successful check here prints nothing.',
    },
    {
      title: '2. Check the same Disk and run hello.lua',
      setup: 'Leave the Workshop Disk from the previous example in the left Dock, mounted as disk. Replace the editor text and choose Run on the same Terminal. You can do this immediately without saving a startup file or rebooting.',
      code: `assert(disk.getLabel('left') == 'Workshop' and dofile('disk/hello.lua') == 42)
print('restored')`,
      result: '“restored” means the label is Workshop and disk/hello.lua returned 42. The guide test used the same Disk in the same session. Send cat programs/test.txt to check that the internal file says “persist”.',
    },
    {
      title: 'Load a value from a Disk and echo a reply',
      setup: 'On a powered Terminal, use a blank Disk mounted as disk. Type return 88 in the editor and save it as disk/check.lua. Load that path to check the file. Then put the lines below in the editor and choose Run without saving over the file.',
      code: `assert(dofile('disk/check.lua') == 88)
print('disk ui ok')
print(read())`,
      result: 'After “disk ui ok”, enter a line in the command field and choose Send. The program skips unrelated key events and echoes your reply. A simulated player sent “Millbrook” and got the same word back.',
    },
    {
      title: 'Carry a folder to a Disk and back',
      setup: 'Use a spare Disk mounted as disk. Start with room on both drives and leave backup, disk/archive and restored unused. This copies a file from ROM without running it.',
      code: `assert(fs.isDir("disk") and fs.isDriveRoot("disk"))
assert(not fs.exists("backup") and not fs.exists("restored"))
assert(not fs.exists("disk/archive"))
fs.copy("rom/apis/fs.lua", "backup/api.lua")
fs.makeDir("backup/empty")
fs.copy("backup", "disk/archive")
assert(fs.isDir("disk/archive/empty"))
fs.move("disk/archive", "restored")
assert(not fs.exists("disk/archive"))
assert(fs.exists("restored/api.lua"))
assert(fs.isDir("restored/empty"))
print("Folder restored")`,
      result: '“Folder restored” confirms the file and empty subfolder came back together. The original backup folder stays on the Terminal. The move removes the copy from the Disk.',
    },
    {
      title: 'Read plot from a reinserted Disk',
      setup: 'Put a Disk containing a short file called plot into the right Dock. Run again after changing media.',
      code: `local path = assert(disk.getMountPath("right"))
local f = assert(fs.open(path .. "/plot", "r"))
local text = f.readAll()
f.close()
print(text)`,
      result: 'The program reads plot on the right Disk even if it mounts as disk2. Put “moved again” in that file to match the server example. Each run looks up the current mount and closes the file.',
    },
  ],
  'glyph-files': [
    {
      title: '1. Keep writing on the right Disk',
      setup: 'Use two spare Disks. Keep the top clear and close other files. This writes a new file called notes on the right Disk and ejects the left Disk. Collect it above its Dock.',
      code: `assert(disk.isPresent("left"))
print("Top", disk.isPresent("top"))
local right = assert(disk.getMountPath("right"))
local path = fs.combine(right, "notes")
assert(not fs.exists(path))
local f = assert(fs.open(path, "w"))
f.write("before ")
f.flush()
disk.eject("left")
local _, side = os.pullEvent("disk_eject")
assert(side == "left")
assert(disk.getMountPath("right") == right)
f.write("after")
f.close()
print(path)`,
      result: 'With nothing on top you see false. If the right Disk started at disk2, the program prints disk2/notes. At the top of the drive, send cat disk2/notes to read “before after”.',
    },
    {
      title: '2. Prepare four practice files',
      setup: 'Leave the right Disk mounted. This stops before writing if any practice folder or panel.lua already exists. Use the printed path for the commands in the table.',
      code: `local right = assert(disk.getMountPath("right"))
local dest = fs.combine(right, "backups")
assert(not fs.exists(dest))
assert(not fs.exists("source"))
assert(not fs.exists("downloads"))
assert(not fs.exists("panel.lua"))
fs.makeDir("source")
fs.makeDir(dest)
fs.makeDir("downloads")
local names = {
  "glass.lua", "door 2.lua",
  "beacon.lua", "notes"
}
for _, name in ipairs(names) do
  local f = assert(io.open("source/" .. name, "w"))
  f:write("return '" .. name .. "'")
  f:close()
end
print(dest)`,
      result: 'Look for disk2/backups or the equivalent on your right Disk. Use the command table to copy, move and rename files. The deletion step is optional.',
    },
  ],
  'glyph-press': [
    {
      title: 'Print a one-line log',
      setup: 'Use one idle Press with two Ink in slot 1, two blank Paper in slot 2 and slots 3 to 13 empty. Check that there is no page in progress.',
      code: `local p = peripheral.find("printer")
assert(p.getPaperLevel() == 2 and p.newPage())
local w, h = p.getPageSize()
assert(w == 25 and h == 21)
p.setPageTitle("Log")
p.write("Line one")
if not p.endPage() then print("Output full") end`,
      result: 'Look for “Log” with the text “Line one” in slot 8. One Ink and one Paper remain. If you see “Output full”, collect a Print and use the retry example.',
    },
    {
      title: 'Make a second page for the Folio',
      setup: 'Leave Log in slot 8. Use the remaining Ink and Paper from the first example. Keep slot 9 empty.',
      code: `local p = peripheral.find("printer")
assert(p.getPaperLevel() == 1 and p.getInkLevel() == 1)
assert(p.newPage())
p.setPageTitle("Notes")
p.write("Second page")
if not p.endPage() then print("Output full") end`,
      result: 'Slot 9 holds “Notes” with the text “Second page”. To make a Folio, move Log and Notes into consecutive hotbar slots and hold Log first. To try the reprint below, keep Log loose.',
    },
    {
      title: 'Add a line to an existing Print',
      setup: 'Put Log from the first example or another loose Print with a blank second line in slot 2. Add one Ink to slot 1. Leave the other slots empty and check that the Press is idle.',
      code: `local p = assert(peripheral.find("printer"))
p.setInkColour(colors.blue)
assert(p.newPage())
p.setCursorPos(1, 2)
p.write("Open at dawn")
if not p.endPage() then print("Output full") end`,
      result: 'Check slot 8. The server test kept the title “Log” and the first line “Line one”. It added “Open at dawn” in blue on line two. Blue stays selected for the next page.',
    },
    {
      title: 'Retry a page after freeing a slot',
      setup: 'Use this only if endPage returned false and the Press still shows Page in progress. Collect one finished Print from slots 8 to 13. Keep the same Press connected and run this once.',
      code: `local p = assert(peripheral.find("printer"))
print(p.endPage())`,
      result: 'A true result means the Press finished the waiting page. In the server test, the retry filled the newly freed slot 8 without spending more Ink or Paper. If you see false, check the output row again.',
    },
    {
      title: 'Check all 13 slots without moving anything',
      setup: 'Connect one Press. Put Ink in slot 1 and a few sheets in any of slots 2 to 7. Leave any finished Prints in the output row.',
      code: `local p = assert(peripheral.find("printer"))
assert(p.size() == 13)
print("Ink", p.getInkLevel())
print("Sheets", p.getPaperLevel())
local slots = p.list()
for i = 1, p.size() do
  local item = slots[i]
  if item then print(i, item.name, item.count) end
end`,
      result: 'The list shows each occupied slot. Expect Ink in 1, Paper or Prints in 2 to 7, and finished Prints in 8 to 13.',
    },
    {
      title: 'Read the cursor and supplies on an open page',
      setup: 'Use one Press showing Page in progress. Run this before writing or moving the cursor. You can also check a saved page after a restart. The program leaves it open.',
      code: `local p = assert(peripheral.find("printer"))
local x, y = p.getCursorPos()
print("Column", x, "Row", y)
print("Ink", p.getInkLevel())
print("Sheets", p.getPaperLevel())`,
      result: 'The active page in the server test showed “Column 1 Row 1”, “Ink 1” and “Sheets 1”. Your numbers reflect the current cursor and supplies. Compare them with the tray.',
    },
  ],
  'glyph-equipment': [
    {
      title: 'Trade a Pickaxe for a Chime and back',
      setup: 'Use a basic Rover with its right side empty. In Cargo, put one Iron Pickaxe in slot 1 and one Chime in slot 2. Return to Terminal and choose Run.',
      code: `local pick = "Tool_Pickaxe_Iron"
local right = turtle.getEquippedRight
assert(not right())
assert(turtle.select(1))
assert(turtle.equipRight())
assert(right().name == pick)
assert(turtle.select(2))
assert(turtle.equipRight())
local slot = turtle.getItemDetail(2)
assert(slot.name == pick)
local chime = peripheral.wrap("right")
assert(chime.playNote("harp", 1, 12))
assert(turtle.equipRight())
print(right().name)`,
      result: 'The Chime plays a note while the Pickaxe is in slot 2. A second swap puts the Chime back in slot 2 and the Pickaxe on the right. The screen should show Tool_Pickaxe_Iron.',
    },
    {
      title: 'Check a fitted Workbench',
      setup: 'Use a Rover with its left side empty. Put one Workbench in Cargo slot 4. Leave slots 1 to 3 empty to see how a numbered return works.',
      code: `local run = shell.run
assert(run("equip left 4"))
local kind = peripheral.getType("left")
assert(kind == "workbench")
assert(run("unequip left 4"))
local tool = turtle.getEquippedLeft()
assert(tool == nil)
local slot = turtle.getItemDetail(4)
print(slot.name)`,
      result: 'The Rover checks the device type and prints Bench_WorkBench. The command unequip left 4 sends the Workbench back to slot 4 even when earlier slots are free.',
    },
    {
      title: 'Restore the Gilded Pocket Terminal’s radio',
      setup: 'Hold a Gilded Pocket Terminal with no extra attachment. Put one Chime in another hotbar slot. Use secondary action to open the Terminal and choose Run.',
      code: `local wrap = peripheral.wrap
local chime = "Glyph_Chime"
assert(wrap("back").isWireless())
assert(pocket.equipBack(chime))
local kind = peripheral.getType("back")
assert(kind == "speaker")
local item = pocket.getEquippedBack()
assert(item.name == chime)
assert(pocket.unequipBack())
assert(wrap("back").isWireless())
print("pocket ok")`,
      result: 'The program replaces the built-in radio with the Chime, then returns the Chime to the hotbar. It prints “pocket ok” once the radio is available again.',
    },
  ],
  'glyph-tools': [
    {
      title: 'Check the recipe',
      setup: 'Run this first to check for a matching recipe without using the materials.',
      code: `assert(turtle.getLastCraftCount, "Update Glyph first")
assert(turtle.craft(0, "Glyph_Logic_Core"))
print(turtle.getLastCraftCount())`,
      result: 'With enough ingredients the check succeeds and prints 0. Cargo stays unchanged. The count reports what the Rover actually made.',
    },
    {
      title: 'Make two batches and count every slot',
      setup: 'Start with only four Copper Bars and two Cyan Crystals in Cargo. Skip this step if you already used the shell command. This program spends the ingredients.',
      code: `assert(turtle.getLastCraftCount, "Update Glyph first")
assert(turtle.craft(2, "Glyph_Logic_Core"))
local made = turtle.getLastCraftCount()
print("New cores", made)
local count = 0
for i = 1, 16 do
  local item = turtle.getItemDetail(i)
  if item then
    assert(item.name == "Glyph_Logic_Core")
    count = count + item.count
  end
end
assert(count == 4 and made == count)
print("crafted")`,
      result: 'Look for “New cores” and 4, then “crafted” when the total across all 16 slots agrees. The Rover tries the selected Cargo slot first, then wraps from 16 to 1. This comparison assumes you started with no cores.',
    },
    {
      title: 'Try one right-hand sword strike',
      setup: 'Use a Gilded Rover with its Sword on the right. Only run this if you intend to hit an NPC in the block directly ahead and attacks are permitted there.',
      code: `local ok, reason = turtle.attack("right")
if ok then
  print("strike landed")
else
  print(reason)
end`,
      result: 'A successful hit prints “strike landed”. With the space ahead empty, the server returned “Nothing to attack here”. Stop if you see “Protected”.',
    },
  ],
  'glyph-startup': [
    {
      title: '1. Save as startup.lua',
      setup: 'Use a spare computer with no existing startup files. Create the startup folder with mkdir startup. Use Save for all three files before rebooting.',
      code: '_G.order = "a"',
      result: 'The boot program puts a in a shared variable for the next two files.',
    },
    {
      title: '2. Save as startup/10-start.lua',
      setup: 'Save this in the startup folder on the same computer.',
      code: '_G.order = order .. "b"',
      result: 'The first file in the folder adds b to the value set by startup.lua.',
    },
    {
      title: '3. Save as startup/20-check.lua',
      setup: 'Save this file last. Send set shell.allow_disk_startup false to keep the test local, then choose Reboot.',
      code: `assert(order == "ab")
print("boot order ok")`,
      result: 'Look for “boot order ok” before the shell prompt. If the check fails, confirm the paths, numeric prefixes and local startup setting.',
    },
  ],
  'glyph-completion': [
    {
      title: 'Print each argument on its own line',
      setup: 'On a spare Terminal at the top of the drive, save this as route.lua. Use a free filename and keep the same shell open for the next example.',
      code: `for i = 1, #arg do
  print(arg[i])
end`,
      result: 'Send route north at the prompt to print north. With a file named gate starting with #!route, sending gate "north field" prints /gate and north field on separate lines. The same program prints all four arguments in the two-script example.',
    },
    {
      title: 'Suggest north for route.lua',
      setup: 'After saving route.lua, use Run on this example in the same Terminal. Keep the current directory at the top of the drive.',
      code: `shell.setCompletionFunction("route.lua", function(sh, index, part)
  if index == 1 and part == "no" then
    return {"rth"}
  end
  return {}
end)
print(shell.complete("route no")[1])`,
      result: 'Expect rth, the missing letters. The shell adds them to no when you accept the suggestion with Tab.',
    },
  ],
  'glyph-rom': [
    {
      title: 'Check the read-only drive',
      setup: 'On a fresh Terminal, choose Run. This looks up the ls shortcut and the rednet help page without changing files.',
      code: `assert(fs.getDrive("/rom") == "rom")
assert(fs.isReadOnly("rom"))
local file = shell.resolveProgram("ls")
assert(file == "rom/programs/list.lua")
print(file)
print(help.lookup("rednet"))`,
      result: 'Look for rom/programs/list.lua followed by rom/help/rednet.txt.',
    },
    {
      title: '1. Save a program as say.lua',
      setup: 'Send cd / and then ls. Check that say.lua is unused. Paste the code and choose Save with the filename say.lua. Start it with the next example.',
      code: `assert(arg[1] == "two words")
assert(arg[2] == nil)
print(arg[1])`,
      result: 'The saved program expects a single argument containing a space. You can also start it with Send using say "two words".',
    },
    {
      title: '2. Pass one argument two ways',
      setup: 'Keep say.lua saved. Replace the editor text with this example and choose Run. Leave the shell at the top of the drive.',
      code: `assert(shell.execute("say", "two words"))
assert(shell.run('say "two words"'))`,
      result: 'The Terminal prints “two words” twice. The first call supplies the argument directly. The second uses double quotes inside a command line.',
    },
  ],
  'glyph-modules': [
    {
      title: 'Fit a label and encode a message',
      setup: 'Run this on a Terminal. It uses two modules from ROM and leaves the drive unchanged.',
      code: `local str = require("cc.strings")
local b = require("cc.base64")
local label = str.ensure_width("Glyph", 7)
print("[" .. label .. "]")
local text = b.encode("terminal")
print(text)
assert(b.decode(text) == "terminal")`,
      result: 'The brackets show two spaces after Glyph. The next line reads dGVybWluYWw=.',
    },
    {
      title: '1. Save a helper as jobs/title.lua',
      setup: 'Send cd / and check ls. If jobs is missing, send mkdir jobs. Use ls jobs to check that title.lua and sign.lua are free. Save this helper as jobs/title.lua.',
      code: `return function(name)
  return "[" .. name .. "]"
end`,
      result: 'The helper returns a function for the next program to use.',
    },
    {
      title: '2. Save the caller as jobs/sign.lua',
      setup: 'Change the filename to jobs/sign.lua before saving this code. At the shell prompt, send jobs/sign to run the saved program from the top of the drive.',
      code: `local title = require("title")
assert(title == require("title"))
print(title("Mill"))`,
      result: 'The Terminal prints [Mill]. The program finds title.lua in its own jobs folder and reuses the function on the second call.',
    },
    {
      title: 'Check a saved setting',
      setup: 'Use a spare computer where test.mode is unused. Send set test.mode false first. Choose Run for this example.',
      code: `local name = "test.mode"
settings.define(name, {
  type = "boolean", default = true
})
local info = settings.getDetails(name)
assert(info.changed and info.value == false)
print(info.value, info.default)`,
      result: 'Look for false and true. Send set test.mode nil to remove the saved override.',
    },
    {
      title: 'Write two bytes and update the second',
      setup: 'Run this on a spare computer. The program creates data.bin and leaves it on the drive. The first check stops the program if that name is already taken.',
      code: `local path = "data.bin"
assert(not fs.exists(path))
local f = assert(fs.open(path, "w+b"))
f.write(255)
f.write(0)
f.seek("set", 0)
assert(f.read() == 255 and f.read() == 0)
f.close()
local g = assert(fs.open(path, "r+b"))
g.seek("set", 1)
g.write(7)
g.seek("set", 0)
print(g.read(), g.read())
g.close()
local a = assert(fs.attributes(path))
assert(a.size == 2 and a.modified >= a.created)
print(a.created, a.modified)`,
      result: 'Look for 255 and 7 followed by the creation and modification times in milliseconds. Both timestamps may match if the update was quick.',
    },
    {
      title: 'Load a separate copy of each ROM helper',
      setup: 'Run this on a Terminal. The example reads three built-in files and works without a Radio.',
      code: `local function fromRom(name)
  local env = setmetatable(
    {}, {__index = _G}
  )
  local path = "rom/apis/" ..
    name .. ".lua"
  local run = assert(
    loadfile(path, "t", env)
  )
  return run()
end
local v = fromRom("vector")
local fix = fromRom("gps")
local net = fromRom("rednet")
local gap = v.new(3, 0, 4)
print(gap:length())
print(fix.CHANNEL_GPS)
print(net.CHANNEL_REPEAT)`,
      result: 'Look for 5 blocks, GPS channel 65534 and repeater channel 65533 on separate lines. The computer’s usual helpers stay in place.',
    },
  ],
  'glyph-lua': [
    {
      title: 'Check the three standard streams',
      setup: 'Choose Run on a Terminal. This only checks the stream types and prints the results.',
      code: `print(io.type(io.stdin))
print(io.type(io.stdout))
print(io.type(io.stderr))`,
      result: 'The Terminal prints “file” three times, once each for standard input, output and error.',
    },
    {
      title: 'Print a warning and read a reply',
      setup: 'Use a Terminal or Gilded Terminal. Choose Run, type reader in the command field and choose Send.',
      code: `local old = term.getTextColour()
term.setTextColour(term.isColour() and colors.blue or colors.white)
io.stderr:write("E", 7)
io.stdout:write("ok")
term.setTextColour(old)
print()
write("Type reader > ")
local line = io.stdin:read()
print("Read " .. line)`,
      result: 'Look for E7ok on one line. On a Gilded Terminal E7 is red and ok is blue. On a regular Terminal all four characters are white. After you reply, expect Read reader.',
    },
    {
      title: 'Try a temporary shell shortcut',
      setup: 'This example lists the available programs, then checks that the shortcut workid is free before using it.',
      code: `print(table.concat(shell.programs(), " "))
assert(not shell.aliases().workid)
shell.setAlias("workid", "id")
print(shell.aliases().workid)
shell.clearAlias("workid")`,
      result: 'Look for “id” after the list. The last line removes the shortcut.',
    },
    {
      title: 'Inspect a Logic Core calculation',
      setup: 'Run this on a Terminal. It only inspects the function defined here. No crafting takes place.',
      code: `local perBatch = 2
local function cores(batches)
  return batches * perBatch
end
local info = debug.getinfo(
  cores, "S"
)
print(info.short_src,
  info.linedefined)
print(debug.getlocal(cores, 1))
local name, value =
  debug.getupvalue(cores, 1)
print(name, value)
print(cores(2))`,
      result: 'The first line identifies the source and definition line. Look for batches, then perBatch and 2. Two batches give 4.',
    },
  ],
  'glyph-time': [
    {
      title: 'Check UTC at the Unix epoch and on leap day',
      setup: 'Choose Run in the editor. The exclamation mark requests UTC. The *t format asks for a table of date fields.',
      code: `local start = os.date("!*t", 0)
assert(start.year == 1970 and start.month == 1)
assert(start.day == 1 and start.hour == 0)
assert(start.wday == 5)
print(os.date("!%F %T", 951782400))`,
      result: 'The expected date and time are 2000-02-29 00:00:00. The first checks use midnight on Thursday, 1 January 1970.',
    },
    {
      title: 'Convert seconds to a local date and back',
      setup: 'Run this on any computer. The local reading depends on the server’s time zone. Both formatted lines refer to the same instant.',
      code: `local seconds = 1700000000
local stamp = os.date("*t", seconds)
assert(os.time(stamp) == seconds)
print(os.date("!%F %T %z", seconds))
print(os.date("%F %T %z", seconds))
print(os.difftime(20, 12))`,
      result: 'The UTC line reads 2023-11-14 22:13:20 +0000. The next line shows the server’s local time and offset. The difference on the last line should be 8 seconds.',
    },
    {
      title: 'Wait for the right timer',
      setup: 'Run this in a spare tab. The timer yields even with a delay of zero.',
      code: `local timer = os.startTimer(0)
repeat
  local event, id = os.pullEvent("timer")
until event == "timer" and id == timer
print("Timer finished")`,
      result: 'An alarm with the same number cannot finish this wait. Look for Timer finished on a later tick.',
    },
    {
      title: 'Tell two visits at 01:30 apart',
      setup: 'Use os.zone to check the local offset. These two entries are an hour apart on 3 November 2024. Keep the isdst flag when converting each local time back to seconds.',
      code: `for _, seconds in ipairs({1730615400, 1730619000}) do
  local stamp = os.date("*t", seconds)
  local name, offset = os.zone(seconds)
  assert(os.time(stamp) == seconds)
  assert(offset == os.date("%z", seconds))
  print(os.date("%T", seconds), name, offset, stamp.isdst)
end`,
      result: 'On a server set to America/Chicago, look for 01:30:00 CDT -0500 true followed by 01:30:00 CST -0600 false. Other time zones may show two different hours.',
    },
    {
      title: 'Choose the right year for a weekly log',
      setup: 'The timestamp is midnight UTC on 1 January 2021. Compare the calendar year at the start with the ISO week year at the end.',
      code: `print(os.date("!%Y %U %W %V %G", 1609459200))
print(os.date("!%Z %z", 1609459200))`,
      result: 'Look for 2021 01 00 53 2020. File this entry under ISO week 53 of 2020. The second line shows the calendar and UTC offset as ISO +0000.',
    },
  ],
  'glyph-textutils': [
    {
      title: 'Pack two copies of the same order',
      setup: 'Run this on a Terminal with the expanded textutils functions. This example keeps the data in memory.',
      code: `local t = textutils
local row = assert(t.unserialize(
  "{name='Mill', 3, 6, [8]=true}"
))
assert(row.name == "Mill" and row[2] == 6 and row[8])
local data = t.serialise({row, row}, {
  compact = true,
  allow_repetitions = true
})
local orders = assert(t.unserialise(data))
assert(orders[1].name == "Mill" and orders[2][1] == 3)
print(data)`,
      result: 'The two orders print as one compact value. Both keep the name, numbered entries and key 8.',
    },
    {
      title: 'Check a tag and a Unicode character',
      setup: 'Run this in the Terminal editor. The tag uses an unquoted key and a byte suffix.',
      code: `local t = textutils
local tag = assert(t.unserializeJSON(
  "{size:5b,kind:quarry}", {nbt_style = true}
))
assert(tag.size == 5 and tag.kind == "quarry")
local letter = utf8.char(233)
local encoded = t.serializeJSON(letter, {
  unicode_strings = true
})
assert(t.unserializeJSON(encoded) == letter)
print(tag.kind, tag.size, encoded)`,
      result: 'Expect quarry, 5 and a quoted Unicode escape for é. The check compares the character after decoding.',
    },
    {
      title: 'List jobs and finish a function name',
      setup: 'Open a Terminal. If a page fills, press a key to continue.',
      code: `local t = textutils
t.tabulate({"Job", "Count"}, {"Copper", 3})
t.pagedTabulate({"Iron", 6}, {"Gold", 2})
local mill = {pulse = function() end}
local start = "mill.p"
local hints = t.complete(start, {mill = mill})
assert(hints[1] == "ulse(")
t.pagedPrint(start .. hints[1])`,
      result: 'The orders appear in columns. The last line reads mill.pulse( with room to supply the arguments.',
    },
    {
      title: 'Read a Rover route from text',
      setup: 'Run this on any Terminal to read two distances and a set of flags. No Rover moves.',
      code: `local data = [[
{steps:[I;3,6],
 flags:0b10_01,
 offset:-2sb,marker:240ub}
]]
local t = textutils
local route = assert(
  t.unserializeJSON(data, {
    nbt_style = true
  })
)
print(route.steps[1],
  route.steps[2], route.flags)
print(route.offset,
  route.marker,
  route.marker % 256)`,
      result: 'The first line shows 3, 6 and 9. The second shows −2, −16 and 240. The last two numbers read the same byte as signed and unsigned.',
    },
  ],
  'glyph-web': [
    {
      title: 'Check the default web setting',
      setup: 'Run this on a Terminal. Leave the example address as written. The check sends no web request.',
      code: `local ok, why = http.checkURL('https://example.invalid/')
print(ok, why)`,
      result: 'With web access off, the Terminal prints false and “Web access disabled”. If web access is enabled, the reason depends on the server’s rules and whether it can resolve the name.',
    },
    {
      title: 'Read the decision from an event',
      setup: 'Run this separately. It checks the same fictional address and waits for its own result.',
      code: `local address = "https://example.invalid/"
assert(http.checkURLAsync(address))
repeat
  local _, url, ok, why = os.pullEvent("http_check")
  if url == address then print(ok, why) end
until url == address`,
      result: 'The check queues successfully even when access is off. The event gives the same decision and reason as the first example.',
    },
    {
      title: 'Check the HTTP file in ROM',
      setup: 'Run this on the computer you plan to use. It checks the local file without executing it or contacting a website.',
      code: `local path = "rom/apis/http/http.lua"
assert(fs.exists(path), "HTTP file missing")
assert(loadfile(path))
print("HTTP file ready")`,
      result: '“HTTP file ready” means your computer includes a readable Lua file that compiles. The server can still have web access disabled.',
    },
  ],
  'glyph-json': [
    {
      title: 'Keep a missing slot and an empty job list',
      setup: 'Run this on a Terminal. The order contains four cores, an unassigned slot and an empty list of jobs.',
      code: `local order = {
  cores = 4,
  slot = textutils.json_null,
  jobs =
    textutils.empty_json_array
}
local saved =
  textutils.serializeJSON(order)
print(saved)
local data = assert(
  textutils.unserialiseJSON(
    saved, {parse_null = true}
  )
)
assert(data.slot == textutils.json_null)
assert(data.jobs == textutils.empty_json_array)
print(data.cores)`,
      result: 'Look for null beside “slot” and [] beside “jobs” in the JSON. The last line prints 4 after checking both values.',
    },
    {
      title: 'Save and reload two gate settings',
      setup: 'Use a Terminal with room for a small file. Choose Run. If gate.json already exists, the program stops before writing. Change the filename on the first line to try again.',
      code: `local path = "gate.json"
assert(not fs.exists(path),
  "Choose a new filename")
local gate = {
  label = "Caf" ..
    utf8.char(233),
  level = 4
}
local t = textutils
local data = t.serializeJSON(
  {gate, gate}, {
    unicode_strings = true,
    allow_repetitions = true
  }
)
fs.writeFile(path, data)
local file = assert(
  fs.open(path, "r")
)
local saved = file.readAll()
file.close()
local gates = assert(
  t.unserializeJSON(saved)
)
assert(gates[1].label ==
  gate.label)
gates[2].level = 12
print(gates[1].label,
  gates[1].level,
  gates[2].level)`,
      result: 'Look for Café, 4 and 12. Changing the second gate in memory leaves the first alone. Send cat /gate.json to inspect the saved file. Both levels on the drive are still 4.',
    },
    {
      title: 'Encode a short label',
      setup: 'Run this to see how a space and an @ sign are encoded in a string.',
      code: `local s = "a@ b"
print(textutils.urlEncode(s))`,
      result: 'The console prints a%40+b. The text stays on the computer.',
    },
    {
      title: '1. Save a helper as programs/pulse.lua',
      setup: 'Use a spare Terminal. Send ls / and check the programs folder. If it’s missing, send cd / and then mkdir programs. Check that programs/pulse.lua is free. Put this line in the editor and choose Save with that filename.',
      code: `function readLevel()
  return 12
end`,
      result: 'The file contains one function. Leave it saved and use a different filename for the next example.',
    },
    {
      title: '2. Load, call and unload the helper',
      setup: 'On the same Terminal, put these lines in the editor and choose Run. The first check makes sure the name pulse is free.',
      code: `local path = "programs/pulse.lua"
assert(pulse == nil)
assert(os.loadAPI(path))
print(pulse.readLevel())
os.unloadAPI("pulse")
assert(pulse == nil)`,
      result: 'The console prints 12. You can run the example again to load the same file after unloading it.',
    },
  ],
}
