// Adapted from the local workshop, handbook and server exercises.
const readWall = `local m = assert(peripheral.find("monitor"))
local w, h = m.getSize()
assert(w == 18 and h == 5, "Use two normal tiles at scale 1")
local r, g, b = m.getPaletteColour(colors.orange)
assert(r == 0.1234567890123456 and g == 0.50001 and b == 0.1212)
assert(colors.packRGB(m.getPaletteColor(colors.blue)) == 0xaaccee)
assert(m.getTextColour() == colors.orange)
assert(m.getBackgroundColor() == colors.green)
assert(m.getCursorBlink())
local x, y = m.getCursorPos()`

export const glyphPractice = {
  'glyph-rednet': [
    {
      title: '1. Host mail at the quarry',
      setup: 'Use a fresh Terminal with one ordinary Radio on top. Start here and wait for Mail ready.',
      code: `rednet.open("top")
rednet.host("mail", "quarry")
local mine = rednet.lookup("mail", "localhost")
assert(mine == os.getComputerID())
print("Mail ready " .. mine)
local sender, note = rednet.receive("mail", 60)
if sender then
  print(note)
  rednet.send(sender, "delivered", "receipt")
else
  print("Timed out")
end
rednet.unhost("mail")
rednet.close("top")
assert(rednet.lookup("mail", "localhost") == nil)`,
      result: 'Look for north gate. The receiver releases its name after replying or timing out. Run it again before each new delivery.',
    },
    {
      title: '2. Find the host and send a note',
      setup: 'Use the second Terminal with one Radio on top. Keep it within direct range of the receiver.',
      code: `rednet.open("top")
local hosts = {rednet.lookup("mail")}
print("Hosts " .. #hosts)
local direct = rednet.lookup("mail", "quarry", 0)
local station = rednet.lookup("mail", "quarry")
if station and station == direct then
  rednet.send(station, "north gate", "mail")
  local sender, reply = rednet.receive("receipt", 4)
  if sender == station and reply == "delivered" then
    print("Receipt from " .. sender)
  else
    print("No receipt")
  end
else
  print("Check direct range")
end
rednet.close("top")`,
      result: 'With one host, expect Hosts 1 and a receipt from the receiver’s ID. If the lookup fails, check both Radios and start the host again.',
    },
  ],
  'glyph-panels': [
    {
      title: '1. Write across the join',
      setup: 'Use the left Terminal with a spare pair of Gilded Displays on its right. This resets the scale and erases the wall.',
      code: `local m = assert(peripheral.wrap("right"))
m.setTextScale(1)
local w, h = m.getSize()
assert(w == 18 and h == 5, "Use two normal tiles at scale 1")
m.setPaletteColor(colors.blue, 0xaaccee)
m.setPaletteColor(colors.orange, 0.1234567890123456, 0.50001, 0.1212)
m.setTextColor(colors.orange)
m.setBackgroundColor(colors.green)
m.clear()
m.setCursorPos(9, 3)
m.setCursorBlink(true)
m.write("ABC")
assert(m.getCursorPos() == 12)
print("ready wall")`,
      result: 'Look for “ready wall” on the Terminal and ABC across the join on row 3.',
    },
    {
      title: '2. Move just the cursor',
      setup: 'Switch to the right Terminal. It should have only one monitor. This checks the colour values independently of how the letters look.',
      code: `${readWall}
assert(x == 12 and y == 3)
m.setCursorPos(16, 4)
assert(m.getCursorPos() == 16)
print("second pen")`,
      result: 'After “second pen”, the cursor is three cells from the right edge, counting its own cell. Turn both computers off before the world save.',
    },
    {
      title: '3. Finish the line after loading',
      setup: 'Return to the left Terminal. Run this once without clearing the wall or rerunning either earlier program.',
      code: `${readWall}
assert(x == 16 and y == 4)
m.write("END")
m.setPaletteColour(colors.orange, 0x2255aa)
assert(colors.packRGB(m.getPaletteColor(colors.orange)) == 0x2255aa)
print("pen restored")`,
      result: '“pen restored” confirms the saved state and the new packed colour. Look for END at the right edge of row 4.',
    },
  ],
  'glyph-windows': [
    {
      title: 'Read back four rows',
      setup: 'Run on any Terminal. The fifth row gives print room to start a new line without scrolling the first row away.',
      code: `local w = window.create(term.current(), 1, 1, 8, 5, false)
local previous = term.redirect(w)
local ok, why = pcall(function()
  write("red birch")
  term.setCursorPos(1, 3)
  term.write("red birch")
  term.setCursorPos(1, 4)
  print("a", "b")
end)
term.redirect(previous)
assert(ok, why)
for row = 1, 3 do
  local text = w.getLine(row)
  print("[" .. text .. "]")
end
local last = w.getLine(4)
print("Middle byte " .. last:byte(2))`,
      result: 'Look for “red” and “birch” on separate rows, then “[red birc]” on one row. “Middle byte 9” identifies the tab between a and b.',
    },
    {
      title: 'Switch two palettes off screen',
      setup: 'Use a Gilded Terminal. Two overlapping windows draw into a hidden parent so the colours on your console stay unchanged.',
      code: `local parent = window.create(term.current(), 1, 1, 16, 6, false)
local a = window.create(parent, 2, 2, 8, 3, false)
local b = window.create(parent, 2, 2, 8, 3, false)
local red = colors.red
a.setPaletteColor(red, 0.17, 0.55, 0.81)
a.setVisible(true)
b.setPaletteColour(red, 0x010203)
assert(parent.getPaletteColor(red) == 0.17)
a.setVisible(false)
b.setVisible(true)
assert(colors.packRGB(parent.getPaletteColor(red)) == 0x010203)
b.setVisible(false)
a.setVisible(true)
parent.setPaletteColor(red, 0x010203)
a.redraw()
local r, g, blue = parent.getPaletteColor(red)
assert(r == 0.17 and g == 0.55 and blue == 0.81)
print("Palette restored")`,
      result: '“Palette restored” means editing the hidden window left the first one alone, showing the second applied its colours and redrawing the first brought back all three components.',
    },
  ],
  'glyph-wireless': [
    {
      title: '1. Listen on the left',
      setup: 'Run on the receiver. The longer wait gives you time to walk to the other computer.',
      code: `rednet.open("left")
local id, message = rednet.receive("workshop", 60)
if id then
  print(id, message)
else
  print("Timed out")
end`,
      result: 'Expect a number and “Radio online”. On timeout, start this program again before broadcasting.',
    },
    {
      title: '2. Broadcast from the other Terminal',
      setup: 'Run on the sender while the receiver is listening.',
      code: `rednet.open("left")
rednet.broadcast("Radio online", "workshop")`,
      result: 'Read the other screen. This broadcast sends to all listeners on the protocol.',
    },
    {
      title: '3. Put the received message on a Gilded Display',
      setup: 'Use a spare Gilded Display on the right. This changes the grid and clears its contents. Start here, then repeat step 2.',
      code: `local p = assert(peripheral.wrap("right"))
p.setFineGrid(true)
p.setTextScale(1)
rednet.open("left")
local id, message = rednet.receive("workshop", 60)
assert(id, "Timed out")
print(id, message)
p.clear()
p.setCursorPos(4, 6)
p.write(tostring(message))
print(os.pullEvent("monitor_touch"))`,
      result: 'Touch the R. Expect monitor_touch, right, 4, 6. This version gives you a minute to send. The shorter client test waited five seconds.',
    },
  ],
  'glyph-colours': [
    {
      title: 'Turn a blue Disk gray',
      setup: 'Use an empty Rover. Put a writable blue Disk in slot 4 and Storm Petals in slot 5. This spends one petal.',
      code: `assert(turtle.craft(0))
assert(turtle.craft(1))
local disk = turtle.getItemDetail(4, true).disk
print(disk.colour)`,
      result: 'The Disk stays in slot 4 with a gray finish. Mount it again to read the original files.',
    },
    {
      title: 'Make two matching Disks in Rover Cargo',
      setup: 'Empty Cargo first. Put two Glyph Paper in slot 2, two Copper Bars in 7, two Red Petals in 9 and two Blue Crystals in 13. This spends all four stacks.',
      code: `assert(turtle.craft(0) and turtle.getItemCount(7)==2)
assert(turtle.craft(2))
for i=1,2 do
  local item=turtle.getItemDetail(i,true)
  assert(item.disk.rgb==0xf5acea and item.disk.colour==colors.magenta and item.count==1)
end
print("two mixed")`,
      result: 'Look for “two mixed”. The two Disks land in slots 1 and 2. Their saved colour is #f5acea. Both use the magenta model.',
    },
    {
      title: 'Rinse the second Disk back to blue',
      setup: 'After making the pair, remove the Disk from slot 1. Keep the other in slot 2. Put one Kinetic Soaked Sponge in slot 16. Leave all other slots empty.',
      code: `assert(turtle.craft(1))
local washed=turtle.getItemDetail(2,true)
assert(washed.name=="Glyph_Disk" and washed.disk.rgb==0x6888ed)
assert(not turtle.craft(1) and turtle.getItemCount(16)==1)
print("blue again")`,
      result: 'Look for “blue again”. The first wash restored the original blue. Washing the blue Disk again did nothing. You can reuse the sponge.',
    },
  ],
  'glyph-sign': [
    {
      title: 'Mark the east gate',
      setup: 'Face an empty spot with a Copper Sign in the selected slot. The backslash and n start another line.',
      code: `local ok, why = turtle.place("East gate\\nClosed")
if not ok then print(why) end`,
      result: 'Look for “East gate” over “Closed”. You can edit the placed sign by hand.',
    },
  ],
  'glyph-stand': [
    {
      title: 'Count slots under the stand',
      setup: 'Place the Script Stand directly on a small Crude Chest. Insert the Pocket and choose Open Pocket, then Run.',
      code: `local chest = assert(peripheral.wrap("bottom"))
print(chest.size())`,
      result: 'A small Crude Chest has 18 slots. This counts capacity even if the chest is empty.',
    },
    {
      title: 'Count starts on a Gilded Pocket',
      setup: 'Use a spare Gilded Pocket with its built-in Radio, the chest below and no device on the right. Check that startup.lua and visits are unused. Save this as startup.lua on the stand, then choose Reboot.',
      code: `local bottom=assert(peripheral.wrap("bottom"))
assert(bottom.size()>0 and peripheral.wrap("back").isWireless())
assert(not peripheral.isPresent("right"))
local f=fs.open("visits","r")
local n=1
if f then n=tonumber(f.readAll())+1 f.close() end
fs.writeFile("visits",tostring(n))
print("stand ready",n,os.getComputerID())
os.pullEvent("pause")`,
      result: 'Look for “stand ready”, the count and the computer ID. The server recorded 1, then 2 on remount and 3 after restarting, with the same ID. The program waits after printing. Choose Stop and rename startup.lua to an unused filename before moving this test Pocket to a different setup.',
    },
  ],
  'glyph-frame': [
    {
      title: 'Join two Prints in slot 6',
      setup: 'Use the two Prints and two Fibre above. The preview spends nothing. The next call uses one Fibre.',
      code: `assert(turtle.craft(0, "Glyph_Folio"))
assert(turtle.craft(1, "Glyph_Folio"))
local p = turtle.getItemDetail(6, true).printout
print(p.pages, p.bound)`,
      result: 'Expect 2 and false. Check both pages before sealing them.',
    },
    {
      title: 'Bind and display the Journal',
      setup: 'Add the Light Leather in slot 11. This seals the Folio and uses the remaining Fibre and one Leather.',
      code: `assert(turtle.craft(1, "Glyph_Journal"))
local p = turtle.getItemDetail(6, true).printout
print(p.pages, p.bound)
assert(turtle.select(6))
assert(turtle.drop(1))`,
      result: 'Expect 2 and true. Turn the page in the frame. With space in Cargo, turtle.suck(1) takes it back.',
    },
  ],
  'glyph-refit': [
    {
      title: 'Check and commit one refit',
      setup: 'Load the parts for just one change. This runs the refit if the check succeeds.',
      code: `local ok, reason = turtle.craft(0, "refit")
if ok then
  print(turtle.craft(1, "refit"))
else
  print(reason)
end`,
      result: 'Check the original slot in Cargo. If the check failed, the materials are still there.',
    },
  ],
  'glyph-finishes': [
    {
      title: 'Read trim on a packed or placed Rover',
      setup: 'Put a packed Rover in slot 1, face a second Rover or do both. This only checks their details.',
      code: `local item = turtle.getItemDetail(1, true)
if item and item.rover then print(item.rover.bands) end
local ok, block = turtle.inspect()
if ok and block.rover then
  print(block.rover.finish, block.rover.colour)
  print(block.rover.bands)
end`,
      result: 'With two unpainted Rovers, expect nil for the packed Rover’s bands, Natural and nil for the placed Rover’s finish and colour, then nil for its bands. Try the six-pigment example to see Rainbow instead.',
    },
    {
      title: 'Read the exact colour in slot 5',
      setup: 'Put a packed Pocket, Rover or writable Disk in slot 5. Run this from the carrying Rover. The program only reads the item.',
      code: `local item = assert(turtle.getItemDetail(5, true), "Empty slot")
local detail = item.pocket or item.rover or item.disk
assert(detail, "Choose a Pocket, Rover or writable Disk")
if detail.rgb then
  print(string.format("#%06x", detail.rgb), detail.finish)
else
  print("Unpainted")
end`,
      result: 'One red slot and one blue slot give #f5acea and Magenta. A bare Pocket or Rover prints “Unpainted”.',
    },
  ],
  'glyph-case': [
    {
      title: 'Load, list and empty the left case',
      setup: 'Fit the case from slot 1 before running. Keep the dirt in slot 2.',
      code: `local bag = assert(peripheral.wrap("left"))
assert(turtle.select(2))
print(bag.pullItems())
for slot, item in pairs(bag.list()) do
  print(slot, item.name, item.count)
end
print(bag.pushItems(1))`,
      result: 'Look for 32 moved in, then slot 1 with Soil_Dirt and a count of 32. The final 32 means all the dirt returned to Cargo slot 2. The Field Case is empty again.',
    },
    {
      title: 'Load a parked kart and retrieve the case',
      setup: 'Use a loose case in slot 1, 32 dirt in slot 2 and an empty slot 3. Face a parked Rail Kart.',
      code: `assert(turtle.select(1))
assert(turtle.place())
assert(turtle.select(2))
assert(turtle.drop(32))
assert(turtle.suck(8))
assert(turtle.select(3))
assert(turtle.place())`,
      result: 'Eight dirt return to Cargo. The case comes back with the other 24 inside.',
    },
  ],
  'glyph-paths': [
    {
      title: 'Change a file at the 519-character path',
      setup: 'Use a spare Terminal with no library folder. Choose Copy path and paste it into Path. Type exactly return 21 in the editor without a line break, then Save. Leave Path alone. Replace the editor text with the Lua below and choose Run. Do not save the example over the file.',
      editorPath: 'library/' + 'n'.repeat(255) + '/' + 'f'.repeat(251) + '.lua',
      code: `local root = "library/" .. ("n"):rep(255)
local path = root .. "/" .. ("f"):rep(251) .. ".lua"
local f = assert(fs.open(path, "r+"))
if f.readAll() == "return 21" then
  f.seek("set", 7)
  f.write("42")
  print("Changed", #path)
else
  print("File unchanged")
end
f.close()`,
      result: 'After “Changed 519”, choose Load at the same path. The editor should show return 42. If the starting text differs, the example leaves it alone.',
    },
    {
      title: 'Append without moving the cursor',
      setup: 'Use a free filename. This creates workshop-log.txt and checks that seeking alone leaves its size unchanged.',
      code: `local path = "workshop-log.txt"
assert(not fs.exists(path), "Choose a new name")
local f = assert(fs.open(path, "w+"))
f.write("abc")
f.seek("set", 100)
f.close()
print("Size", fs.getSize(path))
local tail = assert(io.open(path, "a"))
local pos, why = tail:seek()
print(pos, why)
tail:write("z")
tail:close()`,
      result: 'Expect Size 3, then nil and “file is not seekable”. Send cat workshop-log.txt to see abcz.',
    },
    {
      title: 'Keep or drop a line ending',
      setup: 'This creates a small file called line-test.bin. The first line ends with two bytes, carriage return and line feed.',
      code: `local path = "line-test.bin"
assert(not fs.exists(path), "Choose a new name")
fs.writeFile(path, "hello\\r\\nworld")
local f = assert(fs.open(path, "rb"))
print(#f.readLine())
f.seek("set", 0)
print(#f.readLine(true))
print(f.read(0) == "")
print(f.read(11000))
print(f.read(0) == nil)
f.close()`,
      result: 'Expect 5, 7, true, world and true. Only five bytes remained when the program asked for 11,000. The last true means the file has no bytes left.',
    },
    {
      title: 'Write three bytes and restore output',
      setup: 'Use a spare computer with note.bin free. This example stops if the name is taken. Pick a new name in every line to run it again.',
      code: `assert(not fs.exists("note.bin"), "Choose a new name")
local old = io.output()
io.output("note.bin")
local ok, why = pcall(function()
  io.write(65, "z", 255)
end)
local closed, reason = pcall(io.close)
io.output(old)
assert(ok, why)
assert(closed, reason)
local f = assert(io.open("note.bin", "rb"))
local data = f:read(3)
f:close()
print(data:byte(1, 3))`,
      result: 'Expect 65, 122 and 255. The file holds A, z and a final byte with value 255. The two protected calls let the program restore the previous output even if writing or closing fails.',
    },
    {
      title: 'Save digits and read an exponent',
      setup: 'Use a free filename. This example creates notes.txt and then reads it back as text.',
      code: `assert(not fs.exists("notes.txt"), "Choose a new name")
local f = assert(io.open("notes.txt", "w"))
f:write(65)
f:write("e2 ", -3, " end")
f:close()
f = assert(io.open("notes.txt", "r"))
local value = f:read("n")
local signed = f:read("n")
local rest = f:read("l")
f:close()
print(value, signed)
print("Left" .. rest)`,
      result: 'Expect 6500 and −3, then Left end. Send cat notes.txt to see the original text, 65e2 -3 end.',
    },
  ],
  'glyph-inspect': [
    {
      title: 'Read labels after a gap',
      setup: 'Put a Logic Core in slot 2 of the chest on the left. Leave slot 1 empty. Use a small test chest so the lines fit on screen.',
      code: `local chest = assert(peripheral.wrap("left"))
for slot, stack in pairs(chest.list()) do
  local item = chest.getItemDetail(slot)
  if item then
    print(slot, item.displayName or stack.name)
    for _, group in ipairs(item.itemGroups or {}) do
      print(group)
    end
    for _, line in ipairs(item.lore or {}) do
      print(line)
    end
  end
end`,
      result: 'Expect slot 2 and Infinite.Materials. The name and description depend on the server language and any custom text on the item.',
    },
    {
      title: 'Compare two Cargo slots',
      setup: 'Use two stacks of the same material in the Rover itself. Try different amounts first, then swap one for a different item.',
      code: `local a = turtle.getItemDetail(1, true)
local b = turtle.getItemDetail(2, true)
if not a or not b then
  print("Fill slots 1 and 2")
elseif a.name == b.name and a.nbt == b.nbt then
  print("Same variant")
else
  print("Different items or variants")
end`,
      result: 'Two matching stacks can print “Same variant” even when the counts differ. An empty slot asks you to fill both slots.',
    },
    {
      title: 'Check Health Potion and Antidote effects',
      setup: 'Put the potions in Rover slots 6 and 7. A stack without effect data is skipped.',
      code: `for slot = 6, 7 do
  local item = turtle.getItemDetail(slot, true)
  for _, effect in ipairs(item and item.potionEffects or {}) do
    print(effect.name, effect.duration, "s")
  end
end`,
      result: 'The Health Potion gave Potion_Health_Instant for 0.1 seconds and Potion_Health_Regen for 5.05 seconds. Antidote gave 120 seconds.',
    },
    {
      title: 'Find every Disk in Cargo',
      setup: 'Start with empty Cargo on a Quarry Rover. Put a blue Disk in slot 7, a red Disk in 8 and a Disk Dock in 16. Run once, then add an Archive Disk in slot 6 and run again. The program counts slots containing Disks.',
      code: `local found = 0
for slot = 1, 16 do
  local item = turtle.getItemDetail(slot, true)
  if item and item.tags["Glyph=Disk"] then
    print(slot .. " " .. item.name)
    found = found + 1
  end
end
print("Disk slots " .. found)`,
      result: 'On the local Hytale server, the first run printed 7 Glyph_Disk, 8 Glyph_Red_Disk and Disk slots 2. With the Archive Disk, the scan printed 6 Glyph_Archive_Disk first, then the same two colours and Disk slots 3. Both runs skipped the Dock and left Cargo unchanged.',
    },
  ],
  'glyph-liquids': [
    {
      title: 'Check and burn one lava canister',
      setup: 'Select one lava canister. Allow room in the tank for 1,000 units. This consumes the lava if the test succeeds.',
      code: `local fuel = turtle.getFuelLevel()
if fuel == "unlimited" then
  print(fuel)
elseif turtle.refuel(0) then
  assert(turtle.refuel(1))
  print(turtle.getFuelLevel() - fuel)
end`,
      result: 'With sufficient tank space, look for 1000 and the empty canister. Unlimited mode leaves the item in place.',
    },
    {
      title: 'Read the water around a Copper Sign',
      setup: 'Face a Water source, run this once, then try a Copper Sign standing in Water. The program only reads the cell ahead.',
      code: `local ok, block = turtle.inspect()
if ok and block.fluid then
  print(block.name)
  print(block.fluid.name, block.fluid.source)
  if block.state.waterlogged then
    print("Waterlogged")
  elseif block.state.level ~= nil then
    print("Level", block.state.level)
  end
elseif ok then
  print(block.name)
else
  print(block)
end`,
      result: 'The local Hytale server printed “Water true” and “Level 0” for the pure source. The sign produced “Glyph_Copper_Sign”, “Water true” and “Waterlogged”. Dry blocks show just their name.',
    },
  ],
  'glyph-farm': [
    {
      title: 'Collect wool or milk',
      setup: 'Start above a ready tamed adult with Basic Shears or one empty Bucket selected. Leave room for wool.',
      code: `local ok, why = turtle.placeDown()
if ok then
  print(turtle.getItemDetail().name)
else
  print(why)
end`,
      result: 'Expect the shears or a Milk Bucket in the selected slot. Look for wool in a free slot after shearing.',
    },
    {
      title: 'Finish a Compost Bin with six layers',
      setup: 'Face a Compost Bin that already has one layer of Packed Wheat. Put six more Packed Wheat in slot 1 and leave slot 2 empty.',
      code: `assert(turtle.select(1))
for n = 1, 6 do assert(turtle.place()) end
assert(turtle.select(2))
sleep(1.3)
assert(turtle.place())
print(turtle.getItemDetail().name)`,
      result: 'The Rover spends the six Packed Wheat in slot 1 and collects Tool_Fertilizer in slot 2. Check that the bin had one layer before you started.',
    },
  ],
  'glyph-operators': [
    {
      title: 'Receive a bell request',
      setup: 'Use a spare Runic Terminal. This sets its label to East Gate. Start it before sending the queue message in chat.',
      code: `os.setComputerLabel("East Gate")
local _, kind, where, count =
  os.pullEvent("computer_command")
print(kind, where, count)`,
      result: 'Expect bell, stair 2 and 3. The last value is the string “3”. This program only displays the message.',
    },
  ],
}
