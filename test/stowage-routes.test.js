import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, search } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { workshopTables } from '../src/stowage.js'
import { checklistResults } from '../src/stowage-checklist.js'

const field = readFileSync('Stowage.md', 'utf8')
const notes = readFileSync('Stowage-API.md', 'utf8')
const page = id => article(byGuide.get('stowage-' + id))
const players = id => [field, page(id)]
const authors = [notes, page('api')]

function sharedTable(id) {
  const { headers, rows, caption } = workshopTables['stowage-' + id]
  const section = field.split('**' + caption + '**')[1].split('\n\n**')[0]
  for (const cells of [headers, ...rows]) assert.ok(section.includes('| ' + cells.join(' | ') + ' |'))
  return rows
}

test('a placed pack reports live amounts and invalidates stale cargo and unit handles separately', () => {
  for (const text of players('pack-tools')) {
    assert.match(text, /cyan.*left.*amber.*right.*ten marks.*trace.*only when full/s)
    assert.match(text, /cargo edit closes the menu.*face or flow.*even if you switch back/s)
  }
  for (const text of players('pump-test'))
    assert.match(text, /1 mB and 1 E.*8,000 mB.*1,025 E.*1,750 mB and 513 E.*6,250 mB and 512 E.*three Copper Ore/s)
  for (const text of authors)
    assert.match(text, /updateLevels.*cargoRevision.*PackGauges.*mounting UUID.*tap.*cable.*512 E.*both badges/s)
  assert.match(checklistResults('pocket badges'), /B06 .*6,250 mB.*512 E/s)
})

test('only a supported metered lens can charge and the cell pays the exact remaining balance', () => {
  const credit = 12037
  const left = (512 + 100 * (271 - 89) - credit).toLocaleString('en-GB')
  const brine = (1000 + 100 * (73 - 42)).toLocaleString('en-GB')
  for (const text of players('interop')) {
    assert.match(text, /lens with a meter.*initial 512 E.*claim stopped.*kept its serial.*137 E per pulse.*100 rounds.*restart/s)
    assert.ok(text.includes(`reached ${credit.toLocaleString('en-GB')} E`))
    assert.ok(text.includes(`${brine} mB of brine and ${left} E`))
  }
  for (const text of authors)
    assert.match(text, /Rechargeable\.register.*Trial_Lens.*TrialCharge.*new total.*either lookup.*short credit.*900 E.*PartnerChargeTests/s)
  assert.match(checklistResults('metered lens'), /B06 .*12,037 E.*I03 .*4,100 mB.*6,675 E/s)
})

test('the Signals development build checks the first pump reading and relay command exclusions', () => {
  for (const text of players('flow')) assert.match(text, /signal driver.*first reading.*lever kept the motor stopped/s)
  for (const text of players('partners'))
    assert.match(text, /Command Relay.*\/glyph protect.*\/glyph unprotect.*\/glyph track.*permission checks/s)
  for (const text of authors)
    assert.match(text, /SignalSettings\.blockedCommands\(\).*glyph protect.*glyph unprotect.*glyph track.*signalsRails/s)
})

test('the co-op exercise conserves all eleven torches and separates the server fixture', () => {
  const rows = sharedTable('coop')
  assert.deepEqual(rows.map(([, a, b, chest]) => [+a, +b, +chest]), [[0, 5, 6], [5, 6, 0], [5, 2, 4]])
  for (const text of players('coop')) {
    assert.match(text, /five extra torches.*Source.*Hotbar first.*Remember search.*Remember open tab.*Use here.*Crude Torch/s)
    assert.match(text, /A rejoins.*restart the server.*right-clicks for one.*11 torches and three ore.*dyed Iron Pack.*rotating.*resolution/s)
  }
  for (const text of players('settings'))
    assert.match(text, /delayed click.*five replacement torches.*hotbar.*second kept six.*fresh chest.*override/is)
  for (const text of authors)
    assert.match(text, /StowageSessions.*withheld acknowledgement.*supplied stock through a port.*replacing the chest/is)
})

test('hand transfers, side selectors, fitting neighbours and the column pause are separate controls', () => {
  assert.deepEqual(sharedTable('flow').map(row => row[0]), ['Select', 'Side + Only cell', 'Front + Side'])
  for (const text of players('liquids')) {
    assert.match(text, /tankard moves 250 mB.*bucket.*1,000 mB.*personalised.*1,547 mB.*7,731 mB.*269 mB.*1,278 mB/s)
    assert.match(text, /starting at West.*All cells.*Only cell 1.*Only cell 2.*hand transfer.*unsided machine.*North/s)
    assert.match(text, /Pause ports.*whole bank.*controller routes.*Hand transfers.*Resume ports.*saved valves/s)
  }
  for (const text of players('columns'))
    assert.match(text, /inlet.*all three tape rolls.*top section.*Pause ports.*Resume ports.*48,432 mB.*restart/is)
  for (const text of players('drawers'))
    assert.match(text, /Front.*neighbour.*Only cell.*6,899 mB.*3,301 mB.*8,000 mB.*2,200 mB.*Max fitting/s)
  for (const text of authors)
    assert.match(text, /FaceCells.*three bits.*null face.*PausedPorts.*every member.*changed face.*unsided views.*East port.*47 mB.*FlowBoundary.*64,000 mB.*94,133 mB/s)
})

