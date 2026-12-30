import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, search } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { checklistResults } from '../src/stowage-checklist.js'
import { stowageItems } from '../src/stowage.js'

const plain = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/<[^>]*>|[\x60*]/g, '')
const read = path => plain(readFileSync(path, 'utf8'))
const page = id => plain(article(byGuide.get('stowage-' + id)))
const field = read('Stowage.md')
const players = [field, page('playtest')]
const authors = [read('Stowage-API.md'), page('api')]

test('the .4 player files each pair with a distinct server archive of the same build', () => {
  for (const [suffix, count] of [['', 'seven'], ['-Lattice', 'eight']]) {
    const base = 'Infinite-Stowage' + suffix + '-playtest'
    for (const text of [...players, ...authors]) {
      const row = text.split(base + '.infpack')[1].split('\n')[0]
      assert.ok(row.includes(base + '.zip'), base)
      assert.ok(text.toLowerCase().includes(count + ' bundled jars'))
      assert.match(text, /SHA256SUMS\.txt/)
      assert.match(text, /offline update from \.3 to \.4.*six JARs.*Rootstock.*Lattice.*kept saves and custom settings.*wrong pack ID.*no further changes/s)
      assert.match(text, /STOWAGE-TEST\.md/)
    }
    assert.ok(read('README.md').includes(base + '.zip'))
    assert.equal(search(base + '.zip')[0].href, '#guide/stowage-playtest')
  }
  for (const text of players) {
    assert.match(text, /new server directory.*matching Hytale 0\.8\.3.*fresh world.*Mods\/.*SHA256SUMS\.txt.*test server stopped.*mods\/.*validation on.*saving and simulation/s)
    assert.match(text, /all eight JARs together.*matching API/s)
  }
  for (const text of authors)
    assert.match(text, /0\.0\.10-stowage\.4.*stowagePlaytest.*server ZIP.*Mods\/.*SHA256SUMS\.txt.*pack\.json.*Trial:Interop and SelfTest.*excluded/s)
  for (const text of [readFileSync('Stowage-API.md', 'utf8'), article(byGuide.get('stowage-api'))]) {
    for (const revision of ['9400c9f98d6139c12179e93551735d422aa71248', 'a6238bbee928defee080c474f0e5f7653cc2d73a'])
      assert.ok(text.includes('/blob/' + revision + '/build.gradle.kts'), revision)
  }
})

test('the .4 last-bar check separates the two-player instructions from scripted results', () => {
  const source = 'https://github.com/404Developer/infinite-mods/blob/4a8183b325e4c7fae1d145c76096d71c43dd4b5d/docs/stowage/network-trials.md'
  for (const [file, id] of [['Stowage.md', 'compatibility'], ['Stowage-API.md', 'api']]) {
    const markdown = readFileSync(file, 'utf8')
    const html = article(byGuide.get('stowage-' + id))
    for (const anchor of ['two-players-and-the-last-copper-bar', 'preview-4']) {
      const url = source + '#' + anchor
      assert.ok(markdown.includes('](' + url + ')'), file)
      assert.ok(html.includes('href="' + url + '"'), id)
    }
    for (const text of [plain(markdown), plain(html)]) {
      assert.match(text, /Two players and the last copper bar.*Return Tag.*1 out.*Blank Fitting.*Confirm transfer.*Things changed.*0 out.*pack should stay empty.*one fitting and no copper/s)
      assert.match(text, /Scripted \.4 results.*18 scripted races.*exactly one winner.*test-only provider Trial:Interop.*Live multiplayer and other providers still need testing/s)
    }
  }
  assert.equal(search('last copper bar')[0].href, '#guide/stowage-compatibility')
})

