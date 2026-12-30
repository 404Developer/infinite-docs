import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, byItem, items, recipes } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { esc } from '../src/ui.js'
import { baselineManifest } from '../src/stowage-coverage.js'
import { stowageItems, stowageSignalExample, workshopTables } from '../src/stowage.js'

const field = readFileSync('Stowage.md', 'utf8')
const authors = readFileSync('Stowage-API.md', 'utf8')
const page = id => article(byGuide.get('stowage-' + id))

test('the Trial fixture stays outside both catalogues and partner illustrations use original files', () => {
  for (const { id } of [...items, ...stowageItems]) assert.doesNotMatch(id, /^Trial_/)
  for (const { input, output } of recipes)
    for (const [id] of [...input, ...output]) assert.doesNotMatch(id, /^Trial_/)
  assert.equal(stowageItems.length, 216)
  for (const key of ['partners', 'harvest', 'recovery', 'interop']) {
    const html = page(key)
    const group = html.match(/<figure class="stowageSetup">([\s\S]*?)<\/figure>/)[1]
    const illustrations = [...group.matchAll(/src="\.\/(.+?\.png)"/g)]
    assert.equal(illustrations.length, 3)
    for (const [, path] of illustrations) {
      assert.ok(field.includes('data/' + path))
      assert.equal(readFileSync('data/' + path).readUInt32BE(0), 0x89504e47)
    }
    for (const [, id] of html.matchAll(/href="#item\/(\w+)"/g)) assert.ok(byItem.has(id), id)
    for (const row of workshopTables['stowage-' + key].rows)
      assert.ok(field.includes('| ' + row.join(' | ') + ' |'), row.join(' / '))
  }
})

test('one paid order, three delivery paths and a dedicated bundled signal stay distinct', () => {
  for (const text of [field, page('partners')]) {
    assert.match(text, /40 slots.*Duct Fan.*Duct Section.*Duct Cover.*Item Filter.*Filtered Funnel.*Chute/s)
    assert.match(text, /metadata.*exactly four.*seven in the drawer and five in the vault.*twelve moves nothing.*one parcel.*four in the drawer/s)
    assert.match(text, /Kinetic refused.*seven bars.*Probe.*825 mB.*775 mB.*1,600 of 32,000 mB.*5%.*1 out of 15/s)
    assert.match(text, /Down.*930 E.*West.*east face stays closed.*Utility Pack.*930 E.*Lift pack.*second 930 E/s)
    assert.match(text, /other five Reader faces.*16 channels.*White means occupied.*black stays on/s)
  }
  assert.deepEqual(workshopTables['stowage-partners'].rows, [['Empty', '0', '0'], ['Half full', '8', '8'], ['Full', '15', '15']])
  const [{ code }] = stowageSignalExample
  assert.ok(field.replaceAll('\r', '').includes('```lua\n' + code + '\n```'))
  assert.ok(page('partners').includes(esc(code)))
  assert.match(code, /wrap\("front"\).*getItemDetail\(1\) and 32769 or 32768.*rs.setBundledOutput\("right", set\)/s)
  assert.equal(page('partners').match(/data-copy-lua/g).length, 1)
})

test('a bonus seed reduces the withdrawal and base crops remain separate from Lattice', () => {
  for (const row of workshopTables['stowage-harvest'].rows) {
    const [bonus, paid, left] = row.map(Number)
    assert.equal(bonus + paid, 3)
    assert.equal(paid + left, 5)
  }
  for (const text of [field, page('harvest')]) {
    assert.match(text, /Deposit.*Restock.*Both.*bonus seed.*two from the chest.*accelerated growth.*117 base crops.*three seeds/s)
    assert.match(text, /Produce.*three Nature Essence.*one Wood Essence.*eight .*Paper.*one Nature Essence.*one Charcoal Essence.*three .*Ink/is)
    assert.match(text, /28b66017c.*Silicon.*Prism.*Sky Stone.*Ember Prism.*Rift Dust.*Phase Crystal.*Matter Ball.*124 crops.*117.*harvest once.*seed count stayed unchanged/s)
  }
})