test('a normal pull face shares its allowance and readers honour the contact face', () => {
  for (const text of players('flow')) {
    assert.match(text, /first.*500 mB per stroke.*partly filled.*unused cell.*Only cell 2.*lava.*All cells/s)
    assert.match(text, /1,502,094 mB.*1,502,180 mB.*9,213 mB.*1,213 mB.*512 E.*Signal Lever.*4,219 E.*123 E.*14,017 mB/s)
  }
  for (const text of players('partners')) {
    assert.match(text, /Machine Reader.*North controller.*16,000 of 32,000 mB.*signal of 8/s)
    assert.match(text, /direct Comparator reads 15 then 0.*Lamp.*8.*controller reads 8/s)
  }
  for (const text of authors)
    assert.match(text, /500 mB.*first source.*occupied cells.*both contacts.*gravity transfer.*SignalReadings\.Kind\.FLUID.*unsided reading/s)
})

test('a changed selection, a forced unload and racing confirmations need fresh views', () => {
  for (const text of players('network')) {
    assert.match(text, /16 touching barrels.*sixteenth stays private.*third drawer.*middle drawer.*confirm all three/s)
    assert.match(text, /Insert 25.*24 go to the far lock.*middle two.*two drawers.*64 pending.*15 Copper Ore.*barrel 16/s)
  }
  for (const text of authors) {
    assert.match(text, /NetworkPage.*ordered targets.*empty space.*stowageRoutes.*separate inventory slots.*15 ore/s)
    assert.match(text, /StockView.*unavailable\(\).*chunk unloaded.*stockStamp\(\).*old input and output handles/s)
  }
  assert.match(checklistResults('64 pending'), /N06 .*15 reachable ore/s)
})

test('the route guide scopes inputs and retires invalid paths across overlapping controllers', () => {
  const source = 'https://github.com/404Developer/infinite-mods/blob/17378d99fee5a708940518b7f24b81d18bd326aa/tools/selftest/src/main/java/com/hytaleinfinite/selftest/RouteBoundaries.java'
  assert.ok(notes.includes('[RouteBoundaries](' + source + ')'))
  assert.ok(page('api').includes('href="' + source + '">RouteBoundaries</a>'))
  for (const text of authors) {
    const routes = text.split('Repeat the route test')[1].split('Route liquids')[0]
    assert.match(routes, /stowageRoutes.*only the API and Stowage.*seven-mod \.4.*Lattice has separate trials/s)
    assert.match(routes, /two headless Adventure sessions.*240 barrels.*UUID.*224 shared.*256 unique.*same tray/s)
    assert.match(routes, /64 drawers.*cancelled the whole edit.*linked all 64.*linked none/s)
    assert.match(routes, /stockInputs\(sample\).*exact variant.*Origin=Ridge.*refused plain ore.*one of 25.*remaining 24.*free front.*stockInputs\(sample\).*second lock now ranks first/s)
    assert.match(routes, /92-store bridge.*machines.*preview valid.*Wall Link cancelled.*middle section.*both ends loaded.*gap unloaded.*old ports and previews stayed invalid/s)
  }
})

test('detached previews, tagged reservations and the player pack retry have separate outcomes', () => {
  for (const text of authors) {
    const routes = text.split('Repeat the route test')[1].split('Route liquids')[0]
    assert.match(routes, /64 pending Restock.*separate inventory slots.*15 ore.*12 competing Restock.*four of five tagged ore.*nested callback moved nothing.*returned all four once/s)
    assert.match(routes, /Iron Pack.*5 in.*4 out.*Things changed.*moved nothing.*fresh preview.*five bars.*four plain ore.*after restart.*two bars, four plain ore.*three tagged ore/s)
  }
  for (const term of ['RouteBoundaries', 'scoped input', '224 shared barrels', '64 contested marks', '92-store bridge', '12 competing requests', '5 in/4 out'])
    assert.equal(search(term)[0].href, '#guide/stowage-api', term)
  for (const [id, term] of [['N01', '224 shared'], ['N02', '64 drawers'], ['N03', '92-store bridge'], ['N04', 'scoped input'], ['N06', '5 in, 4 out']])
    assert.ok(checklistResults(term, 'Controllers and links', 'Playable in part').includes(id + ' · '), term)
})

test('two Nature packs share one harvest separately from the three-seed crop tests', () => {
  for (const text of players('harvest'))
    assert.match(text, /17 Nature seeds.*Seed Wheel.*five suitable beds.*12 unused.*six seeds.*full harvest inventory.*bonus frequency/s)
  assert.match(checklistResults('Seed Wheel', 'Partner trials'), /I07 .*117 base.*five beds.*17 Nature seeds/s)
})

test('independent Lattice fixtures retain their own stock, currency and revision', () => {
  for (const text of [...players('compatibility'), ...authors]) {
    const current = text.split('Earlier workshop and Lattice evidence')[0]
    assert.match(current, /804b7f212.*ac85405ec.*4b724e0d8.*b61ab14de.*eight player JARs.*test fixtures/s)
    assert.match(current, /32 distinct Harness serials.*17 matching.*544.*13 South.*17 North.*67 pearls.*payment of 64/s)
    assert.match(current, /350 mB.*725 mB.*claim.*8,000 mB.*175 mB/s)
  }
  for (const text of authors)
    assert.match(text, /FluidContainers\.register.*Trial:Brine.*1,250 mB.*stowageLatticeInterop.*jars\.sha256.*Freeze\.log.*Resume\.log/s)
  for (const id of ['A01', 'A02', 'A03', 'A05', 'A06'])
    assert.ok(checklistResults('b61ab14de', 'Lattice').includes(id + ' · '))
  assert.match(checklistResults('b61ab14de', 'Drawers and cabinets'), /F04 .*67 pearls/s)
})