test('the menu and held Rover walkthrough asks for a .4 client check and scopes earlier Windows evidence', () => {
  for (const text of players) {
    assert.match(text, /0\.0\.10-stowage\.4 menu and Rover changes still need a client test.*native dropdown.*Circuitry machine.*Motor Speed.*Glyph screen.*Lattice.*terminal navigation icons/s)
    assert.match(text, /Glyph Rover.*attachments.*trim.*held item.*placed block.*colours, equipment and alignment/s)
    assert.match(text, /Texture atlas rejected image.*Texture width\/height must be a multiple of 32.*zero matches.*asset paths.*screenshot.*account details, server addresses and credentials/s)
    assert.match(text, /earlier builds only.*0\.0\.10-stowage\.2.*64 empty Field Chests.*0\.0\.10-stowage\.3.*login hashes/s)
  }
  for (const text of [...authors, field, page('compatibility')]) {
    assert.match(text, /9400c9f98.*a6238bbee.*strict validation on Hytale 0\.8\.3.*isolated inventory checks.*scripted hub.*server ZIP/s)
    assert.match(text, /5456a4908.*ab5d68861.*before the final I09 update.*17,573,051.*17,696,443.*25,165,824/s)
    assert.match(text, /preview \.3 logged 1,616 rejected images.*115 native controls.*31 Lattice.*153 held Rover textures.*client log/s)
  }
  for (const text of authors) {
    assert.match(text, /PackMenuTextures.*@2x\.png.*even dimensions.*no matching normal file.*2 × 2.*colour and alpha.*1,504.*33 retained/s)
    assert.match(text, /right and bottom edges.*32-pixel tiles.*153 held rig textures.*128 × 96.*same coordinates.*generated appearances/s)
    assert.match(text, /python -m unittest test_menu_textures test_glyph_screens\.RoverTest\.test_packaged_held_rovers.*tools\/art/s)
  }
  assert.match(checklistResults('Texture atlas rejected image'), /C01 .*Lattice/s)
  assert.match(checklistResults('painted trim'), /I08 .*held and placed Rover/s)
})

test('I09 separates owner inventories, ordinary slots and native item pockets', () => {
  for (const text of authors) {
    assert.match(text, /9400c9f98.*Containers\.hasAttachedInventory\(stack\).*positive native capacity.*Container document.*Capacity.*Items.*active bridge declaration/s)
    assert.match(text, /Containers\.holdsItems for incoming carriers.*second inventory.*Return Tag/s)
    assert.match(text, /Containers\.isPortableSlot\(container, slot\).*CombinedItemContainer.*ItemStackItemContainer.*both destinations of a swap.*neighbouring ordinary section/s)
    assert.match(text, /ContainerPort skips pocket sections.*simulation and payment.*canInsertAll.*multi-stack quote.*single offer.*recheck the source/is)
    assert.match(text, /a6238bbee.*Containers\.Intake\.roomFor.*single-item machine socket.*one from a stack.*zero when occupied/s)
    assert.match(text, /PortablePartnerTests.*preview and payment.*pre-existing nested pack.*wear and contents.*Trial:Interop.*real provider separately/s)
  }
  for (const text of [field, page('interop')])
    assert.match(text, /docked Trial Harness.*empty attached pocket.*ordinary slot.*both directions.*wear, label and contents.*test-only Trial:Interop.*Neither preview distributes it/s)
  assert.ok(!stowageItems.some(({ id }) => id.startsWith('Trial_')))
})

test('a late registration retires the preview and preserves a readable paid stack for manual recovery', () => {
  for (const text of [field, page('recovery')]) {
    assert.match(text, /free ordinary slot.*pocket refuses.*even when empty.*pack or Return Tag.*Nesting fitting/s)
    assert.match(text, /back up the world.*original item definitions.*whole stack.*by hand.*cannot be split.*machine.*sampled.*deposited again/s)
    assert.match(text, /fresh Return Tag preview.*does not revive the old offer/s)
  }
  for (const text of authors) {
    assert.match(text, /Containers\.portableRevision\(\).*retained views.*invalidates.*Return Tag preview.*bridge closes again/s)
    assert.match(text, /Cargo\.recoverable.*packed Kinetic carts.*new shell.*child pack.*existing slot.*whole stack once.*unresolved definitions/s)
  }
  for (const text of [field, page('compatibility'), ...authors])
    assert.match(text, /I09 · Native pockets.*through restart.*before final texture packaging.*test-only Trial.*I09 · Copied saves.*removed and restored.*untouched copy/s)
  assert.match(checklistResults('late registration', 'Partner trials', 'Limited'), /I09 .*whole by hand.*other portable storage providers/s)
})

test('the new test handover is searchable by archive, log message, recovery and API terms', () => {
  for (const [id, terms] of [
    ['playtest', ['0.0.10-stowage.4', 'Stowage server ZIP', 'SHA256SUMS.txt', 'Texture atlas rejected image', 'Rover trim']],
    ['recovery', ['Mixed inventory', 'Recover older cargo']],
    ['interop', ['Trial dock', 'Native pocket']],
    ['api', ['Containers.isPortableSlot', 'Containers.hasAttachedInventory', 'PackMenuTextures', 'PortablePartnerTests']],
  ]) for (const term of terms) assert.equal(search(term)[0].href, '#guide/stowage-' + id, term)
})
