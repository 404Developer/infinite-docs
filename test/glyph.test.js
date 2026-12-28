import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import groups from '../data/glyph.json' with { type: 'json' }
import topics from '../data/glyph-help.json' with { type: 'json' }
import { byGuide, byItem, mods, search } from '../src/catalog.js'
import { dawnRoute } from '../src/glyph.js'
import { glyphBills } from '../src/glyph-bench.js'
import { craftSlots, dockPickup } from '../src/glyph-cargo.js'
import { bundleStep } from '../src/glyph-bundles.js'
import { wallMetrics, updateGlyphWall } from '../src/glyph-display.js'
import { excavationStep } from '../src/glyph-excavate.js'
import { finishPreview, mixPigments } from '../src/glyph-finishes.js'
import { gpsPlan } from '../src/glyph-gps.js'
import { matchingTopics } from '../src/glyph-handbook.js'
import { paintStep } from '../src/glyph-paint.js'
import { pressStep } from '../src/glyph-press.js'
import { glyphPrograms } from '../src/glyph-programs.js'
import { radioDistance, radioLink, radioRange, updateGlyphRadio } from '../src/glyph-radio.js'
import { bindingPlan, standReading } from '../src/glyph-reader.js'
import { placeWheat } from '../src/glyph-wheat.js'
import { esc } from '../src/ui.js'
import { about, article, chapter, directory, home, results } from '../src/pages.js'

test('Glyph is included in pack 0.0.10 and navigable from all three directories', () => {
  const { glyph } = mods
  assert.equal(glyph.version, 'v0.9.0')
  assert.equal(glyph.start, 'glyph')
  assert.match(home(), /href="#mod\/glyph"/)
  assert.match(about(), /0\.0\.10.*Rootstock.*#mod\/glyph.*0\.9\.0/s)
  const overview = chapter('glyph')
  assert.match(overview, /Pack 0\.0\.10 includes Infinite Glyph 0\.9\.0 for Hytale 0\.8\.x/)
  for (const [type, count] of [['items', 50], ['recipes', 42], ['guides', 69]]) {
    assert.equal(glyph[type].length, count)
    const page = directory(type, new URLSearchParams({ mod: 'glyph' }))
    assert.ok(page.includes('value="glyph" selected'))
    assert.ok(page.includes(count + ' results'), type)
    if (type !== 'guides') assert.ok(overview.includes('#' + type + '?mod=glyph'))
    else for (const guide of glyph.guides) {
      assert.ok(overview.includes('#guide/' + guide.id), guide.id)
      assert.ok(page.includes('#guide/' + guide.id), guide.id)
    }
  }
  assert.match(results('items', new URLSearchParams({ set: 'glyph' })), /50 results/)
  assert.equal(mods.lattice, undefined)
})

test('all Glyph articles link to the released catalog and use normal game controls', () => {
  for (const guide of mods.glyph.guides) {
    const page = article(guide)
    assert.ok(guide.items.length, guide.id)
    for (const item of guide.items) assert.ok(item.guides.includes(guide))
    assert.doesNotMatch(page, /Unreleased|playtest|private (?:build|review)|server checks are pending|under test|\/zones?\b|\/demo\b|\/hub\b|[A-Z]:[\\/]git[\\/]|#guide\/lattice-|#mod\/lattice/i, guide.id)
    assert.doesNotMatch(page, /\b\d+ (?:gameplay |server )?checks\b/i, guide.id)
  }
  assert.equal(byItem.get('Glyph_Archive_Disk').guides[0].id, 'glyph-archive')
  assert.ok(byGuide.get('glyph-panels').items.every(item => /Display|Terminal/.test(item.id)))
})

test('catalog recipes match the Tinkering calculator including every quantity and ingredient link', () => {
  const bills = Object.values(groups).flat()
  for (const { id, name, inputs, count } of bills) {
    const item = byItem.get(id)
    assert.equal(item.name, name)
    const recipes = item.makes.filter(recipe => recipe.mod === 'glyph')
    assert.equal(recipes.length, 1)
    const [recipe] = recipes
    assert.equal(recipe.station, 'Workbench')
    assert.deepEqual(recipe.labels, ['Tinkering'])
    assert.deepEqual(recipe.input, inputs)
    assert.deepEqual(recipe.output, [[id, count]])
    for (const [part] of inputs) assert.ok(byItem.get(part).uses.includes(recipe))
  }
  for (const output of ['Glyph_Ink', 'Glyph_Paper'])
    assert.deepEqual(new Set(byItem.get(output).makes.map(r => r.mod)), new Set(['rootstock', 'glyph']))
  assert.ok(byItem.get('Glyph_Paper').uses.some(r => r.output[0][0] === 'Rootstock_Blank_Book'))
  assert.equal(mods.rootstock.recipes.filter(r => r.bill?.requires === 'Glyph').length, 5)
})

test('search separates names, exact item IDs and machine guides', () => {
  for (const term of ['glyph', 'Infinite Glyph', 'programmable computers', 'glyph automation', 'Lua', 'tracked rover']) {
    assert.equal(search(term)[0].href, '#guide/glyph', term)
    assert.ok(search(term)[0].sub.includes(mods.glyph.version))
  }
  for (const term of ['Glyph Press', 'Logic Core', 'Pocket Terminal', 'Quarry Rover', 'Data Cable', 'Rift Radio'])
    assert.ok(search(term).some(hit => hit.href === '#guide/glyph-recipes'), term)
  for (const [term, path] of [['press', '#guide/press'], ['paper', '#item/Kinetic_Paper'], ['paper', '#item/Glyph_Paper']])
    assert.ok(search(term).some(hit => hit.href === path))
})

const guideText = key => article(byGuide.get('glyph-' + key)).replace(/<[^>]+>/g, '')

test('a carried Pocket has a separate drive and a brief grace period outside inventory', () => {
  assert.match(guideText('console'), /Each Pocket has its own computer number, drive and programs/)
  assert.match(guideText('pocket'), /five seconds \(100 logical ticks\).*same Pocket.*same player.*same world.*After the timeout it stops.*saved files remain/s)
})

test('Workbench and Cargo offer two ways to refit a computer', () => {
  assert.match(guideText('recipes'), /\/glyph refit.*Refit at Workbench.*three hotbar rows/)
  assert.match(guideText('refit'), /within five blocks.*ordinary Workbench.*hotbar.*1–3, 4–6 and 7–9.*\/glyph refit/)
  assert.match(guideText('refit'), /craft 0 refit.*craft 1 refit.*original slot/)
})

test('world access, boot approval and read-only programs have separate controls', () => {
  assert.match(guideText('operators'), /glyph\.properties.*restart/s)
  assert.match(guideText('operators'), /Invalid web restrictions block web requests.*malformed command list disables native commands/s)
  assert.match(guideText('runic'), /Approval survives os\.reboot\(\).*section unload.*server restart.*current permissions.*item carried no approval/s)
  assert.match(guideText('operators'), /Reboot to take control.*immediately stops.*startup settings.*remote reboot preserves.*existing approval.*approving operator’s current permissions/s)
  assert.match(guideText('runic'), /no Radio.*own world/)
})

test('a full Rover can spill recovered contents and a successful equipment swap can return a loose part', () => {
  assert.match(guideText('move'), /77 Stone.*three Iron Bars.*furnace input, fuel and output.*Item Vault.*Press.*74/s)
  assert.match(guideText('equipment'), /drops the returned part.*ground/s)
})

test('network discovery and Lua tasks have searchable help', () => {
  for (const [query, id] of [['turtle_response', 'rovers'], ['turtle.native', 'rovers'], ['rednet.open', 'radio']])
    assert.ok(search(query).some(hit => hit.href === '#guide/glyph-' + id), query)
  assert.equal(topics.length, 114)
  assert.equal(new Set(topics).size, topics.length)
})

test('Glyph Tinkering recipes never consume a machine and exclude paper outputs and operator blocks', () => {
  const recipes = Object.values(groups).flat()
  const page = article(byGuide.get('glyph-recipes'))
  assert.match(page, /Workbench → Tinkering/)
  assert.match(page, /programs and its serial number/)
  assert.equal(new Set(recipes.map(r => r.id)).size, 42)
  assert.equal(recipes.length, 42)
  const yields = { Glyph_Logic_Core: 2, Glyph_Data_Cable: 6, Glyph_Paper: 4, Glyph_Ink: 4 }
  const outsideBench = ['Glyph_Archive_Disk', 'Glyph_Lenskeeper_Head', 'Glyph_Archivist_Head', 'Glyph_Print', 'Glyph_Folio', 'Glyph_Journal', 'Glyph_Runic_Terminal', 'Glyph_Rune_Relay']
  for (const { id, name, inputs, count } of recipes) {
    assert.ok(!outsideBench.includes(id))
    assert.equal(count, yields[id] ?? 1, id)
    assert.ok(page.includes(count + '× ' + name), id)
    assert.ok(inputs.length)
    for (const [part, qty] of inputs) {
      assert.ok(part === 'Glyph_Logic_Core' || (part === 'Glyph_Print_Frame' && id === 'Glyph_Script_Stand') ||
        /^(?:Ingredient_|Plant_Petals_)/.test(part) &&
        (byItem.has(part) || ['Plant_Petals_Azure', 'Plant_Petals_Storm'].includes(part)), part)
      assert.ok(Number.isInteger(qty) && qty > 0, part)
    }
  }
  const items = [...recipes.map(r => r.id), ...outsideBench]
  assert.equal(new Set(items).size, 50)
  for (const id of items) {
    assert.equal(byItem.get(id).mod, 'glyph')
    assert.equal(search(id)[0].href, '#item/' + id, id)
    assert.ok(byItem.get(id).guides.length > 0, id)
    assert.ok(page.includes('./glyph/' + id + '.png'))
    assert.equal(readFileSync('data/glyph/' + id + '.png').readUInt32BE(0), 0x89504e47)
  }
  assert.match(glyphBills('print', 1), /5 recipes.*1× Press.*4× Paper.*4× Ink.*1× Print Frame.*1× Script Stand.*Made in the Press.*No Workbench recipe/s)
  for (const term of ['Folio', 'Glyph_Journal', 'add pages']) {
    const html = glyphBills(term, 10)
    assert.match(html, /No Workbench recipe.*#guide\/glyph-reader/s)
    assert.doesNotMatch(html, /<li>|spare|batches/)
  }
  assert.match(glyphBills('Folio', 1), /Add pages.*1 Fibre/s)
  assert.match(glyphBills('Journal', 1), /Bind journal.*1 Fibre and 1 Leather/s)
  assert.match(glyphBills('leather', 1), /1× Field Case.*3× .*Light Leather.*Journal.*1 Leather/s)
  const operators = glyphBills('operator', 10)
  assert.match(operators, /Operator-only blocks.*Runic Terminal.*Rune Relay.*No Workbench recipe/s)
  assert.match(operators, /Colour screen.*#guide\/glyph-tabs.*Rune Relay.*approved instruction.*#guide\/glyph-workshop.*front dial spin/s)
  assert.doesNotMatch(operators, /<li>|spare|batches|Glyph_Print/)
  assert.doesNotMatch(glyphBills('Runic Terminal', 1), /Rune Relay|<li>/)
  assert.doesNotMatch(glyphBills('Rune Relay', 1), /Runic Terminal|<li>/)
  assert.match(operators, /href="#guide\/glyph-runic".*href="#guide\/glyph-relay"/s)
  assert.equal(search('operator blocks')[0].href, '#guide/glyph-recipes')
})

test('Glyph calculator rounds up batches, scales ingredients and distinguishes Ink from Link Port', () => {
  const bill = (q, count) => glyphBills(q, count).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')
  assert.match(bill('Cable', 8), /1 recipe .*12× Data Cable.*2 batches · 4 spare.*4× Copper Ingot.*2× Plant Fiber/s)
  assert.match(bill('ink', 5), /1 recipe .*8× Ink.*2 batches · 3 spare.*2× Charcoal.*2× Plant Fiber/s)
  assert.match(bill('Logic Core', 3), /4× Logic Core.*2 batches · 1 spare.*4× Copper Ingot.*2× Cyan Crystal/s)
  assert.match(bill('Purple Crystal', 2), /2× Rift Radio.*2× Logic Core.*4× Gold Ingot.*4× Purple Crystal/s)
  assert.doesNotMatch(bill('paper', 4), /spare/)
  assert.match(bill('no such part', 1), /No matching/)
  for (const count of [0, NaN, 1.5, 1000000]) assert.match(bill('', count), /whole number/)
})

test('Script Stand shows the Print Frame as a Glyph ingredient and scales the complete bill', () => {
  const bill = glyphBills('Script Stand', 2)
  assert.match(bill, /1 recipe .*2× Script Stand.*2× .*Glyph_Print_Frame\.png.*Print Frame.*4× .*Iron Ingot.*2× .*Copper Ingot.*2× .*Cyan Crystal/s)
  assert.match(bill, /#item\/Glyph_Print_Frame/)
  assert.match(glyphBills('Print Frame', 1), /2 recipes .*1× Print Frame.*1× Script Stand/s)
  assert.equal(search('Script Stand')[0].href, '#guide/glyph-recipes')
  assert.match(article(byGuide.get('glyph-workshop')), /Script_Stand\.png.*Script Stand/s)
})

test('Script Stand distinguishes a short page pulse from the persistent comparator level', () => {
  assert.equal(standReading(0, 1), 0)
  assert.equal(standReading(-1, 1), 15)
  assert.equal(standReading(1, 1), 15)
  assert.deepEqual([1, 2, 3].map(page => standReading(3, page)), [1, 8, 15])
  for (let count = 2; count <= 16; count++) {
    assert.equal(standReading(count, 1), 1)
    assert.equal(standReading(count, count), 15)
    for (let page = 2; page <= count; page++)
      assert.ok(standReading(count, page) >= standReading(count, page - 1))
  }
  const page = article(byGuide.get('glyph-stand'))
  assert.match(page, /data-glyph-stand.*Page 2 of 3 · Comparator 8.*Next.*Previous.*everyone.*short pulse.*15/s)
  assert.match(page, /simulated visitor.*Hytale server.*once on remount.*once after a full server restart.*retail client check/s)
  assert.match(page, /Copy command help stand/)
  assert.equal(search('help stand')[0].href, '#guide/glyph-stand')
  for (const id of ['glyph-recipes', 'glyph-reader', 'glyph-pocket'])
    assert.ok(article(byGuide.get(id)).includes('href="#guide/glyph-stand"'))
  const [count, visits] = glyphPrograms['glyph-stand']
  assert.match(count.code, /peripheral.wrap\("bottom"\).*chest.size\(\)/s)
  assert.match(visits.code, /bottom.size\(\)>0.*wrap\("back"\).isWireless\(\).*not peripheral.isPresent\("right"\).*fs.writeFile\("visits".*os.getComputerID\(\)/s)
})

test('the overview identifies the moving parts and the idle Rift Radio animation', () => {
  const page = article(byGuide.get('glyph'))
  assert.match(chapter('glyph'), /50 total.*Placeable blocks.*24.*Other items.*26.*Workbench recipes.*42/s)
  assert.match(page, /server tests confirmed the triggers.*client also showed.*rotating Rift crystal.*listening test/s)
  assert.match(page, /Glyph_Rover.png.*four Rover models.*wheels.*tread plates/s)
  assert.match(page, /right-hand Pickaxe swing.*Glyph_Quarry_Rover.png.*ten attachment types.*digs or attacks.*active tool swings.*treads stay still.*swapping it for a Chime/s)
  assert.match(page, /href="#guide\/glyph-equipment"/)
  assert.match(page, /Glyph_Press.png.*sheet slide out.*output tray/s)
  assert.match(page, /Glyph_Chime.png.*speaker cone pulses/s)
  assert.match(page, /Glyph_Radio.png.*Radio transmits.*beacon dips.*three indicator lights/s)
  assert.match(page, /Glyph_Link_Port.png.*contact lifts.*transmits.*Hide or Share/s)
  assert.match(page, /Glyph_Rift_Radio.png.*spins and floats.*idle.*message arrived/s)
  assert.match(page, /Glyph_Rune_Relay.png.*front dial spins.*approved instruction is submitted.*Check the result separately/s)
  assert.match(page, /go forward 1.*turn left.*tread plates.*endPage\(\).*sheet slide out.*cone pulses.*plays a note/s)
  for (const term of ['rover treads', 'Rover tool swings', 'Chime cone', 'Radio beacon', 'Link Port contact', 'Rift Radio crystal', 'Rune Relay dial'])
    assert.equal(search(term)[0].href, '#guide/glyph', term)
})

test('direct typing covers computers, Rovers and Pockets with device-specific buttons', () => {
  const page = key => article(byGuide.get('glyph-' + key)).replace(/<[^>]+>/g, '')
  assert.match(page('console'), /placed Terminal, Gilded Terminal or Runic Terminal.*one centred screen over your current view.*position, facing and camera stay unchanged.*Copy, Tools and Esc.*Terminals and Rovers also have Prev and Next.*Only a placed Terminal has Hide UI.*Rover.*Cargo.*Terminal to return/)
  assert.match(page('console'), /Terminal, Rover or Pocket Terminal, click beside &gt;.*field loses focus.*on-screen Enter.*Tools → Keys/)
  assert.doesNotMatch(page('console') + page('input'), /strip beside Copy/)
  assert.match(page('console'), /Tools.*Send.*Keys.*Run.*Terminal to return.*empty prompt.*Up or Shift\+Tab to recall.*Down to return to a blank line.*click Prev or Next.*on-screen keypad/s)
  assert.match(page('input'), /Copy.*selectable snapshot.*Screen text.*Ctrl\+C.*Back.*Copying this snapshot.*client check/)
  assert.match(page('input'), /Tools, then Keys.*on-screen keypad.*Terminal to return to direct typing.*single-line paste limit.*Keys field/s)
  assert.equal(search('focused Terminal')[0].href, '#guide/glyph-console')
  assert.equal(search('Copy screen')[0].href, '#guide/glyph-input')
})

test('the player guide and operator settings omit the retired keyboard mode and automatic camera controls', () => {
  const retired = /keyboard (?:preview|view)|Mouse button|choose Mouse\b|jvm\.options|previewKeyboard|serverside_ui_preview|Terminal camera|auto(?:matic)? zoom|releases the camera|camera stays|click the (?:block’s )?glass to (?:bring|restore)/i
  for (const guide of mods.glyph.guides) {
    assert.doesNotMatch(guide.aliases.join(' '), retired, guide.id)
    assert.doesNotMatch(article(guide).replace(/<[^>]+>/g, ''), retired, guide.id)
  }
})

test('the overlay restores from the centre and starts visible on the next visit', () => {
  const consoleText = article(byGuide.get('glyph-console')).replace(/<[^>]+>/g, '')
  assert.match(consoleText, /No launcher setting or on-screen keypad is required.*Up recalls the previous command there too.*return to the game/)
  assert.match(consoleText, /Choose Hide UI to hide the entire overlay, including the toolbar.*typing on the block’s glass.*Tab and Enter still work while hidden.*Click the centre of the screen to show the overlay again.*press Esc once or click Esc at the bottom right.*next visit starts with the overlay visible/)
  assert.match(article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, ''), /Terminal, Rover or Pocket Terminal.*Click beside the prompt to refocus.*Hide UI.*click the centre of the screen to restore the overlay/)
  for (const term of ['Hide UI', 'show UI', 'Terminal overlay', 'restore the overlay', 'Open terminal', 'direct typing', 'command line', 'typing focus', 'Creative reach'])
    assert.equal(search(term)[0].href, '#guide/glyph-console')
  assert.equal(search('Hide')[0].href, '#guide/glyph-sharing')
})

test('reopening the same Terminal restores the active shell line for editing and excludes program input', () => {
  const read = key => article(byGuide.get('glyph-' + key)).replace(/<[^>]+>/g, '')
  assert.match(read('console'), /Resume an unfinished command.*before pressing Enter.*same Terminal.*active shell line.*leaves out program input.*masked answers to read\(\)/)
  assert.match(read('shell'), /Esc at the shell prompt before submitting.*same running Terminal.*only the active shell line.*skips answers to read\(\).*masked input/)
  assert.match(read('input'), /cat hello\.txtx.*Esc before Enter.*reopen the same Terminal.*extra x.*cat hello\.txt.*Server tests with an owner and a guest.*only the active shell line.*masked read\(\) replies/)
  assert.match(read('input'), /Up also worked with the overlay hidden.*Clicking the centre restored the controls/)
  assert.match(read('editor'), /Esc discards unsaved changes immediately.*won’t recover editor changes/)
  for (const term of ['unfinished command', 'reopen a command', 'resume typing'])
    assert.equal(search(term)[0].href, '#guide/glyph-console')
})

test('placed Terminals use a four-block hint and activation range even in Creative', () => {
  const read = key => article(byGuide.get('glyph-' + key)).replace(/<[^>]+>/g, '')
  assert.match(read('console'), /within four blocks of the Terminal, even in Creative.*aim at the block.*Open terminal.*Use key shown in the hint.*usually F/i)
  assert.match(read('console'), /Stay within four blocks of a placed Terminal while you work.*move closer/)
  assert.match(read('console'), /1280 × 720.*one F Open terminal hint at 3\.85 blocks and none at 8\.5 blocks.*grid was readable and the toolbar stayed attached.*Esc returned to play without locking the camera/)
  assert.match(read('console'), /separate single-player check.*pressing the physical F key opened a placed Terminal.*Typing and Tab completion both worked/)
  assert.match(read('console'), /same Rover while you stay within eight blocks and have access/)
  assert.match(read('operators'), /screenDistance=24.*lettering only.*hint and Use action for a placed Terminal.*within four blocks, even in Creative.*Rover.*eight blocks/)
  for (const key of ['glyph', 'glyph-console', 'glyph-input', 'glyph-startup', 'glyph-shell', 'glyph-operators'])
    assert.doesNotMatch(article(byGuide.get(key)).replace(/<[^>]+>/g, ''), /9\.75 blocks|extended interaction distance|↑ and ↓|;; Complete|Press F to inspect or operate|view stayed locked/, key)
})

test('local command entry is distinct from history, suggestions and server output', () => {
  const read = id => article(byGuide.get(id)).replace(/<[^>]+>/g, '')
  assert.match(read('glyph-console'), /paste one line.*draws your text and cursor locally beside &gt;.*server handles the command, suggestions, history and program output.*Interactive programs, masked replies and text on the block’s glass still use the server/)
  assert.match(read('glyph-console'), /glass lags behind your typing.*check the line in the overlay before retyping/)
  assert.match(read('glyph'), /Logic Core.*Workbench.*Compare Radio and Rift Radio.*Copy Lua/)
  assert.match(read('glyph-input'), /replace the whole command.*Ctrl\+A at the prompt.*type or paste one line.*Check it before pressing Enter/)
  assert.match(read('glyph-lua'), /typed text and a single pasted line appear locally.*running program handles input on the server/)
  for (const term of ['typing delay', 'delayed letters', 'Terminal freezes'])
    assert.equal(search(term)[0].href, '#guide/glyph-console')
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
  assert.match(readme, /Glyph.*0\.9\.0.*0\.0\.10/s)
  for (const text of [readme, chapter('glyph'), read('glyph'), read('glyph-console')])
    assert.doesNotMatch(text, /physical (?:F )?key still needs confirmation/i)
})

test('hidden glass typing distinguishes early edits from shared output and client response', () => {
  const text = key => article(byGuide.get('glyph-' + key)).replace(/<[^>]+>/g, '')
  assert.match(text('console'), /Face the front.*Hide UI.*refresh the block for you every world tick.*network delay and client rendering/)
  assert.match(text('input'), /Hide UI.*adding or deleting plain text at the end.*first world tick.*fits on the row.*Only you see this early update.*Other viewers see the normal Terminal output/)
  assert.match(text('input'), /shell still controls the command line.*programs handle their own input.*Masked read\(\) replies stay masked/)
})

test('portable keyboard guidance separates client controls from the mounted Pocket server trial', () => {
  const read = key => article(byGuide.get('glyph-' + key)).replace(/<[^>]+>/g, '')
  assert.match(read('console'), /Gilded Rover and a held Gilded Pocket Terminal.*Pocket in a Script Stand.*only been checked on the server/)
  assert.match(read('rovers'), /open the command line.*Cargo.*16 slots.*Terminal to return to the prompt.*client check.*Gilded Rover/)
  assert.match(read('rovers'), /wrong item.*Cargo back to your inventory.*Leave the Charcoal in slot 1.*centred panel showed all 16 empty slots.*moved a Pocket Terminal into slot 1 and back to their inventory/)
  assert.match(read('pocket'), /Type on a Pocket.*Tab or click the suggestion at the bottom left.*Up and Down for history.*Copy, Tools and Esc.*held Gilded Pocket Terminal.*mounted Pocket keyboard.*on the server/)
  assert.match(read('stand'), /Open Pocket.*refocus.*server test checked the mounted Pocket keyboard.*client check used a held Gilded Pocket/)
  assert.match(read('input'), /Ctrl, Shift and Alt as individual presses.*releases each immediately.*held combination.*Tools → Keys.*Hold keys/)
  assert.match(read('editor'), /edit --classic probe\.lua.*held Gilded Pocket.*Ctrl opened the menu with Save highlighted.*Right moved the selection/)
  assert.match(read('paint'), /Gilded Rover.*client check confirmed that tapping Ctrl opened the Paint menu.*Q returned to the prompt/)
  assert.doesNotMatch(readFileSync(new URL('../README.md', import.meta.url), 'utf8'), /Cargo background still needs a separate check/)
  for (const id of ['glyph', 'glyph-console', 'glyph-input', 'glyph-startup', 'glyph-shell', 'glyph-completion']) {
    const text = article(byGuide.get(id)).replace(/<[^>]+>/g, '')
    assert.doesNotMatch(text, /click (?:the highlighted (?:ending|suffix)|Complete|Type here)|choose Complete|Ready to type at the bottom left|letters appeared late|still await verification/i, id)
  }
})

test('the client-tested Terminal keeps the fixed grid and reserves bitmap lettering for compatible packs', () => {
  const display = article(byGuide.get('glyph-display'))
  assert.match(display.replace(/<[^>]+>/g, ''), /Glyph uses native text labels by default.*one character per cell.*placed Terminal’s grid was readable in the Hytale 0\.8\.3 client check/)
  assert.match(display, /href="#guide\/glyph-operators">font setting/)
  const operators = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '')
  assert.match(operators, /Leave bitmapFont off.*native text labels in the fixed grid.*-Dinfinite\.glyph\.bitmapFont=true.*pack that supports the font images.*remove the flag and restart the server/)
  for (const term of ['bitmapFont', 'infinite.glyph.bitmapFont'])
    assert.equal(search(term)[0].href, '#guide/glyph-operators')
  assert.equal(search('missing letters')[0].href, '#guide/glyph-display')
})

test('the focused Terminal supports arrow history and line editing with toolbar fallbacks', () => {
  const input = article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, '')
  assert.match(input, /cat pro.*bottom left for Tab followed by cat probe\.lua.*Press Tab or click the suggestion.*Enter/)
  assert.match(input, /empty prompt, press Up to recall the last command and Down to return to the blank line.*Shift\+Tab also recalls.*Prev and Next.*cycle through suggestions or history.*Pockets use the keyboard for history/)
  assert.match(input, /Tools, then Keys.*on-screen keypad.*Left or Right.*edit.*Tab.*Enter.*Terminal to return/)
  assert.match(input, /Hytale 0\.8\.3 single-player check.*Tab completed a filename.*Enter ran the command.*typing field focused.*Up recalled the command and Down cleared it.*Left and Right.*Tools → Keys/)
  assert.match(input, /type cat hello\.tt without pressing Enter.*Left once, type x, then press Right.*cat hello\.txt and press Enter.*replace a selection without changing the rest of the line/)
  assert.match(input, /Click beside the prompt to refocus/)
  for (const term of ['command history', 'Up and Down', 'edit a command', 'Shift+Tab', 'Prev and Next', 'Prev button', 'Next button', 'Complete button', 'highlighted suffix', 'Tab not working', 'arrow keys', 'special keys'])
    assert.equal(search(term)[0].href, '#guide/glyph-input')
  for (const id of ['glyph-console', 'glyph-startup', 'glyph-shell'])
    assert.match(article(byGuide.get(id)).replace(/<[^>]+>/g, ''), /Press Tab or click the suggestion.*Prev (?:and|or) Next/i)
})

test('Regular shell pairs are typed at the prompt and leave quoted lines, pastes and other input alone', () => {
  for (const id of ['glyph-shell', 'glyph-input']) {
    const page = article(byGuide.get(id))
    for (const pair of [';;', '!!', '!+']) {
      assert.ok(page.includes('<kbd>' + pair + '</kbd>'), id + ' ' + pair)
      assert.ok(!page.includes('aria-label="Copy command ' + pair + '"'), id + ' ' + pair)
    }
    const text = page.replace(/<[^>]+>/g, '')
    assert.match(text, /shell prompt, click beside &gt; to refocus.*;; to complete, !! for the previous entry or !\+ for the next/)
    assert.match(text, /each character separately at the end of an unquoted shell line.*Pasted pairs stay literal.*inactive in read\(\) and the file editor/)
  }
  const controls = article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, '')
  assert.match(controls, /!! at the empty prompt.*cat probe\.lua.*!\+ to return to the empty line.*suggestions.*Prev and Next/)
  const lua = article(byGuide.get('glyph-lua')).replace(/<[^>]+>/g, '')
  assert.match(lua, /focused text field reports a key press.*key_up immediately.*can’t use that event to measure how long you held the physical key/)
  assert.doesNotMatch(controls, /Click here to type|physical Tab.*didn’t|Tab and the arrow keys still need a client check/)
  for (const term of ['double semicolon', 'typing shortcuts', 'previous command', 'next command', 'edit a selection'])
    assert.equal(search(term)[0].href, '#guide/glyph-input')
})

test('The full text editor saves the whole file from the editor and distinguishes holding keys on the keypad', () => {
  const input = article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, '')
  assert.match(input, /Tools, then Keys.*on-screen keypad.*Terminal to return to direct typing.*single-line paste limit.*Keys field/)
  const editor = article(byGuide.get('glyph-editor')).replace(/<[^>]+>/g, '').replaceAll('&gt;', '>')
  assert.match(editor, /cat > probe\.lua.*opens blank.*Type both lines.*paste the whole file with Ctrl\+V.*filename.*click Save.*replaces an existing file/)
  assert.match(input, /Hold keys.*Shutdown respectively.*Hold keys off.*Click Save.*full text editor/)
  assert.match(editor, /Use the Save button.*Ctrl\+S didn’t save the file.*Click Save.*full text editor.*four lines of trial\.lua with Ctrl\+A.*Ctrl\+X.*Ctrl\+V.*file saved and ran/)
  const [example] = glyphPrograms['glyph-editor']
  assert.match(example.setup, /Terminal overlay.*Ctrl\+V/)
  assert.match(example.result, /click Save.*42.*Lua editor.*keypad buttons F2.*F5/)
  for (const term of ['Ctrl+S', 'Ctrl+V', 'Ctrl+A', 'Ctrl+X']) assert.equal(search(term)[0].href, '#guide/glyph-editor')
  assert.equal(search('multiline paste')[0].href, '#guide/glyph-editor')
})

test('player instructions drop superseded arrow warnings and still require Save', () => {
  for (const id of ['glyph', 'glyph-console', 'glyph-input', 'glyph-editor', 'glyph-shell', 'glyph-startup', 'glyph-lua']) {
    const text = article(byGuide.get(id)).replace(/<[^>]+>/g, '')
    assert.doesNotMatch(text, /(?:press|use|with) Ctrl\+S|Ctrl\+S or (?:choose )?Save|Up and Down (?:didn’t|did not) recall|Click here to type|Pasting from your clipboard still needs a client check/i, id)
  }
})

test('the local Glyph chapter and its search terms omit the retired companion', () => {
  const retired = /glyph\s*desk\b|windows companion|pc keys|shift\+esc|undo drop|desktop drops?|drop a file|windows explorer|\.exe\b/i
  for (const guide of mods.glyph.guides) {
    assert.doesNotMatch(guide.aliases.join(' '), retired, guide.id)
    assert.doesNotMatch(article(guide), retired, guide.id)
  }
})

test('the private shell and editor keep the literal redirect characters in copyable commands', () => {
  const expected = ['cat > probe.lua', 'cat >> probe.lua', 'cat probe.lua', 'edit probe.lua', 'edit --classic probe.lua', 'edit --page probe.lua']
  for (const id of ['glyph-shell', 'glyph-editor']) {
    const guide = byGuide.get(id)
    const table = article(guide).match(/<table class="glyphShell [^"]*glyphFocusedCommands">.*?<\/table>/s)?.[0]
    assert.ok(table, id)
    const buttons = [...table.matchAll(/data-copy-command aria-label="Copy command ([^"]+)"><samp>(.*?)<\/samp>/gs)]
    assert.deepEqual(buttons.map(m => m[1]), expected.map(esc))
    assert.deepEqual(buttons.map(m => m[2].replace(/<[^>]+>/g, '')), expected.map(esc))
    assert.equal(article(guide).match(/glyphFocusedCommands/g).length, 1)
  }
  for (const term of [...expected, 'multiline editor']) assert.equal(search(term)[0].href, '#guide/glyph-editor')
  const text = article(byGuide.get('glyph-editor')).replace(/<[^>]+>/g, '').replaceAll('&gt;', '>')
  assert.match(text, /booted.*unused name.*cat > probe\.lua.*opens blank.*Save.*replaces an existing file.*probe.*42.*cat probe\.lua/s)
  assert.match(text, /cat >> probe\.lua.*new text only.*line break.*without adding a newline/s)
  assert.match(text, /edit probe\.lua.*whole file.*Back, then Discard.*Esc discards.*512 KiB.*Latin-1.*edit --page probe\.lua.*Tools.*16,384 characters.*edit --classic probe\.lua.*Lua editor/s)
  assert.match(text, /separate simulated player pasted about 24 KB.*appended.*discarded/s)
  const steps = article(byGuide.get('glyph-shell')).split('<div class="steps">')[1].split('<table')[0]
  assert.equal(steps.match(/href="#guide\/glyph-editor"/g)?.length, 1)
})

test('the screen editor can save, run, print and accept a Save tap on a Gilded Display', () => {
  const page = article(byGuide.get('glyph-editor'))
  for (const id of ['glyph-console', 'glyph-input', 'glyph-shell', 'glyph-display', 'glyph-press'])
    assert.ok(article(byGuide.get(id)).includes('#guide/glyph-editor'), id)
  for (const command of ['edit hello.lua', 'edit --screen check.lua', 'monitor right edit label.lua']) {
    for (const html of [page, article(byGuide.get('glyph-shell'))])
      assert.ok(html.includes('aria-label="Copy command ' + command + '"'))
    assert.equal(search(command)[0].href, '#guide/glyph-editor')
  }
  assert.match(page, /Ctrl.*Save.*Run.*Undo.*Redo.*Print.*Exit.*arrows.*Enter.*F2.*F5.*42.*press.*key/is)
  assert.match(page, /Press.*Ink.*Paper.*Ctrl.*press.*P.*Esc.*unsaved.*Esc.*discard/s)
  assert.match(page, /Display.*pr.*Tab.*print\(.*Save.*bottom row.*wheel input and the layout on each device still need a client check/s)
  assert.equal(glyphPrograms['glyph-editor'][0].code, 'local a = 6\nprint(a * 7)')
})

test('the current on-screen editor explains suggestions, indentation and scrolling on Terminals and Displays', () => {
  const text = article(byGuide.get('glyph-editor')).replace(/<[^>]+>/g, '')
  assert.doesNotMatch(text, /editor preview|Preview ·|newer than the current playtest ZIP|server verification pending/i)
  assert.match(text, /edit hello\.lua opens the full text editor.*edit --page hello\.lua.*editor beside the console.*edit --screen check\.lua.*keyboard tips.*this editor.*monitor right edit label\.lua/)
  assert.match(text, /edit\.autocomplete.*type pri on a blank line.*first suggestion completes print\(.*Down then Tab to insert printError\(.*Up and Down.*end of a line.*Right or Tab to accept/)
  assert.match(text, /Tab inserts four spaces.*Enter carries.*leading spaces and tabs.*leading whitespace.*Backspace removes four spaces.*immediately before the cursor.*keypad Enter event sent by a program/)
  assert.match(text, /Scrolling moves the view.*insertion point in place.*Type to return.*click a different line.*Pasting.*Ctrl.*closes the menu and inserts the text at the cursor/)
  assert.match(text, /simulated input to edit --screen on a Terminal, Gilded Terminal, Gilded Rover and Gilded Pocket Terminal on a Script Stand/)
  assert.match(text, /simulated player used Down, Right and F2.*save it.*Other physical shortcuts, wheel input and the layout.*client check/)
  for (const term of ['editor suggestions', 'printError(', 'editor indentation', 'editor scrolling', 'keypad Enter'])
    assert.equal(search(term)[0].href, '#guide/glyph-editor', term)
})

test('the editor explains both syntax marks and the Lua operators beside the working example', () => {
  const page = article(byGuide.get('glyph-editor'))
  assert.match(page, /unfinished block or bracket.*\^.*opened.*expected it to close.*<kbd>\)<\/kbd>.*line 2.*<kbd>if<\/kbd>.*<kbd>end<\/kbd>/s)
  assert.match(page, /table entries with commas.*a = 6.*assign.*a == 6.*equality.*a ~= 6.*inequality/s)
  assert.match(page, /local Hytale server.*syntax error positions and suggested fixes.*simulated input.*Other physical shortcuts.*still need a client check/s)
  for (const term of ['missing end', 'closing bracket', 'table separator', 'Lua syntax'])
    assert.equal(search(term)[0].href, '#guide/glyph-editor', term)
})

test('the workshop separates four fitted Rover previews from the 50 hardware models', () => {
  const page = article(byGuide.get('glyph-workshop'))
  for (const id of ['glyph', 'glyph-recipes', 'glyph-equipment', 'glyph-tabs'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-workshop"/, id)
  const cards = [...page.matchAll(/(?:poster|src)="\.\/glyph\/workshop\/(\w+)\.png"/g)].map(m => m[1])
  const hardware = Object.values(groups).flat().map(item => item.id.slice(6))
  hardware.push('Archive_Disk', 'Lenskeeper_Head', 'Archivist_Head', 'Print', 'Folio', 'Journal', 'Runic_Terminal', 'Rune_Relay')
  assert.deepEqual(cards.slice(0, 4), ['Rig71', 'Rig28', 'Rig93', 'Rig45'])
  assert.deepEqual(cards.slice(4).sort(), hardware.sort())
  for (const id of cards)
    assert.equal(readFileSync('data/glyph/workshop/' + id + '.png').readUInt32BE(0), 0x89504e47, id)
  assert.match(page, /Rig71.*Left · Rift Radio.*Right · Pickaxe.*Rig28.*Left · Hoe.*Right · Chime/s)
  assert.match(page, /Rig93.*Left · Workbench.*Right · Sword.*Rig45.*Left · Hatchet.*Right · Shovel/s)
  assert.match(page, /equip left 1.*equip right 2.*Rune Relay.*approved instruction/s)
  for (const name of ['Glyph workshop', 'Rover previews', 'Hatchet and Shovel'])
    assert.equal(search(name)[0].href, '#guide/glyph-workshop', name)
})

test('the workshop offers 23 distinct silent clips with still posters and no automatic playback', () => {
  const page = article(byGuide.get('glyph-workshop'))
  const videos = page.match(/<video\b[^>]*>/g)
  assert.equal(videos.length, 23)
  assert.equal(new Set(Array.from(page.matchAll(/data-glyph-clip aria-label="([^"]+)"/g), m => m[1])).size, 23)
  assert.match(page, /Radio\.mp4.*beacon dips.*three indicator lights.*Link_Port\.mp4.*contact lifts.*Hide or Share.*Rift_Radio\.mp4.*at rest/s)
  for (const id of ['radio', 'ports', 'sharing'])
    assert.ok(page.includes('href="#guide/glyph-' + id + '"'))
  for (const video of videos) {
    assert.match(video, /muted playsinline preload="none"/)
    assert.doesNotMatch(video, /autoplay|loop/)
    const [, id] = video.match(/poster="\.\/glyph\/workshop\/(\w+)\.png" src="\.\/glyph\/workshop\/\1\.mp4"/)
    const clip = readFileSync('data/glyph/workshop/' + id + '.mp4')
    assert.equal(clip.toString('ascii', 4, 8), 'ftyp', id)
    assert.ok(clip.includes('moov') && clip.includes('mdat'), id)
  }
})

test('workshop distinguishes repeatable actions, looping devices and game client checks', () => {
  const guide = byGuide.get('glyph-workshop')
  const page = article(guide)
  assert.match(guide.body, /blue Disk.*#guide\/glyph-disks.*red one.*Journal or either Pocket Terminal.*#guide\/glyph-stand.*Print.*#guide\/glyph-frame/)
  assert.match(guide.body, /#guide\/glyph-plate.*four cyan lights.*sends a message/)
  assert.match(guide.body, /Lenskeeper and Archivist heads.*repeat their motions.*Rift Radio crystal.*while it listens.*reply/)
  assert.match(page, /two cycles.*Chime note.*Print.*all three Terminals.*Separate file checks.*model parts.*keyframe.*duration.*Appearance and timing.*game client/s)
  assert.match(page, /second simulated visitor.*Pickaxe was fitted.*resting position.*Both visitors received the swing and the return to rest/s)
  assert.match(page, /Two simulated visitors.*Disk Dock, Radio, Chime, Press and Gilded Terminal.*game client.*listening check/s)
  assert.match(page, /Print_Frame\.mp4.*insert a Print or turn a page.*Script_Stand\.mp4.*Journal or a Pocket Terminal/s)
})

test('the three Terminal startup previews retain guide links and need no new game input', () => {
  const page = article(byGuide.get('glyph-workshop'))
  assert.match(page, /23 silent clips.*switch presses in.*two lamps rise.*both side vents.*half a second.*glass stays fixed.*top seal also spins/s)
  const cards = page.match(/<li>[\s\S]*?<\/li>/g)
  for (const [id, guide] of [['Terminal', 'console'], ['Gilded_Terminal', 'tabs'], ['Runic_Terminal', 'runic']]) {
    const card = cards.find(item => item.includes('/' + id + '.mp4"'))
    assert.ok(card?.includes('href="#guide/glyph-' + guide + '"'), id)
    assert.ok(card.includes('Play ' + id.replaceAll('_', ' ') + ' motion preview'))
  }
  assert.match(article(byGuide.get('glyph')), /Terminal startup.*workshop previews.*vents.*top seal/s)
  assert.match(article(byGuide.get('glyph-console')), /Watch the switch.*Gilded Terminal and Runic Terminal.*startup animation.*spins its seal.*href="#guide\/glyph-workshop"/s)
  assert.equal(search('Terminal boot preview')[0].href, '#guide/glyph-workshop')
})

test('console controls distinguish code, command input, file actions, boot and retail client status', () => {
  const page = article(byGuide.get('glyph-console'))
  assert.match(page, /Open terminal.*Use.*<kbd>F<\/kbd>.*click beside.*<kbd>help<\/kbd>.*Send.*physical.*key opened a placed Terminal/s)
  assert.match(page, /Lua program.*editor on the right.*<strong>Run<\/strong>.*read\(\).*reply.*Send.*Stop/s)
  assert.match(page, /filename.*mill\.lua.*Save.*same filename.*Load.*startup\.lua.*top of the drive/s)
  assert.match(page, /href="#guide\/glyph-shell"/)
  for (const term of ['Glyph console', 'Run and Send', 'read()', 'startup.lua', 'boot program'])
    assert.equal(search(term)[0].href, '#guide/glyph-console', term)
})

test('read offers initial completions, masked input and editing within a scrolled row', () => {
  const page = article(byGuide.get('glyph-input'))
  const lua = article(byGuide.get('glyph-lua'))
  assert.match(page, /Copy command help keys.*default text.*end of the answer.*Up.*Down.*Tab.*Right.*Enter.*no suggestions.*history/s)
  assert.match(page, /right-click.*left button.*right drag.*scrolls horizontally.*Labels outside.*eight-cell window.*simulated input/s)
  assert.match(page, /focused tab.*two tabs open.*row 1 immediately below the titles.*masked suggestions.*history.*dragging.*simulated input.*tab bar visible/s)
  assert.match(lua, /mask, history table, completion function and starting text.*possible endings.*&quot;\*&quot;.*typed letters and the suggested ending.*original text/s)
  assert.match(article(byGuide.get('glyph-console')), /entire line.*answer already on screen.*suggestion.*Keys/s)
  for (const term of ['help keys', 'read suggestions', 'masked input', 'read history', 'insertion point'])
    assert.equal(search(term)[0].href, '#guide/glyph-input', term)
  const [, , prompts, edit] = glyphPrograms['glyph-input']
  assert.match(prompts.code, /"o", "uard".*read\(nil, nil, endings, "g"\).*read\("\*", nil, endings, "g"\).*read\(nil, \{"first", "g"\}, endings\)/s)
  assert.match(prompts.setup, /Down, Tab, Enter.*Right, Enter.*Up twice/s)
  assert.match(edit.code, /term\.current\(\), 1, 1, 8, 3.*read\(nil, nil, nil, "0123456789"\).*"ab".*term\.redirect\(previous\).*assert\(ok, digits\)/s)
  assert.match(edit.result, />4X56789.*01234X56789.*amidb/s)
  assert.match(edit.setup, /Row 1 starts below any tab titles.*column 3.*row 2 right-click column 2/s)
})

test('live controls and Transfer distinguish inspecting a file from saving it with import', () => {
  const page = article(byGuide.get('glyph-input'))
  for (const id of ['glyph-console', 'glyph-shell', 'glyph-lua', 'glyph-disks'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-input"/)
  assert.match(page, /Find the typing field.*Terminal.*Rover or Pocket Terminal.*Click beside the prompt.*Hide UI.*centre.*restore the overlay/s)
  assert.match(page, /key.*char.*key_up.*paste.*F1.*F12.*tab bar.*counting rows below.*button 1.*button 2.*mouse_drag.*Release.*mouse_up.*mouse_scroll.*−1.*last pointer position/s)
  assert.match(page, /jobs\/sample\.lua.*arrives as.*sample\.lua.*import.*Transfer.*cd \/disk.*confirmation.*inside Glyph.*cancel the whole selection.*Enter on an empty answer accepts replacement/s)
  assert.match(page, /running program.*decide whether to save.*Transfer at an idle prompt.*current folder.*new file.*command you were typing.*cursor position/s)
  assert.match(page, /Hytale test.*middle of a line.*direct.lua.*return 84.*hello Aa.*Left.*Transfer.*Keys.*Hello, Ada!.*cat direct.lua/s)
  assert.doesNotMatch(page, /Sending the event alone doesn’t save|shortcut still needs a full Hytale check/)
  assert.equal(search('transfer at prompt')[0].href, '#guide/glyph-input')
  assert.match(page, /column 4 of row 2.*column 5 of row 2.*Scroll \+.*Transfer twice.*controls ok.*transfer ok.*cat sample\.lua/s)
  assert.match(page, /tab titles.*count row 1 immediately below.*right-click column 4 of row 2.*simulated player ran both input examples/s)
  assert.match(page, /32 files.*stage 31 files.*Add file.*last one in the editor.*Transfer/s)
  assert.match(page, /simulated transfer.*32 files in one batch.*names and contents intact.*client checks.*separate gestures/s)
  const [{ code }, batch] = glyphPrograms['glyph-input']
  assert.match(batch.code, /file_transfer.*batch\.getFiles.*f\.getName\(\).*#f\.readAll\(\).*f\.close\(\)/s)
  assert.doesNotMatch(batch.code, /fs\.open|fs\.write|shell\.run/)
  const staged = [...batch.setup.matchAll(/(return \d+) in (\w+\.lua)/g)]
  assert.equal(staged.length, 2)
  for (const [, contents, name] of staged) {
    const output = name + ' ' + Buffer.byteLength(contents)
    assert.ok(batch.result.includes(output), output)
    assert.ok(page.includes(output), output)
  }
  assert.match(code, /not fs.exists.*keys\.a.*char.*key_up.*keys\.up.*mouse_click.*button == 2.*mouse_drag.*mouse_up.*mouse_scroll/s)
  assert.match(code, /file_transfer.*batch\.getFiles.*getName.*sample\.lua.*read\(\) == 114.*seek.*return 72.*controls ok.*shell.run\("import"\).*saved.readAll.*transfer ok/s)
  // The Lattice Interface also has a Transfer button.
  assert.ok(search('Transfer').slice(0, 2).some(hit => hit.href === '#guide/glyph-input'))
  for (const term of ['Keys', 'mouse_drag', 'mouse_scroll', 'file_transfer', 'batch.getFiles', 'Glyph Transfer', 'sample.lua'])
    assert.equal(search(term)[0].href, '#guide/glyph-input', term)
})

test('shell reference separates standard, Rover and shared equipment commands', () => {
  const page = article(byGuide.get('glyph-shell'))
  const commands = text => [...new Set(Array.from(text.matchAll(/data-copy-command aria-label="Copy command (\w+)/g), m => m[1]))].sort()
  const tables = [...page.matchAll(/<table class="glyphShell\b[^"]*">.*?<\/table>/gs)].map(m => m[0])
  const [standard, rover, editor, focused, equipment, rom, gps, tabs, chat, digging, dock, speaker, screens, startup, games, transfers, runic, pulse, files] = tables
  assert.deepEqual(commands(standard), 'alias cat cd clear cp drive edit eject gps help id import label ls lua mkdir monitor mv peripherals programs reboot redstone repeat rm shutdown time'.split(' '))
  assert.deepEqual(commands(rover), 'craft go refuel tunnel turn'.split(' '))
  assert.deepEqual(commands(editor), ['edit', 'monitor', 'set'])
  assert.deepEqual(commands(focused), ['cat', 'edit'])
  assert.deepEqual(commands(equipment), ['equip', 'unequip'])
  assert.deepEqual(commands(rom), 'about apis cat hello help label list motd rename set type'.split(' '))
  assert.deepEqual(commands(gps), ['gps', 'help'])
  assert.deepEqual(commands(tabs), 'bg exit fg hello help multishell set shell tab tabs'.split(' '))
  assert.deepEqual(commands(chat), ['chat', 'help'])
  assert.deepEqual(commands(digging), ['dance', 'excavate'])
  assert.deepEqual(commands(dock), ['dj'])
  assert.deepEqual(commands(speaker), ['help', 'speaker'])
  assert.deepEqual(commands(screens), ['monitor', 'paint', 'set'])
  assert.deepEqual(commands(startup), ['lua', 'set'])
  assert.deepEqual(commands(games), ['adventure', 'falling', 'redirection', 'worm'])
  assert.deepEqual(commands(transfers), [])
  assert.deepEqual(commands(runic), ['commands', 'exec'])
  assert.deepEqual(commands(pulse), ['redstone'])
  assert.deepEqual(commands(files), 'cat cd cp id label list ls mkdir mv rename rm set type'.split(' '))
  assert.doesNotMatch(rover, /Quarry or Gilded Rover only/)
  for (const name of ['list', 'type', 'copy', 'move', 'delete']) assert.ok(page.includes('<kbd>' + name + '</kbd>'))
  assert.match(page, /rm old\.lua.*deletes everything inside/s)
  assert.match(page, /alias name command.*alias name.*Copy command programs.*Copy command alias show cat.*Copy command alias show"/s)
  assert.match(rover, /refuel all.*go forward 2 right up.*go f 2 r u.*turn left.*craft 2 Glyph_Logic_Core.*tunnel 3/s)
  assert.match(rover, /craft 0 Glyph_Logic_Core.*Nothing is spent.*craft all Glyph_Logic_Core.*supplies and output space/s)
  assert.match(rover, /tunnel 3.*Three wide and two high.*both sides and overhead.*building blocks for floor gaps.*creatures clear.*two blocks ahead.*8 fuel.*Quarry Rover.*starting Pickaxe.*Gilded Rover.*fit a Pickaxe.*starting Sword/s)
  assert.match(rover, /tunnel 3 return.*leave floor gaps open.*return to the start.*10 fuel/s)
  assert.match(rover, /tunnel 3 narrow.*One wide and two high.*stay at the far end.*3 fuel.*denied access.*partial tunnel/s)
  assert.match(page, /href="#guide\/glyph-console"/)
  for (const command of commands(page))
    assert.equal(search('shell ' + command)[0].href, '#guide/glyph-shell', command)
})

test('ROM games explain hardware, controls and where each computer keeps its records', () => {
  const games = article(byGuide.get('glyph-games'))
  for (const id of ['glyph', 'glyph-rom', 'glyph-shell', 'glyph-dawn'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-games"/, id)
  for (const page of [games, article(byGuide.get('glyph-rom')), article(byGuide.get('glyph-shell'))])
    for (const command of ['worm', 'falling', 'redirection 1', 'adventure'])
      assert.ok(page.includes('aria-label="Copy command ' + command + '"'))
  assert.match(games, /Lantern Garden.*arrow keys or tap.*Pocket Terminal.*falling.*rotate.*drop.*pause.*retry.*quit/s)
  assert.match(games, /Gilded.*redirection 1.*green beacon.*right-click to erase.*Launch.*Space.*Reset.*13 puzzles.*\.arcade\//s)
  assert.match(games, /#guide\/glyph-dawn.*local Hytale server.*separate Lua replay.*13 puzzles/s)
  assert.match(games, /first Beacon Run puzzle with a saved result.*controls still need a check/s)
  for (const term of ['games', 'arcade', 'ROM games', 'Lantern Garden', 'Glassfall', 'Beacon Run', 'worm', 'falling', 'redirection 1', 'adventure'])
    assert.equal(search(term)[0].href, '#guide/glyph-games', term)
})

test('two wired inventory names move a Logic Press between the tool trays of one sided Inscriber', () => {
  const page = article(byGuide.get('glyph-ports'))
  assert.match(page, /Inscriber from the optional Lattice mod.*Sided.*top tray.*bottom tray empty.*one Link Port above and another below/s)
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /Lattice_Logic_Press.*slot 1.*src\.pushItems\(target, 1, 1\).*src\.pullItems\(target, 1, 1, 1\).*both calls returned 1.*own slot moved 0/s)
  for (const term of ['Inscriber transfer', 'move a Logic Press'])
    assert.equal(search(term)[0].href, '#guide/glyph-ports', term)
})

test('game controls distinguish the two drop keys and the fixed speed options', () => {
  const games = article(byGuide.get('glyph-games'))
  for (const command of ['worm classic', 'falling classic'])
    assert.ok(games.includes('aria-label="Copy command ' + command + '"'))
  const text = games.replace(/<[^>]*>/g, '')
  assert.match(text, /worm classic.*fixed speed.*1, 2 or 3.*Enter.*W A S D/s)
  assert.match(text, /Down to lower.*Space to drop.*falling classic.*1 to 9.*Down or S drops.*Space pauses or resumes.*Enter to pick a speed again/s)
  assert.match(text, /press F to cycle through Normal, Fast and Slow.*Pause.*Resume.*upper right closes the game/s)
  for (const term of ['WASD', 'game speed', 'change the drop key', 'pause the spark', 'falling classic', 'worm classic'])
    assert.equal(search(term)[0].href, '#guide/glyph-games', term)
})

test('a radio swap keeps the computer ID and a separate channel survives closing rednet', () => {
  const pair = article(byGuide.get('glyph-wireless'))
  const radio = article(byGuide.get('glyph-radio'))
  assert.match(pair, /router is needed.*four blocks apart.*Rift Radio and back.*same computer ID.*found the host by name and got a reply/s)
  assert.match(radio, /rednet\.close.*730.*named host was unreachable.*rednet\.open.*rednet\.unhost.*Other channels stay open/s)
  for (const query of ['Wi-Fi router', 'wifi router', 'swap a Radio'])
    assert.equal(search(query)[0].href, '#guide/glyph-wireless', query)
  for (const query of ['rednet.close', 'close one service', 'channel 730'])
    assert.equal(search(query)[0].href, '#guide/glyph-radio', query)
})

test('arcade games wait for enough room and keep a working trip when a load fails', () => {
  const games = article(byGuide.get('glyph-games'))
  const dawn = article(byGuide.get('glyph-dawn'))
  assert.match(games, /Resize.*columns.*rows.*still quits.*Lantern Garden.*26 columns.*24 columns and 12 rows.*paused game stays paused/s)
  assert.match(games, /retry and score less.*higher score.*Could not save record/s)
  assert.match(dawn, /Saved\..*No readable save\..*keeps your current trip open.*inventory.*Could not save\..*free space/s)
  for (const query of ['Resize game', 'Could not save record', 'arcade scores'])
    assert.equal(search(query)[0].href, '#guide/glyph-games', query)
  for (const query of ['No readable save', 'adventure checkpoint'])
    assert.equal(search(query)[0].href, '#guide/glyph-dawn', query)
})

test('Dawn Relay keeps the complete route in a closed checklist outside the searchable guide', () => {
  const guide = byGuide.get('glyph-dawn')
  const page = article(guide)
  assert.match(page, /Cinder Camp.*look.*inventory.*map.*west.*punch tree.*craft planks.*east.*save.*quit.*load.*\.arcade\/dawn/s)
  assert.doesNotMatch(guide.body + guide.summary, /mine sunstone|fight moth|take lens|repair relay/)
  const [details] = page.match(/<details [^>]*data-glyph-dawn.*?<\/details>/s)
  assert.doesNotMatch(details, /<details[^>]*\bopen\b/)
  assert.match(details, /spoilers.*Steps 12–14 are optional.*Save replaces.*Clear ticks/s)
  assert.equal((details.match(/type="checkbox"/g) || []).length, 28)
  assert.deepEqual(Array.from(details.matchAll(/aria-label="Copy command ([^"]+)"/g), m => m[1]), dawnRoute)
  assert.deepEqual(dawnRoute.slice(11, 14), ['save', 'restart', 'load'])
  assert.equal(dawnRoute.at(-1), 'repair relay')
  for (const term of ['Dawn Relay', 'Dawn Relay walkthrough', 'Star Spire', '.arcade/dawn'])
    assert.equal(search(term)[0].href, '#guide/glyph-dawn', term)
})

test('power commands wait for Goodbye while console buttons and Lua act immediately', () => {
  const page = article(byGuide.get('glyph-console'))
  assert.match(page, /reboot.*shutdown.*Goodbye.*one second.*Reboot.*Power.*immediately.*os\.reboot\(\).*os\.shutdown\(\)/s)
  const shell = article(byGuide.get('glyph-shell'))
  for (const command of ['reboot', 'shutdown'])
    assert.match(shell, new RegExp('Copy command ' + command + '".*?Goodbye for one second', 's'))
  assert.match(article(byGuide.get('glyph-pocket')), /shutdown.*Goodbye.*before removing the Pocket/s)
  for (const term of ['Goodbye', 'os.reboot()', 'os.shutdown()'])
    assert.equal(search(term)[0].href, '#guide/glyph-console', term)
})

test('Gilded tabs keep separate output and send controls only to the focused shell', () => {
  const tabs = article(byGuide.get('glyph-tabs'))
  const shell = article(byGuide.get('glyph-shell'))
  for (const id of ['glyph-console', 'glyph-shell', 'glyph-gps'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-tabs"/, id)
  for (const page of [shell, tabs]) {
    for (const command of ['help tabs', 'help multishell', 'hello Second', 'bg gps host', 'fg', 'tabs', 'tab 2', 'multishell', 'shell', 'exit'])
      assert.ok(page.includes('aria-label="Copy command ' + command + '"'), command)
  }
  assert.match(tabs, /Gilded Terminal.*Gilded Rover.*Gilded Pocket Terminal.*New tab.*two or more tabs.*32 tabs/s)
  assert.match(tabs, /server-issued Runic Terminal.*supports colour and tabs/s)
  assert.equal(search('Runic Terminal tabs')[0].href, '#guide/glyph-tabs')
  assert.match(article(byGuide.get('glyph-console')), /server-issued Runic Terminal.*New tab.*Next tab/s)
  assert.match(tabs, /hello Second.*Hello, Second!.*Next tab.*first shell.*own output.*simulated visitor.*Clicking the first title.*Hytale 0\.8\.3/s)
  assert.match(tabs, /focused tab.*typing.*Send.*Run.*Stop.*Timers and hardware events.*background/s)
  assert.match(tabs, /bg gps host.*tab 2.*Stop.*current one.*exit.*last tab closes.*shuts down/s)
  assert.match(tabs, /multishell.*fg.*bg.*inside the group.*New tab.*Next tab.*outer tabs.*exit.*last inner tab closes.*original prompt/s)
  for (const term of ['New tab', 'Next tab', 'tabs', 'bg gps host', 'multitasking', 'multishell', 'nested tabs', 'parallel.waitForAll'])
    assert.equal(search(term)[0].href, '#guide/glyph-tabs', term)
  assert.equal(search('shell')[0].href, '#guide/glyph-shell')
})

test('console feedback shows the problem line, a spelling correction and unequal values', () => {
  const page = article(byGuide.get('glyph-console'))
  assert.match(page, /local x=5.*line 1.*2 \| prnit\(x\)\n    <b>\^{5}<\/b>\nDid you mean print\?.*line 2.*print.*5/s)
  assert.match(page, /if x != 3 then print\(x\) end.*Use ~= for unequal values.*if x ~= 3 then print\(x\) end/s)
  assert.match(article(byGuide.get('glyph-startup')), /if x != 3 then print\(x\) end.*if x ~= 3 then print\(x\) end/s)
  for (const id of ['glyph-console', 'glyph-shell'])
    assert.match(article(byGuide.get(id)), /peripherlas.*Did you mean peripherals\?/)
  assert.match(page, /Did you mean items\?.*bins\[i\]\.itesm\(\).*bins\[i\]\.items.*stored data.*call a function.*server test.*without a second lookup/s)
  assert.match(article(byGuide.get('glyph-shell')), /bins\[i\]\.itesm\(\).*href="#guide\/glyph-console".*check a field name/s)
  for (const term of ['peripherlas', 'prnit', 'Lua errors', 'bins[i].itesm()', 'Did you mean items'])
    assert.equal(search(term)[0].href, '#guide/glyph-console')
})

test('the Gilded task example sends 21 to a second tab, returns 42 and releases that tab', () => {
  const page = article(byGuide.get('glyph-tabs'))
  for (const name of ['shell.openTab', 'shell.switchTab', 'multishell.getCurrent', 'multishell.getCount', 'multishell.getFocus',
    'multishell.launch', 'multishell.setTitle', 'multishell.getTitle', 'multishell.setFocus']) {
    assert.ok(page.includes('<th scope="row">' + name + '</th>'), name)
    assert.equal(search(name)[0].href, '#guide/glyph-tabs', name)
  }
  const [task, caller, fanout] = glyphPrograms['glyph-tabs']
  assert.match(task.setup, /agent.lua is unused/)
  assert.match(task.code, /getCurrent\(\) == 2.*argValue == 13.*setTitle\(2, "Assistant"\).*pullEvent\("go"\).*queueEvent\("answer", value \* 2\).*pullEvent\("finish"\)/s)
  assert.match(caller.code, /getCount\(\) == 1.*multishell.launch.*argValue = 13.*"agent.lua".*queueEvent\("go", 21\).*pullEvent\("answer"\).*value == 42/s)
  assert.match(caller.code, /getTitle\(tab\) == "Assistant".*setFocus\(tab\).*shell.switchTab\(1\).*queueEvent\("finish"\).*getCount\(\) == 1.*getFocus\(\) == 1/s)
  assert.match(fanout.code, /pullEvent\("fanout"\).*queueEvent\("fanout", 3\).*parallel.waitForAll\(count, count\).*total == 6/s)
})

test('separate computers take turns while tabs share time and a busy loop can yield between batches', () => {
  const page = article(byGuide.get('glyph-parallel'))
  const consoleGuide = article(byGuide.get('glyph-console'))
  const tabs = article(byGuide.get('glyph-tabs'))
  assert.match(consoleGuide, /Too long without yielding.*only calculations.*about seven seconds of execution.*href="#guide\/glyph-parallel".*sleep\(0\)/s)
  assert.match(tabs, /All tabs on one computer share its processing time.*glyph-parallel.*sleep\(0\)/s)
  assert.match(page, /Work on two computers.*regular Terminal can answer a ping.*Gilded Terminal.*same computer share its processing time/s)
  assert.match(page, /Response times vary.*href="#guide\/glyph-rednet".*up to four seconds.*No receipt.*Check the receiver/s)
  assert.match(glyphPrograms['glyph-rednet'][1].code, /rednet\.receive\("receipt", 4\).*No receipt/s)
  assert.match(page, /only calculations.*Too long without yielding.*about seven seconds of execution.*Waiting for input or a timer.*shell program.*catch the error.*return to the prompt.*startup\.lua/s)
  assert.match(page, /protected call.*pcall.*returned to the shell.*wrapped coroutine resumed.*correct sum and return values/s)
  assert.match(page, /local test.*ignored the warning.*about eight and a half seconds of active calculation in total.*other computer kept running.*Reboot.*affected computer.*glyph-startup.*glyph-docked/s)
  assert.match(tabs, /share its processing time.*loop runs in the background/s)
  assert.match(consoleGuide, /help time.*ignores the warning.*Reboot/s)
  assert.match(article(byGuide.get('glyph-time')), /Copy command help time.*sleep\(0\).*glyph-parallel/s)
  assert.equal(search('help time')[0].href, '#guide/glyph-time')
  assert.doesNotMatch(page + tabs + consoleGuide, /7\.059|8\.556|26\.3 ms/)
  assert.doesNotMatch(page + tabs + consoleGuide, /roughly a second of uninterrupted work|each tab gets its own processing time/i)
  assert.match(page, /if i % 100 == 0 then sleep\(0\) end.*smaller batches.*glyph-signals.*os\.pullEvent\(.+redstone.+\).*reading the input/s)
  assert.match(page, /Copy command help time.*100,000 simple additions.*500000/s)
  const batch = glyphPrograms['glyph-parallel'][2]
  assert.match(batch.code, /3000000, 100000.*for i = 1, limit.*total = \(total \+ i\) % 1000000.*i < limit and i % batch == 0 then sleep\(0\).*total == 500000/s)
  for (const term of ['Too long without yielding', 'sleep(0)', 'long loop', 'separate computers', 'Lua timeout', 'pcall'])
    assert.equal(search(term)[0].href, '#guide/glyph-parallel', term)
})

test('three spawned listeners share one event and a wrapped drive check resumes without writing', () => {
  const page = article(byGuide.get('glyph-parallel'))
  assert.match(page, /local Hytale server.*three functions received one event.*wrapped coroutine.*single shell/s)
  assert.match(page, /parallel.waitForAll.*spawn.*1 to 3.*roll_call.*all three listeners.*saved copy.*raises an error/s)
  assert.match(page, /coroutine.wrap.*startup.lua.*pause.*continue.*computer’s ID.*untouched/s)
  const [listeners, drive] = glyphPrograms['glyph-parallel']
  assert.match(listeners.code, /parallel.waitForAll\(function\(spawn\).*for i = 1, 3.*spawn\(function\(number\).*coroutine.yield\("roll_call"\).*total = total \+ number.*end, i\).*os.queueEvent\("roll_call"\).*total == 6/s)
  assert.equal(listeners.code.match(/os\.queueEvent/g).length, 1)
  assert.match(drive.code, /coroutine.wrap\(function\(\).*fs.exists\("startup.lua"\).*coroutine.yield\("pause"\).*return reply, os.getComputerID\(\).*check\(\).*check\("continue"\)/s)
  assert.doesNotMatch(drive.code, /fs\.(open|writeFile|delete)/)
  for (const term of ['spawn', 'parallel tasks', 'coroutine.wrap', 'coroutine.yield', 'os.queueEvent'])
    assert.equal(search(term)[0].href, '#guide/glyph-parallel', term)
  for (const id of ['completion', 'tabs', 'lua'])
    assert.match(article(byGuide.get('glyph-' + id)), /href="#guide\/glyph-parallel"/)
})

test('Pocket controls and the radio reference describe when a handheld stays connected', () => {
  const page = article(byGuide.get('glyph-console'))
  assert.match(page, /Pocket Terminal.*secondary action.*hotbar slots.*inventory storage.*keeps running.*same item.*session.*#guide\/glyph-pocket/s)
  assert.match(page, /Gilded Pocket Terminal.*href="#guide\/glyph-devices".*<kbd>back<\/kbd>/s)
  assert.match(page, /startup\.lua.*Saving the file does not restart.*Reboot/s)
  assert.match(glyphBills('Gilded Pocket Terminal', 1), /built-in radio.*hotbar or inventory storage.*screen closed/s)
  for (const id of ['glyph-console', 'glyph-startup', 'glyph-devices', 'glyph-equipment', 'glyph-tabs', 'glyph-radio']) {
    const html = article(byGuide.get(id))
    assert.match(html, /href="#guide\/glyph-pocket"/, id)
    assert.doesNotMatch(html, /keep (holding|the window open)|keep it in your hand|switching hotbar slots stops|while you hold/i)
  }
})

test('the Pocket guide separates its local drive from a radio message and a Dock copy', () => {
  const page = article(byGuide.get('glyph-pocket'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /own drive.*run id.*cd \/ and ls.*placed Terminal.*copy it to the Pocket/s)
  const steps = page.match(/<div class="steps">([\s\S]*?)<\/div>/)[1]
  assert.equal(steps.match(/href="#guide\/glyph-docked"/g)?.length, 1)
  assert.match(text, /Radios don’t share drives.*built-in radio.*standard Pocket.*equip Glyph_Radio.*modem on back/s)
  assert.match(text, /Listening on 1761.*Radio on top.*modem on top.*second example.*north gate.*cat mail/s)
  assert.match(article(byGuide.get('glyph-radio')), /listener writes.*mail.*Pocket’s own drive.*cat mail/s)
  for (const query of ['Pocket files', 'connect Pocket to Terminal'])
    assert.equal(search(query)[0].href, '#guide/glyph-pocket', query)
})

test('a Pocket starts fresh on return only for the same holder and a powered, unedited item', () => {
  const page = article(byGuide.get('glyph-pocket'))
  assert.match(page, /cp startup\.lua listen\.lua.*return it to your own hotbar or carried storage.*boots without opening.*runs from the beginning/s)
  assert.match(page, /shutdown.*stays off.*Pocket edited in a Disk Dock.*waits for you to open it.*different holder.*secondary action/s)
  const check = glyphPrograms['glyph-pocket'][2]
  assert.match(check.code, /assert\(fs\.exists\("mail"\)\).*print\("Pocket woke"\)/s)
  assert.equal(search('Pocket woke')[0].href, '#guide/glyph-pocket')
})

test('carried radio mail filters the message and never overwrites an existing file', () => {
  const page = article(byGuide.get('glyph-pocket'))
  assert.match(page, /second Pocket.*Save.*Saving does not restart.*Reboot.*Listening on 1761.*storage/s)
  assert.match(page, /cat mail.*north gate.*saved files remain.*longer than five seconds.*startup\.lua.*beginning.*Pocket woke.*cat mail.*north gate/s)
  const [listener, sender] = glyphPrograms['glyph-pocket']
  assert.match(listener.code, /wrap\("back"\).*open\(1761\).*pullEvent\("modem_message"\).*side == "back".*channel == 1761.*reply == 13.*payload == "north gate"/s)
  assert.match(listener.code, /close\(1761\).*assert\(not fs.exists\("mail"\).*fs.open\("mail", "w"\).*write\(payload\).*close\(\).*mail saved/s)
  assert.match(sender.code, /peripheral.find\("modem"\).*transmit\(1761, 13, "north gate"\)/s)
  assert.match(article(byGuide.get('glyph-radio')), /carried Pocket example.*1761.*north gate/s)
  for (const name of ['Pocket radio', 'Pocket programs', 'Pocket mail', '1761', 'north gate', 'cat mail'])
    assert.equal(search(name)[0].href, '#guide/glyph-pocket', name)
})

test('Runic Terminal explains the four built-ins, limits and operator permissions', () => {
  const page = article(byGuide.get('glyph-runic'))
  const shell = article(byGuide.get('glyph-shell'))
  for (const target of [page, shell]) {
    for (const command of ['commands', 'exec getpos', 'exec dimension', 'exec getblock ~ ~ ~', 'exec testforblock ~ ~1 ~ Water', 'exec testforblock ~1 ~ ~ Glyph_Rune_Relay'])
      assert.ok(target.includes('aria-label="Copy command ' + command + '"'), command)
  }
  assert.match(page, /no Workbench recipes.*X \+ 1.*same.*~1 ~ ~.*getpos.*dimension.*getblock.*testforblock/s)
  assert.match(page, /4,096 blocks.*16 commands.*Command not permitted.*512 characters/s)
  assert.match(page, /commands\.getDimension\(\).*Terminal’s world.*Omit the world name for local reads.*commands\.getBlockInfos.*X \+ 1.*Both corners count/s)
  assert.match(page, /infinite\.glyph\.commands.*unset.*operator’s permissions.*empty value to disable.*placed Runic Terminal.*reboot.*server restart.*current permissions.*no approval/s)
  assert.match(page, /simulated player.*infinite\.glyph\.commands.*kinetic\.inspect.*RailSpeed.*permitted subcommands.*Terminal’s world by default/s)
  assert.doesNotMatch(page + article(byGuide.get('glyph-relay')), /operator commands still need verification/i)
  assert.match(page, /15 seconds.*64 reply lines.*512 characters/s)
  const [check, pair, async] = glyphPrograms['glyph-runic']
  assert.match(check.code, /commands\.exec\("testforblock ~1 ~ ~ Glyph_Rune_Relay"\)/)
  assert.match(pair.code, /commands\.getBlockPosition.*getBlockInfo\(x, y, z, world\).*getBlockInfos\(x, y, z, x \+ 1, y, z\)/s)
  assert.match(async.code, /commands\.async\.dimension\(\).*id, worked, success, log, n.*task_complete.*id == task.*worked and success.*getDimension/s)
  for (const name of ['Runic Terminal', 'commands.exec', 'commands.getBlockInfos', 'task_complete', 'infinite.glyph.commands'])
    assert.equal(search(name)[0].href, '#guide/glyph-runic', name)
})

test('Runic entity selectors stay literal and separate from the four tested Lua programs', () => {
  const page = article(byGuide.get('glyph-runic'))
  const query = 'commands.getEntities("@e[type=hytale:chicken,distance=..10,sort=nearest,limit=2]")'
  assert.ok(page.includes('<code>' + query + '</code>'))
  assert.equal(glyphPrograms['glyph-runic'].length, 4)
  assert.ok(glyphPrograms['glyph-runic'].every(program => !program.code.includes('getEntities')))
  assert.doesNotMatch(article(byGuide.get('glyph-relay')), /commands\.getEntities/)
  const text = page.slice(page.indexOf('Find the nearest chickens')).replace(/<[^>]+>/g, '')
  assert.match(text, /two chickens within ten blocks.*nearest first.*area is loaded.*have access/s)
  for (const label of ['Player name or UUID', '@a', '@p', '@r', '@s', '@e', '@n', 'type=#hytale:npcs',
    'name', 'tag=hytale:living', 'gamemode', 'distance=2..10', 'dx, dy, dz', 'x_rotation, y_rotation', 'sort, limit'])
    assert.ok(text.includes(label), label)
  assert.match(text, /name filter matches displayName.*help commandsapi.*ipairs/s)
  assert.match(text, /no matches returns an empty table.*invalid selector raises a Lua error.*Too many results.*smaller limit.*NBT and scoreboard filters are unsupported/s)
  assert.match(text, /32-block radius and 128-result cap are gone.*chicken 36 blocks away.*130 loose item stacks/s)
  assert.match(text, /name.*hytale:chicken.*hytale:player.*displayName.*role.*username.*category.*id.*Pos.*X, Y and Z/s)
  assert.match(text, /tags.*matching tag to true.*entity\.tags\["hytale:living"\].*health.*maxHealth.*fraction.*Dropped items omit both fields/s)
  for (const term of ['commands.getEntities', 'entity selectors', 'hytale:chicken'])
    assert.equal(search(term)[0].href, '#guide/glyph-runic', term)
})

test('Runic entity searches rank accessible results across worlds unless scoped locally', () => {
  const page = article(byGuide.get('glyph-runic')).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')
  assert.match(page, /@e\[type=chicken,sort=nearest,limit=2\] searches loaded worlds.*two in total.*dimension.*Pos.*another loaded world.*Terminal’s world/s)
  assert.match(page, /@e\[type=chicken,distance=0\.\.\].*all distances.*Any distance filter.*x, y or z.*dx, dy or dz.*local.*never load terrain/)
  assert.match(page, /@s.*booted this session.*Terminal’s world.*without a player gives no match/)
  assert.match(page, /Claims exclude protected matches in each world before sorting, limiting or asking add-ons.*next search.*without a reboot/)
  assert.match(page, /type=Chicken for a native role.*type=#hytale:npcs for a group.*Server add-ons can supply extra public fields/)
  assert.match(page, /type=#hytale:vehicles.*boats and Rail Karts.*type=hytale:minecart.*type=projectile.*y_rotation=165\.\.-165/)
  assert.ok(page.includes('@e[type=item] found dropped stone in another world'))
  assert.match(page, /@e\[type=item,distance=0\.\.\].*only local drops.*hytale:item.*role.*Rock_Stone/)
  for (const term of ['distance=0..', 'entity dimension', 'help commandsapi'])
    assert.equal(search(term)[0].href, '#guide/glyph-runic', term)
})

test('the optional operator example checks for the settings command before reading RailSpeed', () => {
  const programs = glyphPrograms['glyph-runic']
  for (const example of programs.slice(0, 3)) assert.doesNotMatch(example.code, /kinetic/)
  const read = programs[3]
  assert.match(read.setup, /booted locally/)
  assert.equal(read.serverOption, '-Dinfinite.glyph.commands=kinetic')
  assert.ok(article(byGuide.get('glyph-runic')).includes('<samp>' + read.serverOption + '</samp>'))
  assert.match(read.code, /commands\.list\("kinetic"\).*name == "settings".*if not allowed then.*return.*local ok, lines = commands\.kinetic\.settings\(\s*"RailSpeed"\s*\).*print\(line\)/s)
  for (const term of ['commands.kinetic.settings', 'kinetic.inspect', 'Runic RailSpeed'])
    assert.equal(search(term)[0].href, '#guide/glyph-runic', term)
})

test('Rune Relay uses the opposite X offset and checks its persisted line before execution', () => {
  const page = article(byGuide.get('glyph-relay'))
  for (const id of ['glyph-relay', 'glyph-runic']) {
    const html = article(byGuide.get(id))
    assert.match(html, /Keep Y and Z the same.*Runic Terminal.*X = 17.*\+1 X.*−1 X.*Rune Relay.*X = 18/s)
  }
  assert.match(page, /its own block.*~-1 ~ ~.*front dial spins.*approved submission.*false.*full server restart.*no operator access/s)
  const [store, restore] = glyphPrograms['glyph-relay']
  assert.match(store.code, /peripheral\.find\("command"\).*testforblock ~-1 ~ ~ Glyph_Runic_Terminal.*old == "" or old == line.*setCommand\(line\).*runCommand\(\)/s)
  assert.match(restore.code, /getCommand\(\) ==.*testforblock ~-1 ~ ~ Glyph_Runic_Terminal.*runCommand\(\).*relay restored/s)
  assert.doesNotMatch(restore.code, /setCommand/)
  for (const name of ['Rune Relay', 'setCommand', 'getCommand', 'runCommand', 'command peripheral'])
    assert.equal(search(name)[0].href, '#guide/glyph-relay', name)
})

test('live screen text distinguishes the physical inks, Gilded console and visitor test', () => {
  const consoleGuide = article(byGuide.get('glyph-console'))
  assert.match(consoleGuide, /near the front of a placed Terminal or Display.*background and cursor.*RGB text with 8 bits per colour channel.*fractional values/s)
  const wall = article(byGuide.get('glyph-display'))
  assert.match(wall, /live screen.*backgrounds.*blinking cursor.*Gilded screens draw RGB text with 8 bits per colour channel.*getPaletteColor.*original fractions.*shades of grey/s)
  assert.match(wall, /8 × 6.*82 × 40.*normal grid at scale 1.*164 × 81.*464 × 144.*writing and scrolling tests ran on the server only/s)
  assert.doesNotMatch(wall + chapter('glyph'), /lettering is still in development/i)
  for (const term of ['screen face', 'in-world lettering', 'RGB text'])
    assert.equal(search(term)[0].href, '#guide/glyph-display', term)
})

test('the prompt keeps a bare exit open and points back to the definition after a failed call', () => {
  const page = article(byGuide.get('glyph-startup')).replace(/<[^>]+>/g, '')
  assert.match(page, /Use exit\(\) to leave Lua.*exit without parentheses.*reminder.*regular shell prompt.*exit closes the shell/s)
  assert.doesNotMatch(page, /or exit to leave Lua/)
  assert.match(page, /function price\(\) return cost \+ 5 end.*lua\[1\]:1.*marks under cost.*syntax error.*cost = 18.*price\(\).*23.*prcie\(\).*Did you mean price\?.*Up.*Blank lines.*Tab/s)
  for (const word of ['lua[1]', 'prompt error', 'price()']) assert.equal(search(word)[0].href, '#guide/glyph-startup')
})

test('the Lua prompt, startup order exercise and Disk switches are available from the startup guide', () => {
  const page = article(byGuide.get('glyph-startup'))
  for (const id of ['glyph-console', 'glyph-shell', 'glyph-disks', 'glyph-input', 'glyph-lua'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-startup"/, id)
  assert.match(page, /Keep values across lines in the Lua prompt.*Check which drive starts.*Use a fresh drive.*mkdir startup/s)
  assert.match(page, /server test ran .*startup\.lua.*then .*startup\/10-start\.lua.*startup\/20-check\.lua.*boot order ok/s)
  for (const id of ['glyph', 'glyph-shell', 'glyph-startup', 'glyph-console', 'glyph-input', 'glyph-disks'])
    assert.doesNotMatch(article(byGuide.get(id)), /next package|full boot order is under test/i, id)
  assert.match(page, /<kbd>lua&gt;<\/kbd>.*<kbd>x = 6<\/kbd>.*<kbd>x \* 7<\/kbd>.*<strong>42<\/strong>.*exit\(\).*only for its own line/s)
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /periph.*shell prompt.*Press Tab or click the suggestion at the bottom left.*peripherals.*Prev and Next.*Up and Down.*earlier lines.*Shift\+Tab.*Prev.*Tools.*Keys.*Up.*Down.*Tab.*shell.autocomplete.*lua.autocomplete.*shell.autocomplete_hidden/s)
  assert.match(text, /startup\.lua first when present.*alphabetical order.*dot-prefixed files.*10-start\.lua.*20-check\.lua.*Local startup is on by default/s)
  assert.match(text, /Only boot from a trusted Disk.*allow_disk_startup false.*before connecting.*Disk stays mounted.*allow_disk_startup true.*start from the Disk again/s)
  for (const target of [page, article(byGuide.get('glyph-shell'))]) {
    for (const cmd of ['lua', 'set shell.allow_startup false', 'set shell.allow_startup true',
      'set shell.allow_disk_startup true', 'set shell.allow_disk_startup false'])
      assert.ok(target.includes('aria-label="Copy command ' + cmd + '"'), cmd)
  }
  for (const cmd of ['x = 6', 'x * 7', 'exit()']) assert.ok(page.includes('aria-label="Copy command ' + cmd + '"'), cmd)
  const [start, add, check] = glyphPrograms['glyph-startup']
  assert.equal(start.code, '_G.order = "a"')
  assert.equal(add.code, '_G.order = order .. "b"')
  assert.match(check.code, /order == "ab".*boot order ok/s)
  for (const term of ['interactive Lua', 'Lua prompt', 'startup order', 'shell.allow_disk_startup', 'shell.autocomplete_hidden', 'lua.autocomplete'])
    assert.equal(search(term)[0].href, '#guide/glyph-startup', term)
})

test('startup changes and parked GPS hosts are documented together', () => {
  for (const id of ['glyph', 'glyph-startup', 'glyph-shell', 'glyph-operators', 'glyph-ports', 'glyph-disks', 'glyph-gps']) {
    const page = article(byGuide.get(id))
    assert.doesNotMatch(page, /Unreleased|playtest ZIP/)
    assert.doesNotMatch(page, /next build|later server-tested build|server-tested (?:Rover )?preview|in the preview|for the preview|ZIP still uses|after the startup update/i, id)
    assert.doesNotMatch(page, /Rover or Pocket Terminal shows|Disk startup is off by default|Disk startup remains opt-in|visible files in startup\//i, id)
  }
})

test('placed computer Auto-start is separate from choosing local and Disk startup files', () => {
  const text = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(text('console'), /ordinary or Gilded Terminal.*boots before you press F.*Auto-start.*Tools/s)
  assert.match(text('startup'), /including a Rover.*operator.*Tools.*Auto-start on.*Auto-start off.*Runic Terminal still needs approval.*area loads.*cannot keep the area loaded/s)
  assert.match(text('startup'), /Auto-start off before shutting down.*shutdown leaves the computer off.*owner and a guest.*powered off before the server restarted.*enabled Terminal ran startup\.lua before anyone pressed F.*Gilded Terminal with Auto-start off stayed off/s)
  assert.match(text('startup'), /Auto-start controls when.*shell settings.*files.*trusted Disk.*shell\.allow_disk_startup/s)
  assert.equal(search('Auto-start')[0].href, '#guide/glyph-startup')
})

test('the startup guide explains Disk priority before running startup files in alphabetical order', () => {
  const text = article(byGuide.get('glyph-startup')).replace(/<[^>]+>/g, '')
  assert.doesNotMatch(text, /Disk startup is off by default|skipping folders and names beginning with a dot|skipped \.ignore\.lua/i)
  assert.match(text, /Disk startup defaults to on for ordinary and Gilded Terminals, Rovers and Pocket Terminals, and off for Runic Terminals.*saved setting overrides the default before boot/)
  assert.match(text, /Both Pocket models booted from a Dock below a Script Stand/)
  assert.match(text, /first bootable Dock in peripheral order.*right Dock before the left.*disk10 supplied the program.*disk9 was skipped.*empty startup\/ folder.*skips local files and later Docks/)
  assert.match(text, /Check the file order.*file named startup takes precedence over startup\.lua.*startup\/ is a folder.*startup\.lua first when present.*alphabetical order.*dot-prefixed files.*spaces.*30 end\.lua.*skips subfolders.*set list\.show_hidden true.*list \/startup/s)
  for (const term of ['bootable Dock', 'Disk priority', 'local boot'])
    assert.equal(search(term)[0].href, '#guide/glyph-startup', term)
})

test('upgrading keeps explicit Disk boot choices and applies defaults to computers without one', () => {
  const startup = article(byGuide.get('glyph-startup'))
  const text = startup.replace(/<[^>]+>/g, '')
  assert.match(text, /Before upgrading.*set shell\.allow_disk_startup false.*before the upgrade.*already shows false.*old default.*explicit true or false survives.*unrelated setting.*motd\.enable.*server default/)
  assert.match(startup, /Before upgrading.*href="#guide\/glyph-operators"/)
  assert.match(article(byGuide.get('glyph')), /Before upgrading a shared workshop.*href="#guide\/glyph-startup".*Runic Terminals.*set shell\.allow_disk_startup false.*hidden files/)
  assert.match(text, /list \/disk\/startup.*server upgrade test.*local startup\/\.hidden ran only on local boots/)
  const admin = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '')
  assert.match(admin, /Check existing computers.*Terminal, a Rover and a Gilded Terminal.*only motd\.enable saved.*accessible Disk.*local-only server default.*all three used local files/)
  assert.match(admin, /Runic Terminal stayed local unless Disk startup was explicitly enabled.*saved true.*allowed Disk boot with the local-only default/)
  assert.equal(search('Disk startup after upgrade')[0].href, '#guide/glyph-startup')
})

test('a shared Disk can stay mounted with wired startup disabled', () => {
  const startup = article(byGuide.get('glyph-startup'))
  const ports = article(byGuide.get('glyph-ports'))
  const read = page => page.replace(/<[^>]+>/g, '')
  assert.match(startup, /Share files.*href="#guide\/glyph-ports"/)
  assert.match(read(startup), /set shell\.allow_disk_startup false on each computer before connecting.*local startup enabled.*Reboot.*starts locally.*Disk stays mounted.*trust the Disk and everyone who can edit it.*set shell\.allow_disk_startup true.*reboot/)
  assert.match(ports, /Start from a wired Disk.*href="#guide\/glyph-startup"/)
  assert.match(read(ports), /local server test connected a Terminal.*two Link Ports joined by Data Cable.*Disk startup enabled.*Disk’s program.*access to the Dock was denied.*only cable was cut.*next boot ran local files.*Restoring access or repairing the cable.*same Disk’s program on the following boot/)
  for (const term of ['shared Dock startup', 'boot from a wired Disk'])
    assert.equal(search(term)[0].href, '#guide/glyph-startup', term)
})

test('shared Dock instructions cover both switches, host defaults and saved overrides', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(read('startup'), /set shell\.allow_startup false and set shell\.allow_disk_startup false as separate commands.*set shell\.allow_startup true/)
  assert.match(read('operators'), /Before sharing Disk Docks.*only trusted Disks.*-Dinfinite\.glyph\.defaultComputerSettings=shell\.allow_disk_startup=false before -jar.*before the first boot.*saved choice in \.settings overrides.*Before connecting the Docks.*set shell\.allow_disk_startup false/)
  assert.match(read('operators'), /Disk startup test.*both Pocket models on stands used local files.*the Disk with the usual settings/)
  assert.match(read('shell'), /Before sharing a Dock.*set shell\.allow_disk_startup false.*only trusted Disks/)
  assert.match(read('disks'), /set shell\.allow_disk_startup false before connecting a shared Dock.*only trusted Disks.*Place a Disk Dock/)
  for (const id of ['shell', 'startup']) {
    assert.match(read(id), /Skip Disk startup.*before sharing a Dock.*open files on a mounted Disk/)
    assert.doesNotMatch(read(id), /Restore the default of ignoring Disk startup/)
  }
  assert.match(read('docked'), /set shell\.allow_disk_startup false before connecting the Dock/)
  assert.match(read('disks'), /Try the check at startup.*set shell\.allow_disk_startup false.*Workshop Disk.*Reboot/)
  assert.match(glyphPrograms['glyph-startup'][2].setup, /set shell\.allow_disk_startup false.*Reboot/)
})

test('handbook commands use topic prefixes and distinguish the index from its named pages', () => {
  assert.equal(topics.length, 114)
  assert.deepEqual(topics, [...new Set(topics)].sort())
  assert.ok(!topics.includes('index'))
  for (const name of topics) assert.ok(matchingTopics(name).found.includes(name), name)
  assert.deepEqual(matchingTopics(' mod ').found, ['modems'])
  assert.deepEqual(matchingTopics('mot').found, ['motd'])
  assert.deepEqual(matchingTopics('R').found, topics.filter(name => name.startsWith('r')))
  assert.deepEqual(matchingTopics('dems').found, [])
  assert.match(matchingTopics('zzz').message, /No matching topics/)
  const rom = article(byGuide.get('glyph-rom'))
  assert.match(rom, /114 named pages.*separate entry.*help index r.*help index mod.*help modems.*north gate.*1761/s)
  assert.match(rom, /Keys.*Right.*Left.*Q.*Gilded Pocket.*right half.*scroll down.*left half.*scroll up.*last page.*prompt/s)
  assert.match(rom, /cc.strings.*wrap\(text, width\).*term.getSize/s)
  assert.equal(search('in-game handbook')[0].href, '#guide/glyph-rom')
  for (const [id, names] of Object.entries({
    console: ['intro', 'programming'], radio: ['modems', 'radio'], pocket: ['pocket'],
    devices: ['peripherals', 'peripheral'], sharing: ['peripherals', 'peripheral'], repeat: ['repeat', 'rednet'],
    press: ['printers'], wheat: ['orchard'], disks: ['disk', 'drives', 'fs'], display: ['monitor', 'monitors'],
  })) {
    const page = article(byGuide.get('glyph-' + id))
    assert.match(page, /href="#guide\/glyph-rom"/)
    for (const name of names) {
      assert.ok(topics.includes(name), name)
      assert.ok(page.includes('aria-label="Copy command help ' + name + '"'), name)
    }
  }
})

test('handbook line controls, headings and local pages stay distinct', () => {
  const rom = article(byGuide.get('glyph-rom'))
  for (const command of ['help help', 'help whatsnew']) {
    for (const page of [rom, article(byGuide.get('glyph-shell'))])
      assert.ok(page.includes('aria-label="Copy command ' + command + '"'), command)
  }
  assert.match(rom, /PgUp.*PgDn.*one line.*Home.*End.*wraps the text again/s)
  assert.match(rom, /right half.*page.*scroll down.*one line.*left half.*page.*scroll up.*one line/s)
  assert.match(rom, /Workshop notes.*Chat rooms.*mkdir guide.*harvest\.md.*# Picking.*backticks.*help\.setPath.*\/guide:\/rom\/help.*help harvest.*intro\.txt.*restored the original path/s)
  for (const term of ['handbook headings', 'help.setPath', 'help PgDn'])
    assert.equal(search(term)[0].href, '#guide/glyph-rom')
})

test('shell settings apply per computer, including saved Disk boot choices', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  const admin = read('operators')
  assert.match(admin, /-Dinfinite\.glyph\.defaultComputerSettings=list\.show_hidden=true,motd\.enable=false.*before -jar.*each boot.*\.settings.*saved choice wins/s)
  assert.match(admin, /number.*true.*false.*nil.*plain text.*Invalid entries.*_CC_DEFAULT_SETTINGS.*private data/s)
  assert.match(read('files'), /list hides files and folders.*set list\.show_hidden true.*list \/.*\.settings.*ls.*set list\.show_hidden false.*Tab suggestions/s)
  assert.match(read('rom'), /test\.mode false.*\.settings.*server defaults first.*saved settings on this computer/s)
  assert.match(read('tabs'), /set bios\.use_multishell false.*Reboot.*hidden.*set bios\.use_multishell true.*reboot again/s)
  const startup = read('startup')
  assert.match(startup, /lua\.function_args.*parameter names by default.*Source locations start hidden.*set lua\.function_source true/s)
  assert.match(startup, /set bios\.strict_globals true.*shell or os\.run.*Attempt to create global unplanned.*local unplanned = 7.*_G\.example = 77.*strict_globals false/s)
  assert.match(startup, /saved setting overrides the default.*shell\.allow_disk_startup false.*trust the Disk.*shell\.allow_disk_startup true/s)
  for (const [name, id] of [
    ['defaultComputerSettings', 'operators'], ['_CC_DEFAULT_SETTINGS', 'operators'], ['.settings', 'rom'],
    ['list.show_hidden', 'files'], ['hidden files', 'files'], ['bios.use_multishell', 'tabs'],
    ['bios.strict_globals', 'startup'], ['lua.function_args', 'startup'], ['lua.function_source', 'startup'],
    ['edit.default_extension', 'editor'], ['paint.default_extension', 'paint'], ['motd.enable', 'rom'],
  ]) assert.equal(search(name)[0].href, '#guide/glyph-' + id, name)
})

test('new names use configurable suffixes while existing files and dotted paths keep their names', () => {
  const editor = article(byGuide.get('glyph-editor')).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(editor, /edit main.*edit --screen main.*main\.lua.*edit\.default_extension txt.*notes\.txt.*Existing files and paths with a dot anywhere keep their names/s)
  assert.match(editor, /settings\.set\("edit\.default_extension", ""\).*settings\.save\(\).*edit plain.*exact name plain/s)
  const paint = article(byGuide.get('glyph-paint')).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(paint, /paint crest adds \.nfp.*paths containing a dot keep their names.*settings\.set\("paint\.default_extension", ""\).*settings\.save\(\)/s)
})

test('the Transfer notice concerns receipt and can be disabled separately from file size limits', () => {
  const input = article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, '')
  const admin = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '')
  assert.match(input, /Transfer unread\. Run import and try again.*destination with ls first.*five seconds.*batch\.getFiles\(\).*never saves a file.*send import.*Transfer again/s)
  assert.match(admin, /-Dinfinite\.glyph\.uploadNagDelay=5.*getFiles\(\).*0 to 60 seconds.*Zero turns off.*unread Transfer reminder/s)
  assert.equal(search('Transfer unread')[0].href, '#guide/glyph-input')
  assert.equal(search('uploadNagDelay')[0].href, '#guide/glyph-operators')
})

test('shell settings can be copied from both the topic guide and command reference', () => {
  const shell = article(byGuide.get('glyph-shell'))
  for (const [id, commands] of Object.entries({
    files: ['set list.show_hidden true', 'set list.show_hidden false'],
    rom: ['set motd.enable false', 'set motd.enable true'],
    tabs: ['set bios.use_multishell false', 'set bios.use_multishell true'],
    startup: ['set bios.strict_globals true', 'set bios.strict_globals false', 'set lua.function_source true', 'set lua.function_args true'],
    editor: ['edit main', 'set edit.default_extension txt', 'set edit.default_extension nil'],
    paint: ['set paint.default_extension'],
  })) {
    const topic = article(byGuide.get('glyph-' + id))
    for (const command of commands) {
      const label = 'aria-label="Copy command ' + command + '"'
      for (const page of [shell, topic]) assert.equal(page.split(label).length, 2, command)
    }
  }
})

test('custom workshop messages use a new text file and preserve the previous setting', () => {
  const rom = article(byGuide.get('glyph-rom'))
  assert.match(rom, /help motd.*Note the old setting.*news.txt.*one line.*next.*set motd.path \/news.txt.*one line at random.*Blank lines count.*missingno.*seasonal greeting.*set motd.path nil.*\/rom\/motd.txt.*custom path/s)
  assert.match(rom, /\/rom\/motd\.txt:\/motd\.txt.*except on Pocket Terminals.*set motd\.enable true.*set motd\.enable false.*\/news\.txt:\/tips\.txt/s)
  for (const page of [rom, article(byGuide.get('glyph-shell'))]) {
    for (const command of ['help motd', 'set motd.path', 'set motd.path /news.txt', 'motd', 'set motd.path nil'])
      assert.ok(page.includes('aria-label="Copy command ' + command + '"'), command)
    assert.doesNotMatch(page, /Show a tip about starting a program at boot/)
  }
  for (const query of ['motd.path', 'news.txt', 'message of the day'])
    assert.equal(search(query)[0].href, '#guide/glyph-rom', query)
})

test('ROM and shell have the same copyable help, settings and label commands', () => {
  const rom = article(byGuide.get('glyph-rom'))
  assert.match(rom, /local Hytale server test confirmed help monitor, aliases and quoted arguments/)
  for (const page of [rom, article(byGuide.get('glyph-shell'))]) {
    for (const input of ['help index', 'help index mod', 'help index r', 'help modems', 'help radio', 'help orchard',
      'help pocket', 'help printers', 'help fs', 'help io', 'help rednet', 'help monitor', 'help repeat', 'help set', 'help rom', 'help programs',
      'list rom', 'type rom/help/intro.txt', 'about', 'apis', 'hello "two words"', 'motd', 'rename old.lua new.lua',
      'label get', 'label set "North Mill"', 'label clear', 'set', 'set test.mode', 'set test.mode false', 'set test.mode nil'])
      assert.ok(page.includes('aria-label="Copy command ' + esc(input) + '"'), input)
  }
  assert.match(rom, /read-only.*shell\.path.*current folder.*rom\/programs.*fun.*rednet.*turtle.*pocket.*Gilded.*advanced/s)
  assert.match(rom, /shell\.resolveProgram.*rom\/programs\/list.lua.*double quotes.*shell\.run.*shell\.execute/s)
  const [files, say, call] = glyphPrograms['glyph-rom']
  assert.match(files.code, /fs\.isReadOnly\("rom"\).*shell\.resolveProgram\("ls"\).*help\.lookup\("rednet"\)/s)
  assert.match(say.code, /arg\[1\] == "two words".*arg\[2\] == nil/s)
  assert.match(call.code, /shell\.execute\("say", "two words"\).*shell\.run\('say "two words"'\)/s)
  for (const term of ['ROM', 'quoted arguments', 'shell.path', 'shell.execute', 'help.lookup'])
    assert.equal(search(term)[0].href, '#guide/glyph-rom', term)
})

test('a nested prompt restores shortcuts and menu programs can choose a value or position', () => {
  const page = article(byGuide.get('glyph-rom'))
  for (const input of ['shell', 'cd /rom', 'alias here list', 'here', 'exit'])
    assert.ok(page.includes('aria-label="Copy command ' + input + '"'), input)
  assert.match(page, /previous folder and shortcuts.*Files you create.*stay on the computer/s)
  for (const phrase of ['nested shell', 'temporary shortcut', 'alias here list'])
    assert.equal(search(phrase)[0].href, '#guide/glyph-rom', phrase)
  const editor = article(byGuide.get('glyph-editor'))
  assert.match(editor, /cc\.internal\.menu.*handle_event.*selected entry.*handle_index.*position.*counting from 1.*Ctrl.*Escape.*false/s)
  for (const phrase of ['cc.internal.menu', 'handle_index', 'handle_event'])
    assert.equal(search(phrase)[0].href, '#guide/glyph-editor', phrase)
})

test('module examples load relative helpers, preserve false and guard the binary update', () => {
  const page = article(byGuide.get('glyph-modules'))
  assert.match(article(byGuide.get('glyph')), /href="#guide\/glyph-modules".*Lua helpers/s)
  assert.match(page, /Coverage is partial.*settings.load.*true.*skipped.*settings.get.*backup/s)
  assert.match(page, /local Hytale test.*settings\.get\(.+?x.+?\).*returned.*7.*settings\.get\(.+?msg.+?\).*returned.*gate.*skipped the invalid entry/s)
  assert.match(page, /cc.pretty.*function_args=true.*function_source=true.*href="#guide\/glyph-paint"/s)
  for (const term of ['settings.load', 'mixed settings', 'settings recovery', 'function_args', 'function_source'])
    assert.equal(search(term)[0].href, '#guide/glyph-modules', term)
  assert.match(page, /nine built-in modules.*passed.*local Hytale server tests.*creation time after a restart/s)
  assert.match(page, /href="#guide\/glyph-speaker".*<th scope="row">cc\.audio\.dfpwm<\/th>/s)
  for (const id of ['strings', 'expect', 'base64', 'require', 'completion', 'shell.completion', 'pretty', 'image.nft']) {
    const name = 'cc.' + id
    assert.ok(page.includes('<th scope="row">' + name + '</th>'))
    assert.equal(search(name)[0].href, '#guide/glyph-modules', name)
  }
  assert.match(page, /jobs\/sign.*title\/init\.lua.*settings.getDetails.*false.*created.*modified.*milliseconds.*w\+b.*clears an existing file.*r\+b/s)
  const [format, helper, caller, settings, bytes] = glyphPrograms['glyph-modules']
  assert.match(format.code, /require\("cc.strings"\).*require\("cc.base64"\).*ensure_width.*encode.*decode/s)
  assert.match(helper.title, /jobs\/title.lua/)
  assert.match(caller.code, /require\("title"\).*title\("Mill"\)/s)
  assert.match(settings.code, /default = true.*settings.getDetails.*info.changed and info.value == false/s)
  assert.match(bytes.code, /not fs\.exists.*"w\+b".*write\(255\).*write\(0\).*f.close.*"r\+b".*seek\("set", 1\).*write\(7\).*g.close.*fs.attributes.*modified >= a.created/s)
})

test('optional server libraries use add-on names and a separate require cache per program', () => {
  const page = article(byGuide.get('glyph-modules'))
  assert.match(page, /Each program has its own .*require.* cache.*same program reuses the loaded module/s)
  assert.match(page, /libraries are optional.*server add-on can provide a global API, a module for .*require.*, or both.*add-on’s guide.*exact names and functions/s)
  assert.match(page, /removes a library.*stop working immediately.*functions you saved.*Reboot.*new or replacement library/s)
  for (const term of ['server library', 'require cache', 'add-on Lua library'])
    assert.equal(search(term)[0].href, '#guide/glyph-modules', term)
})

test('separate ROM environments read the two channel constants without opening a modem', () => {
  const page = article(byGuide.get('glyph-modules'))
  assert.match(page, /fresh environment.*loadfile.*five-block gap.*without sending/s)
  const sample = glyphPrograms['glyph-modules'].find(p => p.code.includes('fromRom'))
  assert.match(sample.code, /function fromRom.*setmetatable.*__index = _G.*rom\/apis\/.*loadfile\(path, "t", env\).*return run\(\)/s)
  for (const name of ['vector', 'gps', 'rednet']) {
    assert.ok(sample.code.includes('fromRom("' + name + '")'))
    assert.equal(search('rom/apis/' + name + '.lua')[0].href, '#guide/glyph-modules')
  }
  assert.match(sample.code, /v.new\(3, 0, 4\).*gap:length\(\).*fix.CHANNEL_GPS.*net.CHANNEL_REPEAT/s)
  assert.match(sample.result, /5 blocks.*65534.*65533/s)
  assert.doesNotMatch(sample.code, /\.open\(|\.transmit\(|\.send\(/)
})

test('the device list distinguishes peripheral names, native types, radio range and local build requirements', () => {
  const page = article(byGuide.get('glyph-devices'))
  const types = Array.from(page.matchAll(/<th scope="row">(\w+)<\/th>/g), m => m[1])
  assert.deepEqual(types, 'monitor modem drive printer speaker redstone_relay command computer turtle inventory energy_storage fluid_storage kinetic workbench'.split(' '))
  assert.match(page, /Rune Relay.*command.*Signal Relay.*redstone_relay/s)
  assert.match(page, /workbench<\/th>.*Workbench fitted.*Rover/s)
  assert.match(page, /peripherals.*left.*monitor.*Link Port.*Data Cable/s)
  assert.match(page, /64 blocks.*same world.*Rift Radio.*either end.*same server.*active in loaded worlds.*back.*modem/s)
  assert.doesNotMatch(page, /Both ends must be loaded in the same world/)
  assert.match(page, /Separate analogue outputs.*Infinite API.*Infinite Signals.*0 to 15/s)
  for (const term of ['analogue outputs', 'redstone_relay', ...types.map(t => 'Glyph ' + t)])
    assert.equal(search(term)[0].href, '#guide/glyph-devices', term)
})

test('fluid transfers preserve the connected face’s tank numbers and share one limit across Basin feeds', () => {
  const html = article(byGuide.get('glyph-devices'))
  const text = html.replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(text, /empty Basin on its left.*Mechanical Fluid Tank.*1,250 mB of Water on its right.*fluid_storage/s)
  for (const expression of ['basin = assert(peripheral.wrap("left"))', 'water = assert(peripheral.wrap("right"))',
    'water.pushFluid("left",1250,"Water")', 'water.pullFluid("left",nil,"Water")',
    'for slot, tank in pairs(basin.tanks()) do print(slot, tank.name, tank.amount, tank.capacity) end'])
    assert.ok(html.includes('<strong>' + esc(expression) + '</strong>'), expression)
  assert.match(text, /1,000 mB in slot 3 and 250 mB in slot 4.*physical slot on the connected face.*Empty slots are nil.*ipairs would stop/s)
  assert.match(text, /Basin’s own orientation.*above the Basin.*slots 1 and 2.*below.*slots 3 and 4.*check tank\.name.*amount each call actually returns/s)
  assert.match(text, /nil.*uncapped.*skipped the Lava.*Water from slot 4.*Omit the third argument.*one liquid/s)
  assert.match(text, /full or incompatible destination returns 0.*missing target.*invalid fluid name.*zero or less raises a Lua error.*claim can block transfers in both directions/s)
  assert.match(text, /assembled Circuitry Refinery.*slot 1 can be empty while slot 2 holds the feed.*tanks\(\) again.*hid slot 2.*same 300 mB/s)
  assert.match(article(byGuide.get('glyph-ports')), /href="#guide\/glyph-devices">move Water into a Basin/)
  for (const term of ['fluid_storage', 'basin.tanks', 'pushFluid', 'pullFluid', 'Glyph shared pipes'])
    assert.equal(search(term)[0].href, '#guide/glyph-devices', term)
})

test('the Display planner keeps the chosen tile across changes of wall size and grid', () => {
  const page = article(byGuide.get('glyph-display'))
  assert.match(page, /name="columns".*<option>32<\/option>.*name="rows".*<option>32<\/option>/s)
  let checked = { value: '8,6' }
  const values = { columns: 32, rows: 32, scale: 0.5, fine: 0 }
  const grid = { style: { setProperty() {} }, querySelector: () => checked }
  const status = {}
  const panel = { querySelector(selector) {
    if (selector === '[data-tile-picker]') return grid
    if (selector === '[role=status]') return status
    return { value: values[selector.split('"')[1]] }
  } }
  updateGlyphWall(panel, 'columns')
  assert.match(grid.innerHTML, /Tile column.*<option selected>8<\/option>.*Tile row.*<option selected>6<\/option>/s)
  assert.equal(grid.className, 'benchInputs')
  checked = null
  values.tileColumn = values.tileRow = 32
  updateGlyphWall(panel, 'tileRow')
  assert.match(status.innerHTML, /676 × 451 characters.*22 × 15.*Tile 1024.*\(676, 451\)/s)
  values.fine = 1
  updateGlyphWall(panel, 'fine')
  assert.match(status.innerHTML, /1856 × 768 characters.*58 × 24.*Tile 1024.*\(1856, 768\)/s)
  values.columns = 8
  values.rows = 6
  updateGlyphWall(panel, 'rows')
  assert.equal(grid.className, 'glyphTiles')
  assert.match(grid.innerHTML, /Tile 48, column 8, row 6" checked/)
  assert.match(status.innerHTML, /464 × 144 characters.*Tile 48/s)

  // A single oversize dimension needs selectors. Keep the other coordinate intact.
  for (const [changed, columns, rows] of [['columns', 9, 6], ['rows', 8, 7]]) {
    checked = { value: '8,6' }
    Object.assign(values, { columns, rows })
    updateGlyphWall(panel, changed)
    assert.equal(grid.className, 'benchInputs')
    assert.match(grid.innerHTML, /name="tileColumn".*<option selected>8<\/option>.*name="tileRow".*<option selected>6<\/option>/s)
    checked = null
    Object.assign(values, { tileColumn: columns, tileRow: rows, columns: 8, rows: 6 })
    updateGlyphWall(panel, changed)
    assert.match(grid.innerHTML, /Tile 48, column 8, row 6" checked/)
  }
})

test('the guide distinguishes configurable server limits from defaults', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(read('display'), /displayWidth.*displayHeight.*32 × 32.*676 × 451.*1,856 × 768.*screenDistance.*1,024 blocks/s)
  assert.match(read('speaker'), /eight notes.*maxNotesPerTick.*next tick/s)
  assert.match(read('disks'), /disk.getID.*same capacity.*diskSpace.*computerSpace.*10,000,000.*stay readable/s)
  assert.match(read('display'), /splits into separate walls.*3 × 2.*2 × 1.*column 32 and row 32.*tile 1,024.*\(676, 451\).*Client performance.*unverified/s)
  assert.match(read('display'), /raising the limit from 8 × 6 to 32 × 32.*isolated 8 × 6 wall intact.*both corner letters.*cursor position, ink and blink.*actual dimensions clears its text/s)
  assert.match(read('display'), /Raising the server limit alone kept the test wall intact.*actual grid size clears the entire wall/s)
  assert.match(read('operators'), /before -jar.*-Dinfinite\.glyph\.screenDistance=24.*24 blocks.*eight blocks/s)
  for (const [name, page] of [
    ['displayWidth', 'display'], ['displayHeight', 'display'], ['screenDistance', 'display'], ['displayBandwidth', 'display'],
    ['maxNotesPerTick', 'speaker'], ['computerSpace', 'disks'], ['diskSpace', 'disks'],
  ]) {
    for (const query of [name, 'infinite.glyph.' + name]) assert.equal(search(query)[0].href, '#guide/glyph-' + page, query)
  }
})

test('server access controls separate Runic permission, relay discovery and HTTP rules', () => {
  const page = article(byGuide.get('glyph-operators'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /Server access.*restrict Runic Terminals.*hide Rune Relays.*turn off the HTTP API.*limit approved web services/)
  assert.doesNotMatch(text, /staged (?:local )?package|handover ZIP.*earlier build/i)
  assert.doesNotMatch(text, /Preview · (?:turn off the HTTP API|hide Rune Relays|restrict Runic Terminal access)|public read-only queries/)
  for (const name of ['httpEnabled', 'commandBlockEnabled', 'commandRequireCreative']) {
    for (const value of [true, false]) assert.ok(text.includes('-Dinfinite.glyph.' + name + '=' + value))
    for (const term of [name, 'infinite.glyph.' + name]) assert.equal(search(term)[0].href, '#guide/glyph-operators', term)
  }
  assert.match(text, /Turn off the HTTP API.*default .*httpEnabled=true.*Lua http table.*available/)
  assert.match(text, /httpEnabled=false removes the table even for approved services.*wget.*pastebin.*API is disabled/)
  assert.match(page, /Hide Rune Relays.*commandBlockEnabled=true.*href="#guide\/glyph-relay"/s)
  assert.match(text, /command peripheral.*commandBlockEnabled=false.*only Rune Relays.*adjacent computers.*Link Ports and Data Cable.*Other devices.*Runic Terminal’s own commands remain available/)
  assert.match(text, /Restrict Runic Terminal access.*infinite\.glyph\.commands permission is required.*commandRequireCreative=false.*authorised players in Adventure/)
  assert.match(text, /commandRequireCreative=true.*both Creative mode and permission.*including for remote viewing/)
  assert.match(text, /infinite\.glyph\.commands is unset.*approving operator has permission.*commands=.*empty value.*disable native commands.*commands=kinetic.*Rune Relay.*explicit command list.*online in the same world/)
})

test('operator settings keep web access, request limits and device logs separate', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  const settings = read('operators')
  assert.doesNotMatch(settings, /Preview · (?:limit HTTP requests|limit WebSockets|log add-on errors)/)
  assert.match(settings, /unset permits public destinations.*Private addresses are denied by default.*explicit approvals.*Limit HTTP requests.*With web access enabled/s)
  assert.match(settings, /httpMaxRequests=16.*16 active requests per computer.*0 to remove the per-computer cap.*32 connections.*HTTP and WebSockets.*512 requests/)
  assert.match(settings, /cap set to 0.*32 requests ran at once.*33rd started when a slot opened/)
  assert.match(settings, /httpMaxWebsockets=4 per computer.*minimum is 1.*own socket count.*keeping approved HTTP requests available.*httpWebsocketEnabled=false.*Neither setting grants access/)
  assert.match(settings, /logs unexpected exceptions.*logComputerErrors=false.*Lua still reports “Peripheral call failed”.*logs provider shutdowns and worker failures/)
  for (const key of ['httpMaxRequests', 'httpMaxWebsockets', 'httpWebsocketEnabled', 'logComputerErrors']) {
    assert.ok(settings.includes('-Dinfinite.glyph.' + key + '='))
    for (const term of [key, 'infinite.glyph.' + key]) assert.equal(search(term)[0].href, '#guide/glyph-operators', term)
  }
  assert.match(read('devices'), /Peripheral call failed.*server log.*turn off logging for unexpected add-on errors.*Lua error stays the same/)
})

test('generic method restrictions distinguish inventory calls from printing and Rover actions', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  const options = read('operators')
  assert.match(options, /Limit peripheral methods.*group#method.*Separate entries with commas.*inventory.*Field Case.*fluid_storage.*energy_storage.*kinetic.*every method individually.*removes that type/)
  assert.ok(options.includes('-Dinfinite.glyph.disabledGenericMethods=inventory#pushItems,inventory#pullItems,fluid_storage'))
  assert.match(options, /both item transfer methods.*entire fluid group.*size and list.*direct and cabled peripherals.*Rover actions.*player’s inventory stay unchanged/)
  assert.match(options, /energy_storage#getEnergy.*server test.*getEnergyCapacity.*capacity/)
  const devices = read('devices')
  assert.doesNotMatch(options + devices, /Preview · (?:limit peripheral methods|missing methods)|proposed setting/)
  assert.match(devices, /missing methods.*peripherals.*types.*peripheral\.getMethods\(name\).*port\.getMethodsRemote\(name\).*individual methods or a whole type/)
  assert.match(devices, /server test.*directly connected Press.*cabled Press.*printer.*inventory was hidden.*ink and paper.*pushItems and pullItems.*size and list/)
  for (const name of ['disabledGenericMethods', 'infinite.glyph.disabledGenericMethods', 'inventory#pushItems', 'inventory#pullItems'])
    assert.equal(search(name)[0].href, '#guide/glyph-operators', name)
  assert.equal(search('missing methods')[0].href, '#guide/glyph-devices')
})

test('Lua workers can run separate computers concurrently while tabs share time', () => {
  const page = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '')
  assert.doesNotMatch(page, /Preview · (?:run more Lua workers|budget time for world actions)/)
  assert.match(page, /Run more Lua workers.*computerThreads.*available processors up to four.*computerThreads=1.*minimum/)
  assert.match(page, /up to 384 MiB of Java heap.*worker crash.*tabs on one computer share/)
  for (const term of ['computerThreads', 'infinite.glyph.computerThreads', 'Lua workers'])
    assert.equal(search(term)[0].href, '#guide/glyph-operators', term)
})

test('world action timing separates the shared and per-computer allowances', () => {
  const options = article(byGuide.get('glyph-operators'))
  const text = options.replace(/<[^>]+>/g, '')
  const parallel = article(byGuide.get('glyph-parallel'))
  assert.match(text, /Budget time for world actions.*Lua requests for game actions.*world thread.*local ROM files.*own screen use no time from these allowances/)
  assert.match(text, /50 ms.*10 ms shared across all worlds.*-Dinfinite\.glyph\.maxMainGlobalTime=10.*5 ms per computer.*-Dinfinite\.glyph\.maxMainComputerTime=5/)
  assert.match(text, /minimum for each is 1 ms.*call can finish.*7 ms call with 5 ms left uses 2 ms of the next allowance/)
  assert.match(options, /world actions.*href="#guide\/glyph-parallel"/s)
  assert.match(parallel, /When a world action waits.*href="#guide\/glyph-operators".*keeps its next request.*both have time available.*Input polling, timers and animations continue/s)
  assert.match(parallel, /local server test, eight Terminals shared three Lua workers.*both time allowances set to .*1 ms.*four delayed calls in order and kept its timer/)
  for (const key of ['maxMainGlobalTime', 'maxMainComputerTime']) {
    for (const query of [key, 'infinite.glyph.' + key]) assert.equal(search(query)[0].href, '#guide/glyph-operators', query)
  }
})

test('long Glyph inputs can wrap on narrow screens without changing what gets copied', () => {
  for (const id of ['operators', 'ports', 'disks', 'startup']) {
    const guide = byGuide.get('glyph-' + id)
    const page = article(guide)
    const examples = [...guide.body.matchAll(/~([^~\n]+)~/g)].map(m => m[1]).filter(value => value.length > 28)
    const buttons = [...page.matchAll(/class="glyphCommand glyphLiteral" data-copy-command="(\w+)" aria-label="Copy (\w+) ([^"]+)"><code>([^<]*)<\/code>/g)]
    assert.ok(buttons.length, id)
    assert.deepEqual(buttons.map(m => m[4]), examples.map(esc), id)
    for (const [, type, action, label, literal] of buttons) {
      assert.equal(action, type)
      assert.equal(label, literal)
      assert.ok(!page.includes('<kbd>' + literal + '</kbd>'))
    }
  }
  assert.match(article(byGuide.get('glyph-disks')), /<kbd>cd \/disk<\/kbd>/)
  assert.match(article(byGuide.get('glyph-runic')), /<strong>~1 ~ ~<\/strong>/)
})

test('optional HTTP rules can narrow approved origins and the displayed JSON keeps the intended rule order', () => {
  const page = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(page, /httpRules unset.*one value after -Dinfinite\.glyph\.httpRules=.*already pass the origin or destination checks.*matching allow decision/)
  assert.match(page, /invalid rule table.*empty array \[\].*no matching allow decision blocks access/)
  assert.match(page, /host.*\* wildcards.*IP address.*CIDR.*\$private.*one port.*first matching value wins separately for each key/)
  const json = page.match(/\[\{"host":.*?\}\]/)?.[0]
  assert.ok(json, 'Operator guide should show the JSON array as a single value')
  assert.deepEqual(JSON.parse(json), [
    { host: '$private', action: 'deny' },
    { host: 'mill.example', port: 443, max_download: 32 * 1024 },
    { host: '*', action: 'allow' },
  ])
  assert.match(page, /max_upload includes headers.*max_download.*after decompression.*max_websocket_message.*complete message in either direction.*zero or above.*4 MiB.*16 MiB.*128 KiB/)
  assert.match(page, /"use_proxy": true.*require the configured proxy.*httpProxyOrigins.*still use the proxy.*use_proxy to false/)
  for (const term of ['httpRules', 'infinite.glyph.httpRules', 'max_upload', 'max_download', 'max_websocket_message', 'use_proxy'])
    assert.equal(search(term)[0].href, '#guide/glyph-operators', term)
})

test('Web guide distinguishes missing HTTP, blocked addresses and service-specific byte limits', () => {
  const web = article(byGuide.get('glyph-web')).replace(/<[^>]+>/g, '')
  assert.match(web, /Check the server rules.*http\.checkURL.*Domain not permitted.*approved service.*rule.*http table is missing.*HTTP API is enabled.*Radio and Data Cable/)
  assert.doesNotMatch(web, /staged (?:local )?package|handover ZIP predates/i)
  assert.match(web, /Operators can lower the limits for individual services.*Terminal received “Request body is too large” before its upload reached the service.*headers.*after decoding.*whole message sent or received/)
  assert.equal(search('Request body is too large')[0].href, '#guide/glyph-web')
})

test('operator proxy settings cover approved origins and local tests with and without authentication', () => {
  const page = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '')
  assert.doesNotMatch(page, /Preview · route approved services|GLYPH_PROXY_(USER|PASSWORD)\s*=/)
  assert.match(page, /Proxy settings grant no web access.*httpProxyHost= and -Dinfinite\.glyph\.httpProxyOrigins= empty if unused.*server already allows.*commas.*scheme, host and port.*HTTP, HTTPS, WS or WSS.*HTTPS and WSS separately/)
  assert.match(page, /httpProxyType=HTTP.*httpProxyPort=8080.*HTTPS, SOCKS4 and SOCKS5.*SOCKS4 requires an IPv4 destination/)
  assert.match(page, /certificate must match the original service name.*HTTPS proxy.*own hostname.*Local tests with all four proxy types.*HTTPS and WSS/)
  assert.match(page, /selected proxy stops.*fails without a direct retry.*outside the proxy list still connect directly/)
  assert.match(page, /GLYPH_PROXY_USER and GLYPH_PROXY_PASSWORD.*server environment.*SOCKS4 uses only the username.*out of Lua/)
  assert.match(page, /All four proxy types passed local tests both with and without test credentials.*No public internet services were contacted/)
  for (const key of ['httpProxyHost', 'httpProxyOrigins', 'httpProxyType', 'httpProxyPort']) {
    assert.ok(page.includes('-Dinfinite.glyph.' + key + '='))
    for (const term of [key, 'infinite.glyph.' + key]) assert.equal(search(term)[0].href, '#guide/glyph-operators', term)
  }
  for (const guide of mods.glyph.guides) {
    if (guide.id !== 'glyph-operators') assert.doesNotMatch(guide.body, /-Dinfinite\.glyph\.httpProxy|GLYPH_PROXY_/)
  }
})

test('players can diagnose a failed proxy connection even when the address is permitted', () => {
  const web = article(byGuide.get('glyph-web')).replace(/<[^>]+>/g, '')
  assert.match(web, /pass http\.checkURL.*proxy is offline.*Terminal read an HTTP response through the proxy.*next request failed when the proxy stopped.*won’t retry.*directly.*Tell the operator.*Radios and Data Cable work independently/)
  for (const term of ['proxy offline', 'proxy connection failed']) assert.equal(search(term)[0].href, '#guide/glyph-web', term)
  for (const term of ['proxy settings', 'SOCKS4', 'SOCKS5']) assert.equal(search(term)[0].href, '#guide/glyph-operators', term)
})

test('disabled WebSockets raise an immediate error in both Lua calls', () => {
  const web = article(byGuide.get('glyph-web'))
  const text = web.replace(/<[^>]+>/g, '')
  for (const error of ['Websocket connections are disabled', 'Too many websockets already open'])
    assert.equal(search(error)[0].href, '#guide/glyph-web', error)
  assert.doesNotMatch(text, /Preview · WebSockets disabled/)
  assert.match(web, /WebSockets disabled.*href="#guide\/glyph-operators"/s)
  assert.match(text, /local server test.*pcall caught “Websocket connections are disabled”.*http\.websocket and http\.websocketAsync.*immediately.*false.*skip the wait for websocket_failure.*HTTP addresses.*approved origins/)
  assert.match(text, /Too many websockets already open.*this computer.*socket\.close\(\).*own WebSocket limit/)
  assert.match(text, /16 active requests.*512 waiting.*four WebSockets.*share 32 connections.*32 MiB\/s/)
})

test('Display updates keep the latest text and count a whole wall once for all viewers', () => {
  const page = article(byGuide.get('glyph-display')).replace(/<[^>]+>/g, '')
  assert.match(page, /wall lettering and the open Display page.*Lua and saves.*keeps its place.*newest pending text.*write A then Z.*see Z directly/s)
  assert.match(page, /same set of wall updates.*Two simulated viewers received matching text.*one-byte allowance.*no shared limit.*timing and appearance.*client check/s)
  assert.match(page, /default.*-Dinfinite\.glyph\.displayBandwidth=1000000.*All worlds share 1,000,000 logical bytes every 50 ms/s)
  assert.match(page, /2 × columns × rows \+ 48.*once for all viewers.*7 × 5.*118 bytes/s)
  assert.match(page, /last wall can finish.*exceeds the allowance.*0 to remove the shared limit.*in stages for each player/s)
})

test('console sizes keep the full grid and pointer coordinates while viewers pan independently', () => {
  const screen = article(byGuide.get('glyph-console'))
  const options = article(byGuide.get('glyph-operators'))
  const input = article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, '')
  const text = screen.replace(/<[^>]+>/g, '')
  assert.doesNotMatch(screen + options, /Preview · (?:pan a larger screen|set the console size)/)
  assert.match(text, /Terminals default to 51 columns × 19 rows.*Rovers to 39 × 13.*Pocket Terminals to 26 × 20.*term\.getSize\(\).*full width and height.*pan/)
  assert.match(text, /Only a wider or taller screen.*bottom.*columns and rows.*Left, Right, Up or Down.*one page.*Each viewer pans independently/)
  assert.match(text, /Auto follows the blinking cursor until you pan.*Follow.*return.*other stayed on the first page/)
  assert.match(screen, /Pan a larger screen.*href="#guide\/glyph-operators"/s)
  assert.match(options, /Set the console size.*1 to 255.*above the default.*href="#guide\/glyph-console"/s)
  assert.match(options.replace(/<[^>]+>/g, ''), /local server tests.*1 × 1.*255 × 255.*Terminals and Rovers.*13 × 7.*53 × 41.*Pockets.*Simulated taps.*Physical input and legibility still need a client check/)
  assert.match(input, /full screen.*53 × 41.*one cell.*simulated tap.*column 53, row 41.*blank padding do nothing/)
  for (const [key, value] of Object.entries({ terminalWidth: 51, terminalHeight: 19, pocketWidth: 26, pocketHeight: 20 })) {
    assert.ok(options.includes('-Dinfinite.glyph.' + key + '=' + value))
    for (const query of [key, 'infinite.glyph.' + key]) assert.equal(search(query)[0].href, '#guide/glyph-operators', query)
  }
  assert.equal(search('Follow the cursor')[0].href, '#guide/glyph-console')
})

test('placed devices and held items distinguish server actions from physical input', () => {
  const consolePage = article(byGuide.get('glyph-console')).replace(/<[^>]+>/g, '')
  const field = article(byGuide.get('glyph-case')).replace(/<[^>]+>/g, '')
  assert.match(consolePage, /Two people.*other player.*within four blocks of a placed Terminal.*physical F key opened a placed Terminal.*same Rover.*eight blocks.*another slot closes the page/s)
  assert.match(field, /secondary action.*two Logic Cores in slot 27.*same case.*both cores.*retail check/s)
})

test('recipe notebook instructions use chat and explain the two filters and saved progress', () => {
  const book = article(byGuide.get('glyph-recipes')).replace(/<[^>]+>/g, '')
  assert.match(book, /\/glyph recipes in game chat.*Logic Core.*Glyph_Radio.*42 Tinkering recipes.*42 more cards/s)
  assert.match(book, /Disk Dock.*16 Disk colours.*Teal marks.*All recipes.*Found only.*Alerts on.*restarting the server/s)
  assert.match(book, /one notice with the count.*Only you see it.*same item again.*Alerts off.*old notices/s)
  assert.match(book, /empty-handed.*craft a recipe before you discover it.*Tinkering at tier 1.*all 84 cards.*18 recipes, including the Radio/s)
  for (const term of ['recipe notebook', 'Glyph discoveries', 'Found only'])
    assert.equal(search(term)[0].href, '#guide/glyph-recipes', term)
})

test('the relay and Rover guides explain recovery at a break in the route', () => {
  const relays = article(byGuide.get('glyph-repeat')).replace(/<[^>]+>/g, '')
  const rover = article(byGuide.get('glyph-rovers')).replace(/<[^>]+>/g, '')
  assert.match(relays, /160 blocks apart.*Y 217.*480 blocks.*two radio packets.*one rednet message.*Restarting one restored host lookup/s)
  assert.match(relays, /three hops.*timeout 0 only checks direct links.*[Tt]wo repeaters at each middle stop.*One working repeater at each stop/s)
  assert.match(rover, /Cannot leave loaded world.*spends no fuel.*Movement obstructed.*eight loaded sections.*reply at every stop/s)
})

test('Rover cargo and Workbench advice matches the mixed chest and all named batch checks', () => {
  const cargo = article(byGuide.get('glyph-rovers')).replace(/<[^>]+>/g, '')
  const tools = article(byGuide.get('glyph-tools')).replace(/<[^>]+>/g, '')
  assert.match(cargo, /Charcoal in slot 1.*skips the Charcoal.*three Dirt.*turtle\.suckUp\(5\).*turtle\.suckDown\(5\)/s)
  assert.match(cargo, /pickup or drop of 0 succeeds even at the edge of the loaded world/)
  assert.match(cargo, /No items to take.*chest is empty.*No space for items.*none of its stacks fit/s)
  assert.match(tools, /42 Workbench recipes.*Tinkering.*no extra Memories.*preview left the bill intact.*listed yield/s)
})

test('a powered Interface shows the next liquid on a fresh read of the same port', () => {
  const html = article(byGuide.get('glyph-devices'))
  const text = html.replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(text, /Lattice Interface.*optional Lattice mod/)
  assert.match(text, /call empties the first liquid.*600 mB of Lava.*left all.*800 mB of Water.*second call/s)
  assert.match(text, /Interface on the Terminal’s left.*Basin on its right.*grid = assert\(peripheral\.wrap\("left"\)\).*pairs\(grid\.tanks\(\)\).*slots 2, 4 and 9.*same connection.*single fluid port in slot 1/s)
  assert.match(text, /Each call moves one liquid, with or without a name.*powered Drive.*Lava first.*grid\.pushFluid\("right", 125, "Water"\).*125 mB.*empty Basin.*Slot 1 can still show Lava/s)
  assert.match(text, /After draining the first liquid.*grid\.tanks\(\)\[1\].*different liquid.*nil.*name.*amount/s)
  for (const term of ['grid.tanks', 'one liquid per call', 'Glyph Interface fluids', 'grid.pushFluid'])
    assert.equal(search(term)[0].href, '#guide/glyph-devices', term)
  assert.doesNotMatch(html, /href="#(?:guide\/lattice-|mod\/lattice)/)
})

test('fluid programs distinguish an unavailable method owner, an inaccessible target and zero moved', () => {
  const text = article(byGuide.get('glyph-devices')).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(text, /full or incompatible destination returns 0.*tank you call is still connected.*missing target.*raises a Lua error/s)
  assert.match(text, /saved tanks, pullFluid and pushFluid methods each return one nil.*before using pairs/s)
  assert.match(text, /claim hid the Basin.*basin\.pullFluid\("right",150\) returned nil.*water\.pushFluid\("left",150\).*raised an error/s)
  assert.match(text, /peripheral\.hasType\("left","fluid_storage"\).*local ok, moved = pcall\(water\.pushFluid, "left", 150\).*ok and type\(moved\) == "number"/s)
  for (const term of ['missing tank', 'stalled fluid transfer'])
    assert.equal(search(term)[0].href, '#guide/glyph-devices', term)
})

test('a remote Basin uses the port network name for both transfers and recovers after a cable break', () => {
  assert.match(article(byGuide.get('glyph-devices')), /href="#guide\/glyph-ports">filling a Basin over Data Cable/)
  const text = article(byGuide.get('glyph-ports')).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(text, /Link Port below a Terminal.*wrap\("right"\).*wrap\("bottom"\).*link\.getNamesRemote\(\).*link\.hasTypeRemote\(name,"fluid_storage"\).*socket = name.*peripheral\.wrap\(socket\)/s)
  assert.match(text, /water\.pushFluid\(socket,1900,"Water"\).*1,000 mB.*900 mB.*pairs\(remote\.tanks\(\)\)/s)
  assert.match(text, /only route breaks.*remote\.tanks\(\).*remote\.pushFluid\("right",100\).*one nil each.*water\.pushFluid\(socket,1\) raises an error.*pcall/s)
  assert.match(text, /link\.hasTypeRemote\(socket,"fluid_storage"\).*same name returned.*water\.pullFluid\(socket,2100,"Water"\).*1,900 mB/s)
  assert.equal(search('wired Basin')[0].href, '#guide/glyph-ports')
})

test('optional hubs lead to the device guide and stay separate from built-in hardware', () => {
  const page = article(byGuide.get('glyph-devices'))
  assert.match(page, /server add-on.*<kbd>peripherals<\/kbd>.*sides, network names and types.*<kbd>peripheral_hub<\/kbd>/s)
  assert.match(page, /peripheral\.find\(type\).*peripheral\.wrap\(name\).*add-on defines.*types and methods/s)
  assert.match(page, /add-on can return a function or a table of methods.*Read ordinary data directly.*checks access each time.*saved the function.*claim blocked saved calls.*worked again when access returned.*device was removed/s)
  assert.match(page, /lose access.*<kbd>peripheral_detach<\/kbd>.*old peripheral wrapper return.*nil.*separate function.*error.*access returns.*<kbd>peripheral<\/kbd>.*peripheral\.wrap\(name\).*Removing the add-on.*detaches/s)
  assert.doesNotMatch(page, /<th scope="row">peripheral_hub<\/th>/)
  for (const term of ['peripheral_hub', 'device hub', 'add-on devices'])
    assert.equal(search(term)[0].href, '#guide/glyph-devices', term)
})

test('device errors and a stopped Lua runtime lead to different recovery steps', () => {
  const devices = article(byGuide.get('glyph-devices'))
  const consoleGuide = article(byGuide.get('glyph-console'))
  assert.match(devices, /add-on says “Gauge is busy”.*wait a moment.*another reading.*answer the next call.*Peripheral call failed.*server host.*which device.*server log/s)
  assert.match(consoleGuide, /Lua runtime unavailable\. Reboot to retry\..*Choose <strong>Reboot<\/strong>.*closes its tabs.*href="#guide\/glyph-startup".*server host/s)
  for (const message of ['Gauge is busy', 'Peripheral call failed'])
    assert.equal(search(message)[0].href, '#guide/glyph-devices', message)
  for (const message of ['Lua runtime unavailable', 'Lua runtime unavailable. Reboot to retry.'])
    assert.equal(search(message)[0].href, '#guide/glyph-console', message)
})

test('the three-wire exchange shows which Terminal contributes each active colour', () => {
  const page = article(byGuide.get('glyph-bundles'))
  assert.match(article(byGuide.get('glyph-devices')), /href="#guide\/glyph-bundles"/)
  assert.match(page, /local Hytale server test.*href="#guide\/bundles".*Data Cable.*Radios.*Infinite API.*Infinite Signals.*Infinite Glyph/s)
  assert.match(page, /stone block.*#item\/Signals_Bundled_Wire.*left Terminal.*right.*right Terminal.*left.*redstone.*32769.*analogue/s)
  assert.equal(page.match(/src="\.\/icons\/Signals_Bundled_Wire.png" alt=""/g)?.length, 3)
  const phases = [[32769, 0, 32769], [32769, 16384, 49153], [32, 16384, 16416], [32, 0, 32], [0, 0, 0]]
  for (const [i, expected] of phases.entries()) {
    const values = Array.from(bundleStep(i).matchAll(/(?:sends <b>|Wire reads )(\d+)/g), m => Number(m[1]))
    assert.deepEqual(values, expected)
  }
  assert.match(bundleStep(0), /White.*Black/s)
  assert.match(bundleStep(2), /Red.*Lime/s)
  assert.match(bundleStep(4), /All off/)
  const [receiver, sender, clear] = glyphPrograms['glyph-bundles']
  assert.match(receiver.code, /getBundledInput\("left"\).*redstone.*testBundledInput\("left", colors.black\).*32769.*getAnalogInput\("left"\) == 0.*setBundledOutput\("left", colors.red\).*colors.lime.*colors.combine.*setBundledOutput\("left", 0\)/s)
  assert.match(sender.code, /combine\(colors.white, colors.black\).*setBundledOutput\("right", pair\).*getBundledOutput.*redstone.*colors.red.*setBundledOutput\("right", colors.lime\)/s)
  assert.equal(clear.code, 'rs.setBundledOutput("right", 0)')
  for (const term of ['rs.setBundledOutput', 'rs.getBundledInput', 'rs.testBundledInput', '32769', 'redstone event'])
    assert.equal(search(term)[0].href, '#guide/glyph-bundles', term)
  assert.equal(search('Bundled Wire')[0].href, '#item/Signals_Bundled_Wire')
})

test('Rover instructions use the visible controls and distinguish fuel per trip from tank capacity', () => {
  const page = article(byGuide.get('glyph-rovers'))
  assert.match(page, /Quarry Rover.*Gilded Rover.*plain blocks.*Orchard Rover.*ripe crops.*turtle\.dig\(\)/s)
  assert.match(page, /Gilded Rover.*Sword on the right.*Pickaxe in slot 2.*equip left 2.*Pickaxe fitted.*both sides and overhead.*tunnel 3.*three blocks wide and two high.*two blocks ahead.*8 fuel.*tunnel 3 return.*10 fuel.*tunnel 3 narrow.*3 fuel/s)
  assert.match(page, /Cargo.*16 slots.*#item\/Ingredient_Charcoal.*slot 1.*Terminal.*turtle\.select\(1\).*turtle\.refuel\(1\).*Run/s)
  assert.match(page, /80 moves.*35 blocks out and 35 back.*10 moves.*20,000.*Gilded Rover.*100,000/s)
  for (const term of ['rover fuel', 'turtle.select(1)', 'turtle.refuel', 'turtle.dig()'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('plain pulses use a full period and Stop cancels only the pulsing output', () => {
  const page = article(byGuide.get('glyph-pulse')).replace(/<[^>]+>/g, '')
  assert.match(page, /redstone probe.*incoming colour names.*redstone probe all.*levels and masks/s)
  assert.match(page, /half-second period.*0\.25 seconds are on.*0\.25 seconds are off.*redstone pulse right 2 1.*half a second on and half a second off.*last off interval/s)
  assert.match(page, /Stop.*plain pulse to zero.*switched off just blue.*red and level 12/s)
  assert.match(article(byGuide.get('glyph-dj')), /choose at random among Docks with audio/)
  assert.match(article(byGuide.get('glyph-rom')), /unset.*press a key to keep reading/s)
})

test('the pulse guide leaves red and level 12 on while flashing blue twice, then clears both separately', () => {
  const page = article(byGuide.get('glyph-pulse'))
  assert.match(page, /optional colour.*number of pulses.*length in seconds.*0\.1 seconds.*same time off.*red and level 12.*half-second.*15 and back to 0/s)
  assert.deepEqual([...page.matchAll(/<td class="[^"]*">(On|Off|12)<\/td>/g)].map(m => m[1]),
    ['On', 'Off', 'On', 'Off', 'On', 'On', 'On', 'On', '12', '12', '12', '12'])
  for (const input of ['redstone probe top', 'redstone set right 12', 'redstone set right blue true',
    'redstone set right red true', 'redstone set right blue false', 'redstone pulse right blue 2 0.1',
    'redstone right 0', 'redstone set right red false']) {
    for (const guide of [page, article(byGuide.get('glyph-shell'))])
      assert.ok(guide.includes('aria-label="Copy command ' + input + '"'), input)
  }
  for (const id of ['glyph-bundles', 'glyph-signals', 'glyph-shell'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-pulse"/)
  for (const key of ['redstone pulse', 'redstone probe all', 'pulse period', 'stop a pulse'])
    assert.equal(search(key)[0].href, '#guide/glyph-pulse', key)
})

test('the sender and Signal Relay use right for both touching faces, directly or over cable', () => {
  const page = article(byGuide.get('glyph-signals'))
  assert.match(page, /aria-label="Copy command help redstoneapi"/)
  const blocks = [...page.matchAll(/<img src="\.\/glyph\/Glyph_(\w+).png" alt=""><span>/g)].map(m => m[1])
  assert.deepEqual(blocks, ['Terminal', 'Signal_Relay', 'Link_Port', 'Data_Cable', 'Link_Port', 'Terminal'])
  assert.match(page, /Sender.*right →.*Relay.*← right.*first Link Port touches the relay’s .*left.*reader touches the relay’s .*left/s)
  assert.match(page, /Terminal’s .*right.* side touches the relay’s .*right.* side.*looking out from its front.*Rover.*Link Port.*relay’s .*left.*directly against the relay’s .*left/s)
  assert.match(page, /local Hytale server ran both programs with a direct connection and again over Data Cable.*11 0.*11 32768.*0 0.*sender cleared.*relay cleared.*Both layouts still need a check in the retail client/s)
  assert.match(page, /no side argument.*after every event.*relay\.getAnalogInput\(&quot;right&quot;\).*relay\.getBundledInput\(&quot;right&quot;\).*relay\.testBundledInput\(&quot;right&quot;, colors.black\).*relay\.setAnalogOutput\(&quot;right&quot;, 0\)/s)
  const [sender, reader] = glyphPrograms['glyph-signals']
  assert.match(sender.setup, /right side touches the Signal Relay’s right side/)
  assert.match(reader.setup, /relay’s left side directly or by cable.*sender touches the relay’s right side/)
  assert.doesNotMatch(sender.code + reader.code, /["']left["']/)
  assert.match(sender.code, /getAnalogInput\("right"\).*waitFor\(4\).*setAnalogOutput\("right", 11\).*waitFor\(6\).*setBundledOutput\("right", colors.black\).*waitFor\(9\).*setAnalogOutput\("right", 0\).*setBundledOutput\("right", 0\)/s)
  assert.match(reader.code, /find\("redstone_relay"\).*while true do.*getAnalogInput\("right"\).*getBundledInput\("right"\).*n == level and mask == colours.*os.pullEvent\("redstone"\)/s)
  assert.deepEqual([...reader.code.matchAll(/setAnalogOutput\("right", (\d+)\)/g)].map(m => +m[1]), [4, 6, 9, 0])
  assert.match(reader.code, /waitFor\(11, 0\).*waitFor\(11, colors.black\).*waitFor\(0, 0\).*relay cleared/s)
  for (const id of ['glyph-bundles', 'glyph-devices', 'glyph-ports', 'glyph-lua', 'glyph-radio'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-signals"/, id)
  for (const term of ['wired Signal Relay', 'relay.getAnalogInput', 'relay.getBundledInput', 'relay.testBundledInput'])
    assert.equal(search(term)[0].href, '#guide/glyph-signals', term)
})

test('Rovers distinguish selected-slot Lua refuelling, cargo scans and item details', () => {
  const page = article(byGuide.get('glyph-rovers'))
  assert.match(page, /furnace fuels.*Ingredient_Stick.*53 moves.*Charcoal.*80.*getFuelValue\(1\).*refuel\(0\).*without consuming/s)
  assert.match(page, /getItemDetail.*tags\.Fuel.*durability.*fraction remaining.*maxDamage.*refuel all.*occupied slots in order from 1 to 16.*last slot checked stays selected/s)
  assert.match(page, /refuel --selected 1.*refuel --selected all.*wrap once and restore your selection.*15, 16, then 1 through 14/s)
  assert.match(page, /Automatic refuelling during mining follows this order.*turtle\.refuel\(1\).*uses only the selected stack/s)
  const fuel = glyphPrograms['glyph-rovers'].find(p => p.code.includes('turtle.getSelectedSlot()'))
  assert.match(fuel.code, /getFuelLevel\(\) == 0.*Ingredient_Stick.*item.count == 1.*for slot = 2, 16.*turtle.select\(15\).*shell.run\("refuel 1"\).*getSelectedSlot/s)
  assert.equal(fuel, glyphPrograms['glyph-rovers'][4])
  assert.match(fuel.result, /“Fuel 53” and “Slot 1”[.].*slot 1.*fresh Stick.*refuel --selected 1.*restores slot 15/)
  assert.equal(search('turtle.getSelectedSlot')[0].href, '#guide/glyph-rovers')
  const info = glyphPrograms['glyph-rovers'].find(p => p.code.includes('getFuelValue'))
  assert.match(info.code, /select\(1\).*getItemDetail\(\).*quick.name, quick.count.*getItemDetail\(nil, true\).*item.displayName, item.maxCount.*item\.fuel == turtle.getFuelValue\(1\).*tags.Fuel.*item\.durability.*item\.damage.*item\.maxDamage/s)
  assert.doesNotMatch(info.code, /refuel\(/)
  for (const term of ['turtle.getFuelValue', 'turtle.getItemDetail', 'tags.Fuel'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('Rovers inspect a block without digging and share block fields with Runic queries', () => {
  const library = article(byGuide.get('glyph-lua'))
  assert.match(library, /turtle.getItemDetail\(\).*name and count.*turtle.getItemDetail\(nil, true\).*displayName.*maxCount.*tags.*fuel.*wear.*turtle.inspect\(\)/s)
  const inspection = glyphPrograms['glyph-rovers'].find(p => p.code.includes('turtle.inspect()'))
  assert.match(inspection.code, /local ok, block = turtle.inspect\(\).*if not ok then.*return end.*block.name/s)
  assert.doesNotMatch(inspection.code, /turtle\.dig/)
  assert.match(inspection.result, /Rock_Stone.*Solid.*Stone.*true/s)
  const runic = article(byGuide.get('glyph-runic'))
  for (const field of ['material', 'opacity', 'group', 'state.rotation', 'state.facing', 'tags[block.material]']) {
    assert.ok(inspection.code.includes('block.' + field), field)
    assert.ok(runic.includes('block.' + field), field)
  }
  for (const term of ['turtle.inspect', 'turtle.inspectUp', 'turtle.inspectDown'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('the Orchard Rover preview tills with an empty slot and spends only one packet', () => {
  let bed = 'dirt'
  for (const [slot, next, message] of [
    [1, 'dirt', /False.*tilled soil/],
    [2, 'tilled', /True.*Hoe/],
    [2, 'tilled', /False.*already tilled/],
    [1, 'wheat', /True.*one packet/],
    [1, 'wheat', /False.*spare packet/],
    [2, 'wheat', /False.*spare packet/],
    [0, 'dirt', /Choose a slot/],
  ]) {
    const [result, text] = placeWheat(bed, slot)
    assert.equal(result, next)
    assert.match(text, message)
    bed = result
  }
})

test('Orchard Rover planting and harvesting run separately without a test-only ripening event', () => {
  const page = article(byGuide.get('glyph-wheat'))
  assert.match(page, /Hoe on the right.*directly ahead empty.*#item\/Soil_Dirt.*#item\/Plant_Seeds_Wheat.*slot 1.*slot 2 empty/s)
  assert.match(page, /occupied space.*false.*crop.tags.Farming.*unripe.*false.*ripe crop.*right Hoe swings.*#item\/Plant_Crop_Wheat_Item.*final stage by hand/s)
  const [plant, reap] = glyphPrograms['glyph-wheat']
  assert.match(plant.code, /Plant_Seeds_Wheat.*seeds.count == 2.*getItemCount\(2\) == 0.*select\(2\).*place\(\).*select\(1\).*place\(\).*not turtle.place\(\).*getItemCount\(1\) == 1.*ok, crop = turtle.inspect\(\).*crop.tags.Farming/s)
  assert.match(reap.code, /turtle.inspect\(\).*crop.tags.Farming.*Plant_Crop_Wheat_Block.*turtle.dig\("right"\).*if not picked.*1, 16.*getItemDetail\(slot\).*Plant_Crop_Wheat_Item/s)
  assert.doesNotMatch(plant.code + reap.code, /ripened|StageFinal|sleep\(/)
  assert.match(article(byGuide.get('glyph-rovers')), /Quarry Rover.*Cargo.*collects drops as it digs.*ground.*#guide\/glyph-wheat/s)
  for (const term of ['plant wheat', 'Orchard Rover wheat', 'turtle.place', 'crop.tags.Farming', 'No ripe crop'])
    assert.equal(search(term)[0].href, '#guide/glyph-wheat', term)
})

test('excavation clears a single layer below the start and reserves the trip back', () => {
  const page = article(byGuide.get('glyph-excavate'))
  assert.match(page, /isolated Hytale server test.*47 fuel.*second layer untouched.*directly.*below.*ahead.*right/s)
  assert.match(page, /valuables.*behind.*starting height.*non-fuel.*drop on the ground.*refuel all.*53 fuel.*dance 4.*excavate 2 1.*trip back/s)
  assert.match(page, /This route uses <code>excavate 2 1<\/code>.*one layer below the Rover.*visual check in a real client/s)
  for (const articleText of [page, article(byGuide.get('glyph-shell'))])
    for (const input of ['dance 4', 'excavate 2 1']) assert.ok(articleText.includes('aria-label="Copy command ' + input + '"'))
  for (const [move, position] of [1, 1, 2, 3, 4, 1, 1].entries()) {
    const html = excavationStep(move)
    assert.equal(html.match(/class="dug/g)?.length ?? 0, Math.min(4, move))
    assert.ok(html.includes(' here">' + position + '<img'))
    assert.ok(html.includes('Move ' + move + ' of 6 · ' + (53 - move) + ' fuel'))
  }
  const { code } = glyphPrograms['glyph-excavate'][0]
  assert.match(code, /Tool_Pickaxe_Iron.*Ingredient_Stick.*item\.tags\.Fuel.*slot = 2, 16.*getItemCount\(slot\) == 0.*getFuelValue\(1\) == 53.*refuel\(0\)/s)
  assert.match(code, /"refuel all".*== 53.*"dance 4".*== 53.*"excavate 2 1".*== 47.*quarry returned/s)
  for (const term of ['excavate', 'excavate 2 1', 'dance 4', 'Rover unloading'])
    assert.equal(search(term)[0].href, '#guide/glyph-excavate', term)
})

test('the continuous dance uses a keypress while numbered turns keep their old behavior', () => {
  const rover = article(byGuide.get('glyph-rovers'))
  const text = rover.replace(/<[^>]+>/g, '')
  assert.match(text, /change dance to dance 16.*stay in place and use no fuel.*dance 2 and dance 4 finish facing the original direction/)
  assert.match(text, /Dance until a keypress.*centre.*5 × 5.*one open block overhead.*dance without a number/)
  assert.match(text, /sidesteps.*two blocks in either direction.*return to the centre.*four moves.*one step to get back/s)
  assert.match(text, /spin, jump or back around a square in either direction.*jump uses two moves.*square uses four.*Turns are free.*no fuel it spins.*low ceiling.*spin/)
  assert.match(text, /recording.*connected Disk Dock.*stops only the recording it started.*move or turn.*replacement.*keeps playing.*already sent may finish.*silent data.*dance 4 left the Dock silent/)
  assert.match(text, /Finish the dance.*Keys → Down to finish.*Stop to interrupt.*simulated player.*jump.*different direction.*one block up.*position, height and facing.*client check/)
  assert.ok(rover.includes('href="#guide/glyph-dj"'))
  for (const id of ['shell', 'excavate']) {
    const page = article(byGuide.get('glyph-' + id))
    const commands = [...page.matchAll(/aria-label="Copy command (dance(?: \d+)?)"/g)].map(m => m[1])
    assert.deepEqual(commands, ['dance 4', 'dance 16', 'dance'])
    assert.match(page, /old 16 turns in place.*clear 5 × 5.*sidesteps.*until a keypress.*Keys → Down.*Stop to interrupt/s)
  }
  for (const term of ['dance', 'dance 2', 'dance 16', 'help dance', 'Rover sidesteps', 'dance floor'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('Rover keypad, transfer and Disk Dock tips cover the same dance controls', () => {
  const text = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(text('input'), /Keys → Down to finish.*Stop to interrupt.*within eight blocks.*access.*during a jump.*one block up/)
  assert.match(text('transfers'), /dance without a number.*waits for a keypress.*dance 16.*turns in place/)
  assert.match(text('dj'), /dance without a number.*Keys → Down.*own recording.*move or turn.*replacement continues.*silent data/)
  for (const id of ['input', 'transfers', 'dj'])
    assert.doesNotMatch(text(id), /Preview · (?:moving console|dance|Dock playback)|dance alone runs 16/i, id)
})

test('the moving console follows the original Rover while access and reach hold', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(read('console'), /same Rover.*within eight blocks and have access.*Cargo and Power follow.*losing access closes the page/)
  const rover = read('rovers')
  assert.match(rover, /same Rover within eight blocks.*Cargo.*current inventory.*Power.*another takes the starting block/)
  assert.match(rover, /page closes.*out of reach.*lose access at the destination.*reopen it when you have access/)
  assert.match(rover, /If the page closes.*within eight blocks.*use the same Rover again/)
  const drive = glyphPrograms['glyph-rovers'].find(p => p.code.includes('turtle.transferTo(6, 2)'))
  assert.match(drive.result, /one step south and one west.*follows the Rover within eight blocks while you have access/)
  for (const id of ['console', 'shell', 'excavate', 'rovers'])
    assert.doesNotMatch(read(id), /dance alone runs 16|dance alone does the same|a move closes the page|page closes as the Rover moves|Preview · (?:moving console|dance without|ending the routine|Dock playback)/i, id)
})

test('the shell and excavation guide offer the three depth choices in the current build', () => {
  for (const id of ['excavate', 'shell']) {
    const page = article(byGuide.get('glyph-' + id))
    const commands = [...page.matchAll(/aria-label="Copy command (excavate [^"]+)"/g)].map(m => m[1])
    assert.deepEqual(commands, ['excavate 2 1', 'excavate 2 below', 'excavate 2'], id)
    const table = page.match(/<caption>Rover turns and excavation<\/caption>.*?<\/table>/s)?.[0]
    assert.ok(table)
    const rows = [...table.matchAll(/<tr><th scope="row">(.*?)<\/th><td>(.*?)<\/td>/gs)]
    const description = command => rows.find(row => row[1].includes('aria-label="Copy command ' + command + '"'))?.[2]
    assert.match(description('dance 4'), /four times in place.*no fuel/)
    assert.match(description('excavate 2 1'), /one 2 × 2 layer below.*final 1.*non-fuel/)
    assert.match(description('excavate 2 below'), /surface intact.*until blocked or 4,096 layers.*keeps unused fuel/)
    assert.match(description('excavate 2'), /including the surface.*below the start.*until blocked.*creatures.*spare fuel/)
  }
  const text = article(byGuide.get('glyph-excavate')).replace(/<[^>]+>/g, '')
  assert.match(text, /excavate 2 below.*starts underneath.*4,096 layers.*four drops home.*surface intact/)
  assert.match(text, /excavate 2 opens the block under the starting corner.*2 × 2 square at Rover height.*until blocked.*ahead to the right.*people, animals and valuables.*swing/)
  assert.match(glyphPrograms['glyph-excavate'][0].setup, /final 1 in excavate 2 1.*surface/)
  for (const term of ['excavate 2', 'excavate 2 below', 'help excavate', 'surface pit'])
    assert.equal(search(term)[0].href, '#guide/glyph-excavate', term)
})

test('older Rover scripts get a migration warning before a one-number job digs the surface', () => {
  for (const id of ['excavate', 'shell', 'rovers', 'transfers', 'input']) {
    const text = article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
    assert.match(text, /excavate 2\b.*surface/i, id)
    assert.ok(text.includes('excavate 2 below'), id)
    assert.ok(text.includes('excavate 2 1'), id)
    assert.doesNotMatch(text, /upcoming (?:excavation|supply|change|surface|update)|next excavation update|no below option|excavate 2 starts below/i, id)
  }
  const read = id => byGuide.get('glyph-' + id).body
  assert.match(read('excavate'), /startup\.lua.*transferred.*excavate 2~ now clears the surface.*excavate 2 below.*original width/)
  assert.match(read('shell'), /help excavate.*older job.*excavate 2 below.*excavate 2 1/)
  assert.match(read('rovers'), /excavate 2~ now clears the surface.*creature.*Waiting for fuel.*Stop.*spare fuel/)
  assert.match(read('transfers'), /help excavate.*receiving Rover.*excavate 2 below.*original width/)
  assert.match(read('input'), /imported excavations.*excavate 2 below.*before you run the file/)
})

test('the protected-floor pit counts delivered supplies and keeps its results separate from the one-Stick route', () => {
  const page = article(byGuide.get('glyph-excavate'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /two Charcoal in slot 1.*chest behind.*80 fuel.*first underground layer.*except the starting corner.*Protected stone two blocks down.*original direction/)
  assert.match(text, /Without any fuel, excavate 2 reported Out of Fuel.*untouched/)
  const results = page.match(/<caption>Quarry results with two Charcoal, a standard tank .*?<\/table>/s)?.[0]
  assert.ok(results)
  assert.doesNotMatch(results, /data-copy-command/)
  const rows = [...results.matchAll(/<th scope="row">(.*?)<\/th><td>(.*?)<\/td>/g)]
  assert.deepEqual(rows.map(m => m[1]), ['excavate 2', 'excavate 3', 'excavate 2 1'])
  const drop = byItem.get('Rock_Stone_Cobble').name
  assert.ok(rows[0][2].startsWith('7 ' + drop + ' and 1 spare Charcoal.'))
  assert.ok(rows[1][2].startsWith('17 ' + drop + ' and 1 spare Charcoal.'))
  assert.ok(rows[2][2].startsWith('4 ' + drop + ' only.'))
  assert.match(rows[0][2], /70 fuel.*Mined 8 items total\./)
  assert.match(rows[1][2], /62 fuel.*Mined 18 items total\./)
  assert.match(rows[2][2], /surface intact.*spare Charcoal in Cargo.*74 fuel/)
  assert.doesNotMatch(article(byGuide.get('glyph-shell')), /Mined 8 items total/)
})

test('surface pits can resume a fuel stop and make space for the first drop with full Cargo', () => {
  const page = article(byGuide.get('glyph-excavate'))
  const text = page.replace(/<[^>]+>/g, '')
  const drop = byItem.get('Rock_Stone_Cobble').name
  assert.match(text, /Cargo fills or fuel runs low.*surface.*chest behind.*one fuel stack/)
  assert.match(text, /Waiting for fuel.*add fuel to Cargo to resume the same cut.*Resuming mining.*cancel the wait.*Stop/)
  assert.match(text, /final unload includes unused fuel.*total counts all items delivered, including supplies/)
  assert.match(text, /tank capped at eight moves.*excavate 2 with one Charcoal.*protected floor/)
  assert.ok(text.includes('deposited six ' + drop + ' and waited'))
  assert.match(text, /one more Charcoal.*seven in the chest.*two moves left/)
  assert.match(text, /Start with full Cargo.*before digging the first block.*two Charcoal in slot 1.*one Dirt in each of slots 2 to 16.*first drop.*Mined 22 items total\./)
  assert.ok(text.includes('15 Dirt and 7 ' + drop))
  assert.match(page, /href="#item\/Rock_Stone_Cobble"/)
  for (const term of ['Waiting for fuel', 'Resuming mining', 'Mined 22 items total'])
    assert.equal(search(term)[0].href, '#guide/glyph-excavate', term)
})

test('a single shell refuel counts a lava canister once and keeps the Charcoal', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]*>/g, '')
  assert.match(read('rovers'), /lava canister in slot 1.*Dirt in slot 2.*three Charcoal in slot 3.*refuel 1.*1,000 fuel.*empty canister to slot 1.*kept all three Charcoal/)
  assert.match(read('rovers'), /select slot 3 and send refuel --selected 1 for 80 fuel/)
  assert.match(read('liquids'), /Select the full canister.*turtle\.refuel\(0\).*turtle\.refuel\(1\).*up to 1,000.*empty canister.*partial top-up uses the whole canister/)
  assert.match(read('liquids'), /refuel 1.*1,000 fuel.*empty canister.*slot 1.*all three Charcoal stayed in slot 3.*refuel --selected 1/)
  for (const guide of ['rovers', 'liquids', 'shell'])
    assert.doesNotMatch(read(guide), /upcoming|current ZIP|outside the .*ZIP|can (?:also spend|spend both)|blocked step ends|lowercase directions/i, guide)
})

test('a near-full Rover spends a whole item, then keeps the remaining fuel at the limit', () => {
  const page = article(byGuide.get('glyph-rovers')).replace(/<[^>]*>/g, '')
  assert.match(page, /20,000.*100,000.*one move short of full.*whole fuel item.*1,001 limit.*1,000 spent one of three Charcoal.*kept the other two.*at the limit kept both/)
})

test('the shell offers separate commands for numerical and selection-first fuel scans', () => {
  const shell = article(byGuide.get('glyph-shell'))
  const text = shell.replace(/<[^>]*>/g, '')
  assert.match(text, /refuel 1.*occupied slots from 1 to 16.*canister counts once.*last slot checked stays selected/s)
  assert.match(text, /refuel all.*occupied slots from 1 to 16.*last slot checked stays selected.*refuel --selected 1.*wrap from 16 to 1.*restore your selection.*refuel --selected all.*restore the original slot/s)
  for (const term of ['refuel 1', 'refuel all', 'refuel --selected 1', 'refuel --selected all']) {
    assert.ok(shell.includes('aria-label="Copy command ' + term + '"'), term)
    assert.equal(search(term)[0].href, '#guide/glyph-shell', term)
  }
  for (const term of ['mixed fuels', 'Rover fuel order', 'keep the selected slot', 'help refuel'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('liquid inspection uses the fluid table and preserves the name of a waterlogged block', () => {
  const guide = article(byGuide.get('glyph-liquids'))
  assert.match(guide, /turtle\.inspect\(\).*turtle\.inspectUp\(\).*turtle\.inspectDown\(\).*block\.fluid\.name.*block\.fluid\.source.*block\.state\.level/s)
  assert.match(guide, /Inspect for liquid.*no solid block.*Water.*block\.material.*Liquid.*block\.fluid\.variant.*Water_Source/s)
  assert.match(guide, /Lava.*block\.tags\.Fluid.*block\.tags\.Source.*block\.fluid\.source.*true.*turtle\.detectDown\(\).*false.*canister collected.*turtle\.inspectDown\(\).*No block to inspect/s)
  assert.match(guide, /Copper Sign in Water.*Glyph_Copper_Sign.*block\.state\.waterlogged.*true.*block\.fluid\.name.*Water.*block\.fluid\.source.*true/s)
  assert.match(guide, /Runic Terminal.*commands\.getBlockInfo.*solid block.*block\.fluid.*turtle\.detect\(\).*clear space.*turtle\.compare\(\).*true.*empty Cargo slot.*false.*item selected/s)
  for (const key of ['glyph-rovers', 'glyph-runic'])
    assert.match(article(byGuide.get(key)), /href="#guide\/glyph-liquids"/)
  const [fuel, water] = glyphPrograms['glyph-liquids']
  assert.match(fuel.code, /turtle\.refuel\(0\).*turtle\.refuel\(1\)/s)
  assert.match(water.setup, /Face a Water source.*Copper Sign standing in Water.*only reads/s)
  assert.doesNotMatch(water.setup + water.result, /under test/i)
  assert.match(water.code, /local ok, block = turtle\.inspect\(\).*if ok and block\.fluid then.*block\.name.*block\.fluid\.name, block\.fluid\.source.*block\.state\.waterlogged.*block\.state\.level ~= nil/s)
  assert.doesNotMatch(water.code, /turtle\.(?:place|dig|refuel|select)/)
  assert.match(water.result, /local Hytale server.*Water true.*Level 0.*Glyph_Copper_Sign.*Water true.*Waterlogged/)
  for (const term of ['block.fluid', 'block.fluid.source', 'block.state.level', 'block.state.waterlogged', 'Water_Source', 'block.tags.Fluid', 'block.tags.Source', 'No block to inspect', 'turtle.compare', 'turtle.detect', 'turtle.detectDown'])
    assert.equal(search(term)[0].href, '#guide/glyph-liquids', term)
})

test('the Runic guide covers Runic area reads with access checks in the target world', () => {
  const page = article(byGuide.get('glyph-runic'))
  assert.equal(glyphPrograms['glyph-runic'].length, 4)
  assert.match(page, /Read another loaded world.*another loaded world on the same server.*last argument.*commands\.getBlockInfo\(x, y, z, world\).*commands\.getBlockInfos\(x1, y1, z1, x2, y2, z2, world\).*read-only.*no Radio/s)
  assert.match(page, /opposite corners.*either order on each axis.*4,096 blocks.*including both corners.*lowest X, Y and Z.*X changes first, then Z, then Y.*first four entries.*lower layer/s)
  assert.match(page, /original operator.*target world.*another loaded world.*protected cell.*direct read.*box.*eight blocks.*higher corner first.*world name stayed the same.*permissions are unchanged/s)
  assert.match(page, /pcall\(commands\.getBlockInfo, x, y, z, world\).*block\.name.*Invalid dimension name.*Unknown dimension.*Block unavailable.*Co-ordinates out of range.*Too many blocks/s)
  assert.doesNotMatch(page, /next playtest|still being tested|lower corner first and the upper corner second/i)
  assert.equal(search('opposite corners')[0].href, '#guide/glyph-runic')
})

test('Runic queries distinguish pure Water overhead from stone sharing the same cell', () => {
  const page = article(byGuide.get('glyph-runic'))
  assert.match(page, /empty cell one block above.*Water source.*commands\.exec\(&quot;testforblock ~ ~1 ~ Water&quot;\).*local Hytale server.*commands\.getBlockInfo.*commands\.getBlockInfos.*testforblock.*Water/s)
  assert.match(page, /Rock_Stone.*commands\.getBlockInfo\(x, y \+ 1, z\).*block\.name.*block\.fluid.*liquid/s)
  assert.equal(search('exec testforblock ~ ~1 ~ Water')[0].href, '#guide/glyph-runic')
})

test('Rovers retain their fuel on a step beyond either height limit', () => {
  const page = article(byGuide.get('glyph-rovers'))
  assert.match(page, /Y 319.*turtle\.up\(\).*false.*Too high to move.*Y 1.*turtle\.down\(\).*false.*Too low to move.*kept all .*80 fuel/s)
  for (const term of ['Too high to move', 'Too low to move', 'Rover height limits'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers')
})

test('Rover Cargo compares a single loose stack with sweeping Paper and Ink', () => {
  const page = article(byGuide.get('glyph-rovers'))
  assert.match(page, /turtle\.suck\(\).*one loose stack.*skipping stacks.*turtle\.suckUp\(\).*above.*turtle\.suckDown\(\).*below/s)
  assert.match(page, /several stacks.*turtle\.sweep\(\).*ahead.*turtle\.sweepUp\(\).*above.*turtle\.sweepDown\(\).*below.*64 items in total.*storage.*normal inventory transfer/s)
  assert.match(page, /two Paper and two Ink.*suck\(0\).*nothing.*suck\(\).*one stack of two.*drop\(\).*sweep\(3\).*three items.*sweep\(\).*fourth/s)
  assert.match(page, /Choose .*suck.*one loose stack.*sweep.*mixed pile/s)
  assert.doesNotMatch(page + article(byGuide.get('glyph-tools')), /calendarClock/)
  const pickup = glyphPrograms['glyph-rovers'].find(p => p.code.includes('turtle.sweep(3)'))
  assert.match(pickup.setup, /solid ground.*away from storage.*two Paper in slot 1.*two Ink in slot 2/)
  assert.match(pickup.code, /assert\(turtle.sweep,.*Glyph_Paper.*Glyph_Ink.*drop\(\).*drop\(\).*suck\(0\).*== 0.*suck\(\).*== 2.*drop\(\).*sweep\(3\).*== 3.*sweep\(\).*== 4/s)
  assert.match(pickup.result, /local Hytale server.*One stack 2.*Sweep 3.*Recovered 4/)
  for (const term of ['loose items', 'turtle.suck', 'turtle.suckUp', 'turtle.suckDown',
    'turtle.sweep', 'turtle.sweepUp', 'turtle.sweepDown', 'Rover loose stacks', 'Rover sweep', 'full tank'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
  assert.ok(search('loose stacks').some(hit => hit.href === '#guide/glyph-rovers'))
})

test('a full fuel tank keeps the last Charcoal and rejects a non-fuel', () => {
  const page = article(byGuide.get('glyph-rovers'))
  assert.match(page, /tank full.*turtle\.refuel\(0\).*turtle\.refuel\(1\).*turtle\.refuel\(\).*true.*leave the fuel in Cargo.*empty slot.*cannot burn.*false.*251 Charcoal.*20,000 moves.*one Charcoal left/s)
  const full = glyphPrograms['glyph-rovers'].find(p => p.title.startsWith('Keep the last Charcoal'))
  assert.match(full.code, /level == turtle.getFuelLimit\(\).*Ingredient_Charcoal.*Glyph_Paper.*select\(1\).*refuel\(0\).*refuel\(1\).*refuel\(\).*getItemCount\(\) == 1.*getFuelLevel\(\) == level.*select\(2\).*not turtle.refuel\(\)/s)
  assert.match(full.result, /local Hytale test.*Fuel 20000.*Charcoal left 1.*slot 2.*Paper/)
})

test('every selected slot wraps and leaves any separate Dock or Disk overflow on the ground', () => {
  for (let start = 1; start <= 16; start++) {
    const { items } = dockPickup(start, 'empty')
    assert.equal(items.length, 16)
    assert.equal(items[start - 1], 'Dock')
    assert.equal(items[start % 16], 'Disk')
    assert.equal(items.filter(item => item === 'Empty').length, 14)
    const skip = dockPickup(start, 'skip')
    assert.equal(skip.items[start - 1], 'Full')
    assert.equal(skip.items[start % 16], 'Dock')
    assert.equal(skip.items[(start + 1) % 16], 'Disk')
    const one = dockPickup(start, 'one')
    assert.equal(one.items[start - 1], 'Dock')
    assert.ok(!one.items.includes('Disk'))
    assert.match(one.result, /Disk falls to the ground/)
    const full = dockPickup(start, 'full')
    assert.ok(full.items.every(item => item === 'Full'))
    assert.match(full.result, /Both.*ground/)
  }
})

test('the shell makes both Rover route spellings and the single-attempt option copyable', () => {
  const shell = article(byGuide.get('glyph-shell'))
  const route = article(byGuide.get('glyph-rovers')).replace(/<[^>]+>/g, '')
  for (const command of ['go forward 2 right forward', 'go fd 2 rt fd', 'turn left 2 right', 'turn lt 2 rt', 'go --once forward']) {
    assert.ok(shell.includes('aria-label="Copy command ' + command + '"'), command)
    assert.equal(search(command)[0].href, '#guide/glyph-shell', command)
  }
  assert.match(shell, /go forward 2 right forward.*two blocks ahead.*three fuel.*go waits and retries.*Stop to cancel/s)
  assert.match(shell, /go --o.*refuel --s.*Tab.*complete the option/s)
  assert.match(route, /go forward 2 right forward or go fd 2 rt fd.*three fuel.*turn is free.*help go and help turn/)
  assert.match(route, /Directions ignore case.*fd or forwards for forward, bk for back, dn for down, lt for left and rt for right.*f b u d l r.*turn lt 2 rt.*ends facing left/)
})

test('go retries a blocked step until the path clears or the player cancels', () => {
  const route = article(byGuide.get('glyph-rovers')).replace(/<[^>]+>/g, '')
  assert.match(route, /Directions run in order.*typo.*partway along/)
  assert.match(route, /block or another Rover.*waits and retries that step.*Clear the path.*Stop to cancel/)
  assert.match(route, /go --once forward.*first failed step.*fuel runs out.*claim blocks access.*world boundary/)
  assert.match(route, /waiting Rover with Use.*Stop.*simulated player.*local Hytale server.*Physical input.*client check/)
  for (const term of ['Rover routes', 'Rover obstruction', 'go --once', 'help go', 'help turn'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('the six-action Rover route separates fuel, listening lamps and client timing', () => {
  const route = byGuide.get('glyph-rovers').body
  assert.match(route, /Lua turn can return before the treads settle.*call’s result.*game client still needs checking/)
  assert.match(route, /one clear block ahead.*above the start.*go f b u d l r.*forward, back, up and down.*turn left and right.*same block.*original direction.*serial.*76 of 80 fuel.*four moves used fuel/)
  assert.match(route, /peripheral\.wrap\("left"\)\.open\(711\).*Rover stops.*gold lamp.*second radio on the right.*713.*six actions.*upside-down Rover.*#guide\/glyph-finishes/)
  assert.match(article(byGuide.get('glyph-shell')), /Copy command go f b u d l r.*complete trip uses four fuel/s)
  assert.match(byGuide.get('glyph-equipment').body, /gold lamp on each arm.*radio has an open channel.*short round trip.*#guide\/glyph-rovers/)
  for (const term of ['Rover radio lamps', 'Rover round trip', 'channel 711'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('the Quarry moves the same powered-off computer, separates Dock drops and picks up just one bar twice', () => {
  const page = article(byGuide.get('glyph-move'))
  assert.match(page, /normal block drops enabled.*24 Glyph blocks.*one matching item.*same item.*three Terminal models.*four Rovers.*serial.*backup\/job\.lua/s)
  assert.match(page, /Check the ground before leaving.*Rover Cargo.*Disk.*Ink and Paper.*Journal.*Script Stand.*Print in a Frame.*separately.*both pages.*text/s)
  assert.match(page, /data-glyph-cargo.*Dock in slot 16.*Disk in slot 1\..*serial.*turnOn.*server-issued.*Runic Terminal.*Rune Relay.*excluded/s)
  assert.match(article(byGuide.get('glyph-rovers')), /href="#guide\/glyph-move"/)
  const [boot, move, dock, loose] = glyphPrograms['glyph-move']
  assert.match(boot.code, /Replanted.*Workshop restored/s)
  assert.match(move.code, /getID\(\).*getItemCount\(16\) == 0.*select\(16\).*dig\("right"\).*turnRight.*place\(\).*getID\(\) == serial.*not terminal.isOn.*terminal.turnOn/s)
  assert.match(dock.code, /select\(16\).*digUp.*16\).name == "Glyph_Disk_Dock".*1\).name == "Glyph_Disk"/s)
  assert.match(loose.code, /drop\(2\).*sleep\(0\.2\).*suck\(1\).*== 1.*suck\(1\).*== 2.*not turtle\.suck\(1\)/s)
  for (const term of ['program moved', 'turtle.digUp', 'turtle.drop', 'slot 16'])
    assert.equal(search(term)[0].href, '#guide/glyph-move', term)
})

test('copying onto a docked Pocket uses the Terminal mount and reading on the Pocket uses its root', () => {
  const page = article(byGuide.get('glyph-docked')).replace(/<[^>]+>/g, '')
  assert.match(page, /powered-off Pocket.*Device slot without a separate Disk.*ls disk.*unused name.*disk2/s)
  assert.match(page, /cp hello\.txt disk\/hello\.txt.*cat disk\/hello\.txt.*cp mill\.lua disk\/mill\.lua.*original stays on the Terminal/s)
  assert.match(page, /remove the Pocket from the Dock.*secondary action.*cd \/ and cat hello\.txt or cat mill\.lua/s)
  assert.equal(search('copy a program to a Pocket')[0].href, '#guide/glyph-docked')
})

test('docked computer walkthrough checks the drive and preserves a backup before changing the boot program', () => {
  const page = article(byGuide.get('glyph-docked'))
  for (const id of ['glyph-move', 'glyph-disks', 'glyph-pocket', 'glyph-rovers'])
    assert.ok(article(byGuide.get(id)).includes('#guide/glyph-docked'), id)
  assert.match(page, /one ordinary Terminal, Pocket Terminal or Rover.*Runic Terminal.*excluded.*1,000,000-byte.*cp disk\/startup\.lua before\.lua.*cp before\.lua work\.lua.*130,000-byte/s)
  const [check, edit] = glyphPrograms['glyph-docked']
  assert.match(page, /For server owners.*-Dinfinite\.glyph\.computerSpace=&lt;bytes&gt;.*before.*-jar.*Disk capacity unchanged/s)
  assert.match(check.code, /disk.hasData\("top"\).*disk.getID\("top"\) == nil.*disk.getMountPath.*fs.getCapacity\(path\).*fs.getFreeSpace\(path\)/s)
  assert.match(edit.code, /not disk.isPresent.*not fs.exists\("before.lua"\).*terminal.shutdown.*dropUp\(1\).*2 \* math.max\(500, fs.getSize\(path\)\).*fs.getFreeSpace\("\/"\) >= space.*fs.copy/s)
  assert.doesNotMatch(edit.code, /1000000/)
  assert.match(edit.code, /fs.copy\(path, "before.lua"\).*fs.copy\("before.lua", "survey.lua"\).*Provisioned.*fs.writeFile\(path, text\).*disk.setLabel.*suckUp.*place\(\).*getID\(\) == serial.*not rebuilt.isOn.*turnOn/s)
  assert.doesNotMatch(edit.code, /os\.setComputerLabel|fs\.delete/)
  for (const term of ['docked computer', 'disk.hasData', 'disk.getID', 'turtle.dropUp'])
    assert.equal(search(term)[0].href, '#guide/glyph-docked', term)
})

test('a moving Quarry Rover keeps its channel open and its fitted items survive restart', () => {
  const page = article(byGuide.get('glyph-equipment'))
  assert.match(page, /keeps its open channels.*moves and turns.*channel 111.*Rift Radio on the left.*Pickaxe on the right.*full server restart/s)
  const [, trip] = glyphPrograms['glyph-rovers']
  assert.match(trip.setup, /Quarry Rover.*left side free.*clear block ahead.*two Charcoal in slot 1.*Rift Radio in slot 2/s)
  assert.match(trip.code, /select\(1\).*refuel\(1\).*select\(2\).*equipLeft\(\).*wrap\("left"\)\.open\(111\).*forward\(\).*turnRight\(\).*turnLeft\(\).*wrap\("left"\)\.isOpen\(111\)/s)
  assert.equal(search('channel 111')[0].href, '#guide/glyph-rovers')
})

test('Rover practice keeps the server command order and gives players a way to skip both digs', () => {
  const page = article(byGuide.get('glyph-rovers'))
  const text = page.replace(/<[^>]+>/g, '')
  const practice = page.match(/<table class="glyphShell glyphRoverPractice">[\s\S]*?<\/table>/)?.[0]
  assert.ok(practice)
  const commands = Array.from(practice.matchAll(/data-copy-command aria-label="Copy command ([^"]+)"/g), m => m[1])
  assert.deepEqual(commands, [
    'equip 1 left', 'refuel all', 'craft 1', 'turn left 2', 'go right 2 forward back',
    'dance 2', 'excavate 1 1', 'tunnel 1 return', 'unequip left 10',
  ])
  assert.match(text, /basic Rover with an empty tank.*clear block in front.*Iron Pickaxe in slot 1.*Link Plate in slot 2.*two Charcoal in slot 5.*other slots empty/)
  assert.match(text, /Take the Link Port and any valuables out of Cargo.*behind the Rover.*chest.*dance 2.*unequip left 10.*Rover practice/s)
  assert.match(practice, /160 fuel.*Link Port in slot 2.*leaving 158.*Optional.*one block down.*Home\. Layers cleared 1/s)
  assert.match(practice, /tunnel 1 return.*Optional.*both sides and overhead.*three blocks wide and two high.*without filling the floor gap.*Home\. Tunnel rows 1.*Select slot 10.*Item unequipped/s)
  for (const term of ['Rover practice', 'go right 2 forward back', 'unequip left 10'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
  const consolePage = article(byGuide.get('glyph-console')).replace(/<[^>]+>/g, '')
  assert.match(consolePage, /reboot ran the Terminal’s startup program again.*shutdown.*Gilded Rover stayed off/)
})

test('the Quarry Rover round trip uses loaded terrain and retrieves the Disk without mining the Dock', () => {
  const route = article(byGuide.get('glyph-rovers'))
  assert.match(route, /already loaded terrain.*two horizontal chunk boundaries.*vertical section boundary.*rely on the Rover to load chunks/s)
  assert.match(route, /marker.*startup\.lua.*#guide\/glyph-disks.*77.*80 fuel.*serial on both drives.*server restarted.*74 fuel.*Pickaxe.*Rift Radio.*13 Copper Bars/s)
  const disks = byGuide.get('glyph-disks').body
  assert.match(disks, /Use a Dock overhead.*#guide\/glyph-rovers.*turtle\.dropUp\(1\).*disk\.getMountPath\("top"\).*restart.*empty slot.*turtle\.suckUp\(1\).*Dock stays in place/)
  assert.equal(search('Rover round trip')[0].href, '#guide/glyph-rovers')
})

test('the three tunnel maps mark each cut and finish and copy the same commands as the shell', () => {
  const page = article(byGuide.get('glyph-tunnel'))
  const commands = ['tunnel 3', 'tunnel 3 return', 'tunnel 3 narrow']
  for (const target of [page, article(byGuide.get('glyph-shell'))]) {
    const buttons = [...target.matchAll(/aria-label="Copy command (tunnel [^"]+)"><span>([^<]+)<\/span>/g)]
    assert.deepEqual(buttons.map(m => m[1]), commands)
    assert.deepEqual(buttons.map(m => m[2]), commands)
  }
  const maps = [...page.matchAll(/<div class="glyphDigMap".*?<\/div>\s*<strong>([^<]+)<\/strong>/gs)]
  assert.deepEqual(maps.map(m => m[1]), ['2 blocks ahead · 8 fuel', 'Returns to start · 10 fuel', '3 blocks ahead · 3 fuel'])
  const rows = maps.map(([map]) => [...map.matchAll(/<span class="(cut|stone)">(.*?)<\/span>/g)])
  assert.deepEqual(rows.map(row => row.map(cell => cell[1] === 'cut' ? 'X' : '.').join('')),
    ['...XXXXXXXXX', '...XXXXXXXXX', '.X..X..X....'])
  assert.deepEqual(rows.map(row => row.findIndex(cell => cell[2] === 'End')), [4, -1, 1])
  for (const row of rows) assert.match(row[10][2], /Glyph_Quarry_Rover\.png/)
  assert.match(page, /Copy command help tunnel/)
  for (const term of [...commands, 'tunnel', 'tunnel width', 'tunnel 1 return', 'help tunnel', 'tunnel floor gaps', 'tunnel progress'])
    assert.equal(search(term)[0].href, '#guide/glyph-tunnel', term)
})

test('wide tunnels include the starting floor and count successful hits and digs separately from Cargo', () => {
  const text = article(byGuide.get('glyph-tunnel')).replace(/<[^>]+>/g, '')
  assert.match(text, /Inspect the blocks on both sides.*swing at a creature.*gap under the centre of each row.*starting row.*skip floor placement/)
  assert.match(text, /bottom centre of row one.*Three trips up and down.*two steps forward.*8 fuel.*two blocks ahead.*original direction/)
  assert.match(text, /tunnel 3 return.*back up two blocks.*10 fuel.*17 stone blocks.*floor gaps open.*returned with all six Dirt and 70 fuel/)
  assert.match(text, /tunnel 3 narrow.*one step ahead.*3 fuel.*three blocks ahead.*77 fuel/)
  assert.match(text, /successful dig or hit.*every 25.*Cargo separately/)
  assert.match(text, /six Dirt in selected slot 1.*one Charcoal in slot 2.*tunnel 5.*four centre gaps.*stone floor under row two.*Two Dirt remained.*four blocks ahead.*same way.*66 fuel/)
  assert.match(text, /30 spaces.*occupied one.*Mined 25 items\..*Mined 29 items total\./)
  assert.match(text, /protected block in row two.*tunnel 2 in row one.*78 fuel.*Aborting Tunnel\. Protected.*dig count.*Tunnel complete\..*partial tunnel/)
  assert.match(text, /tunnel 3 through stone.*server recorded 17 swings.*17 blocks.*rest two blocks ahead.*72 fuel.*client check/)
  for (const term of ['tunnel 5', 'Mined 25 items', 'Aborting Tunnel. Protected'])
    assert.equal(search(term)[0].href, '#guide/glyph-tunnel', term)
})

test('Rover practice and transferred scripts use return when they need to come home or preserve a floor gap', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(read('tunnel'), /Check old scripts.*Add return after the length.*come home.*floor untouched/)
  assert.match(read('tunnel'), /startup\.lua.*Change tunnel 3 to tunnel 3 return.*Keep the original length/)
  assert.match(read('shell'), /tunnel 3 return in older jobs.*come home or leave floor gaps open/)
  const rover = read('rovers')
  assert.match(rover, /Check old scripts.*leave floor gaps open.*add return after the length.*tunnel 3 return.*10 fuel/)
  assert.match(rover, /tunnel 1 return to leave the hole made by excavate 1 1 open.*tunnel 1 tries to place the selected item/)
  const transfer = glyphPrograms['glyph-rovers'].find(p => p.code.includes('turtle.transferTo(6, 2)'))
  assert.match(transfer.result, /Slot 6 still holds the second Charcoal.*select building blocks.*tunnel 3 return.*leave gaps open/)
  assert.match(read('transfers'), /transferred Rover job.*help tunnel.*two blocks ahead.*selected item.*chest at home.*tunnel 3 return/)
  assert.match(read('input'), /cat dig\.lua.*help tunnel.*stopping points.*tunnel 3 return/)
  for (const id of ['shell', 'rovers', 'tunnel', 'transfers', 'input'])
    assert.doesNotMatch(read(id), /next version|newer build|current ZIP|does not accept the return|both routes leave the floor|returns to the start with 74 fuel/i, id)
})

test('one-way tunnels can refuel step by step while a round trip must fit its reserve', () => {
  const page = article(byGuide.get('glyph-tunnel')).replace(/<[^>]+>/g, '')
  assert.match(page, /Add fuel to cargo to continue.*add Charcoal.*resumes automatically.*Stop to cancel.*tunnel 1 narrow.*one block ahead.*79 fuel.*side wall intact/)
  assert.match(page, /one step at a time.*limit of one move.*tunnel 3 used eight pieces of Charcoal for eight moves/)
  assert.match(page, /return route needs room.*reserve.*Fuel limit too low for the return trip.*more fuel in Cargo cannot raise that limit/)
  for (const id of ['shell', 'rovers', 'tunnel'])
    assert.match(article(byGuide.get('glyph-' + id)), /tunnel 3 narrow.*Charcoal.*automatically/s, id)
  assert.equal(search('Add fuel to cargo to continue')[0].href, '#guide/glyph-tunnel')
})

test('equipment and shell guides offer identical controls', () => {
  const equipment = article(byGuide.get('glyph-equipment'))
  assert.match(equipment, /Fit tools, Radios and Chimes on Rovers and Pocket Terminals.*room for returned equipment/s)
  for (const page of [equipment, article(byGuide.get('glyph-shell'))]) {
    const table = page.split('<caption>Equipment commands for Rovers and Pocket Terminals</caption>')[1].split('</table>')[0]
    assert.deepEqual(Array.from(table.matchAll(/aria-label="Copy command ([^"]+)"/g), m => m[1]),
      ['equip left 2', 'equip left 4', 'equip 4 left', 'equip right 3', 'unequip right', 'unequip right 10', 'unequip right selected', 'equip Glyph_Chime', 'unequip'])
    assert.match(table, /Rover.*slot 2.*slot 3.*compatible stack or an empty slot.*Pocket Terminal.*Glyph_Radio.*Glyph_Rift_Radio.*built-in radio/s)
  }
  for (const id of ['console', 'shell', 'devices', 'radio', 'rovers', 'tools'])
    assert.match(article(byGuide.get('glyph-' + id)), /href="#guide\/glyph-equipment"/, id)
  for (const command of ['equip right 3', 'equip Glyph_Chime', 'unequip right', 'unequip right 10'])
    assert.equal(search(command)[0].href, '#guide/glyph-shell', command)
})

test('plain removal finds an empty slot while selected and direct Lua keep the highlight', () => {
  const page = article(byGuide.get('glyph-equipment'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.doesNotMatch(text, /Preview · first empty slot|separate equipment preview|current playtest, unequip left and unequip right start at the highlighted/)
  assert.match(text, /unequip left or unequip right.*selects the first empty slot, starting at slot 1.*arm is bare/)
  assert.match(text, /unequip right 10.*start at 10.*wraps from 16 to 1/)
  assert.match(text, /every slot is occupied.*Chime.*matching stack with room.*unequip right selected.*highlighted slot.*unequip right 10.*start at 10/)
  assert.match(text, /Extra words after equip or unequip are rejected before any equipment changes.*turtle\.unequipLeft\(\).*turtle\.unequipRight\(\) still start at the selected slot and leave it highlighted/)
  assert.match(page, /aria-label="Copy command unequip right selected"/)
  assert.deepEqual(search('unequip right selected').slice(0, 2).map(hit => hit.href),
    ['#guide/glyph-shell', '#guide/glyph-equipment'])
  assert.equal(search('first empty slot')[0].href, '#guide/glyph-equipment')
  assert.equal(search('unequip left 4')[0].href, '#guide/glyph-equipment')
  const bench = glyphPrograms['glyph-equipment'][1]
  assert.match(bench.code, /run\("unequip left 4"\).*getItemDetail\(4\)/s)
  assert.match(bench.setup, /one Workbench in Cargo slot 4.*slots 1 to 3 empty/)
  assert.match(bench.result, /Bench_WorkBench.*unequip left 4/)
})

test('the Rover chart pairs single blocks with tools and explains failed cuts', () => {
  const page = article(byGuide.get('glyph-equipment'))
  const chart = page.match(/<table class="glyphShell glyphRoverMaterials">[\s\S]*?<\/table>/)?.[0]
  assert.ok(chart)
  assert.match(chart, /Rover tools by block.*Wool block.*Sword.*Spider web.*Sword.*without leaving a drop/s)
  assert.match(chart, /Cactus<\/th><td>Hoe.*Pumpkin crop<\/th><td>Shovel or Hoe.*ripe.*Carved pumpkin<\/th><td>Shovel or Hoe/s)
  assert.match(chart, /Leaves, bamboo, grass or flowers.*Pickaxe, Hatchet, Sword, Hoe or Shovel.*bamboo trunks and saplings/s)
  assert.match(page, /regular Rover.*Iron Sword.*slot .*2.*equip left 2.*wool block or a spider web.*turtle\.dig\(&quot;left&quot;\).*straight ahead.*claim.*Protected.*no drop.*turtle\.detect\(\)/s)
  assert.match(page, /No ripe crop.*plant stays in place.*Shovel cleared oak leaves.*Hoe cut a bamboo trunk.*Sword cut a bamboo sapling.*Hatchet cut a flower/s)
  const rovers = article(byGuide.get('glyph-rovers'))
  assert.match(rovers, /empty Cargo slot selected.*turtle\.detect\(\).*plant.*turtle\.inspect\(\).*href="#guide\/glyph-equipment">Rover tool chart.*Radio or Chime alone cannot dig/s)
  assert.match(article(byGuide.get('glyph-farm')), /Basic Shears.*placed wool block.*href="#guide\/glyph-equipment"/s)
  assert.match(article(byGuide.get('glyph-wheat')), /pumpkin gives.*No ripe crop.*href="#guide\/glyph-equipment"/s)
  for (const term of ['Rover tool chart', 'cut a web', 'carved pumpkin', 'harvest a pumpkin', 'bamboo sapling', 'cut cactus'])
    assert.equal(search(term)[0].href, '#guide/glyph-equipment', term)
})

test('Rover equipment covers stock tools, cargo swaps, side selection and the Workbench peripheral', () => {
  const page = article(byGuide.get('glyph-equipment'))
  assert.match(page, /iron tool on the right.*Quarry Rover.*Pickaxe.*Orchard Rover.*Hoe.*Gilded Rover.*Sword.*left side starts free/s)
  assert.match(page, /Hatchet.*wood and plants.*Shovel.*soil, sand and snow.*Hoe.*ripe crops.*Sword cuts wool and webs.*five tools.*NPC attacks/s)
  assert.match(page, /add-on tools.*wear, damage, allowed modifications.*blocks.*mine/s)
  assert.match(page, /wooden Pickaxe with one use left survived a miss and broke on its next hit/)
  assert.match(page, /refused to fit a modified custom Pickaxe.*unmodified one dug soil tagged.*RoverTool=Shovel.*left stone intact/s)
  assert.match(page, /tunnelling on a Gilded Rover.*fit a Pickaxe on the left.*Sword on the right/s)
  assert.doesNotMatch(page, /Sword can also mine/)
  assert.match(page, /turtle\.dig\(&quot;right&quot;\).*straight ahead.*active tool to swing.*treads stay still.*Iron Bar is rejected.*tool stays fitted/s)
  assert.match(page, /came from a stack.*slot free.*empty slot.*matching stack with room.*drops the returned part.*won’t fit.*ground/s)
  assert.match(page, /Rift Radio.*modem.*Chime.*speaker.*Bench_WorkBench.*workbench/s)
  for (const side of ['Left', 'Right']) for (const method of ['equip', 'unequip', 'getEquipped']) {
    const api = 'turtle.' + method + side
    assert.ok(page.includes(api + '()'))
    assert.equal(search(api)[0].href, '#guide/glyph-equipment', api)
  }
  const [pick, bench] = glyphPrograms['glyph-equipment']
  assert.match(pick.code, /Tool_Pickaxe_Iron.*select\(1\).*equipRight\(\).*select\(2\).*equipRight\(\).*getItemDetail\(2\).*wrap\("right"\).*playNote.*equipRight\(\)/s)
  assert.match(bench.code, /shell\.run.*equip left 4.*getType\("left"\).*"workbench".*unequip left.*getEquippedLeft\(\).*getItemDetail\(4\)/s)
})

test('the Gilded Pocket example checks the radio on both sides of a Chime swap', () => {
  const page = article(byGuide.get('glyph-equipment'))
  assert.match(page, /Pocket.*secondary action.*equip Glyph_Chime.*back.*equipBack\(itemID\).*hotbar.*storage/s)
  assert.match(page, /unequipBack\(\).*hotbar.*returned Chime.*built-in radio.*resumes.*getEquippedBack\(\).*nil/s)
  for (const api of ['pocket.equipBack', 'pocket.unequipBack', 'pocket.getEquippedBack'])
    assert.equal(search(api)[0].href, '#guide/glyph-equipment', api)
  const pocket = glyphPrograms['glyph-equipment'][2]
  assert.match(pocket.code, /Glyph_Chime.*wrap\("back"\).isWireless.*equipBack\(chime\).*getType\("back"\).*"speaker".*getEquippedBack\(\).*unequipBack\(\).*wrap\("back"\).isWireless/s)
  assert.match(article(byGuide.get('glyph-radio')), /built-in radio.*select the radio you fitted.*Chime on the back takes the built-in radio’s place/s)
})

test('Chime playback distinguishes server delivery from client listening and waits for the right device', () => {
  const page = article(byGuide.get('glyph-speaker'))
  assert.match(page, /sends notes within .*16 blocks.*volume 1 or lower.*32 blocks.*at 2.*48 blocks.*at 3.*listener’s game settings/s)
  assert.match(page, /speaker\.stop\(\).*cancels the queued clip for everyone.*already loaded.*playing may finish.*new stream on the same Chime/s)
  assert.match(page, /experimental.*Ogg audio.*sound event.*position.*simulated visitor.*real game client/s)
  assert.match(page, /Lua samples.*\.dfpwm file from a Disk.*right Chime.*two buffers.*refill event/s)
  assert.match(page, /make_decoder\(\).*reuse the returned function.*each chunk.*eight samples.*Packet delivery alone/s)
  assert.match(page, /32 blocks.*volume, pitch and side.*0 to 3.*pitch from 0 to 2.*0.5 to 2.*direct HTTP or HTTPS URL/s)
  assert.match(page, /1 to 131,072.*signed 8-bit.*−128 to 127.*48,000 samples per second.*48 kHz mono.*empty table.*128/s)
  assert.match(page, /false.*same samples.*speaker_audio_empty.*that Chime.*try again.*still be playing.*already sent.*may finish/s)
  for (const target of [page, article(byGuide.get('glyph-shell')), article(byGuide.get('glyph-dj'))])
    for (const command of ['help speaker', 'speaker sound SFX_Metal_Hit 0.4', 'speaker play disk/pulse.dfpwm right', 'speaker stop'])
      assert.ok(target.includes('aria-label="Copy command ' + command + '"'), command)
  const [pulse, codec] = glyphPrograms['glyph-speaker']
  assert.equal(pulse.code.match(/speaker\.playAudio\(samples, 0\.4\)/g).length, 2)
  assert.match(pulse.code, /wrap\("right"\).*12000.*200 and -128.*speaker_audio_empty.*side == "right".*speaker.stop\(\).*samples ok/s)
  assert.match(codec.code, /cc\.audio\.dfpwm.*audio.decode\(bytes\).*make_decoder.*640.*1408.*make_encoder.*audio.encode\(whole\)/s)
  for (const term of ['speaker', 'speaker.playAudio', 'speaker_audio_empty', 'cc.audio.dfpwm', 'speaker play', 'make_encoder', 'make_decoder'])
    assert.equal(search(term)[0].href, '#guide/glyph-speaker', term)
})

test('Chime commands distinguish a named stop, an approved web recording and playback from a Disk', () => {
  const text = name => article(byGuide.get(name)).replace(/<[^>]+>/g, '')
  assert.match(text('glyph-speaker'), /server permissions and download limits.*without saving a copy.*HTML, Ogg, FLAC and MP3 files with an ID3 header/s)
  assert.match(text('glyph-speaker'), /speaker stop right.*only the right Chime.*speaker stop.*every connected Chime/s)
  assert.match(text('glyph-dj'), /speaker play.*direct URL.*dj.*always uses the Disk in a Dock/s)
  for (const phrase of ['speaker stop right', 'speaker URL', 'play a recording'])
    assert.equal(search(phrase)[0].href, '#guide/glyph-speaker', phrase)
})

test('WAV playback names a connected Chime while the Dock still scans only raw DFPWM', () => {
  const command = 'speaker play signal.wav right'
  for (const id of ['glyph-speaker', 'glyph-dj', 'glyph-shell']) {
    const page = article(byGuide.get(id))
    assert.ok(page.includes('aria-label="Copy command ' + command + '"'), id)
    assert.match(page, /mono 48 kHz WAV file with unsigned 8-bit PCM or DFPWM.*Chime on the right/s)
  }
  const chime = byGuide.get('glyph-speaker').body
  assert.match(chime, /mono \*48 kHz\* WAV.*unsigned 8-bit PCM.*DFPWM.*signal\.wav.*current folder.*speaker play signal\.wav right/s)
  assert.match(chime, /Attach a Chime at right.*peripherals.*speaker play.*speaker sound.*Chime at the named location.*empty side or a Disk Dock gives an error.*omit it to use the first Chime.*signed 8-bit samples/s)
  assert.match(chime, /two Chimes.*match the event name.*own queue/)
  assert.match(chime, /server sent both WAV formats to the right Chime.*refill events.*Listening, timing and final controls still need a game client check/s)
  assert.match(byGuide.get('glyph-dj').body, /first nonempty raw \*\.dfpwm\*.*skips WAV files even when they contain DFPWM/)
  for (const term of ['WAV', 'signal.wav', 'unsigned 8-bit PCM', command])
    assert.equal(search(term)[0].href, '#guide/glyph-speaker', term)
})

test('Disk Dock audio checks the mount and filename before writing and distinguishes the two playback targets', () => {
  const page = article(byGuide.get('glyph-dj'))
  assert.match(page, /server test confirmed title detection.*starting and stopping.*through a Chime.*experimental.*real client/s)
  assert.match(page, /server sent audio and playback positions.*Dock and the Chime.*simulated player.*by ear in the game client/s)
  assert.match(article(byGuide.get('glyph-disks')), /href="#guide\/glyph-dj"/)
  assert.match(page, /first nonempty.*dfpwm.*alphabetical order.*Disk label.*without the extension.*pulse/s)
  assert.match(page, /speaker play disk\/pulse\.dfpwm right.*final word selects the Chime.*URL.*disk\.hasAudio.*disk\.getAudioTitle.*disk\.playAudio.*disk\.stopAudio/s)
  assert.match(page, /Stop clears queued data.*already delivered.*may finish/s)
  for (const target of [page, article(byGuide.get('glyph-shell'))])
    for (const command of ['dj play left', 'dj play', 'dj stop left', 'dj stop'])
      assert.ok(target.includes('aria-label="Copy command ' + command + '"'), command)
  const [file, play] = glyphPrograms['glyph-dj']
  assert.match(file.code, /disk\/pulse.dfpwm.*getMountPath.*not disk.getLabel.*not disk.hasAudio.*not fs.exists.*fs.open\(path, "wb"\).*85, 170.*1024.*file.close.*getAudioTitle/s)
  assert.match(play.code, /dj play left.*stopAudio\("left"\).*speaker play disk\/pulse.dfpwm right.*speaker_audio_empty.*side == "right"/s)
  for (const term of ['dj play', 'dj stop', 'disk.hasAudio', 'disk.getAudioTitle', 'disk.playAudio', 'disk.stopAudio', 'disk/pulse.dfpwm'])
    assert.equal(search(term)[0].href, '#guide/glyph-dj', term)
})

test('the disk walkthrough checks the mount and destination before copying', () => {
  const page = article(byGuide.get('glyph-disks'))
  for (const guide of [page, article(byGuide.get('glyph-console'))])
    assert.match(guide, /powered on.*disk\/check\.lua.*Save.*Load/s)
  assert.match(page, /return 88.*disk\/check\.lua.*print\(read\(\)\).*skips unrelated key events/s)
  assert.match(page, /Disk Dock.*cd \/.*<kbd>disk<\/kbd>.*disk2.*disk3.*skips names already in use/s)
  assert.match(page, /ls disk.*cp mill\.lua disk\/mill\.lua.*cat disk\/mill\.lua.*click the Disk/s)
  assert.equal(search('disk2')[0].href, '#guide/glyph-disks')
  assert.equal(search('disk/check.lua')[0].href, '#guide/glyph-disks')
})

test('the Workshop Disk check reuses the previous Disk before the optional boot exercise', () => {
  const page = article(byGuide.get('glyph-disks'))
  const [,, prepare, check,, folder] = glyphPrograms['glyph-disks']
  assert.match(prepare.code, /setDiskLabel\("Workshop"\).*disk\/hello\.lua.*return 6\*7/s)
  assert.match(check.setup, /Workshop Disk.*previous example.*left Dock.*choose Run.*without saving.*rebooting/)
  assert.match(check.code, /getLabel\('left'\).*Workshop.*dofile\('disk\/hello.lua'\) == 42.*print\('restored'\)/s)
  assert.match(check.result, /restored.*same Disk in the same session.*persist/)
  assert.doesNotMatch(check.title + check.result, /restart|reboot|world reload/i)
  assert.match(page, /examples 3 and 4 in order.*same session.*optional boot check.*startup\.lua.*Terminal itself.*earlier server test.*world reload/s)
  assert.match(folder.result, /Folder restored.*empty subfolder/)
  assert.match(byGuide.get('glyph-files').body, /ls source.*glass\.lua.*door 2\.lua.*beacon\.lua.*notes.*disk2\/backups/)
})

test('editor path, folder names, source pages and Transfer have separate limits', () => {
  const guide = byGuide.get('glyph-paths')
  const page = article(guide)
  const [{ editorPath, code }] = glyphPrograms[guide.id]
  assert.equal(editorPath.length, 519)
  assert.deepEqual(editorPath.split('/'), ['library', 'n'.repeat(255), 'f'.repeat(251) + '.lua'])
  assert.ok(page.includes('<input readonly value="' + editorPath + '">'))
  assert.match(page, /Copy path \(519 characters\)/)
  assert.match(page, /32,767 characters.*255 Latin-1 characters.*Transfer.*128 characters.*16,384-character/s)
  assert.match(guide.body, /fs.find\("library\/\*\.lua"\).*Opening or writing.*strips/s)
  assert.match(code, /fs.open\(path, "r\+"\).*f.readAll\(\) == "return 21".*seek\("set", 7\).*write\("42"\).*close\(\)/s)
  for (const id of ['console', 'files', 'input', 'disks', 'lua', 'modules']) {
    const text = byGuide.get('glyph-' + id).body
    assert.ok(text.includes('#guide/glyph-paths'), id)
    assert.doesNotMatch(text, /240[- ]character/)
  }
  for (const term of ['long paths', 'file handles', 'CRLF', 'file is not seekable', 'EOF', 'end of file', 'blank lines', 'f.readAll'])
    assert.equal(search(term)[0].href, '#guide/glyph-paths')
})

test('append and binary examples preserve existing files and explain cursor and line-ending behavior', () => {
  const page = article(byGuide.get('glyph-paths'))
  assert.match(page, /Copy command help fs.*Copy command help io/s)
  assert.match(page, /append handle.*no .*seek.*f:seek.*nil.*file is not seekable.*file size unchanged until a write succeeds/s)
  assert.match(page, /local line = f\.readLine\(\).*blank line.*line == nil.*f\.readAll\(\).*last byte.*one empty string/s)
  const paths = byGuide.get('glyph-paths').body
  assert.match(paths, /f\.read\(\).*f\.read\(0\).*f\.read\(n\).*f\.readLine\(\).*return no values.*select\("#", f\.read\(\)\).*0.*variable gives.*nil/)
  assert.match(paths, /reader:read\(\).*no values.*reader:read\("l"\).*returns one .*nil/)
  const [, append, lines] = glyphPrograms['glyph-paths']
  for (const example of [append, lines]) assert.match(example.code, /assert\(not fs.exists\(path\)/)
  assert.match(append.code, /write\("abc"\).*seek\("set", 100\).*fs.getSize.*io.open\(path, "a"\).*tail:seek\(\).*tail:write\("z"\).*tail:close\(\)/s)
  assert.match(lines.code, /hello\\r\\nworld.*"rb".*readLine\(\).*readLine\(true\).*read\(0\) == "".*read\(11000\).*read\(0\) == nil/s)
})

test('a second Disk keeps its mount and open handle when the left Disk ejects', () => {
  const page = article(byGuide.get('glyph-files'))
  assert.match(page, /left Disk mounted at.*disk.*right at.*disk2.*disk_eject.*side.*still write/s)
  assert.match(article(byGuide.get('glyph-disks')), /disk.getMountPath.*each time.*disk2.*writable.*disk_eject.*disk.isPresent.*false/s)
  const [drive, setup] = glyphPrograms['glyph-files']
  assert.match(drive.code, /disk.isPresent\("top"\).*disk.getMountPath\("right"\).*not fs.exists.*fs.open.*f.flush.*disk.eject\("left"\).*os.pullEvent\("disk_eject"\).*side == "left".*disk.getMountPath\("right"\) == right.*f.write\("after"\).*f.close/s)
  assert.match(setup.code, /not fs.exists\(dest\).*not fs.exists\("source"\).*not fs.exists\("downloads"\).*not fs.exists\("panel.lua"\).*fs.makeDir.*glass.lua.*door 2.lua.*beacon.lua.*notes/s)
  for (const term of ['disk_eject', 'disk.getMountPath', 'disk.isPresent'])
    assert.equal(search(term)[0].href, '#guide/glyph-files', term)
})

test('the shell distinguishes type from cat and preserves quoted arguments and wildcards', () => {
  const page = article(byGuide.get('glyph-files'))
  const shell = article(byGuide.get('glyph-shell'))
  assert.match(page, /star matches.*question mark matches exactly one.*existing folder.*Destination exists.*double quotes.*directory.*cat panel.lua.*Skip the last command/s)
  assert.match(shell, /type.*check whether a path.*file or directory.*cat.*read a file/s)
  for (const target of [page, shell]) {
    for (const input of ['cp source/*.lua disk2/backups', 'mv "disk2/backups/door 2.lua" disk2/backups/glass.lua downloads',
      'rename downloads/glass.lua panel.lua', 'rm source/?????.lua source/beacon.lua', 'type downloads', 'cat panel.lua',
      'label set right Archive', 'id right', 'label get right'])
      assert.ok(target.includes('aria-label="Copy command ' + esc(input) + '"'), input)
  }
  for (const target of [shell, article(byGuide.get('glyph-rom'))])
    assert.match(target, /Copy command type rom\/help\/intro.txt.*Check that the introduction is a file.*Copy command cat rom\/help\/intro.txt.*Read the introduction/s)
  assert.equal(search('file wildcards')[0].href, '#guide/glyph-files')
})

test('the file exercise keeps quoted folder names together and explains lists, aliases and conflicts', () => {
  const page = article(byGuide.get('glyph-files'))
  const shell = article(byGuide.get('glyph-shell'))
  for (const target of [shell, page]) {
    assert.doesNotMatch(target, /New shell preview|still need a local (Hytale )?server check/)
    assert.match(target, /local Hytale server confirmed/)
    for (const input of ['mkdir jobs/north jobs/south "old logs"', 'list jobs', 'list /'])
      assert.ok(target.includes('aria-label="Copy command ' + esc(input) + '"'), input)
    assert.ok(target.includes('<span>&quot;old logs&quot;</span>'))
    assert.match(target, /ls:list/)
  }
  assert.match(page, /without a Dock.*jobs\/north\/a jobs\/so.*Tab.*jobs\/south\/.*each path/s)
  assert.match(page, /folders first.*files.*green.*white.*ls:list.*shortcut.*program/s)
  assert.match(page, /Destination exists.*fresh name.*Cannot overwrite file multiple times.*existing folder.*No matching files.*Destination is read-only.*edit the copy/s)
  for (const term of ['multiple folders', 'list jobs', 'Destination exists', 'Destination is read-only', 'No matching files'])
    assert.equal(search(term)[0].href, '#guide/glyph-files', term)
})

test('the mount check reports regular paths and avoids drive calls on missing entries', () => {
  const page = article(byGuide.get('glyph-disks'))
  assert.match(page, /fs\.isDriveRoot\(path\).*true.*\/rom\/.*disk.*mounted.*false.*rom\/apis.*ordinary files.*fs\.getDrive\(path\).*returns no values for a missing path.*nil.*fs\.isDriveRoot\(path\).*false/s)
  const { code } = glyphPrograms['glyph-disks'][0]
  assert.match(code, /if not fs\.exists\(path\).*missing.*return.*fs\.getDrive\(path\).*fs\.isDriveRoot\(path\)/s)
  assert.deepEqual([...code.matchAll(/check\("([^"]+)"\)/g)].map(m => m[1]), ['/', '/rom/', 'disk', 'rom/apis', 'rom/help/intro.txt'])
  assert.doesNotMatch(code, /fs\.(?:open|move|copy|delete|makeDir)\(/)
  for (const name of ['fs.isDriveRoot', 'fs.getDrive']) assert.equal(search(name)[0].href, '#guide/glyph-disks')
  assert.equal(search('io.type')[0].href, '#guide/glyph-lua')
  assert.match(glyphPrograms['glyph-lua'][0].code, /io.type\(io.stdin\).*io.type\(io.stdout\).*io.type\(io.stderr\)/s)
})

test('Disk paths use the mounted name and report actual free space on configurable drives', () => {
  const page = article(byGuide.get('glyph-disks'))
  assert.match(page, /1,000,000 bytes.*125,000 bytes.*Servers can change.*fs.getCapacity.*fs.getFreeSpace/s)
  assert.match(page, /fs\.combine.*jobs\/\.\.\/mill.lua.*fs.getName.*root.*fs.getDir.*\.\..*can’t open files above/s)
  assert.match(page, /filesystem checks passed on a local Hytale server/)
  assert.doesNotMatch(page, /path changes still need/)
  assert.match(article(byGuide.get('glyph-lua')), /File, input\/output and signal functions passed checks in a fresh Hytale world/)
  const { code } = glyphPrograms['glyph-disks'][1]
  assert.match(code, /disk.getMountPath\("right"\).*fs.combine\(\s*drive, "jobs", "\.\.\/mill.lua"\s*\).*fs.getCapacity\(drive\).*fs.getFreeSpace\(drive\)/s)
  assert.match(code, /local name = fs.getDrive\(path\).*name or "File missing".*fs.getName\("\/"\).*fs.getDir\("\/"\)/s)
  assert.doesNotMatch(code, /fs\.(?:open|writeFile|move|copy|delete|makeDir)\(/)
  for (const term of ['fs.getCapacity', 'fs.combine', 'fs.getName', 'fs.getDir', 'Disk capacity'])
    assert.equal(search(term)[0].href, '#guide/glyph-disks', term)
})

test('Disk transfers preserve empty folders and a move that cannot fit leaves the source alone', () => {
  const page = article(byGuide.get('glyph-disks'))
  assert.match(page, /new path.*Rename on a full Disk.*When to close a shared file.*f\.close\(\).*fs\.open.*f:close\(\).*io\.open/s)
  assert.equal(search('shared Disk')[0].href, '#guide/glyph-disks')
  assert.match(page, /Rename on a full Disk.*mv disk\/mill.lua disk\/grain.lua.*no extra space.*whole folder.*empty subfolders.*keeps the source.*no partial destination.*fs.getFreeSpace/s)
  const { code } = glyphPrograms['glyph-disks'].find(p => p.code.includes('fs.move('))
  assert.match(code, /isDriveRoot\("disk"\).*not fs.exists\("backup"\).*not fs.exists\("restored"\).*not fs.exists\("disk\/archive"\)/s)
  assert.match(code, /fs.copy\("rom\/apis\/fs.lua", "backup\/api.lua"\).*fs.makeDir\("backup\/empty"\).*fs.copy\("backup", "disk\/archive"\).*fs.move\("disk\/archive", "restored"\).*not fs.exists\("disk\/archive"\).*restored\/api.lua.*isDir\("restored\/empty"\)/s)
  assert.doesNotMatch(code, /fs.delete|fs.move\("rom\//)
  for (const term of ['fs.copy', 'fs.move', 'fs.getFreeSpace', 'Drive full'])
    assert.equal(search(term)[0].href, '#guide/glyph-disks', term)
})

test('open files follow same-drive renames and copies stay independent on a shared Disk', () => {
  const [body, files, paths] = ['disks', 'files', 'paths'].map(key => byGuide.get('glyph-' + key).body)
  assert.match(body, /selected files or a folder.*root includes its mounted Disks.*entire root.*Can't copy a directory inside itself/)
  assert.match(body, /Two Terminals can share one Disk Dock.*either Terminal.*parent folder on the same Disk.*readers and writers follow the file and keep their positions/)
  assert.match(body, /Two programs.*append mode.*current end.*copy is independent.*start\+north.*copy still read .*start/)
  assert.match(body, /close the file on each Terminal before deleting it, moving it to another drive or ejecting the Disk.*old writer cannot overwrite a replacement at the same path/)
  assert.match(files, /same Disk preserves the position.*both Terminals before deleting it, ejecting the Disk or moving it to another drive/)
  assert.match(paths, /two programs append.*each write goes to the current end.*rename on the same drive/)
  for (const text of [body, files, paths])
    assert.doesNotMatch(text, /development build only|write to the wrong file|close .*before (moving or )?renaming/i)
  for (const term of ['rename an open file', "Can't copy a directory inside itself"])
    assert.equal(search(term)[0].href, '#guide/glyph-disks', term)
})

test('the Press has one Ink slot, six input slots and six outputs, including reprints and full-tray recovery', () => {
  const page = article(byGuide.get('glyph-press'))
  const slots = html => Array.from(html.matchAll(/title="Slot (\d+) · ([^"]+)"/g), m => m[1] + ' ' + m[2])
  assert.deepEqual(slots(page), ['1 2 Ink', '2 Print', '3 Paper', '4 Paper', '5 Paper', '6 Paper', '7 Paper',
    '8 Print', '9 Print', '10 Print', '11 Print', '12 Print', '13 Print'])
  assert.deepEqual(slots(pressStep(1)).slice(0, 3), ['1 1 Ink', '2 Empty', '3 Paper'])
  assert.match(pressStep(1), /Cursor 1, 1.*Oak/s)
  assert.match(pressStep(2), /Cursor 9, 1.*Oak<\/span> gate.*in blue.*endPage\(\).*returns false/s)
  assert.equal(slots(pressStep(3))[7], '8 Empty')
  assert.match(pressStep(3), /Page in progress.*Oak<\/span> gate/s)
  assert.deepEqual(slots(pressStep(4)), slots(pressStep(1)))
  assert.match(pressStep(4), /No page in progress.*Retry.*endPage\(\).*Oak gate/s)
  assert.match(page, /first occupied input.*one Ink and one sheet.*finishes that page first.*getPageSize.*after opening.*25 columns and 21 rows/s)
  assert.match(page, /16 swatches.*setInkColour.*first free output.*original title and text.*retry.*endPage.*same page/s)
  assert.match(page, /newPage.*write.*endPage.*finished.*Print.*secondary action/s)
  assert.equal(search('Press tray')[0].href, '#guide/glyph-press')
  assert.equal(search('printed pages')[0].href, '#guide/glyph-press')
  assert.match(page, /href="#guide\/glyph-reader"/)
  assert.match(glyphPrograms['glyph-press'][1].code, /getPaperLevel.*getInkLevel.*newPage.*"Notes".*"Second page".*endPage/s)
  const [log, notes, reprint, retry, inventory] = glyphPrograms['glyph-press']
  assert.match(log.code, /newPage\(\).*getPageSize\(\)/s)
  assert.match(log.result, /Log.*Line one.*slot 8/)
  assert.match(notes.result, /slot 9.*Notes.*Second page/i)
  assert.match(notes.setup, /Leave Log in slot 8.*slot 9 empty/)
  assert.match(reprint.code, /setInkColour.*newPage.*setCursorPos\(1, 2\).*write.*endPage/s)
  assert.match(reprint.result, /slot 8.*Log.*Line one.*Open at dawn.*line two/)
  assert.doesNotMatch(retry.code, /newPage|write/)
  assert.match(retry.code, /print\(p.endPage\(\)\)/)
  assert.match(retry.setup, /endPage returned false.*Page in progress.*Collect one finished Print/)
  assert.match(retry.result, /retry.*slot 8.*without spending more Ink or Paper/)
  assert.match(inventory.code, /p.size\(\) == 13.*getInkLevel.*getPaperLevel.*p.list\(\)/s)
})

test('the Press migrates earlier slots and keeps mixed letter colours through binding', () => {
  const press = article(byGuide.get('glyph-press'))
  assert.match(press, /eight slots.*slots 1 and 2.*3 to 8.*8 to 13.*same order.*all six Prints/s)
  assert.match(press, /16 swatches.*Next page.*setInkColour\(colors.red\).*setInkColor\(colors.red\).*newPage.*getInkColour.*getInkColor.*original ink/s)
  const reader = article(byGuide.get('glyph-reader'))
  assert.match(reader, /25 columns and 21 rows.*letter keeps its own colour.*local Hytale server.*red.*Oak.*blue.*gate.*Folio.*sealed Journal/s)
  for (const query of ['old Press', 'setInkColor', 'getInkColour', 'colour printing'])
    assert.equal(search(query)[0].href, '#guide/glyph-press', query)
  assert.equal(search('mixed ink')[0].href, '#guide/glyph-reader')
})

test('the Press keeps the open page and remaining stock through a server restart', () => {
  const page = article(byGuide.get('glyph-press'))
  assert.doesNotMatch(page, /awaiting a server check|still need a Hytale server check/)
  assert.match(page, /local Hytale server confirmed reprinting.*red.*blue.*Resume after a server restart.*title, text, ink colour and cursor position/s)
  assert.match(page, /Saved.*column 4 of line 3.*5, 3.*one Ink and one Paper.*xy.*yellow.*green/s)
  const check = glyphPrograms['glyph-press'][5]
  assert.match(check.result, /Column 1 Row 1.*Ink 1.*Sheets 1/)
  assert.match(page, /Column 1 Row 1.*Ink 1.*Sheets 1.*Resume after a server restart.*5, 3/s)
  assert.match(check.code, /p\.getCursorPos\(\).*p\.getInkLevel\(\).*p\.getPaperLevel\(\)/s)
  assert.doesNotMatch(check.code, /p\.(newPage|endPage|set|write)/)
  for (const term of ['unfinished page', 'Press restart', 'p.getCursorPos'])
    assert.equal(search(term)[0].href, '#guide/glyph-press', term)
})

test('the reader joins pages in hotbar order and seals only the pages in hand', () => {
  const page = article(byGuide.get('glyph-reader'))
  assert.match(page, /simulated player.*Print from the Press.*read both.*without Leather.*both Prints and both pieces of Fibre stayed.*sealed copy refused another Print/s)
  assert.match(page, /data-glyph-reader.*Held item.*Next hotbar slot.*2-page Folio.*seal 1 page/s)
  assert.match(page, /secondary action.*Previous.*Next.*last slot.*first slot.*one Fibre.*first added page.*16 pages/s)
  assert.match(page, /Log.*Notes.*page 2.*1 Fibre and 1 Leather.*only the Print or Folio.*next slot stays separate.*2 Fibre and 1 Leather/s)
  for (const term of ['Folio', 'Journal', 'Add pages', 'bind journal'])
    assert.equal(search(term)[0].href, '#guide/glyph-reader', term)
  for (let held = 1; held <= 16; held++) {
    assert.match(bindingPlan(held, 0), /Put a Print or Folio in the next slot/)
    assert.match(bindingPlan(held, -1), /sealed Journal cannot supply pages/)
    for (let next = 1; next <= 16; next++) {
      const result = bindingPlan(held, next)
      assert.ok(result.includes('One Fibre and one Leather seal ' + held + (held === 1 ? ' page.' : ' pages.')))
      if (held + next <= 16) {
        assert.ok(result.includes((held + next) + '-page Folio'))
        assert.ok(result.includes('start at page ' + (held + 1) + '.'))
      } else {
        assert.ok(result.includes((held + next) + ' pages would exceed the 16-page limit'))
        assert.doesNotMatch(result, /joins both/)
      }
    }
  }
})

test('each Lua example has its setup, copyable source and expected result in the corresponding guide', () => {
  for (const [id, entries] of Object.entries(glyphPrograms)) {
    const page = article(byGuide.get(id))
    assert.doesNotMatch(page, /Unreleased|playtest ZIP/)
    assert.equal(page.match(/data-copy-lua/g)?.length, entries.length, id)
    for (const { title, setup, code, result } of entries) {
      assert.ok(page.includes('aria-label="Copy Lua for ' + esc(title) + '"'), title)
      assert.ok(code.length > 0 && code.length <= 16384)
      assert.ok(page.includes('<pre><code>' + esc(code) + '</code></pre>'), title)
      assert.ok(page.includes(esc(setup)) && page.includes(esc(result)), title)
    }
  }
})

test('monitor scale warns about clearing and the greeting runs on the named Display', () => {
  const wall = article(byGuide.get('glyph-display'))
  const shell = article(byGuide.get('glyph-shell'))
  assert.match(wall, /data-glyph-wall.*clears the entire wall.*Copy command monitor scale right 1"/s)
  assert.match(wall, /monitor scale right 0.5.*monitor right hello Ada.*Hello, Ada!.*network name.*monitor scale right 1.*0.5 to 5 in half steps/s)
  assert.ok(shell.includes('aria-label="Copy command monitor scale right 0.5"'))
  for (const page of [shell, wall]) assert.ok(page.includes('aria-label="Copy command monitor right hello Ada"'))
  for (const query of ['monitor scale', 'monitor right hello Ada', 'help monitors'])
    assert.equal(search(query)[0].href, '#guide/glyph-display', query)
})

test('the wireless lesson totals two complete stations and pairs the receiver with the sender', () => {
  const recipes = new Map(Object.values(groups).flat().map(recipe => [recipe.id, recipe]))
  const shopping = {}
  for (const id of ['Glyph_Terminal', 'Glyph_Radio']) {
    for (const [input, n] of recipes.get(id).inputs) shopping[input] = (shopping[input] || 0) + 2 * n
  }
  const core = recipes.get('Glyph_Logic_Core')
  const batches = Math.ceil(shopping[core.id] / core.count)
  assert.equal(batches, 2)
  delete shopping[core.id]
  for (const [input, n] of core.inputs) shopping[input] = (shopping[input] || 0) + batches * n
  assert.deepEqual(shopping, { Ingredient_Bar_Copper: 10, Ingredient_Bar_Iron: 6, Ingredient_Crystal_Cyan: 6 })
  const page = article(byGuide.get('glyph-wireless'))
  assert.match(page, /10 Copper Bars, 6 Iron Bars and 6 Cyan Crystals/)
  assert.match(page, /Nearby · One world.*64 blocks.*384 blocks.*Any distance · One server.*One end is enough/s)
  assert.match(page, /Two ordinary Radios work within range in one world.*loaded world on the same server.*one Rift Radio.*sender or the receiver.*nearby sender can keep its ordinary Radio/s)
  const [listen, send, display] = glyphPrograms['glyph-wireless']
  for (const program of [listen, send, display]) assert.ok(program.code.includes('rednet.open("left")'))
  for (const program of [listen, display]) assert.ok(program.code.includes('rednet.receive("workshop", 60)'))
  assert.ok(send.code.includes('rednet.broadcast("Radio online", "workshop")'))
  assert.match(display.code, /setFineGrid\(true\).*setCursorPos\(4, 6\).*monitor_touch/s)
  assert.match(page, /ordinary Radios on the sender and first receiver.*Rift Radio on the Display receiver/s)
  assert.match(page, /All three programs.*on the server.*Both receivers.*Radio online.*simulated tap.*monitor_touch right 4 6.*separate Hytale 0\.8\.3 client check.*shorter program.*player click/s)
  for (const term of ['Radio vs Rift Radio', 'two computers', 'Radio online'])
    assert.equal(search(term)[0].href, '#guide/glyph-wireless')
})

test('writable Disks keep the blue ID and show all 16 colours without dangling ingredient links', () => {
  const disks = groups['Writable Disks']
  assert.equal(disks.length, 16)
  assert.equal(disks[11].id, 'Glyph_Disk')
  for (const disk of disks) assert.deepEqual(disk.inputs[0], ['Ingredient_Bar_Copper', 1])
  const pigments = disks.map(disk => disk.inputs.slice(1).map(([id]) => id.replace(/^(Ingredient_Crystal_|Plant_Petals_)/, '')).join('+'))
  assert.deepEqual(pigments, ['White', 'Orange', 'Pink+Purple', 'Azure', 'Yellow', 'Yellow+Green', 'Pink', 'Storm',
    'White+Void', 'Cyan', 'Purple', 'Blue', 'Red+Green', 'Green', 'Red', 'Black'])
  const bills = glyphBills('Disk', 1)
  assert.match(bills, /Light Blue Disk.*Azure Petals.*Gray Disk.*Storm Petals/s)
  for (const [, id] of bills.matchAll(/href="#item\/(\w+)"/g)) assert.ok(byItem.has(id), id)
})

test('pigment slots weight the saved RGB and the casing uses the nearest enamel', () => {
  const red = 14, blue = 11
  assert.deepEqual(mixPigments([red, blue]), { rgb: '#f5acea', enamel: 'Magenta', hex: '#ef84df' })
  assert.deepEqual(mixPigments([red, blue, red]), { rgb: '#f895b5', enamel: 'Pink', hex: '#ffa2b0' })
  assert.deepEqual(mixPigments([red, red, blue]), mixPigments([blue, red, red]))
  for (let i = 0; i < 16; i++) {
    const single = mixPigments([i])
    assert.equal(single.rgb, single.hex)
    assert.deepEqual(single, mixPigments([i, i, i]))
  }
  assert.equal(search('pigment mixer')[0].href, '#guide/glyph-finishes')
})

test('Rover colour mixing separates ordinary Cargo from a machine refit', () => {
  const [, pair, wash] = glyphPrograms['glyph-colours']
  assert.match(pair.setup, /slot 2.*Copper Bars in 7.*Red Petals in 9.*Blue Crystals in 13/)
  assert.match(pair.code, /craft\(0\).*getItemCount\(7\)==2.*craft\(2\).*disk.rgb==0xf5acea.*colors.magenta/s)
  assert.match(wash.code, /craft\(1\).*getItemDetail\(2,true\).*disk.rgb==0x6888ed.*not turtle.craft\(1\).*getItemCount\(16\)==1/s)
  const read = glyphPrograms['glyph-finishes'][1]
  assert.match(read.code, /getItemDetail\(5, true\).*item.pocket or item.rover or item.disk.*if detail.rgb then.*#%06x.*Unpainted/s)
  const guide = byGuide.get('glyph-finishes')
  assert.match(guide.body, /Leave out the Stick.*Refit.*#f5acea.*second red slot.*#f895b5.*stack size/s)
  assert.match(guide.body, /pocket\.rgb.*rover\.rgb.*disk\.rgb.*24-bit.*nearest enamel/s)
  assert.match(guide.body, /reusable Kinetic Soaked Sponge.*Lattice Solvent.*bands stay on/s)
})

test('all four Rover models have 16 painted finishes with three choices of band', () => {
  const paths = new Set()
  for (let model = 0; model < 4; model++) for (let colour = 0; colour < 16; colour++) {
    for (let band = 0; band < 3; band++) {
      const preview = finishPreview(model, colour, band)
      const path = preview.match(/src="\.\/(glyph\/workshop\/Coat\d+_\d\.png)"/)[1]
      assert.equal(path, 'glyph/workshop/Coat' + (1 + colour + band * 17) + '_' + model + '.png')
      assert.equal(readFileSync('data/' + path).readUInt32BE(0), 0x89504e47)
      assert.ok(preview.includes(['removes existing bands', 'Red, Orange, Yellow, Green, Blue and Purple', 'Azure, Pink and White'][band]))
      paths.add(path)
    }
  }
  assert.equal(paths.size, 192)
  assert.match(glyphPrograms['glyph-finishes'][0].code, /getItemDetail\(1, true\).*item.rover.bands.*inspect\(\).*block.rover.bands/s)
})

test('file protection uses one powered computer, separate permissions and the actual drive path', () => {
  const page = article(byGuide.get('glyph-operators'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /Hytale chat.*one selector.*one loaded, powered computer.*exact path of an existing file or folder/s)
  for (const verb of ['protect', 'unprotect']) {
    const command = '/glyph ' + verb
    const permission = 'infinite.glyph.' + verb
    assert.ok(page.includes(esc(command + ' #123 "old logs"')))
    assert.ok(text.includes(permission))
    for (const query of [command, permission]) assert.equal(search(query)[0].href, '#guide/glyph-operators', query)
  }
  assert.match(text, /\/ for the root of the internal drive.*current mount name.*\/glyph protect #123 disk\/check\.lua.*access to the computer and the Dock.*stays with the drive/s)
  assert.match(text, /existing and future files.*old logs\/day\.lua.*own mark.*leaves that file protected/s)
  assert.match(text, /effective state.*Read-only or Writable.*parent folders.*ROM and Archive Disks always stay read-only/s)
  assert.match(text, /guest could neither add nor remove.*world restart.*separately protected file.*Disk.*kept their contents.*refused writes/s)
  assert.ok(page.includes('#guide/glyph-paths'))
})

test('shared Pocket protection follows the drive across host names, open files and Dock changes', () => {
  const page = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  const dock = page('docked')
  assert.match(dock, /Pocket at disk.*Data Cable.*internal folder named disk.*disk2.*disk\/notes\/page.*disk2\/notes\/page.*same file/s)
  assert.match(dock, /second Dock at a third Terminal.*original text.*read-only folder.*removed the mark.*serial and mount path.*Writes then worked/s)
  const ops = page('operators')
  assert.match(ops, /\/ for the root of the internal drive.*leaves mounted drives unchanged/s)
  assert.match(ops, /\/glyph protect #123 disk2\/notes.*both computers immediately lost write access.*already had open.*Other folders.*writable/s)
  assert.match(ops, /serial of the powered computer.*\/glyph unprotect #456 disk\/notes.*Writable/s)
  assert.match(page('disks'), /different names for the same drive.*disconnects completely.*old file handle stops working.*mount path.*reopen the file/s)
  for (const query of ['shared Pocket', 'protected Pocket', 'disk2/notes/page'])
    assert.equal(search(query)[0].href, '#guide/glyph-docked', query)
})

test('file guides check write access on internal and mounted paths and keep an editable copy', () => {
  const paths = article(byGuide.get('glyph-paths')).replace(/<[^>]+>/g, '')
  assert.match(paths, /internal drive.*fs\.open.*nil.*Access denied.*fs\.isReadOnly\(path\).*fs\.attributes\(path\)\.isReadOnly.*fs\.exists\(path\)/s)
  assert.match(paths, /writes, editor saves, renames and deletions.*already had the file open.*lost write access.*read the file or copy it to a writable folder/s)
  for (const query of ['fs.isReadOnly', 'fs.attributes(path).isReadOnly', 'protected files', 'Read-only drive', 'fs.open Access denied'])
    assert.equal(search(query)[0].href, '#guide/glyph-paths', query)
  assert.match(byGuide.get('glyph-disks').body, /marked read-only.*keeps that protection.*disk2.*write access/)
  assert.match(byGuide.get('glyph-disks').body, /protection blocked a move between drives.*original stayed in place.*no extra copy/)
  assert.match(byGuide.get('glyph-files').body, /Destination is read-only.*writable folder.*edit the copy/)
  assert.match(byGuide.get('glyph-console').body, /path is read-only.*fresh name in a writable folder/)
})

test('operator selectors survive rich text and the new handbook links lead to named pages', () => {
  const operatorText = article(byGuide.get('glyph-operators')).replace(/<[^>]+>/g, '')
  for (const selector of ['@label', '~normal', '~gilded', '~runic', '/glyph dump @c[family=runic,distance=..40]'])
    assert.ok(operatorText.includes(selector), selector)
  for (const [id, name] of Object.entries({
    wireless: 'modems', colours: 'disk', archive: 'archive', refit: 'refit',
    finishes: 'dye', case: 'case', plate: 'plate', operators: 'operators',
  })) {
    assert.ok(topics.includes(name))
    assert.ok(article(byGuide.get('glyph-' + id)).includes('Copy command help ' + name))
  }
})

test('the normal Display grid rounds the whole wall and divides every cell between tiles', () => {
  for (const [columns, rows, scale, w, h] of [
    [1, 1, 1, 7, 5], [2, 1, 1, 18, 5], [3, 2, 1, 29, 12], [8, 6, 1, 82, 40], [8, 6, 0.5, 164, 81],
  ]) {
    const { width, height } = wallMetrics(columns, rows, scale, 1, 1)
    assert.deepEqual([width, height], [w, h])
  }
  for (let columns = 1; columns <= 8; columns++) for (let rows = 1; rows <= 6; rows++) {
    for (let scale = 0.5; scale <= 5; scale += 0.5) {
      const { width, height } = wallMetrics(columns, rows, scale, 1, 1)
      let y = 1
      for (let r = 1; r <= rows; r++) {
        let x = 1
        const { tileHeight } = wallMetrics(columns, rows, scale, 1, r)
        for (let c = 1; c <= columns; c++) {
          const tile = wallMetrics(columns, rows, scale, c, r)
          assert.deepEqual([tile.x, tile.y, tile.tileHeight], [x, y, tileHeight])
          x += tile.tileWidth
        }
        assert.equal(x - 1, width)
        y += tileHeight
      }
      assert.equal(y - 1, height)
    }
  }
})

test('fine Display grids round each tile before joining and count Touch coordinates from one', () => {
  assert.deepEqual(wallMetrics(2, 1, 1, 2, 1, true), { width: 58, height: 12, tileWidth: 29, tileHeight: 12, x: 30, y: 1 })
  assert.deepEqual(wallMetrics(2, 1, 2, 2, 1, true), { width: 28, height: 6, tileWidth: 14, tileHeight: 6, x: 15, y: 1 })
  for (let halves = 1; halves <= 10; halves++) {
    const w = Math.floor(58 / halves), h = Math.floor(24 / halves)
    for (let across = 1; across <= 8; across++) for (let down = 1; down <= 6; down++) {
      const first = wallMetrics(across, down, halves / 2, 1, 1, true)
      const last = wallMetrics(across, down, halves / 2, across, down, true)
      assert.equal(first.x, 1)
      assert.equal(first.y, 1)
      assert.equal(last.width, w * across)
      assert.equal(last.height, h * down)
      assert.equal(last.x + w - 1, last.width)
      assert.equal(last.y + h - 1, last.height)
    }
  }
})

test('two Gilded Terminals share cursor and unrounded palette values across a world save', () => {
  const page = article(byGuide.get('glyph-panels'))
  for (const id of ['glyph-console', 'glyph-display', 'glyph-windows'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-panels"/, id)
  for (const term of ['shared Display', 'saved cursor', 'Display memory', 'fractional RGB', 'packed RGB'])
    assert.equal(search(term)[0].href, '#guide/glyph-panels', term)
  assert.match(page, /data-glyph-panels.*Wall state.*Write ABC.*Move the cursor.*Write END after loading/s)
  assert.match(page, /first program clears the whole wall.*18 × 5.*column 9 of row 3.*\(12, 3\).*\(16, 4\)/s)
  assert.match(page, /All three examples ran on the Hytale server.*Both Terminals were off.*After the restart.*blinking cursor at .*\(16, 4\).*orange ink.*green background.*fractional RGB.*pen restored.*END.*last three cells of row 4 on the right tile/s)
  assert.doesNotMatch(page, /newer than the playtest ZIP|still needs a restart check|restart check is still open/i)
  assert.match(page, /Turn off both Terminals.*startup\.lua.*columns 16 to 18.*0x2255aa.*8 bits per colour channel.*original precision/s)
  const [left, right, resume] = glyphPrograms['glyph-panels']
  assert.match(left.code, /wrap\("right"\).*setTextScale\(1\).*18 and h == 5.*0xaaccee.*colors.orange, 0\.1234567890123456, 0\.50001, 0\.1212.*colors.green.*setCursorPos\(9, 3\).*setCursorBlink\(true\).*write\("ABC"\)/s)
  for (const { code } of [right, resume]) {
    assert.match(code, /find\("monitor"\).*18 and h == 5.*getPaletteColour\(colors.orange\).*r == 0\.1234567890123456 and g == 0\.50001 and b == 0\.1212.*0xaaccee.*colors.orange.*colors.green.*getCursorBlink.*getCursorPos/s)
    assert.doesNotMatch(code, /\.clear\(|\.setTextScale\(/)
  }
  assert.match(right.code, /x == 12 and y == 3.*setCursorPos\(16, 4\)/s)
  assert.doesNotMatch(right.code, /\.write\(/)
  assert.match(resume.code, /x == 16 and y == 4.*write\("END"\).*setPaletteColour\(colors.orange, 0x2255aa\).*== 0x2255aa/s)
  assert.doesNotMatch(resume.code, /setCursorPos/)
})

test('window examples distinguish wrapped output, tab bytes and a private palette', () => {
  const page = article(byGuide.get('glyph-windows'))
  for (const id of ['glyph-lua', 'glyph-display', 'glyph-tabs']) {
    const guide = article(byGuide.get(id))
    assert.match(guide, /href="#guide\/glyph-windows"/, id)
    assert.doesNotMatch(guide, /window shares its parent’s palette|share its palette with the wall/)
  }
  for (const term of ['word wrap', 'print spacing', 'term.write', 'window.create', 'window palette', 'term.redirect', 'help term', 'help window'])
    assert.equal(search(term)[0].href, '#guide/glyph-windows', term)
  assert.match(page, /data-glyph-window.*Text layout.*Wrap words.*Draw one line.*Split a long word.*Separate values.*Choose two spaces/s)
  assert.match(page, /whole word.*splits at the edge.*one row.*three cells.*tab, byte 9.*exact spacing/s)
  assert.match(page, /copy of its parent’s palette.*hidden window.*setVisible\(true\).*redraw\(\).*while visible.*stops blinking.*getLine\(1\).*scroll\(1\).*reposition/s)
  assert.match(page, /cursor reappears at column 1.*term\.write.*term\.blit.*left edge/s)
  assert.doesNotMatch(page, /leave the blinking cursor invisible/)
  assert.match(page, /Resize a hidden window.*w\.reposition\(2, 1, 10, 5\).*text and colours.*fern.*two columns.*<strong>fe<\/strong>.*blank cells/s)
  for (const name of ['term', 'window']) assert.ok(page.includes('Copy command help ' + name + '"'))
  const [rows, palette] = glyphPrograms['glyph-windows']
  assert.match(rows.code, /term\.redirect\(w\).*write\("red birch"\).*term\.write\("red birch"\).*print\("a", "b"\).*term\.redirect\(previous\).*assert\(ok, why\).*getLine\(4\).*last:byte\(2\)/s)
  assert.match(palette.code, /16, 6, false\).*0\.17, 0\.55, 0\.81.*b\.setPaletteColour.*== 0\.17.*b\.setVisible\(true\).*== 0x010203.*a\.redraw\(\).*blue == 0\.81/s)
})

test('Display recovery distinguishes an unloaded wall from breaking a panel', () => {
  const wall = article(byGuide.get('glyph-display')).replace(/<[^>]+>/g, '')
  assert.match(wall, /monitor_resize.*redraw.*Breaking a panel changes the layout.*chunk section unloads, leave the panels in place/s)
  assert.match(wall, /peripheral_detach for your side, stop writing.*peripheral on that same side.*peripheral\.wrap\(side\).*check the size and cursor/s)
  assert.match(wall, /clear\(\) erases.*peripheral\.isPresent\(side\)/s)
  const recovery = article(byGuide.get('glyph-panels')).replace(/<[^>]+>/g, '')
  assert.match(recovery, /separate server test.*two Terminals.*four Gilded Displays.*upper row unloaded.*18 × 12.*four labels.*scale.*text and background colours.*palette.*blinking cursor.*\(11, 3\)/s)
  assert.match(recovery, /m\.clear\(\).*old connection.*one.*nil.*leaves the tiles alone.*pcall.*succeed.*peripheral\.isPresent\(side\)/s)
  assert.match(recovery, /peripheral_detach.*stop sending updates.*peripheral arrives for the same side.*peripheral\.wrap\(side\).*getCursorPos\(\)/s)
  for (const term of ['Display disconnect', 'reconnect a Display', 'unloaded wall'])
    assert.equal(search(term)[0].href, '#guide/glyph-display', term)
})

test('shared Display writers take turns for ordered messages at the same cursor', () => {
  const wall = article(byGuide.get('glyph-display')).replace(/<[^>]+>/g, '')
  const shared = article(byGuide.get('glyph-panels')).replace(/<[^>]+>/g, '')
  assert.match(wall, /one Terminal to write the whole message, or take turns.*setCursorPos and write.*eight Terminals.*shared cursor.*order varied/s)
  assert.match(shared, /Eight Terminals.*8 × 6 Gilded wall.*one letter.*All eight.*scrolled.*order varied.*one writer/s)
  assert.match(shared, /last column is 82.*last row is 40.*last column, cursor and scrolling.*48 tiles.*every half step from 0\.5 to 5.*0\.5 and 5 on the fine grid.*server only/s)
  for (const [scale, fine, width, height] of [[1, false, 82, 40], [0.5, false, 164, 81], [0.5, true, 464, 144], [5, true, 40, 12]]) {
    const size = wallMetrics(8, 6, scale, 8, 6, fine)
    assert.deepEqual([size.width, size.height], [width, height])
  }
  for (const term of ['shared cursor', 'multiple writers', 'concurrent writes', 'eight Terminals'])
    assert.equal(search(term)[0].href, '#guide/glyph-panels', term)
})

test('Gilded wall taps use the same coordinates on opposite connections', () => {
  const page = article(byGuide.get('glyph-display')).replace(/<[^>]+>/g, '')
  assert.match(page, /count from \(1, 1\) at the top left of the whole wall/)
  assert.match(page, /normal grid at scale 1.*tile 48 with Use.*bottom-right cell.*monitor_touch.*left Terminal gets right, 82, 40.*right Terminal gets left, 82, 40/s)
  assert.match(page, /Two simulated visitors.*every panel.*normal scales 0\.5, 1 and 5.*fine scale 0\.5.*Key bindings, pointer reach and legibility.*game client/s)
  for (const [scale, fine, x, y] of [[0.5, false, 164, 81], [1, false, 82, 40], [5, false, 16, 8], [0.5, true, 464, 144]]) {
    const tile = wallMetrics(8, 6, scale, 8, 6, fine)
    assert.deepEqual([tile.x + tile.tileWidth - 1, tile.y + tile.tileHeight - 1], [x, y])
  }
})

test('the Display guide follows the server run for Gilded Touch, resize and saved colour', () => {
  const page = article(byGuide.get('glyph-display'))
  assert.match(page, /Build a Gilded Display wall.*Gilded Terminal against the left tile.*ordinary Display beside the pair stayed separate/s)
  assert.match(page, /data-glyph-wall.*Tiles across.*Tiles down.*Text scale.*Character grid.*Tile 2.*18 × 5 characters.*\(10, 1\)/s)
  assert.match(page, /rectangle.*facing the same way.*8 wide × 6 high.*monochrome.*Gilded Displays have colour and Touch.*tiers stay separate/s)
  assert.match(page, /29 × 12.*58 × 12.*14 × 6.*28 × 6.*clears the text.*monitor_touch.*monitor_resize.*28 × 12/s)
  assert.match(page, /leftR<\/strong>.*ight<\/strong>.*monitor_touch.*right, 15, 1.*monitor_resize.*same connection.*28 × 12.*row 12/s)
  assert.match(page, /simulated tap.*right, 15, 1.*server test.*“low”.*row 12.*“resize ok”/s)
  assert.match(page, /rows or columns clears the Display wall.*monitor_resize.*getSize\(\).*redraw/s)
  assert.match(page, /grid size unchanged.*text, ink, backgrounds and the cursor.*all ten scales.*normal and fine grids/s)
  assert.match(page, /window<\/a> copies its parent’s palette.*white entry to blue before creating the window.*kept its text and custom blue palette entry after a full server restart/s)
  for (const id of ['glyph-lua', 'glyph-console', 'glyph-devices'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-display"/)
  for (const name of ['Display wall', 'Touch coordinates', 'monitor_touch', 'monitor_resize', 'setTextScale', 'getTextScale',
    'setCursorBlink', 'getCursorBlink', 'setPaletteColor', 'getPaletteColor', 'setPaletteColour', 'getPaletteColour',
    'term.nativePaletteColor', 'term.nativePaletteColour']) {
    assert.equal(search(name)[0].href, '#guide/glyph-display', name)
  }
  assert.equal(search('display')[0].href, '#item/Glyph_Display')
  assert.ok(search('display').some(hit => hit.href === '#item/Kinetic_Display_Board'))
  assert.equal(search('Gilded Display')[0].href, '#guide/glyph-recipes')
  const [join, restore] = glyphPrograms['glyph-display']
  assert.match(join.code, /wrap\("right"\).*setFineGrid\(true\).*58 and h == 12.*setTextScale\(2\).*28 and h == 6.*0x1945c7.*window\.create.*pane\.getPaletteColour.*packRGB.*leftRight.*setCursorBlink\(true\)/s)
  assert.match(join.code, /monitor_touch.*x == 15 and y == 1.*monitor_resize.*getSize.*h == 12.*getTextScale\(\) == 2.*setCursorPos\(1, 12\).*"low"/s)
  assert.match(restore.code, /term.nativePaletteColour.*setPaletteColour\(white, r, g, b\).*setCursorBlink\(false\).*getCursorBlink/s)
})

test('the last Display cell receives a background and monitor converts taps and resize events', () => {
  const page = article(byGuide.get('glyph-display'))
  assert.match(page, /bottom-right corner sends.*\(18, 5\).*scale 0\.5.*58 × 24.*\(58, 24\).*red background.*simulated visitor/s)
  assert.match(page, /monitor right touch.lua.*column 7, row 9.*mouse_click.*mouse_up.*button 1.*term_resize.*queued events/s)
  assert.match(page, /updated local Infinite API.*Terminal, Pocket Terminal or Display.*fixed cell.*background.*ten text scales/s)
  const [, , last, touch, replay] = glyphPrograms['glyph-display']
  assert.match(last.code, /setFineGrid\(true\).*setTextScale\(0\.5\).*58 and h == 24.*colors.red.*setCursorPos\(58, 24\).*write\("X"\).*monitor_touch.*x == 58 and y == 24.*colors.black.*setTextScale\(1\).*fine touch ok/s)
  assert.match(touch.code, /mouse_click.*button == 1 and x == 7 and y == 9.*parallel\.waitForAll\(.*function\(\).*mouse_up.*b == 1 and u == x and v == y.*function\(\).*term_resize.*Workshop/s)
  assert.match(page, /m = peripheral\.wrap\(&quot;right&quot;\).*m\.setFineGrid\(true\).*m\.setTextScale\(1\).*print\(m\.getSize\(\)\).*29.*12.*exit\(\).*only five rows/s)
  assert.match(replay.setup, /touch\.lua.*one Gilded Display on the right.*fine grid at scale 1.*row 9/)
  assert.match(replay.reminder, /29 × 12 fine grid at scale 1/)
  assert.match(page, /Copy Lua for Replay the tap and resize in Lua" aria-describedby="([^"]+)">Copy Lua<\/button>\s*<strong id="\1"[^>]*>[^<]*29 × 12 fine grid at scale 1/)
  assert.match(replay.result, /queued events.*Workshop.*attached Display.*back on terminal/s)
  assert.match(replay.code, /term.current.*queueEvent\("monitor_touch", "right", 7, 9\).*queueEvent\("monitor_resize", "right"\).*shell.execute\("monitor", "right", "touch.lua"\).*term.current\(\) == console/s)
  for (const term of ['monitor right touch.lua', 'touch.lua', 'half scale', 'term_resize'])
    assert.equal(search(term)[0].href, '#guide/glyph-display', term)
})

test('a Display can resize during a tap and a running program can handle removal', () => {
  const page = article(byGuide.get('glyph-display'))
  assert.match(page, /Running touch\.lua on monitor right.*monitor_touch.*mouse_click.*mouse_up.*0\.1 second timer.*Two quick taps/s)
  assert.match(page, /monitor_resize.*term_resize.*queued events.*parallel\.waitForAll.*either event can come first.*Stop/s)
  assert.match(page, /peripheral_detach.*peripheral.*same side.*second tile.*resumed writing.*Terminal/s)
  for (const query of ['tap timing', 'resize during a tap']) assert.equal(search(query)[0].href, '#guide/glyph-display')
})

test('a redirected write can succeed without drawing until the Display reconnects', () => {
  const text = article(byGuide.get('glyph-display')).replace(/<[^>]+>/g, '')
  assert.match(text, /peripheral_detach for its Display.*pause drawing.*term\.write returns one nil and draws nothing.*pcall still succeeds/s)
  assert.match(text, /Wait for peripheral on the same side.*device is a monitor.*same app resumed writing.*replacement wall.*Bridge without a restart/s)
  for (const query of ['redirected write', 'replacement wall']) assert.equal(search(query)[0].href, '#guide/glyph-display')
})

test('a refused Paint save keeps the original and the drawing, while older losses need a backup', () => {
  const read = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  const page = read('paint')
  assert.match(page, /exceeds the Disk’s capacity.*keeps the original file intact and leaves the drawing open.*free up space.*Save.*Saved/)
  assert.match(page, /Older versions.*\.nfp file empty.*Updating cannot restore.*backup/)
  assert.match(page, /drive \/.*cp disk\/crest\.nfp crest-work\.nfp.*copy succeeds.*paint crest-work\.nfp/)
  for (const id of ['paint', 'shell', 'display']) {
    const text = read(id)
    assert.match(text, /Ctrl then Enter to save.*Disk is full, Paint keeps the saved picture intact.*try again/, id)
    assert.doesNotMatch(text, /Paint preview|newer than the current playtest ZIP|Disk limit can empty the original|Ctrl shows the shortcuts/i, id)
  }
  assert.match(page, /Gilded Terminal and a Gilded Rover kept the original picture.*accepted a smaller edit.*simulated player.*undo, save and reopen.*client check confirmed.*Ctrl.*Paint menu.*Other shortcuts, pointer controls and final appearance still need checking/)
})

test('Paint starts the menu on Save and the unsaved confirmation on Back', () => {
  const page = article(byGuide.get('glyph-paint')).replace(/<[^>]+>/g, '')
  assert.match(page, /Click Save, Undo or Quit.*S, Z or Q.*Drag.*Release/)
  assert.match(page, /Ctrl once to open the menu with Save highlighted.*arrow keys cycle through Save, Undo and Quit.*Enter to choose or Escape.*menu closed.*arrows pan.*undo.*Ctrl, Right, then Enter/)
  assert.match(page, /confirmation starts on Back.*Enter to return.*From Back.*Left then Enter to discard.*Right then Enter to save and quit/)
  for (const term of ['Paint menu', 'Paint Disk full', 'Paint backup', 'Paint save failed'])
    assert.equal(search(term)[0].href, '#guide/glyph-paint', term)
})

test('Gilded paint follows the server drawing from an empty row to an undo and a saved image', () => {
  const page = article(byGuide.get('glyph-paint'))
  for (const id of ['glyph-input', 'glyph-display', 'glyph-shell', 'glyph-lua', 'glyph-rom', 'glyph-tabs'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-paint"/, id)
  for (const target of [page, article(byGuide.get('glyph-shell')), article(byGuide.get('glyph-display'))]) {
    assert.ok(target.includes('aria-label="Copy command paint crest.nfp"'))
    assert.ok(target.includes('aria-label="Copy command monitor right touch.lua"'))
  }
  assert.match(page, /Hytale server test confirmed.*reopening.*paint crest.nfp.*rom\/programs\/fun\/advanced/s)
  assert.match(page, /left button starts with white.*right button starts as an eraser.*right-click.*column 3.*orange.*column 2.*erase.*Undo/s)
  assert.match(page, /Save.*Undo.*Quit.*<kbd>S.*<kbd>Z.*<kbd>Q.*Ctrl.*arrow keys.*Save.*Discard.*Back/s)
  assert.match(page, /paintutils.loadImage.*transparent.*colors.orange.*colors.white.*client check confirmed that tapping.*Ctrl.*opened the Paint menu.*pointer controls and final appearance still need checking/s)
  const expected = ['TTT', 'TTW', 'TTW', 'TOW', 'TTW', 'TOW']
  for (const [n, row] of expected.entries()) {
    const actual = Array.from(paintStep(n).matchAll(/class="paint([TOW])\w+"/g), m => m[1])
    assert.equal(actual.join(''), row, 'Paint step ' + n)
  }
  assert.match(glyphPrograms['glyph-paint'][0].code, /loadImage\("crest.nfp"\).*row\[1\] == 0.*row\[2\] == colors.orange.*row\[3\] == colors.white.*drawImage.*picture ok/s)
  for (const term of ['Gilded paint', 'paint crest.nfp', 'crest.nfp', 'paintutils.loadImage', 'paintutils.drawImage'])
    assert.equal(search(term)[0].href, '#guide/glyph-paint', term)
})

test('the framed sign keeps its coloured text row separate from the paint image', () => {
  const page = article(byGuide.get('glyph-paint'))
  const [, sign] = glyphPrograms['glyph-paint']
  assert.deepEqual(sign.nftRow, { text: 'GATE', foreground: '0000', background: 'bbbb' })
  for (const [key, value] of Object.entries(sign.nftRow)) {
    assert.equal(value.length, sign.nftRow.text.length)
    assert.ok(page.includes(`<dt>${key}</dt><dd>${value}</dd>`))
    assert.ok(sign.code.includes(`assert(row.${key} == "${value}")`))
  }
  assert.match(sign.code, /nft.parse\(string.char\(30\) .*"bGATE".*drawFilledBox\(1, 1, 8, 5, colors.blue\).*drawBox\(1, 1, 8, 5, colors.orange\).*nft.draw\(sign, 3, 3\).*setBackgroundColor\(old\)/s)
  assert.match(page, /drawFilledBox.*both endpoints.*drawBox.*border.*text.*foreground.*background.*white.*blue/s)
  assert.match(page, /Both examples ran on the local Hytale server.*GATE.*0000.*bbbb/s)
  assert.doesNotMatch(page, /still need a Hytale server check/)
  for (const term of ['paintutils.drawBox', 'paintutils.drawFilledBox', 'NFT row', 'nft.parse'])
    assert.equal(search(term)[0].href, '#guide/glyph-paint', term)
})

test('the radio check-in is a single saved shell program with desk and sender instructions', () => {
  const page = article(byGuide.get('glyph-radio'))
  const card = page.match(/<section class="panel padded glyph glyphCheckin"[\s\S]*?<\/section>/)?.[0]
  assert.ok(card)
  assert.match(card, /Saved shell program.*Checked on a Hytale server.*href="\.\/glyph\/examples\/checkin\.lua" download="checkin\.lua"/s)
  assert.match(card, /Radio on top.*both computers.*edit checkin\.lua.*Save.*shell.*Run button.*desk ID/s)
  assert.match(card, />checkin<.*90 seconds.*#12.*>checkin 12<.*Online.*receipt/s)
  assert.match(card, /Quarry Rover.*Cargo slot 1.*equip left 1.*two occupied Cargo slots.*Cargo 2\/16\s+Fuel 0.*Rift Radio.*desk sent a receipt.*position, ID, fuel and Cargo/s)
  assert.match(card, /Anyone in range.*each report.*No receipt after eight seconds.*own ID.*Attach a Radio or Rift Radio first.*peripherals/s)
  assert.match(card, /closes the rednet connection it opens.*existing connection stays open/s)
  assert.doesNotMatch(card, /data-copy-lua|glyphProgram/)
  assert.match(article(byGuide.get('glyph-wireless')), /href="#guide\/glyph-radio">download checkin\.lua/)
  for (const term of ['checkin.lua', 'checkin 12', 'radio check-in', 'Rover report'])
    assert.equal(search(term)[0].href, '#guide/glyph-radio')
  const source = readFileSync('data/glyph/examples/checkin.lua', 'utf8')
  assert.match(source, /local address = \.\.\..*isWireless\(\).*rednet\.receive\(report, 90\).*Online.*turtle\.getItemCount.*turtle\.getFuelLevel.*rednet\.receive\(receipt, 8\)/s)
  assert.ok(!Object.values(glyphPrograms).flat().some(p => p.code.trim() === source.trim()))
})

test('radio channel numbers, listener capacity and closing a channel are distinct', () => {
  const page = article(byGuide.get('glyph-radio'))
  assert.match(page, /0 to 65535.*inclusive.*reply channel.*128 distinct channels.*modem.open\(725\).*one slot/s)
  assert.match(page, /modem.isOpen\(725\).*modem.close\(725\).*Too many open channels.*modem.closeAll\(\).*rednet opens/s)
  for (const term of ['channel limit', 'Too many channels', 'modem.open', 'modem.close', 'modem.closeAll'])
    assert.equal(search(term)[0].href, '#guide/glyph-radio', term)
})

test('the two radio programs agree on protocol, timing, payload and separate signal outputs', () => {
  const [receiver, sender] = glyphPrograms['glyph-radio']
  for (const sample of [receiver, sender]) {
    assert.match(sample.setup, /ordinary Radio on top/)
    assert.doesNotMatch(sample.setup, /Rift Radio|repeater/)
  }
  assert.match(receiver.code, /rs\.setAnalogOutput\("left", 4\).*rs\.setAnalogOutput\("right", 12\)/s)
  assert.match(receiver.code, /rednet\.receive\("demo", 15\).*message.n == 42 and message.text == "hi"/s)
  assert.match(sender.code, /rednet\.broadcast\(\{n = 42, text = "hi"\}, "demo"\)/)
  const [, , host, client] = glyphPrograms['glyph-radio']
  for (const program of [receiver, sender, host, client]) {
    assert.match(program.setup, /on top/)
    assert.match(program.code, /rednet\.open\('top'\)/)
    assert.doesNotMatch(program.code, /"front"/)
  }
  assert.match(article(byGuide.get('glyph-radio')), /Infinite API.*Infinite Signals.*receiver first.*15 seconds/s)
  assert.equal(search('rednet.broadcast')[0].href, '#guide/glyph-radio')
})

test('the radio planner checks range, active computers, either Rift endpoint and server boundaries', () => {
  for (const sender of ['radio', 'pocket', 'rift']) {
    for (const receiver of ['radio', 'pocket', 'rift']) {
      const rift = [sender, receiver].includes('rift')
      const plan = (where, distance, active = true) => radioLink(sender, receiver, where, distance, active)
      assert.match(plan('local', 64), /Within range/)
      assert.match(plan('local', 64.1), rift ? /Within range/ : /Out of range/)
      assert.match(plan('worlds', NaN), rift ? /Within range across worlds.*modem_message is nil/ : /use a Rift Radio/)
      assert.match(plan('worlds', 0, false), /both computers active.*worlds loaded/)
      assert.match(plan('local', 0, false), /both computers active/)
      assert.match(plan('servers', 0), /can’t connect different servers/)
    }
  }
  for (const distance of [NaN, -1, Infinity])
    assert.match(radioLink('radio', 'radio', 'local', distance, true), /Enter a distance/)
})

test('radio presets show the right repeaters only for their direct gap and default range', () => {
  const page = article(byGuide.get('glyph-radio'))
  assert.match(page, /data-hops-tip hidden.*160 and 320 blocks.*Y 217.*<kbd>repeat<\/kbd>.*three hops of 160 blocks.*#guide\/glyph-repeat/s)
  const nodes = new Map()
  const panel = { querySelector(selector) {
    if (!nodes.has(selector)) nodes.set(selector, { get valueAsNumber() { return Number(this.value) } })
    return nodes.get(selector)
  } }
  const field = name => panel.querySelector('[name="' + name + '"]')
  const status = panel.querySelector('[role=status]')
  const ridge = panel.querySelector('[data-ridge-tip]')
  const hops = panel.querySelector('[data-hops-tip]')
  field('location').value = 'local'
  field('sender').value = field('receiver').value = 'radio'
  field('active').checked = true
  for (const [gap, y, step, tip, other] of [[288, 220, 144, ridge, hops], [480, 217, 160, hops, ridge]]) {
    assert.ok(page.includes('data-radio-gap="' + gap + '" data-y="' + y + '"'))
    const preset = { radioGap: String(gap), y: String(y) }
    updateGlyphRadio(panel, preset)
    assert.match(status.textContent, /Out of range/)
    assert.equal(tip.hidden, false)
    assert.equal(other.hidden, true)
    field('x').value = step
    updateGlyphRadio(panel)
    assert.match(status.textContent, /Within range/)
    assert.equal(tip.hidden, true)
    updateGlyphRadio(panel, { ...preset, senderRange: '16', receiverRange: '64' })
    assert.equal(tip.hidden, true)
  }
})

test('the planner uses the greater local reading in either direction, even on a custom storm server', () => {
  const plan = (gap, a, b) => radioLink('radio', 'radio', 'local', gap, true, 319, [a, b])
  assert.equal(plan(64, 16, 64), plan(64, 64, 16))
  assert.match(plan(64, 16, 64), /Within range.*larger reading.*64 blocks/)
  assert.match(plan(64, 16, 16), /Out of range.*larger reading.*16 blocks/)
  assert.match(plan(85, 16, 85), /Within range.*larger reading.*85 blocks/)
  assert.match(plan(85, 85, 16), /Within range.*larger reading.*85 blocks/)
  assert.match(plan(85.001, 16, 85), /Out of range.*just over/)
  assert.match(plan(0, 0, 0), /Within range/)
  assert.match(plan(1, 0, 0), /Out of range/)
  for (const invalid of [-1, NaN, Infinity]) assert.match(plan(3, 85, invalid), /Enter both radio readings/)
  assert.match(radioLink('rift', 'radio', 'local', 900, true, 96, [NaN, 16]), /any distance/)
  assert.match(radioLink('radio', 'radio', 'worlds', 1, true, 96, [85, 85]), /Rift Radio/)
})

test('players can check the local range, reopen a replacement and try two Radios on one Terminal', () => {
  const page = article(byGuide.get('glyph-radio'))
  assert.match(page, /Rain and storms leave the default range unchanged.*low and high ranges.*ordinary rain/s)
  assert.match(page, /Storm and rain.*simulated local weather reports.*16 blocks.*64 blocks.*swapped.*Forced rain.*64 blocks at both ends.*missing report.*ordinary range/s)
  assert.match(page, /same face starts with its channels closed.*rednet.open\(&#39;top&#39;\).*reopen any raw channels.*Other Radios keep their channels/s)
  const [, , , , range, same] = glyphPrograms['glyph-radio']
  assert.match(range.code, /wrap\("top"\).*print\(radio.getRange\(\)\)/s)
  assert.match(same.code, /wrap\("left"\).*wrap\("right"\).*right.open\(3741\).*left.transmit\(3741, 4, "nearby"\).*modem_message.*right.close\(3741\)/s)
  for (const query of ['radio.getRange', 'storm range', 'two Radios', 'replace a Radio'])
    assert.equal(search(query)[0].href, '#guide/glyph-radio', query)
})

test('ordinary links use straight-line 3D distance and the exact range before rounding', () => {
  assert.equal(radioRange(-30), 64)
  assert.equal(radioRange(96), 64)
  assert.equal(radioRange(97), 64 + 320 / 223)
  assert.equal(radioRange(319), 384)
  assert.equal(radioRange(400), 384)
  assert.equal(radioDistance(3, 4, 96, 84), 13)
  assert.equal(radioDistance(3, 4, 84, 96), 13)
  assert.ok(Number.isNaN(radioDistance(-1, 2, 80, 80)))
  const plan = (d, y) => radioLink('pocket', 'radio', 'local', d, true, y)
  for (const y of [0, 96, 97, 219, 220, 318, 319]) {
    const range = radioRange(y)
    assert.match(plan(range, y), /Within range/)
    assert.match(plan(range + 0.00001, y), /Out of range/)
  }
  assert.match(plan(144, 220), /Within range.*241\.94 blocks/)
  assert.match(plan(241.94, 220), /Out of range.*just over/)
  assert.match(plan(288, 220), /Out of range/)
  assert.match(plan(240, 96.5), /whole block Y/)
  assert.match(plan(240, NaN), /whole block Y/)
  assert.match(radioLink('rift', 'radio', 'local', NaN, true, NaN), /any distance/)
})

test('radio recipes and cross-world examples show when to use one Rift Radio', () => {
  assert.match(glyphBills('cross-world', 1), /1 recipe .*1× Rift Radio.*1× .*Logic Core.*2× .*Gold Ingot.*2× .*Purple Crystal.*either end.*another loaded world.*same server.*#guide\/glyph-radio/s)
  assert.match(glyphBills('Radio', 1), /64 blocks in the same world.*Y 96.*384 blocks at Y 319.*Rift Radio.*both computers are active/s)
  const page = article(byGuide.get('glyph-radio'))
  assert.match(page, /antenna.*Y 96.*384 blocks.*Y 319.*modem\.getRange\(\).*own range.*math\.huge.*Link Port.*<kbd>0<\/kbd>/s)
  assert.match(page, /href="#guide\/glyph-repeat"/)
  assert.match(page, /data-glyph-radio.*64 blocks.*any wireless radio.*same server.*two-world server test.*two ordinary Radios stayed local/s)
  assert.match(page, /Rift Radio on the sender, the receiver or both.*modem channel.*rednet.*one message and one reply.*modem_message.*nil/s)
  assert.match(page, /rednet\.lookup\(protocol, name, 0\).*normal.*host lookup.*same computer.*released its name.*closed its radio channels.*neither lookup found it/s)
  assert.doesNotMatch(page, /both radios are .*loaded in the same world/)
  const [, , host, client] = glyphPrograms['glyph-radio']
  assert.match(host.code, /radio.open\(725\).*rednet.host\("test", "farshore"\).*print\("listening"\).*repeat.*"modem_message".*until channel == 725.*distance == nil.*rednet.send/s)
  assert.match(page, /ordinary Radio on top.*up to two seconds for the name check.*“listening”.*Rift Radio on top.*farshore.*once.*channel 725.*nil.*returned 7.*“across worlds”/s)
  assert.equal(client.code.match(/rednet\.lookup\(/g).length, 1)
  assert.match(client.code, /rednet.lookup\("test", "farshore"\).*transmit\(725, 95.*rednet.receive.*reply.value == 7/s)
  for (const term of ['radio range', 'cross world', 'modem_message', 'rednet.lookup', 'radio planner'])
    assert.equal(search(term)[0].href, '#guide/glyph-radio', term)
})

test('chat separates shell commands and room messages and checks cleanup after logout', () => {
  const page = article(byGuide.get('glyph-chat'))
  for (const input of ['help chat', 'chat host orchard', 'chat join orchard Ada', 'chat join orchard Ben'])
    for (const articleText of [page, article(byGuide.get('glyph-shell'))])
      assert.ok(articleText.includes('aria-label="Copy command ' + input + '"'), input)
  for (const line of ['Hello orchard', '/me picks an apple', '/nick River', '/users', '/help', '/logout'])
    assert.ok(page.includes('aria-label="Copy command ' + line + '"'), line)
  assert.match(page, /local Hytale server test.*Radio on top.*Link Ports.*Data Cable.*Hosting orchard.*&lt;Ada&gt; Hello orchard.*\/nick River.*\/users.*\/logout.*River left/s)
  assert.match(page, /rednet was already open.*leaves it open/s)
  assert.match(glyphPrograms['glyph-chat'][0].code, /not rednet.isOpen\(\).*chat join orchard Ada.*not rednet.isOpen\(\).*logged out/s)
  for (const term of ['chat', 'chat host orchard', 'chat join', '/users', '/nick', '/me', '/logout'])
    assert.equal(search(term)[0].href, '#guide/glyph-chat', term)
})

test('chat guests can edit and recall a draft and recognise a room closing', () => {
  const page = article(byGuide.get('glyph-chat'))
  assert.match(page, /simulated controls.*2 users connected.*Keys.*Replies appear above the line.*Enter.*Up.*Down.*100 lines.*2048 bytes/s)
  assert.match(page, /Stop.*Room closed.*Disconnected.*lost power.*timeout/s)
  assert.ok(page.includes('aria-label="Copy command /nick Red Maple"'))
  for (const term of ['chat history', 'chat draft', '/nick Red Maple', 'room closed'])
    assert.equal(search(term)[0].href, '#guide/glyph-chat', term)
})

test('Lua dates distinguish UTC, the server zone, world hours and epoch units', () => {
  const page = article(byGuide.get('glyph-time'))
  assert.match(page, /server test confirmed the leap day example.*back to the original timestamp/s)
  assert.match(page, /os.day\(\).*os.time\(\).*UTC.*server’s time zone.*ingame.*exclamation mark.*UTC/s)
  assert.match(page, /seconds since the Unix epoch.*noon.*os.difftime.*milliseconds.*1,000/s)
  const [utc, local] = glyphPrograms['glyph-time']
  assert.match(utc.code, /os\.date\("!\*t", 0\).*wday == 5.*os\.date\("!%F %T", 951782400\)/s)
  assert.match(local.code, /1700000000.*os\.date\("\*t".*os\.time\(stamp\) == seconds.*os\.difftime\(20, 12\)/s)
  assert.match(local.code, /"!%F %T %z".*"%F %T %z"/s)
  assert.match(local.result, /2023-11-14 22:13:20 \+0000/)
  for (const term of ['os.date', 'os.time', 'os.epoch', 'os.difftime', 'date table'])
    assert.equal(search(term)[0].href, '#guide/glyph-time', term)
})

test('the clock guide keeps both repeated hours and pairs ISO weeks with their week year', () => {
  const page = article(byGuide.get('glyph-time'))
  assert.match(page, /%z.*numeric offset.*!%z.*\+0000.*noon.*29 February 2021.*error/s)
  assert.match(page, /isdst.*os\.zone\(seconds\).*os\.zone\(\).*%Z.*calendar identifier.*ISO/s)
  assert.match(page, /%V.*%G.*%W.*00.*%U.*seven days.*January 1/s)
  assert.doesNotMatch(page, /%Z.{0,25}for the zone name/)
  const [,,, clock, weeks] = glyphPrograms['glyph-time']
  assert.match(clock.code, /1730615400, 1730619000.*os\.date\("\*t", seconds\).*os\.zone\(seconds\).*os\.time\(stamp\) == seconds.*offset == os\.date\("%z".*stamp\.isdst/s)
  assert.match(clock.result, /America\/Chicago.*01:30:00 CDT -0500 true.*01:30:00 CST -0600 false.*Other time zones/)
  assert.match(weeks.code, /os\.date\("!%Y %U %W %V %G", 1609459200\).*"!%Z %z"/s)
  assert.match(weeks.result, /2021 01 00 53 2020.*ISO \+0000/)
  for (const term of ['os.zone', 'isdst', 'ISO week', 'UTC offset'])
    assert.equal(search(term)[0].href, '#guide/glyph-time', term)
})

test('GPS station positions preserve the host triangle and the offset of each Radio', () => {
  const plan = gpsPlan(-7, 79, -10)
  for (const [name, x, y, z] of [
    ['Host A', -7, 79, -10], ['Host B', 3, 79, -10], ['Host C', -7, 79, -4],
    ['Host D', 3, 82, -4], ['Receiver', -3, 81, -7],
  ]) {
    assert.ok(plan.includes(name + '</th><td>' + [x, y, z].join(', ') + '</td><td>' + [x, y + 1, z].join(', ') + '</td>'))
  }
  assert.match(gpsPlan(0, 315, 0), /Host D.*10, 319, 6/s)
  for (const y of [-1, 316]) assert.match(gpsPlan(0, y, 0), /Y 0 to 315/)
  for (const x of [NaN, 1.5, Infinity]) assert.match(gpsPlan(x, 0, 0), /whole block/)
  assert.match(gpsPlan(999999990, 0, 0), /outside GPS range/)
})

test('manual GPS commands use the four antenna coordinates and disappear for invalid positions', () => {
  const commands = (x, y, z) => Array.from(gpsPlan(x, y, z).matchAll(/aria-label="Copy command (gps host [^"]+)"/g), match => match[1])
  assert.deepEqual(commands(-7, 315, -10), [
    'gps host -7 316 -10', 'gps host 3 316 -10', 'gps host -7 316 -4', 'gps host 3 319 -4',
  ])
  assert.deepEqual(commands(0, 316, 0), [])
  assert.deepEqual(commands(NaN, 0, 0), [])
  assert.deepEqual(commands(0, 0, 999999994), [])
})

test('GPS distinguishes the computer, its Radio and a same-world fix from four hosts', () => {
  const gps = article(byGuide.get('glyph-gps'))
  const shell = article(byGuide.get('glyph-shell'))
  assert.match(shell, /Copy command gps"/)
  for (const page of [shell, gps]) {
    for (const command of ['gps local', 'gps host', 'gps host 100 80 100', 'gps locate', 'gps locate 3', 'help gps'])
      assert.ok(page.includes('aria-label="Copy command ' + command + '"'), command)
  }
  for (const page of [shell, article(byGuide.get('glyph-radio'))]) assert.match(page, /href="#guide\/glyph-gps"/)
  assert.match(gps, /data-glyph-gps.*100, 79, 100.*100, 80, 100.*104, 82, 103/s)
  assert.match(gps, /gps\.locateLocal.*no hosts.*modem\.getPosition.*one block higher.*triangle.*three blocks higher.*gps host x y z.*65534/s)
  assert.match(gps, /stationary Terminal or parked Rover.*running count of replies.*gps host 100 80 100.*Pocket Terminal.*GPS Hosts must be stationary/s)
  assert.match(gps, /two seconds by default.*gps locate 3.*three seconds.*GPS needs direct distances/s)
  assert.match(gps, /same world.*Rift Radio.*no distance for GPS/s)
  assert.match(gps, /two accurate readings.*in front of the Terminal.*started closed.*stayed closed.*stayed open.*on top/s)
  assert.doesNotMatch(gps + shell, /Draft GPS|host commands are in testing|checks are pending/)
  const [direct, locate] = glyphPrograms['glyph-gps']
  assert.match(direct.code, /wrap\("top"\).*gps\.locateLocal\(\).*modem\.getPosition\(\).*b == y \+ 1/s)
  assert.match(locate.code, /gps\.CHANNEL_GPS.*isOpen\(channel\).*gps\.locate\(3, true\).*isOpen\(channel\) == wasOpen.*getPosition\(\).*a == x and b == y and c == z/s)
  for (const term of ['gps', 'gps locate', 'gps locate 3', 'gps locate timeout', 'GPS Hosts must be stationary', 'gps host', 'gps local', 'gps.locateLocal', 'gps.CHANNEL_GPS', 'modem.getPosition', 'GPS station planner'])
    assert.equal(search(term)[0].href, '#guide/glyph-gps', term)
})

test('parked Rover GPS hosting supports a Radio on top or in front', () => {
  const gps = article(byGuide.get('glyph-gps'))
  const text = gps.replace(/<[^>]+>/g, '')
  const shell = article(byGuide.get('glyph-shell')).replace(/<[^>]+>/g, '')
  assert.match(text, /Use a parked Rover.*Park a Rover.*Radio on top or directly in front.*gps host.*gps host x y z.*Stop before moving.*start the host again at the new station.*Pocket Terminal can locate.*cannot host/)
  assert.match(text, /parked Rover with a Radio in front ran gps host 10 20 -30.*test coordinates.*two PING requests with reply channel 867.*both answers to 867.*2 GPS requests served.*more hosts/)
  assert.doesNotMatch(gps + shell, /server verification pending|awaiting a server test|still needs a server test/i)
  assert.match(gps, /Use a parked Rover.*href="#guide\/glyph-stand"/)
  assert.match(shell, /four stationary hosts with Radios.*Terminals and parked Rovers can host.*Pocket Terminals can locate only.*Stop before moving/)
  assert.match(text, /four stationary Terminals and a fifth as the receiver.*Radio on top of each.*gps local.*Host A/)
  assert.match(gpsPlan(100, 79, 100), /one block above each Terminal.*For a Rover, park first.*gps host.*Radio on top or in front.*Stop.*before moving/)
  for (const term of ['parked Rover GPS', 'GPS requests served', 'gps host 10 20 -30'])
    assert.equal(search(term)[0].href, '#guide/glyph-gps', term)
})

test('the mixed GPS setup hosts automatically and checks the receiver against its own Radio', () => {
  const page = article(byGuide.get('glyph-gps'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(page, /Pocket Terminal can locate its Radio but cannot host.*href="#guide\/glyph-stand".*GPS Hosts must be stationary/)
  assert.match(text, /Mix Rovers and Terminals.*one world.*ordinary Radios on top of a parked Rover and a parked Gilded Rover.*Rift Radios on top of a Terminal and a Gilded Terminal/)
  assert.match(text, /first three antennas in a triangle at one height.*fourth by two blocks.*gps host without coordinates on all four.*fifth Terminal.*gps locate 4/)
  assert.match(text, /local server test.*each host showed “1 GPS request served”.*wrong reply channel.*fourth coordinate.*own Radio’s exact position.*closed the channel it had opened/)
  for (const term of ['mixed GPS hosts', '1 GPS request served'])
    assert.equal(search(term)[0].href, '#guide/glyph-gps', term)
})

test('custom GPS beacon guidance specifies the two channels and three-coordinate reply', () => {
  const text = article(byGuide.get('glyph-gps')).replace(/<[^>]+>/g, '')
  assert.match(text, /Write a custom beacon.*gps\.locate\(\).*exactly three numbers in X, Y, Z order/)
  assert.match(text, /four in-world Radio hosts.*Terminal processed simulated Radio replies on the server.*GPS channel kept its original open or closed state/s)
  assert.doesNotMatch(text, /10,?000 (?:simulated |receiver )?positions|within 0\.01 block/i)
  assert.match(text, /both the destination and reply channels to 65534.*gps\.CHANNEL_GPS.*ignores messages with a different reply channel or extra coordinates/)
  assert.equal(search('GPS reply channel')[0].href, '#guide/glyph-gps')
  assert.equal(search('custom GPS beacon')[0].href, '#guide/glyph-gps')
})

test('the ridge walkthrough matches the local two-hop test and its return path', () => {
  const page = article(byGuide.get('glyph-repeat'))
  assert.match(page, /direct connection.*one Radio on each Terminal.*powered middle station.*rednet messages.*Raw modem messages.*GPS beacons.*direct link.*different worlds.*Rift Radio/s)
  assert.match(page, /full computer ID.*rednet.send.*70001.*4501.*high IDs/s)
  assert.match(page, /rednet.receive.*four seconds.*cancels that timer.*filters the duplicate.*two distinct messages.*Hytale tests confirmed/s)
  assert.equal(search('high computer IDs')[0].href, '#guide/glyph-repeat')
  assert.match(page, /Three ordinary Radios.*reply over two 144-block hops.*local Hytale server.*Y 219.*0, 144 and 288.*Radio on top.*Y 220.*242 blocks.*288 blocks/s)
  assert.match(page, /sends 6 back through the same relay.*far Terminal received channel.*65535.*original sender’s ID.*ridge.*144 blocks.*last hop/s)
  assert.match(page, /wire ok.*closing its rednet channels.*own ID before broadcasting.*ridge ok.*6 comes back through the relay/s)
  for (const id of ['glyph-repeat', 'glyph-shell', 'glyph-radio'])
    assert.doesNotMatch(article(byGuide.get(id)), /unverified|pending.*retest/i, id)
  assert.match(page, /shell prompt.*Send.*<kbd>repeat<\/kbd>.*Link Ports.*Stop.*65500.*65535.*one free slot.*rednet\.CHANNEL_REPEAT.*65533.*duplicate/s)
  assert.match(page, /modem_message.*return channel.*nMessageID.*nSender.*nRecipient.*sProtocol.*last hop.*localhost.*DNS/s)
  assert.match(article(byGuide.get('glyph-shell')), /Copy command repeat.*rednet.*Stop/s)
  const [listener, sender] = glyphPrograms['glyph-repeat']
  for (const sample of [listener, sender]) assert.match(sample.code, /rednet\.open\('top'\)/)
  assert.match(listener.code, /MAX_ID_CHANNELS.*CHANNEL_BROADCAST.*modem_message.*packet\.sProtocol == "ridge".*dist == 144.*nSender % 65500 == reply.*msg\.value == 5.*msg\.value \+ 1.*"reply".*rednet\.close/s)
  assert.match(sender.code, /modem\.getRange\(\).*range > 144 and range < 288.*rednet\.send\(mine.*"loop".*value = 5.*"ridge".*receive\("reply", 4\).*data\.value == 6/s)
  for (const term of ['ridge relay', 'rednet.CHANNEL_REPEAT', 'rednet.MAX_ID_CHANNELS', 'rednet DNS', 'nMessageID'])
    assert.equal(search(term)[0].href, '#guide/glyph-repeat', term)
})

test('rednet mail compares direct and network lookup, verifies a receipt and releases the name', () => {
  const mail = article(byGuide.get('glyph-rednet'))
  for (const id of ['glyph-radio', 'glyph-repeat']) {
    const page = article(byGuide.get(id))
    assert.match(page, /network request.*direct links.*href="#guide\/glyph-rednet"/s)
  }
  assert.match(mail, /Radio on top.*localhost.*only while it hosts.*unhost.*releases the name.*nil/s)
  assert.match(mail, /separate values.*empty table.*specific name.*nil.*Receipt from.*Mail ready/s)
  assert.match(mail, /four blocks apart.*local Hytale server ran both programs.*two ordinary Terminals four blocks apart, each with one Radio on top.*Mail ready 0.*north gate.*Hosts 1.*Receipt from 0.*receiver’s ID.*released its name.*returned to the shell/s)
  assert.match(mail, /65535.*omit.*nRecipient.*nSender.*reply channel.*own channel.*full ID.*70001.*4501/s)
  assert.match(mail, /reply channel.*91.*nMessageID.*sender changed.*addressed message from.*87/s)
  const [host, sender] = glyphPrograms['glyph-rednet']
  assert.match(host.code, /rednet\.open\("top"\).*rednet\.host\("mail", "quarry"\).*lookup\("mail", "localhost"\).*os\.getComputerID\(\).*receive\("mail", 60\).*send\(sender, "delivered", "receipt"\).*unhost\("mail"\).*close\("top"\).*lookup\("mail", "localhost"\) == nil/s)
  assert.match(sender.code, /rednet\.open\("top"\).*\{rednet\.lookup\("mail"\)\}.*lookup\("mail", "quarry", 0\).*lookup\("mail", "quarry"\).*station == direct.*send\(station, "north gate", "mail"\).*sender == station and reply == "delivered".*close\("top"\)/s)
  for (const query of ['rednet.unhost', 'rednet mail', 'mail host', 'rednet receipt'])
    assert.equal(search(query)[0].href, '#guide/glyph-rednet', query)
})

test('a powered ridge repeater carries name checks and a reply from the discovered station', () => {
  const radio = article(byGuide.get('glyph-radio'))
  assert.match(radio, /data-ridge-tip hidden.*Y 220.*repeat.*#guide\/glyph-repeat.*weather host.*two 144-block hops/s)
  assert.match(radio, /one Radio on top of each Terminal is enough.*beacon dips.*three indicator lights.*prism floats continuously/s)
  const { body } = byGuide.get('glyph-repeat')
  assert.match(body, /powered middle station.*rednet\.host\("beacons", "weather"\).*up to two seconds.*direct links.*rednet\.lookup\("beacons", "weather", 3\).*three seconds.*Hostname in use/s)
  assert.match(body, /nMessageID.*nSender.*changes.*repeater remembers.*30 seconds.*clear old IDs in batches.*ten seconds/s)
  assert.match(body, /Hostname in use.*example catches that error.*hostname protected.*ridge ok/s)
  assert.match(body, /65535.*omit.*nRecipient.*nSender.*return channel.*full computer ID.*localhost.*only while.*DNS request.*unhost\("beacons"\)/s)
  const [listener, sender] = glyphPrograms['glyph-repeat']
  assert.match(listener.code, /rednet\.host\("beacons", "weather"\).*rednet\.lookup\("beacons", "weather"\) == os\.getComputerID\(\).*listening.*repeat.*modem_message.*until.*sProtocol == "ridge"/s)
  assert.match(sender.code, /not rednet\.lookup\("beacons", "weather", 0\).*station = assert\(rednet\.lookup\("beacons", "weather", 3\)\).*pcall\(rednet\.host, "beacons", "weather"\).*not ok.*broadcast.*sender == station and data\.value == 6/s)
  assert.ok(sender.code.split('\n').includes('assert(not ok and why:find("Hostname in use",1,true))'))
  for (const term of ['weather host', 'hostname in use', 'beacons weather'])
    assert.equal(search(term)[0].href, '#guide/glyph-repeat', term)
})

test('the wired Link Port example limits device discovery to that cable network', () => {
  const page = article(byGuide.get('glyph-ports'))
  assert.match(page, /getNameLocal.*getNamesRemote.*only the devices on that port’s network.*hasTypeRemote.*speaker/s)
  assert.match(page, /local server test.*remote Chime.*excluded the Battery/s)
  assert.match(glyphPrograms['glyph-ports'][1].code, /port\.getNameLocal\(\).*port\.getNamesRemote\(\).*port\.hasTypeRemote\(name, "speaker"\)/s)
  for (const name of ['getNameLocal', 'getNamesRemote', 'hasTypeRemote'])
    assert.equal(search(name)[0].href, '#guide/glyph-ports', name)
})

test('the Press examples distinguish a local wrapper from shared paper and catch both Link Port errors', () => {
  const page = article(byGuide.get('glyph-ports'))
  assert.match(page, /aria-label="Copy command help printers"/)
  assert.match(page, /getMethodsRemote\(name\).*peripheral\.getMethods\(name\).*peripheral\.wrap\(name\).*peripheral\.find.*peripheral\.call.*port\.callRemote/s)
  assert.match(page, /Press also touches the Terminal.*show it twice.*network name.*name == wiredName.*port\.isPresentRemote\(name\)/s)
  assert.match(page, /No peripheral: lost.*name, cable and sharing.*No such method lostMethod.*strings for the device name and method name/s)
  assert.match(page, /both Press examples.*nine sheets loaded.*seven available.*nine for the other three readings.*server confirmed.*both error messages/s)
  assert.doesNotMatch(page + article(byGuide.get('glyph-lua')), /under test|being tested|is testing separate/i)
  assert.match(article(byGuide.get('glyph-lua')), /href="#guide\/glyph-ports".*pcall\(port\.callRemote, name, &quot;getPaperLevel&quot;\).*error message/s)
  const [job, check] = glyphPrograms['glyph-ports'].slice(5)
  for (const example of [job, check]) {
    assert.match(example.setup, /nine Paper/)
    assert.match(example.code, /peripheral\.wrap\("front"\).*peripheral\.find\("printer", function\(name\)/s)
    assert.doesNotMatch(example.code, /newPage|endPage|pushItems|pullItems/)
  }
  assert.match(job.code, /port\.getNamesRemote\(\).*port\.hasTypeRemote\(name, "printer"\).*wiredName = name.*return name == wiredName.*peripheral\.wrap\(wiredName\)/s)
  assert.match(job.code, /job ~= press.*job\.reserve = 2.*job\.getPaperLevel = function.*press\.getPaperLevel\(\) - job\.reserve.*peripheral\.call\(wiredName, "getPaperLevel"\).*port\.callRemote\(wiredName, "getPaperLevel"\)/s)
  assert.match(job.result, /server test printed.*For this job 7.*On the Press 9.*By name 9.*Over cable 9.*all nine sheets/)
  assert.match(check.code, /return port\.isPresentRemote\(name\).*peripheral\.getName\(press\).*pcall\(port\.callRemote, device, method\).*if ok then.*check\(name, "getPaperLevel"\).*check\("lost", "list"\).*check\(name, "lostMethod"\)/s)
  assert.match(check.result, /Paper 9.*No peripheral: lost.*No such method lostMethod/)
  for (const term of ['port.callRemote', 'callRemote', 'getMethodsRemote', 'peripheral.getMethods', 'peripheral.call', 'No peripheral', 'No such method', 'wiredName', 'two names for one Press'])
    assert.equal(search(term)[0].href, '#guide/glyph-ports', term)
  assert.equal(search('pcall with a device')[0].href, '#guide/glyph-lua')
})

test('wired discovery recounts devices after a break and measures the route through both leads', () => {
  const page = article(byGuide.get('glyph-ports'))
  assert.match(page, /three add-on hubs.*300 gauges.*2,435 loaded network blocks.*2,434 connections.*two computer leads.*2,436 steps.*denying access.*stopped remote calls.*restoring permission/s)
  assert.match(page, /one step per connection.*one at each computer.*two faces of one port.*2.*touching ports.*3.*Data Cable.*4/is)
  const watcher = glyphPrograms['glyph-ports'][3]
  assert.match(watcher.code, /peripheral.wrap\("front"\).*peripheral.getNames\(\).*port.getNamesRemote\(\).*os.pullEvent\(\).*"peripheral".*"peripheral_detach"/s)
  assert.match(watcher.result, /single route.*drops by one.*recovers/)
  assert.match(watcher.result, /All visible.*2 to 1 to 2.*On cable.*1 to 0 to 1/)
  assert.match(byGuide.get('glyph-radio').body, /reply.*256 small messages between worlds.*Delivery speed can vary/s)
  for (const term of ['peripheral.getNames', 'wired distance', 'cable watcher'])
    assert.equal(search(term)[0].href, '#guide/glyph-ports')
})

test('a second wired route preserves a file until the drive disconnects completely', () => {
  const ports = byGuide.get('glyph-ports').body
  assert.match(ports, /two separate paths.*same Link Ports.*four loaded chunks.*14 steps.*18.*seven messages once.*Chime/)
  assert.match(ports, /#guide\/glyph-disks.*shorter route broke.*open file still worked.*both routes broke.*drive disconnected.*repairing one path.*mount path.*reopen the file.*earlier text/)
  assert.match(byGuide.get('glyph-disks').body, /#guide\/glyph-ports.*file open.*disconnects completely.*mount path.*reopen the file/)
  assert.equal(search('second cable route')[0].href, '#guide/glyph-ports')
})

test('Cargo fills the selected partial stack before wrapping to slot one', () => {
  const rovers = byGuide.get('glyph-rovers').body
  assert.match(rovers, /chest containing Dirt.*slot \*16\*.*two more Dirt.*eight more in slot \*1\*.*turtle\.suck\(10\).*two spaces in slot 16.*other eight in slot 1.*all 16 starting slots/)
})

test('saving one setting distinguishes quoted words, Lua values and table edits', () => {
  const text = article(byGuide.get('glyph-modules')).replace(/<[^>]+>/g, '')
  assert.match(text, /set test\.sign &quot;North Mill&quot;.*only North is saved.*set test\.sign nil/s)
  assert.match(text, /store a table.*settings\.set.*settings\.save\(\).*settings\.get\(name\) to work on a copy.*settings\.getDetails\(name\)\.value.*without sending a change event/s)
  for (const term of ['reset a setting', 'settings.unset', 'settings.define'])
    assert.equal(search(term)[0].href, '#guide/glyph-modules', term)
})

test('settings, Rednet and web guides give the field order for server events', () => {
  const text = id => article(byGuide.get('glyph-' + id)).replace(/<[^>]+>/g, '')
  assert.match(text('modules'), /setting_changed.*setting key, new override and previous value.*number, text or Boolean twice.*event carries nil.*settings\.get\(name\).*restored default.*nil on reset.*returns false/s)
  assert.match(text('rednet'), /rednet_message.*sender ID, message and protocol.*protocol can be nil.*ordinary Radios.*levels/s)
  const web = text('web')
  assert.match(web, /http_failure.*address and reason.*optional response handle.*readable 404 body.*Close the handle/s)
  assert.match(web, /websocket_success.*websocket_failure.*websocket_message.*address, message and binary flag.*websocket_closed.*address.*reason and close code 1000/s)
  for (const [term, id] of [['setting_changed', 'modules'], ['rednet_message', 'rednet'], ['websocket_message', 'web'], ['websocket_closed', 'web']])
    assert.equal(search(term)[0].href, '#guide/glyph-' + id)
})

test('a Rover sorter reads Cargo on startup and rescans after a turtle_inventory event', () => {
  const page = article(byGuide.get('glyph-rovers'))
  assert.match(page, /href="#guide\/glyph-inspect">scan all 16 slots.*os\.pullEvent\(&quot;turtle_inventory&quot;\).*only its name.*same tick.*one event/s)
  assert.match(page, /Starting or rebooting a Rover sends no Cargo event.*items aboard.*Reading a stack.*selecting a slot.*identical contents.*no event/s)
  assert.doesNotMatch(page, /next development build/i)
  assert.match(page, /moving an item between slots and removing a stack each triggered one event.*queue was full.*once after space opened up/s)
  assert.match(article(byGuide.get('glyph-inspect')), /href="#guide\/glyph-rovers">wait for a Cargo change/s)
  for (const term of ['turtle_inventory', 'Cargo changes', 'Rover inventory event'])
    assert.equal(search(term)[0].href, '#guide/glyph-rovers', term)
})

test('the inventory example walks sparse slots and distinguishes names, variants and effects', () => {
  const { code } = glyphPrograms['glyph-ports'][4]
  assert.match(code, /pairs\(chest.list\(\)\).*math.max\(last, slot\).*chest.size\(\).*last > 0.*chest.getItemDetail\(last\)/s)
  assert.doesNotMatch(code, /ipairs|#chest\.list/)
  assert.match(byGuide.get('glyph-ports').body, /451 occupied slots.*512-slot.*name.*nbt.*stack counts.*Reordering a list/s)
  assert.match(byGuide.get('glyph-rovers').body, /itemGroups.*displayName.*lore.*potionEffects.*0\.1 seconds.*5\.05 seconds.*120 seconds/s)
  assert.equal(search('chest.list')[0].href, '#guide/glyph-ports')
})

test('family filters distinguish handhelds, full-size computers and all Disk colours in detailed inventory data', () => {
  const guide = byGuide.get('glyph-inspect')
  assert.match(guide.summary, /Use family tags and Rover hints/)
  const table = article(guide).match(/<table class="glyphShell glyphFamilies">[\s\S]*?<\/table>/)?.[0]
  assert.ok(table)
  const families = [...table.matchAll(/<th scope="row">Glyph=(\w+)<\/th>/g)].map(m => m[1])
  assert.deepEqual(families, ['Disk', 'Terminal', 'Pocket', 'Display', 'Rover', 'Print', 'Radio', 'Link'])
  assert.match(table, /16 Disk colours and the Archive Disk.*Runic Terminal.*Gilded Pocket Terminal.*Gilded Display.*Quarry Rover.*Orchard Rover.*Gilded Rover.*Print, Folio and Journal.*Rift Radio.*Link Plate, Link Port and Data Cable/s)
  assert.equal(search('family tags')[0].href, '#guide/glyph-inspect')
  for (const name of families)
    assert.ok(search('Glyph=' + name).some(hit => hit.href === '#guide/glyph-inspect'), name)
  assert.match(guide.body, /turtle\.getItemDetail\(1, true\).*empty slot.*item and item\.tags\["Glyph=Disk"\].*chest\.getItemDetail\(slot\)/)
  assert.match(guide.body, /Glyph=Pocket.*handhelds.*Glyph=Terminal.*full-size.*Glyph=Rover.*Infinite=ItemPort/)
  assert.match(guide.body, /turtle\.inspect\(\).*check \*ok\*.*block\.tags\["Glyph=Display"\].*#guide\/glyph-equipment/)
  assert.match(guide.body, /Glyph=Link.*turtle\.inspectUp\(\).*Link Port.*#guide\/glyph-farm.*turtle\.inspectDown\(\).*Kinetic Cauldron/)
  assert.match(guide.body, /item\.tags.*family filters.*itemGroups.*Infinite\.Materials.*Logic Core/)
  const scan = glyphPrograms[guide.id][3]
  assert.match(scan.code, /for slot = 1, 16 do\s+local item = turtle\.getItemDetail\(slot, true\)\s+if item and item\.tags\["Glyph=Disk"\] then/)
  assert.match(scan.code, /item\.name.*found = found \+ 1.*"Disk slots " \.\. found/s)
  assert.match(scan.setup, /Quarry Rover.*blue Disk in slot 7.*red Disk in 8.*Disk Dock in 16.*Archive Disk in slot 6.*counts slots/)
  assert.match(scan.result, /local Hytale server.*7 Glyph_Disk.*8 Glyph_Red_Disk.*Disk slots 2.*6 Glyph_Archive_Disk first.*Disk slots 3.*skipped the Dock.*Cargo unchanged/)
  assert.match(byGuide.get('glyph-rovers').body, /family filter example.*#guide\/glyph-inspect/)
})

test('Rover tool and action tags guide a choice and the program checks the result', () => {
  const tools = byGuide.get('glyph-equipment').body
  assert.match(tools, /turtle\.inspect\(\).*check \*ok\*.*RoverTool=Any.*five digging tools.*pumpkin.*Hoe and Shovel/)
  for (const key of ['Any', 'Hoe', 'Shovel', 'Sword', 'Axe']) {
    assert.ok(tools.includes('RoverTool=' + key))
    assert.equal(search('RoverTool=' + key)[0].href, '#guide/glyph-equipment')
  }
  assert.match(tools, /Growth and claims.*local dug, reason = turtle\.dig\("left"\).*check \*dug\*.*print\(reason\).*#guide\/glyph-farm/)
  const farm = byGuide.get('glyph-farm').body
  assert.match(farm, /block\.tags\["RoverAction=Use"\].*Kinetic Apiary.*Kinetic Cauldron.*Circuitry Compost Bin.*empty bottle or wooden boat.*item\.tags\["RoverAction=Place"\]/)
  assert.match(farm, /tags are hints.*local ok, reason = turtle\.place\(\).*false.*check \*reason\*/)
  for (const key of ['Use', 'Place'])
    assert.equal(search('RoverAction=' + key)[0].href, '#guide/glyph-farm')
})

test('the item inspection examples read chest slots, optional metadata and potion durations safely', () => {
  const page = byGuide.get('glyph-inspect')
  for (const term of ['itemGroups', 'potionEffects', 'item lore', 'nbt', '512-slot chest'])
    assert.equal(search(term)[0].href, '#guide/glyph-inspect', term)
  for (const id of ['glyph-lua', 'glyph-ports', 'glyph-rovers'])
    assert.match(byGuide.get(id).body, /#guide\/glyph-inspect/)
  assert.match(page.body, /custom name.*server’s default language.*lore.*lines.*Different counts/s)
  assert.match(page.body, /451 occupied slots.*512-slot chest.*left.*510 was empty.*512.*37 Fibre/s)
  const [chest, compare, potions] = glyphPrograms[page.id]
  assert.ok(page.body.includes('first line of *' + chest.title + '*'))
  assert.match(page.body, /Cargo slot 1.*slot 2 of the chest on the left.*turtle\.getItemDetail\(2, true\).*chest\.getItemDetail\(2\).*empty-slot check.*name.*nbt/)
  assert.match(page.body, /one item in Cargo matched a stack of four in a chest.*12.*"12".*different identifiers/)
  assert.match(chest.code, /wrap\("left"\).*pairs\(chest.list\(\)\).*chest.getItemDetail\(slot\).*if item then.*itemGroups or \{\}.*lore or \{\}/s)
  assert.match(compare.code, /getItemDetail\(1, true\).*getItemDetail\(2, true\).*not a or not b.*a.name == b.name and a.nbt == b.nbt/s)
  assert.match(potions.code, /slot = 6, 7.*getItemDetail\(slot, true\).*item and item.potionEffects or \{\}.*effect.name, effect.duration/s)
  assert.match(potions.result, /Potion_Health_Instant.*0\.1 seconds.*Potion_Health_Regen.*5\.05 seconds.*Antidote.*120 seconds/)
})

test('server-tested Rover refits keep ordered arm positions, inventory and item variants', () => {
  const refit = article(byGuide.get('glyph-refit')).replace(/<[^>]+>/g, '')
  assert.match(refit, /Pickaxe in 10 and two Rift Radios in 12.*Pickaxe on its right.*Rift Radio on its left/s)
  assert.match(refit, /left Pickaxe and a right Rift Radio.*Radio in slot 10.*Pickaxe in 12.*saved and reloaded.*two of the same kind.*remaining Cargo matched/s)
  assert.match(byGuide.get('glyph-recipes').summary, /42 Workbench → Tinkering recipes.*materials, batches and leftover items/)
  assert.match(byGuide.get('glyph-inspect').body, /Two Logic Cores.*different orders.*same .*nbt.*identifier/)
})

test('the three server-tested Cargo refits preserve the input slot and grant no command permissions', () => {
  const page = article(byGuide.get('glyph-refit'))
  assert.match(page, /Check a hardware refit first.*empty Rover Cargo.*turtle\.craft\(0,\s*&quot;refit&quot;\).*without spending.*Refit.*turtle\.craft\(1,\s*&quot;refit&quot;\).*original hardware slot/s)
  assert.match(page, /plain <a href="#guide\/glyph-plate">Link Plate.*by itself.*14.*Link Port<\/a> in slot .*14.*port alone.*plate back.*marked fitting.*extra item.*Data Cable/s)
  assert.match(page, /plain, server-issued.*Rune Relay.*seven Gold Bars.*one Cyan Crystal.*one <a href="#guide\/glyph-runic">Runic Terminal.*grants no command permissions/s)
  assert.match(page, /consumes the relay.*second relay.*slot .*9.*six Gold Bars.*5.*two more.*16.*two Cyan Crystals.*11.*preview spent nothing.*slot .*9.*one Gold Bar.*16.*one Cyan Crystal.*11/s)
  for (const term of ['Link Plate to Link Port', 'Link Port to Link Plate', 'Rune Relay to Runic Terminal'])
    assert.equal(search(term)[0].href, '#guide/glyph-refit', term)
  for (const id of ['glyph-plate', 'glyph-ports', 'glyph-runic', 'glyph-relay', 'glyph-recipes']) {
    const related = article(byGuide.get(id))
    assert.match(related, /href="#guide\/glyph-refit"/, id)
    assert.doesNotMatch(related, /proposed (Cargo refit|Link Plate)|future Cargo option/i, id)
  }
  assert.match(article(byGuide.get('glyph-relay')), /second Rune Relay/)
})

test('hardware searches link to the Cargo conversions without adding Workbench bills', () => {
  assert.equal(Object.values(groups).flat().length, 42)
  for (const name of ['Runic Terminal', 'Rune Relay'])
    assert.match(glyphBills(name, 1), /No Workbench recipe.*href="#guide\/glyph-refit"/s)
  for (const name of ['Link Plate', 'Link Port'])
    assert.match(glyphBills(name, 1), /href="#guide\/glyph-refit">Swap fittings in Rover Cargo/)
})

test('colour and refitting guides link both in-game recipes and explain when to use each', () => {
  for (const id of ['glyph-colours', 'glyph-refit', 'glyph-finishes']) {
    const page = article(byGuide.get(id))
    for (const cmd of ['help disk', 'help refit']) assert.ok(page.includes('Copy command ' + cmd + '"'), id + ' ' + cmd)
  }
  assert.equal(search('help disk')[0].href, '#guide/glyph-colours')
  assert.equal(search('help refit')[0].href, '#guide/glyph-refit')
  assert.match(byGuide.get('glyph-colours').body, /help disk.*help refit.*Glyph Paper.*Copper Bar.*turtle.craft\(1\)/s)
  assert.match(byGuide.get('glyph-refit').body, /help refit.*Soaked Sponge.*help disk.*turtle.craft\(1\).*without the refit argument/s)
})

test('the Link Port shares all six faces by default and tracks the same Chime across a Hide and Share', () => {
  const page = article(byGuide.get('glyph-sharing'))
  for (const id of ['glyph-ports', 'glyph-devices', 'glyph-workshop'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-sharing"/)
  assert.deepEqual([...page.matchAll(/data-port-face="(\w+)"/g)].map(m => m[1]), ['Bottom', 'Top', 'Back', 'Front', 'Left', 'Right'])
  assert.equal(page.match(/data-access>Shared/g).length, 6)
  assert.match(page, /copper socket marks Front.*Device.*Network Name.*Access.*Front.*speaker_.*Left.*monitor_/s)
  assert.match(page, /peripheral_detach.*old speaker handle.*Display is still connected.*same name returns.*peripheral.*server restart.*Chime stayed hidden/s)
  assert.match(page, /Data Cable stays connected.*messages still pass.*Another shared port.*touching the device directly.*World permissions/s)
  const [watch, restart] = glyphPrograms['glyph-sharing']
  assert.match(page, /privacy restored.*both examples in one session.*separate restart check.*Chime stayed hidden.*Display was still available/s)
  assert.match(restart.setup, /Hide Front again.*Left shared.*now.*repeat it after a server restart/s)
  assert.match(watch.code, /peripheral\.getName\(chime\).*peripheral_detach.*until lost == name.*table\.pack\(chime\.playNote.*muted\.n == 1 and muted\[1\] == nil.*not port\.isPresentRemote\(name\).*find\("monitor"\).*pullEvent\("peripheral"\).*until found == name.*assert\(port\.isPresentRemote\(name\)\).*chime\.playNote\("harp", 0, 12\).*speaker returned/s)
  assert.match(restart.code, /not peripheral\.find\("speaker"\).*peripheral\.find\("monitor"\).*privacy restored/s)
  for (const name of ['Link Port sharing', 'Hide and Share', 'peripheral_detach', 'port.isPresentRemote'])
    assert.equal(search(name)[0].href, '#guide/glyph-sharing', name)
})

test('local Hytale examples cover displays, ports, cargo, movement, print and disk persistence', () => {
  const code = id => glyphPrograms['glyph-' + id].map(p => p.code).join('\n')
  assert.match(code('console'), /print\('visitor ok'\).*screen\.setTextColor\(colors.yellow\).*screen.write\("Workshop"\)/s)
  assert.match(code('ports'), /Wired.*playNote.*energy_storage.*fluid_storage.*pushItems\("right", 1, 3, 4\).*transfer ok/s)
  assert.match(code('rovers'), /refuel\(1\).*forward\(\).*turnRight\(\).*turnLeft\(\).*getFuelLevel\(\) == 79/s)
  assert.match(code('press'), /getPaperLevel\(\) == 2.*newPage\(\).*"Log".*"Line one".*endPage\(\)/s)
  assert.match(code('disks'), /programs\/test.txt.*persist.*setDiskLabel\("Workshop"\).*return 6\*7.*getLabel\('left'\).*restored/s)
  for (const [query, id] of [['turtle.turnLeft', 'rovers'], ['screen.setCursorPos', 'console'], ['pushItems', 'ports'], ['setPageTitle', 'press']])
    assert.ok(search(query).some(hit => hit.href === '#guide/glyph-' + id), query)
})

test('nested commands explain quoted arguments, script names, completion and tab return values', () => {
  const page = id => article(byGuide.get('glyph-' + id))
  assert.match(page('lua'), /fs\.complete.*folder called queue.*this folder.*parent.*include_dirs.*false.*\.\.\//s)
  assert.match(page('completion'), /rename or delete.*fresh suggestions.*Ejecting a Disk removes its programs/s)
  assert.match(page('rom'), /Pass text to .*shell\.execute.*tostring\(n\).*blank command.*false/s)
  assert.match(page('tabs'), /previous title returns.*script’s title/s)
  assert.match(page('tabs'), /shell\.switchTab.*no return value.*multishell\.setFocus.*success flag/s)
  assert.match(page('completion'), /shell\.completeProgram.*missing letters.*shell\.complete.*nil.*or \{\}/s)
  assert.match(page('completion'), /shell\.getRunningProgram.*outer.*arg\[0\].*relative to the reader’s folder/s)
  assert.match(page('completion'), /three arguments.*north field.*second shell parses.*99 interpreter lines.*100th/s)
  for (const label of ['shell.getRunningProgram', 'Hashbang program not found'])
    assert.equal(search(label)[0].href, '#guide/glyph-completion', label)
})

test('advanced shell guidance separates suggestion callbacks and interpreter files from basic startup', () => {
  const page = article(byGuide.get('glyph-completion'))
  assert.match(page, /local Hytale server confirmed aliases.*Tab suggestions.*local programs with ROM names/s)
  assert.doesNotMatch(page, /Advanced shell preview|still need a local Hytale server check/)
  assert.match(page, /dir.*ls.*list.*cp.*copy.*mv.*move.*rm.*delete.*clr.*clear.*rs.*redstone.*sh.*shell.*background.*bg.*foreground.*fg/s)
  assert.match(page, /Keys.*monitor le.*Tab.*monitor left help mod.*modems.*rs pu.*pulse.*shell.allow_startup f.*false/s)
  assert.match(page, /shell.path.*hello.lua.*shell.resolveProgram.*startup\/30-route.lua.*shell.setCompletionFunction.*#!route.*absolute path.*\/gate.*north field/s)
  assert.match(page, /Chain two scripts.*#!route .*north path.*#!gate.*outer .*one two.*four lines.*north path.*\/gate.*\/outer.*one two/s)
  for (const id of ['shell', 'startup', 'rom'])
    assert.match(article(byGuide.get('glyph-' + id)), /href="#guide\/glyph-completion"/)
  for (const query of ['shell.setCompletionFunction', 'monitor left help mod', 'shebang', 'shell shortcuts', 'interpreter chain'])
    assert.equal(search(query)[0].href, '#guide/glyph-completion', query)
  const [route, register] = glyphPrograms['glyph-completion']
  assert.match(route.code, /print\(arg\[i\]\)/)
  assert.match(register.code, /shell.setCompletionFunction\("route.lua".*part == "no".*return \{"rth"\}.*shell.complete\("route no"\)/s)
})

test('script diagnostics explain the inputs to a two-batch calculation without crafting', () => {
  const page = article(byGuide.get('glyph-lua'))
  assert.match(article(byGuide.get('glyph-console')), /GLYPH.*model and ID.*inspecting its inputs/s)
  assert.match(page, /debug.traceback.*debug.getmetatable.*debug.setlocal.*debug.setupvalue.*debug.getfenv.*debug.setfenv.*debug.getregistry.*local to that Lua guest/s)
  for (const op of ['getinfo', 'traceback', 'getlocal', 'getupvalue', 'gethook', 'sethook']) {
    const name = 'debug.' + op
    assert.ok(page.includes('<th scope="row">' + name + '</th>'), name)
    assert.equal(search(name)[0].href, '#guide/glyph-lua', name)
  }
  const example = glyphPrograms['glyph-lua'].find(p => p.code.includes('debug.getinfo'))
  assert.match(example.code, /local perBatch = 2.*cores\(batches\).*batches \* perBatch.*debug.getinfo.*info.linedefined.*debug.getlocal\(cores, 1\).*debug.getupvalue\(cores, 1\).*print\(cores\(2\)\)/s)
  assert.doesNotMatch(example.code, /turtle\.|debug\.set|debug\.getregistry/)
  assert.match(example.result, /batches.*perBatch and 2.*give 4/s)
})

test('standard streams keep the warning on one line, restore ink and read the reply', () => {
  const lua = article(byGuide.get('glyph-lua'))
  assert.match(lua, /Copy command help io.*io\.stderr:write.*Gilded Terminal.*red.*restores the previous ink.*regular Terminal keeps white.*no added newline.*E7ok.*io\.stdin:read.*Send/s)
  assert.match(lua, /local Hytale server checked standard input.*regular and Gilded Terminals/s)
  for (const query of ['io.stdin', 'io.stdout', 'io.stderr', 'io.input', 'io.output', 'io.close'])
    assert.equal(search(query)[0].href, '#guide/glyph-lua', query)
  const warning = glyphPrograms['glyph-lua'][1]
  assert.match(warning.code, /term\.isColour\(\).*colors.blue.*colors.white.*io\.stderr:write\("E", 7\)\nio\.stdout:write\("ok"\).*term\.setTextColour\(old\).*io\.stdin:read\(\)/s)
  assert.match(warning.result, /E7ok.*red.*blue.*white.*Read reader/)
})

test('file examples protect existing names and distinguish a binary byte from text digits', () => {
  const paths = article(byGuide.get('glyph-paths'))
  assert.match(paths, /binary mode.*65.*one byte.*two digits.*io\.output\(\).*note.bin.*clears any existing file.*io\.close\(\).*io\.output\(old\).*closed stream selected/s)
  assert.match(paths, /65e2.*6500.*setvbuf.*compatibility.*glyph-lua/s)
  assert.match(paths, /integers from 0 to 255.*toward zero.*low byte.*-1\.9.*255/s)
  for (const query of ['binary writing', 'notes.txt', 'note.bin', 'setvbuf'])
    assert.equal(search(query)[0].href, '#guide/glyph-paths', query)
  const [bytes, text] = glyphPrograms['glyph-paths'].slice(3)
  assert.match(bytes.code, /not fs\.exists\("note.bin"\).*local old = io\.output\(\).*io\.output\("note.bin"\).*io\.write\(65, "z", 255\).*pcall\(io\.close\).*io\.output\(old\).*"rb".*f:read\(3\).*f:close\(\).*data:byte\(1, 3\)/s)
  assert.match(bytes.result, /65, 122 and 255/)
  assert.match(text.code, /not fs\.exists\("notes.txt"\).*io\.open\("notes.txt", "w"\).*f:write\(65\).*f:write\("e2 ", -3, " end"\).*f:close\(\).*"r".*f:read\("n"\).*f:read\("n"\).*f:read\("l"\).*f:close\(\)/s)
  assert.match(text.result, /6500.*−3.*Left end.*cat notes.txt.*65e2 -3 end/s)
})

test('the library covers line input and shell shortcuts', () => {
  assert.match(article(byGuide.get('glyph-console')), /16,384 characters/)
  const library = article(byGuide.get('glyph-lua'))
  assert.match(library, /key.*char.*key_up.*Enter.*line.*64 characters.*paste/s)
  for (const term of ['io.open', 'io.lines', 'io.read', 'io.write', 'fs.find', 'fs.complete', 'vector', 'paintutils', 'window']) {
    assert.ok(library.includes('<th scope="row">' + term + '</th>'), term)
    assert.equal(search(term)[0].href, '#guide/glyph-lua', term)
  }
  for (const method of ['programs', 'aliases', 'setAlias', 'clearAlias'])
    assert.ok(library.includes('<th scope="row">shell.' + method + '</th>'), method)
})

test('standalone guide examples distinguish simulated input, checked files and calendar output', () => {
  const body = name => byGuide.get('glyph-' + name).body
  assert.match(body('input'), /last two examples.*Gilded Terminal.*simulated input.*keys, paste and mouse/s)
  assert.match(body('paths'), /All five examples.*saved files from examples 1, 2, 4 and 5.*return 42.*abcz.*workshop-log\.txt.*65, 122, 255.*note\.bin.*65e2 -3 end.*notes\.txt/s)
  assert.match(body('time'), /All five examples.*Gilded Terminal.*America\/Chicago.*01:30:00 CDT -0500 true.*01:30:00 CST -0600 false/s)
  assert.match(body('windows'), /Both examples.*Gilded Terminal.*Middle byte 9.*Palette restored/s)
  assert.match(body('rom'), /say\.lua.*both calls printed .*two words/s)
  assert.match(body('modules'), /jobs\/title\.lua.*jobs\/sign\.lua.*\[Mill\]/s)
  assert.match(body('completion'), /route\.lua.*rth.*missing letters/s)
  assert.match(body('json'), /programs\/pulse\.lua.*fourth example.*fifth.*12.*unloaded/s)
})

test('the guide covers wired calls and liquid inspection without outdated build notices', () => {
  for (const name of ['runic', 'ports', 'liquids', 'rovers', 'tools', 'shell', 'lua', 'paths', 'time']) {
    const page = article(byGuide.get('glyph-' + name))
    assert.doesNotMatch(page, /Unreleased|playtest ZIP/)
    assert.doesNotMatch(page, /playtest ZIP|newer (?:\w+ )*build|newer than the local|full parity/i, name)
  }
})

test('all 169 distinct Copy Lua programs belong to navigable guides', () => {
  const snippets = Object.values(glyphPrograms).flat()
  assert.equal(snippets.length, 169)
  assert.equal(new Set(snippets.map(p => p.code)).size, snippets.length)
  for (const id of Object.keys(glyphPrograms)) assert.equal(byGuide.get(id).mod, 'glyph')
})

test('guide replays distinguish server output from controls and audio in the client', () => {
  const body = key => byGuide.get(key === 'glyph' ? key : 'glyph-' + key).body
  assert.match(body('glyph'), /Copy Lua.*send a message between worlds.*connect a Chime by cable.*drive a Rover/s)
  assert.match(body('stand'), /18.*slots.*serial.*same computer ID.*remount.*retail client check/s)
  assert.match(body('frame'), /2 false.*2 true.*sealed Journal.*frame held both pages/s)
  assert.match(body('case'), /slot 3 empty.*8.*slot 2.*slot 3.*24.*inside.*Riding a loaded vehicle still needs a client check/s)
  assert.match(body('farm'), /wool in slot 2.*empty Bucket with milk/s)
  assert.match(body('operators'), /simulated guest.*bell stair 2 3.*strings.*does not execute/s)
  assert.match(body('pocket'), /Pocket woke.*saved message.*cat mail.*north gate/s)
  assert.match(body('equipment'), /pocket ok.*Chime came off.*radio returned/s)
  assert.match(body('chat'), /logged out.*connection had closed/s)
  assert.match(body('gps'), /Radio on top.*your own receiver’s coordinates/s)
  assert.match(body('bundles'), /both ends clear.*0.*receiver/s)
  assert.match(body('dj'), /2,048-byte.*pulse.*same Disk.*dock audio ok.*by ear/s)
})

test('the workshop examples report the tested inventory, Disk and empty-target outcomes', () => {
  const result = (key, n) => glyphPrograms['glyph-' + key][n - 1].result
  assert.match(result('case', 1), /slot 1.*Soil_Dirt.*32.*Cargo slot 2.*empty again/)
  assert.match(result('finishes', 1), /two unpainted Rovers.*nil.*Natural and nil.*nil.*Rainbow/)
  assert.match(result('tools', 3), /strike landed.*Nothing to attack here.*Protected/)
  assert.match(result('disks', 5), /disk ui ok.*simulated player.*Millbrook/)
  assert.match(result('disks', 7), /plot.*right Disk.*disk2.*moved again/)
  assert.match(result('files', 1), /disk2\/notes.*before after/)
  assert.match(result('startup', 3), /boot order ok/)
  assert.match(result('docked', 1), /disk.*No label.*1000000 total.*1000000 free/)
  assert.match(result('farm', 2), /six Packed Wheat.*Tool_Fertilizer.*slot 2.*one layer/)
})

test('calendar examples identify the attached Display and keep web checks offline', () => {
  const body = name => byGuide.get('glyph-' + name).body
  assert.match(body('time'), /os\.zone\(seconds\).*abbreviation.*offset.*%V.*%G.*ISO week year/s)
  assert.doesNotMatch(body('time'), /newer than|outside the .*ZIP/i)
  assert.match(body('console'), /visitor ok.*Workshop.*attached Gilded Display/)
  assert.match(body('tabs'), /agent\.lua.*first tab.*Reply.*42/)
  assert.match(body('web'), /all three examples with web access disabled.*None opened an internet connection/)
  assert.match(body('radio'), /Radio on top.*3741.*nearby.*2 blocks/s)
  assert.match(body('gps'), /one-block difference.*without any GPS hosts/)
})

test('textutils covers literal tables, repeated values, extended JSON and paged output', () => {
  const page = article(byGuide.get('glyph-textutils'))
  for (const id of ['glyph-lua', 'glyph-json']) assert.match(article(byGuide.get(id)), /href="#guide\/glyph-textutils"/)
  assert.match(page, /All four examples ran on the local Hytale server.*240ub.*−16.*240.*mill\.pulse\(/s)
  assert.doesNotMatch(page, /number formats still need/i)
  assert.match(page, /positional entries.*named fields.*never runs it.*allow_repetitions.*itself is still rejected/s)
  assert.match(page, /nbt_style.*unquoted name.*standard JSON.*unicode_strings.*UTF-8.*press a key or click/s)
  const [row, tag, columns] = glyphPrograms['glyph-textutils']
  assert.match(row.code, /unserialize.*name='Mill'.*\[8\]=true.*serialise.*compact = true.*allow_repetitions = true.*unserialise/s)
  assert.match(tag.code, /size:5b.*nbt_style.*utf8.char.*unicode_strings.*unserializeJSON\(encoded\) == letter/s)
  assert.match(columns.code, /tabulate.*pagedTabulate.*complete.*"ulse\(".*pagedPrint/s)
  for (const term of ['textutils', 'textutils.serialise', 'textutils.unserialize', 'textutils.complete', 'allow_repetitions', 'nbt_style', 'unicode_strings', 'textutils.pagedTabulate'])
    assert.equal(search(term)[0].href, '#guide/glyph-textutils', term)
})

test('a route reads NBT-style numbers without issuing Rover commands', () => {
  const route = glyphPrograms['glyph-textutils'][3]
  assert.match(route.code, /steps:\[I;3,6\].*0b10_01.*offset:-2sb,marker:240ub.*unserializeJSON.*nbt_style = true.*route.marker % 256/s)
  assert.match(route.result, /3, 6 and 9.*−2, −16 and 240/s)
  assert.doesNotMatch(route.code, /turtle\.|shell\.|fs\./)
  for (const term of ['typed arrays', 'grouped binary', 'unsigned byte'])
    assert.equal(search(term)[0].href, '#guide/glyph-textutils', term)
})

test('web transfers teach review before execution and keep remote syntax separate from copyable commands', () => {
  const page = article(byGuide.get('glyph-transfers'))
  for (const id of ['glyph', 'glyph-shell', 'glyph-web'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-transfers"/, id)
  assert.match(page, /Choose how to move the file.*#guide\/glyph-input.*#guide\/glyph-disks.*#guide\/glyph-web.*refuse to overwrite.*type notes\.lua.*file.*cat notes\.lua.*contents.*saved copy/s)
  assert.match(page, /set pastebin\.url.*empty setting.*pastebin get.*pastebin run.*pastebin\.com.*HTTPS.*only if the server allows it/s)
  assert.match(page, /plain-text service.*GET.*base\/code.*POST.*base address.*no extra permissions/s)
  assert.match(page, /pastebin put.*entire file.*unlisted.*Anyone with the link.*GLYPH_PASTEBIN_KEY.*environment variable.*server.*Never type the key into a Terminal/s)
  assert.match(page, /wget run.*pastebin run.*immediately as your Glyph computer.*arguments.*approved temporary service/s)
  assert.match(page, /Runic Terminal downloaded two files.*wget.*guide\.txt.*lantern bay.*pastebin\.url.*pastebin get.*note\.txt.*blue marker/s)
  assert.match(page, /overwrite protection and program arguments.*public Pastebin interface used simulated replies.*No public service was contacted/s)
  assert.doesNotMatch(page, /https?:\/\/|data-copy-command|data-copy-lua/)
  for (const target of [page, article(byGuide.get('glyph-shell'))]) {
    const [syntax] = target.match(/<table class="glyphShell glyphTransferSyntax".*?<\/table>/s)
    for (const line of ['wget <url> [file]', 'wget run <url> [args]', 'set pastebin.url <base>',
      'pastebin get <code> [file]', 'pastebin put <file>', 'pastebin run <code> [args]'])
      assert.ok(syntax.includes(esc(line)), line)
    assert.doesNotMatch(syntax, /<button|<a |data-copy-command/)
  }
  for (const term of ['wget', 'wget run', 'pastebin', 'pastebin.url', 'pastebin get', 'pastebin put', 'pastebin run', 'GLYPH_PASTEBIN_KEY', 'unlisted paste'])
    assert.equal(search(term)[0].href, '#guide/glyph-transfers', term)
  assert.equal(search('Transfer')[0].href, '#guide/glyph-input')
})

test('web rules distinguish unset and empty lists and require a separate key for public uploads', () => {
  const web = article(byGuide.get('glyph-web'))
  const text = web.replace(/<[^>]+>/g, '')
  assert.match(text, /Domain not permitted.*DNS lookup.*http\.checkURL waits.*http\.checkURLAsync.*http_check/s)
  assert.match(text, /infinite\.glyph\.origins and infinite\.glyph\.destinations unset allows public addresses.*both to empty values to block destinations/)
  assert.match(text, /numeric IP addresses.*hostname.*protocol and port.*https:\/\/public.*HTTPS.*443 only.*separate WSS rule.*Public rules exclude local services/s)
  assert.match(text, /localhost.*approved port.*rejected.*different port.*same-origin redirect.*WebSocket echo.*local service/s)
  assert.match(text, /accepted public IP addresses.*rejected special-use addresses.*without contacting/)
  assert.match(text, /numeric IP address.*certificate must cover the hostname in your URL.*HTTPS and secure WebSockets.*matching hostname/s)
  assert.match(text, /Every Glyph computer.*any path at an approved origin.*accept writes.*protocol default.*exact origin takes priority/s)
  assert.match(text, /checks the destination at each redirect.*same-origin redirect keeps Cookie and Authorization.*origin changes.*removes both/)
  assert.doesNotMatch(web, /href="https:\/\/public/)
  assert.match(byGuide.get('glyph-transfers').body, /Public Pastebin uploads require access to the service.*GLYPH_PASTEBIN_KEY.*Never type the key/)
  for (const query of ['infinite.glyph.destinations', 'Domain not permitted', 'destination rules', 'certificate hostname', 'public HTTPS'])
    assert.equal(search(query)[0].href, '#guide/glyph-web', query)
})

test('web access is optional and the two URL examples check permission without a web request', () => {
  const page = article(byGuide.get('glyph-web'))
  for (const id of ['glyph', 'glyph-json', 'glyph-radio', 'glyph-ports'])
    assert.match(article(byGuide.get(id)), /href="#guide\/glyph-web"/, id)
  assert.match(page, /Radio and Rift Radio.*rednet.*Data Cable.*work with web access off.*Public destinations are available by default.*private addresses are blocked by default/s)
  assert.match(page, /http.checkURL.*without opening a connection.*Web access disabled.*Domain not permitted.*http.checkURLAsync.*http_check/s)
  const error = 'Could not create a secure connection'
  assert.ok(page.includes(error))
  assert.equal(search(error)[0].href, '#guide/glyph-web')
  assert.match(page, /hostname.*approved address.*server operator.*certificate.*local test.*HTTPS.*secure WebSockets \(WSS\).*hostname/s)
  assert.match(page, /http.get.*http.post.*getResponseCode.*getResponseHeaders.*404.*third value.*Close it/s)
  assert.match(page, /http.request.*http_success.*http_failure.*http.websocket.*binary flag.*4 MiB.*16 MiB.*at most five redirects.*16 active requests.*512 waiting.*four WebSockets.*32 MiB\/s.*128 KiB.*local service/s)
  assert.match(page, /infinite.glyph.origins.*exact trusted origins.*scheme.*host.*non-default port.*HTTPS and WSS/s)
  assert.ok(page.includes('-Dinfinite.glyph.origins=https://trusted-service.example,wss://trusted-service.example'))
  assert.doesNotMatch(page, /href="(?:https|wss):\/\/trusted-service\.example/)
  const [sync, queued, file] = glyphPrograms['glyph-web']
  assert.equal(sync.code, "local ok, why = http.checkURL('https://example.invalid/')\nprint(ok, why)")
  assert.match(queued.code, /http\.checkURLAsync\(address\).*os.pullEvent\("http_check"\).*url == address.*print\(ok, why\)/s)
  for (const { code } of [sync, queued]) {
    assert.deepEqual(code.match(/(?:https?|wss?):\/\/[^'"\s]+/g), ['https://example.invalid/'])
    assert.doesNotMatch(code, /http\.(?:get|post|request|websocket)|shell\.|wget|pastebin/)
  }
  assert.match(file.code, /"rom\/apis\/http\/http\.lua".*fs\.exists\(path\).*assert\(loadfile\(path\)\).*HTTP file ready/s)
  assert.doesNotMatch(file.code, /https?:\/\/|http\.\w+\(|dofile\(|loadfile\(path\)\(\)/)
  assert.doesNotMatch(page, /href="(?:https?|wss?):\/\/example\.invalid/)
  for (const term of ['WebSockets', 'http.checkURL', 'http.checkURLAsync', 'http.get', 'http.post', 'http.request', 'http.websocket', 'http_check', 'infinite.glyph.origins'])
    assert.equal(search(term)[0].href, '#guide/glyph-web', term)
})

test('the WebSocket guide distinguishes real response headers from messages and links back to ROM', () => {
  const page = article(byGuide.get('glyph-web'))
  assert.match(page, /href="#guide\/glyph-rom".*rom\/apis\/http\/http\.lua.*loadfile.*web access off/s)
  assert.match(article(byGuide.get('glyph-rom')), /rom\/apis\/http\/http\.lua.*href="#guide\/glyph-web"/s)
  assert.match(page, /http\.websocket.*socket\.getResponseHeaders\(\).*connection response.*without sending another request.*headers\.Upgrade.*headers\.Connection.*letter case/s)
  assert.match(page, /headers\[&quot;X-Workshop&quot;\].*red, blue.*omits.*Set-Cookie.*nil.*socket\.send.*socket\.receive.*binary flag.*socket\.close\(\)/s)
  for (const name of ['WebSocket headers', 'socket.getResponseHeaders', 'X-Workshop', 'Set-Cookie', 'rom/apis/http/http.lua', 'HTTP API'])
    assert.equal(search(name)[0].href, '#guide/glyph-web', name)
})

test('JSON examples preserve null and empty lists, support both spellings and stay local', () => {
  const page = article(byGuide.get('glyph-json'))
  assert.match(page, /json_null.*parse_null=true.*nil.*empty_json_array/s)
  assert.match(page, /local game data.*urlEncode.*without sending.*href="#guide\/glyph-web".*services your server allows/s)
  for (const method of ['serializeJSON', 'unserializeJSON', 'serialiseJSON', 'unserialiseJSON', 'empty_json_array', 'json_null', 'urlEncode']) {
    const name = 'textutils.' + method
    assert.ok(page.includes(name), name)
    assert.equal(search(name)[0].href, '#guide/glyph-json', name)
  }
  const [order, , label] = glyphPrograms['glyph-json']
  assert.match(order.code, /serializeJSON\(order\).*unserialiseJSON\(.*parse_null = true.*data.slot == textutils.json_null.*data.jobs == textutils.empty_json_array/s)
  assert.match(label.code, /local s = "a@ b".*urlEncode\(s\)/s)
  assert.match(label.result, /a%40\+b/)
})

test('JSON gate settings keep the saved file and two decoded copies separate', () => {
  const { code, result } = glyphPrograms['glyph-json'][1]
  assert.match(code, /"gate.json".*not fs.exists\(path\).*utf8.char\(233\).*serializeJSON\(\s*\{gate, gate\}.*unicode_strings = true.*allow_repetitions = true/s)
  assert.match(code, /fs.writeFile\(path, data\).*fs.open\(path, "r"\).*file.readAll.*file.close.*unserializeJSON\(saved\).*gates\[2\].level = 12/s)
  assert.equal(code.match(/fs.writeFile/g).length, 1)
  assert.match(result, /Café, 4 and 12.*cat \/gate.json.*still 4/s)
  for (const term of ['gate.json', 'save program settings'])
    assert.equal(search(term)[0].href, '#guide/glyph-json', term)
})

test('the local API walkthrough loads the saved function by path and unloads it by name', () => {
  const [, , , file, loader] = glyphPrograms['glyph-json']
  assert.match(file.setup, /programs\/pulse\.lua.*Save/)
  assert.equal(file.code.replace(/\s+/g, ' '), 'function readLevel() return 12 end')
  assert.match(loader.code, /path = "programs\/pulse.lua".*os\.loadAPI\(path\).*pulse\.readLevel\(\).*os\.unloadAPI\("pulse"\).*pulse == nil/s)
  for (const query of ['JSON', 'os.loadAPI', 'os.unloadAPI', 'parse_null', 'pulse.readLevel'])
    assert.equal(search(query)[0].href, '#guide/glyph-json', query)
  assert.match(article(byGuide.get('glyph-lua')), /href="#guide\/glyph-json"/)
})

test('crafting preview fills the selected stack, wraps to slot 1 and spends nothing on failure', () => {
  const [start, filled, wrapped, empty] = [0, 1, 2, 3].map(craftSlots)
  for (const grid of [start, filled, wrapped, empty]) {
    assert.equal(grid.match(/<li /g).length, 16)
    assert.equal(grid.match(/, selected/g).length, 1)
  }
  assert.match(start, /Slot 1 · 4 Copper Bars.*Slot 2 · 2 Cyan Crystals.*Slot 16, selected · 98 Logic Cores/s)
  assert.match(filled, /Slot 1 · 2 Copper Bars.*Slot 2 · 1 Cyan Crystal.*Slot 16, selected · 100 Logic Cores/s)
  assert.match(wrapped, /Slot 1 · 2 Logic Cores.*Slot 2 · Empty.*Slot 16, selected · 100 Logic Cores/s)
  assert.equal(wrapped, empty)
})

test('crafting help distinguishes ordinary output order, batch limits and special Cargo layouts', () => {
  const page = article(byGuide.get('glyph-tools'))
  for (const command of ['help craft', 'help workbench'])
    assert.ok(page.includes('aria-label="Copy command ' + command + '"'))
  assert.match(page, /turtle\.craft\(\).*64 batches.*turtle\.craft\(0\).*1 to 64.*turtle\.craft\(&quot;all&quot;.*65.*negative count.*before spending materials/s)
  assert.match(page, /ordinary recipe.*Rover and a fitted Workbench.*selected slot first.*turtle\.select\(16\).*wraps from slot .*16.*slot .*1/s)
  assert.match(page, /bench = peripheral\.wrap\(&quot;left&quot;\).*bench\.craft\(1, &quot;Glyph_Logic_Core&quot;\).*getLastCraftCount\(\).*Expect .*2.*same count/s)
  assert.match(page, /98 Logic Cores.*100.*newly empty slot 1.*Slot 16 stayed selected.*false, &quot;No matching recipes&quot;.*reset the count to .*0.*No room for result/s)
  assert.match(page, /turtle\.select\(15\).*Iron Pickaxe.*3 × 3.*slot 15.*refitting a computer.*binding a Journal.*recolouring a Disk.*unchanged/s)
  assert.doesNotMatch(page, /under test/i)
  for (const term of ['help craft', 'help workbench', 'bench.craft', 'No matching recipes', 'Rover output slot'])
    assert.equal(search(term)[0].href, '#guide/glyph-tools', term)
})

test('Rover attacks distinguish direction, fitted arm, standard base damage and claim protection', () => {
  const page = article(byGuide.get('glyph-tools'))
  const text = page.replace(/<[^>]+>/g, '')
  assert.match(text, /Gilded Rover.*Sword on the right.*Base damage.*9 for a Sword, 6 for a Hatchet \(axe\) and 3 for a Pickaxe, Hoe or Shovel.*normal wear/s)
  assert.match(text, /Standard tools gain 0–6 base damage.*Iron adds 2.*Iron Sword starts at 11.*Add-on tools keep their configured damage.*PvP enabled.*Adventure mode.*spawn protection/s)
  assert.doesNotMatch(text, /attack rules are in server testing|unverified attack damage/)
  assert.match(text, /turtle\.attack\(\).*ahead.*turtle\.attackUp\(\).*above.*turtle\.attackDown\(\).*below.*left.*right/s)
  assert.match(text, /both arms carry tools.*omit the side.*left tool first.*Pickaxe on the left.*Sword on the right.*turtle\.attack\(&quot;right&quot;\).*straight ahead/s)
  assert.match(text, /attack.*left.*No tool to attack with.*claim.*false.*Protected.*without damage.*Nothing to attack here/s)
  assert.doesNotMatch(text, /Gilded Rover only|Sword or Hatchet|8 damage/i)
  assert.ok(page.includes('Copy command help turtle'))
  for (const term of ['help turtle', 'turtle.attackUp', 'turtle.attackDown', 'Rover attack damage', 'No tool to attack with', 'Nothing to attack here'])
    assert.equal(search(term)[0].href, '#guide/glyph-tools', term)
  const strike = glyphPrograms['glyph-tools'][2]
  assert.match(strike.code, /turtle\.attack\("right"\).*print\(reason\)/s)
  assert.equal(strike.code.match(/turtle\.attack/g).length, 1)
})

test('the shell distinguishes all three clear modes and keeps Dock labels separate', () => {
  const plain = name => article(byGuide.get(name)).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  const shell = plain('glyph-shell')
  assert.match(shell, /clear palette.*16 colours.*without erasing.*moving the cursor.*clear screen.*top left.*clear all.*both/s)
  const rom = plain('glyph-rom')
  assert.match(rom, /label set "North Mill".*left \(drive, inventory\).*Quote names with spaces.*empty Dock leaves.*labels alone/s)
  assert.match(rom, /id left.*title takes priority.*disk\.getID\("left"\).*No disk in drive left.*Non-disk data source/s)
  for (const key of ['clear screen', 'clear palette', 'clear all', 'reset colours'])
    assert.equal(search(key)[0].href, '#guide/glyph-shell', key)
  for (const key of ['id left', 'Non-disk data source'])
    assert.equal(search(key)[0].href, '#guide/glyph-rom', key)
})

test('directional swings move the selected Rover arm only on a successful hit', () => {
  const text = article(byGuide.get('glyph-tools')).replace(/<[^>]+>/g, '').replaceAll('&quot;', '"')
  assert.match(text, /iron Hatchet on the left.*iron Hoe on the right.*turtle\.attackUp\(\).*Hatchet.*above/s)
  assert.match(text, /turtle\.attackDown\("right"\).*Hoe below.*turtle\.attack\("right"\).*straight ahead.*Only the NPC in the chosen direction lost health/s)
  assert.match(text, /server recorded the selected arm swinging and returning to rest.*still needs a check in the game client/s)
  assert.match(text, /claim stopped turtle\.attackDown\("right"\) without damage or an arm swing/)
  assert.match(byGuide.get('glyph-equipment').body, /miss or a blocked attack costs no durability/)
  for (const query of ['attack above', 'attack below', 'Rover arm swing'])
    assert.equal(search(query)[0].href, '#guide/glyph-tools', query)
})

test('GPS, repeat and import show the next action for each live prompt', () => {
  const loc = article(byGuide.get('glyph-gps'))
  assert.match(article(byGuide.get('glyph-textutils')), /up to eight columns.*without waiting for a key/s)
  assert.match(article(byGuide.get('glyph-input')), /short list goes straight.*Overwrite.*bottom of the screen.*Press a key to continue/s)
  assert.match(loc, /metres from.*Position is.*Could not determine position.*Ambiguous position.*both.*fourth Radio.*restart.*gps locate/s)
  assert.doesNotMatch(loc, /Beacon lines/)
  const relay = article(byGuide.get('glyph-repeat'))
  assert.match(relay, /No modems found.*0 messages repeated.*several ports.*same message ID within 30 seconds.*receiver for delivery/s)
  assert.match(article(byGuide.get('glyph-input')).replace(/<[^>]+>/g, ''), /import.*Transfer.*while waiting.*Keys.*press Q.*Overwrite\?.*answer no/s)
  for (const [guide, words] of [
    ['gps', ['Ambiguous position', 'Could not determine position', 'No wireless modem attached']],
    ['repeat', ['messages repeated', 'No modems found']],
    ['input', ['cancel import', 'import Q', 'No files to transfer']]
  ]) for (const word of words) assert.equal(search(word)[0].href, '#guide/glyph-' + guide, word)
})

test('the long cable lesson gives the lengths before and after a cut', () => {
  const page = byGuide.get('glyph-ports').body
  assert.match(page, /128 blocks apart.*127 Data Cables.*parallel row of three.*once.*130 steps.*132 steps.*lose contact.*same remote name.*five loaded chunks/)
  assert.match(page, /lose contact.*remote name disappears.*saved.*getLabel.*~nil~.*same remote name.*saved method read the label again/)
  assert.match(page, /both routes broke.*find the Dock again.*reopen the file/)
  for (const q of ['cable detour', 'bridge a break']) assert.equal(search(q)[0].href, '#guide/glyph-ports')
})

test('Ports shows how to move a stack inside one chest and put it back', () => {
  const page = byGuide.get('glyph-ports').body
  assert.match(page, /slot 1 with Dirt.*Charcoal in slot 2.*chest\.pushItems\("left", 1, 7\).*moves to slot 3/)
  assert.match(page, /skip the source.*number order.*split across.*chest\.pullItems\("left", 3, 7, 1\).*moves \*0\*.*no room.*input slots 2 through 7/)
  assert.match(page, /print\(chest\.pushItems\("left", 1, 7\)\).*Expect \*7\*.*print\(chest\.pullItems\("left", 3, 7, 1\)\).*Expect \*7\* again/s)
  assert.equal(search('move within a chest')[0].href, '#guide/glyph-ports')
})

test('empty item results and label calls have explicit return counts', () => {
  const page = byGuide.get('glyph-ports').body
  assert.match(page, /chest\.list\(\)\[3\].*missing.*returns one ~nil~.*table\.pack\(chest\.getItemDetail\(3\)\)\.n.*raises an error/)
  assert.match(page, /turtle\.getItemDetail.*getEquippedLeft.*getEquippedRight.*one ~nil~.*getLabel\(\).*one ~nil~.*os\.getComputerLabel\(\).*no values/)
  assert.equal(search('empty inventory slot')[0].href, '#guide/glyph-ports')
})

test('saved methods follow a name across a disconnect or a change of device', () => {
  const page = byGuide.get('glyph-ports').body
  assert.match(page, /saved method follows the side or network name.*one ~nil~.*before you read the detach event.*different device.*No such method.*types stored on a wrapper describe the original device/)
  for (const word of ['saved method', 'No such method']) assert.equal(search(word)[0].href, '#guide/glyph-ports')
})

test('the editor explains when Run accepts a program', () => {
  assert.match(byGuide.get('glyph-console').body, /Wait for \*Ready\* beside the computer number.*choose \*Run\*/)
})

test('wired devices report both types and scans group remote names under each hub', () => {
  const ports = byGuide.get('glyph-ports').body
  assert.match(ports, /Link Port or Link Plate.*modem.*peripheral_hub.*Radio or Rift Radio.*only .*modem/)
  assert.match(ports, /print\(peripheral\.hasType\("front", "peripheral_hub"\)\)/)
  assert.match(ports, /bottom, top, back, front, right and left.*skips empty sides.*remote names just after that hub/i)
  assert.match(ports, /peripheral\.getMethods.*peripheral\.call.*return one ~nil~.*peripheral\.isPresent.*~false~.*peripheral\.find.*no values/)
  assert.deepEqual(search('peripheral_hub').slice(0, 2).map(item => item.href), ['#guide/glyph-devices', '#guide/glyph-ports'])
  for (const query of ['wired modem', 'scan order', 'missing peripheral'])
    assert.equal(search(query)[0].href, '#guide/glyph-ports', query)
})

test('a blank label is distinct from a cleared one on a Disk and a computer', () => {
  const page = byGuide.get('glyph-rom').body
  assert.match(page, /os\.setComputerLabel\(""\).*empty string.*os\.setComputerLabel\(\).*nil/)
  assert.match(page, /disk\.setLabel\("left", ""\).*disk\.setLabel\("left", nil\).*raises an error and keeps the old name/)
  assert.match(page, /Terminal, a Disk and a docked Pocket.*blank names.*server restart.*Archive Disk.*fixed name/)
  assert.match(byGuide.get('glyph-docked').body, /disk\.setLabel\("top", ""\).*disk\.setLabel\("top", nil\).*server restart/)
  for (const q of ['blank computer label', 'empty string label']) assert.equal(search(q)[0].href, '#guide/glyph-rom')
})

test('the red Dock lamp explains audio and label results for unreadable items', () => {
  const page = byGuide.get('glyph-disks').body
  assert.match(page, /red lamp.*Unreadable item.*isPresent\(side\).*true.*hasData\(side\).*false/)
  assert.match(page, /peripheral\.hasType\("left", "drive"\).*no Dock.*disk\.getLabel\("left"\).*one ~nil~/)
  assert.match(page, /table\.pack\(disk\.getLabel\("left"\)\)\.n.*red lamp gives \*0\*.*readable Disk gives \*1\*.*~nil~.*empty string/)
  assert.match(byGuide.get('glyph-dj').body, /unreadable item also gives ~false~.*disk\.isPresent.*disk\.hasData.*check the tray/)
  for (const q of ['red Dock lamp', 'unreadable Disk label']) assert.equal(search(q)[0].href, '#guide/glyph-disks')
})

test('a computer and an Archive Disk do not have a writable Disk number', () => {
  const drives = byGuide.get('glyph-disks').body
  assert.match(drives, /writable Disk.*number.*disk\.getID\(side\).*docked computer.*Archive Disk.*no values.*variable.*~nil~/)
  assert.match(byGuide.get('glyph-archive').body, /The Archivist.*no Disk number.*disk\.getID\(side\).*no values/)
  assert.match(byGuide.get('glyph-docked').body, /disk\.hasData\("top"\).*true.*local id = disk\.getID\("top"\).*~nil~.*own serial/)
})

test('Dock title results help players distinguish empty slots from a disconnected Dock', () => {
  const dj = byGuide.get('glyph-dj').body
  assert.match(dj, /Disk label.*blank or cleared.*filename without the extension.*pulse\.dfpwm.*\*pulse\*/)
  assert.match(dj, /empty Dock returns ~false~.*disk\.getAudioTitle.*Disk without audio returns ~nil~.*missing Dock also returns ~nil~/)
  assert.match(dj, /peripheral\.hasType\("left", "drive"\).*disk\.isPresent\("left"\)/)
  for (const query of ['empty dock title', 'no audio title'])
    assert.equal(search(query)[0].href, '#guide/glyph-dj', query)
})

test('the two-batch Rover program checks every cargo slot without spending another batch', () => {
  const page = article(byGuide.get('glyph-tools'))
  assert.match(page, /Cargo.*4 Copper Bars.*2 Cyan Crystals.*Terminal.*four cores/s)
  assert.match(page, /free slot.*compatible stack.*selected slot first.*Lua examples/s)
  const [check, craft] = glyphPrograms['glyph-tools']
  assert.match(check.code, /turtle\.craft\(0, "Glyph_Logic_Core"\)/)
  assert.match(page, /getLastCraftCount\(\).*Glyph addition.*primary output items.*last.*turtle.craft.*dry run or failed craft.*0/s)
  assert.match(page, /local Hytale test.*craft 0.*reported zero.*craft all.*made four Logic Cores.*getLastCraftCount\(\).*returned.*4/s)
  assert.match(check.code, /turtle\.craft\(0,.*print\(turtle\.getLastCraftCount\(\)\)/s)
  assert.match(craft.code, /assert\(turtle.getLastCraftCount,.*turtle.craft\(2,.*local made = turtle.getLastCraftCount\(\).*made == count/s)
  assert.match(article(byGuide.get('glyph-lua')), /turtle.getLastCraftCount\(\).*Glyph addition/s)
  for (const term of ['turtle.getLastCraftCount', 'getLastCraftCount', 'items crafted'])
    assert.equal(search(term)[0].href, '#guide/glyph-tools')
  assert.doesNotMatch(check.code, /turtle\.craft\(2/)
  assert.match(craft.code, /turtle\.craft\(2, "Glyph_Logic_Core"\).*for i = 1, 16.*getItemDetail\(i\).*count == 4/s)
  assert.equal(craft.code.match(/turtle\.craft/g).length, 1)
})