test('the offline recovery manifest lists the six original 0.0.10 JARs in both guides', () => {
  const rows = baselineManifest.split('\n')
  assert.ok(authors.includes(baselineManifest))
  assert.equal(rows.length, 6)
  const names = ['API', 'Kinetic', 'Circuitry', 'Signals', 'Rootstock', 'Glyph']
  for (const [i, line] of rows.entries()) {
    const [digest, jar] = line.split('  ')
    assert.match(digest, /^[0-9a-f]{64}$/)
    assert.equal(jar, 'Infinite-' + names[i] + '-0.9.0.jar')
    for (const html of [page('interop'), page('api')])
      assert.ok(html.includes('<dt>' + jar + '</dt><dd><code>' + digest + '</code></dd>'))
  }
})

test('a refused case and an unresolved save have different recovery paths', () => {
  for (const text of [field, page('recovery')]) {
    assert.match(text, /Secondary.*27-slot window.*five Copper Bars.*Iron Pack.*physical client.*remove the pack by hand.*recursive case/s)
    assert.match(text, /Nesting.*repeated children.*grandchildren.*foreign cases.*four marked bars.*511 mB.*Echo Drawers.*revision unchanged/s)
    assert.match(text, /Stop the server.*whole save.*player data.*matching JARs.*fresh copy.*same provider and definition.*pre-upgrade backup.*older JARs remains untested/s)
    assert.match(text, /957039c62.*16 boots.*six original Infinite 0\.9\.0 JARs.*Kinetic.*Circuitry.*Signals.*Rootstock.*Glyph.*Trial plug-in.*separate copies.*18-boot.*918c8b774.*stamped Basic Card.*crop recipes/s)
  }
})

test('independent machine checks cover three services, exact variants, recipes and equipment', () => {
  for (const text of [field, page('interop')]) {
    assert.match(text, /Infinite API alone.*test fixtures.*native chest.*furnace.*south side.*one Copper Bar.*old face/s)
    assert.match(text, /1,250 mB.*1,200 E.*1,000 mB.*830 E.*250 mB.*370 E.*725 mB.*Trial:Brine.*North and South.*attachment 47.*544/s)
    assert.match(text, /Trial:Input.*same ID for output.*13 base units.*ratio to five.*ten.*two whole bundles.*two loose pearls/s)
    assert.match(text, /trusted viewer.*automated caller.*Trial_Bag.*chest slot.*172 Stowage Workbench.*Native chests kept damaged pickaxes/s)
  }
  for (const text of [authors, page('api')]) {
    assert.match(text, /ItemLookup\.registerComponent.*FluidLookup\.registerComponent.*EnergyLookup\.registerProvider.*localFluidFaces.*FluidLookup\.identity.*EnergyLookup\.payment/s)
    assert.match(text, /MachinePermissions\.register.*four horizontal neighbours.*dynamic.*MachineRecipes\.automatic.*PortableStorage.*Containers\.holdsItems.*isValid/s)
    assert.match(text, /FittingProviders\.Definition.*FittingProviders\.register.*INPUT.*OUTPUT.*PICKUP.*MAGNET.*PACK.*CHEST.*BARREL.*TRUNK.*LIMITED.*ID, item, role, grade and hosts/s)
    assert.match(text, /Trial:Bundle.*2 to 64.*13 base units.*Compression slots.*FinishPresets\.register.*stowageInterop.*stowageMigration.*stowageBaseline.*SHA-256.*pack-0\.0\.10\.sha256/s)
    assert.match(text, /stowageMigration\.worlds\.txt.*worn pickaxe in slot 2.*slot 3 holds a Field Pack.*slot 6.*fresh clone.*original backup.*digests.*Lattice_Basic_Card.*original six JARs/s)
  }
})

test('headless build evidence separates the family, independent test provider and eight-mod network', () => {
  for (const text of [field, authors, page('api'), page('compatibility')]) {
    assert.match(text, /Partner builds.*957039c62.*strict Hytale 0\.8\.3.*Trial plug-in ran separately.*headless servers.*725 mB of brine/s)
    assert.match(text, /I07 · Base harvests.*117 base crops.*I09 · Cases and loops.*five Copper Bars.*I10 · Restore a provider.*16 boots.*SHA-256.*pre-upgrade.*18-boot.*918c8b774.*Basic Card/s)
    assert.match(text, /28b66017c.*9f5583bba.*918c8b774.*957039c62.*25e6786d8.*720 changes.*two Interfaces.*claim after preview.*eighth slot.*675 ore.*673.*Five remained/s)
    assert.match(text, /1,250 mB.*2,640 mB.*1,960 mB.*unpowered bus.*I07 · Optional crops.*seven Lattice crops.*one harvest on both boots/s)
  }
})
