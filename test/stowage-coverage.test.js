import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { byGuide, search } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { checklistResults } from '../src/stowage-checklist.js'
import { coverageRows, gameplay, guideRevision, trials, workshopRevision } from '../src/stowage-coverage.js'
import { esc } from '../src/ui.js'

const checklist = '#guide/stowage-coverage'
const markdown = readFileSync('Stowage-Coverage.md', 'utf8')
const html = article(byGuide.get('stowage-coverage'))
const codes = Object.entries({ S: 7, C: 3, F: 8, B: 10, U: 11, N: 6, I: 10, A: 8 })
  .flatMap(([prefix, count]) => Array.from({ length: count }, (_, i) => prefix + String(i + 1).padStart(2, '0')))

test('both Stowage checklists cover every plan code once, in plan order, at the reviewed revisions', () => {
  // CI can check the generated file without a second checkout or a network connection.
  execFileSync(process.execPath, ['tools/stowage-coverage.js', '--check'])
  assert.deepEqual(coverageRows.map(row => row.id), codes)
  assert.deepEqual([...markdown.matchAll(/^\| ([A-Z]\d\d) · /gm)].map(match => match[1]), codes)
  assert.deepEqual([...html.matchAll(/<dt>([A-Z]\d\d) · /g)].map(match => match[1]), codes)
  for (const page of [markdown, html]) {
    assert.ok(page.includes('playable examples from 45 of 45 gameplay groups. The 18 integration trials report headless results on matching Hytale 0.8.3 builds.'))
    for (const revision of [workshopRevision, guideRevision]) assert.ok(page.includes(revision))
    assert.match(page, /0\.8\.3 with 0\.7\.7 assets/)
    assert.match(page, /Standard checkMods.*solo workshop.*seven playtest JARs passed with matching 0\.8\.3 assets/)
    assert.match(page, /5c390b148.*standalone storage wall test at 9b45ce5aa.*restart.*strict seven-mod run.*after reload.*Electric Drill.*512 E.*988 E.*simulated/is)
    assert.match(page, /33feae103.*timed transfers and shared balances.*playtest ZIP checksums.*Lattice 0\.1\.0 at 4b724e0d8.*9b45ce5aa.*3324b9b9c.*e25eb0903.*6ce1b3863.*strict Hytale 0\.8\.3.*restart.*28b66017c.*Physical clients.*open/s)
    assert.match(page, /28aecb123.*151 Workbench outputs.*field kit and stack limits.*b1528a205.*178 Stowage items.*192-item workshop/s)
    assert.match(page, /1417ffc78.*strict 0\.8\.3.*152 Workbench outputs.*Compression.*restart.*66cc27991.*192-item workshop.*25e6786d8.*205 Stowage items.*87aece213.*section reloads.*corrected four-way race/s)
    assert.match(page, /1ace148dc.*207-item.*operator-issued.*340a7821c.*215-item build.*strict checkMods.*172 Workbench outputs.*restart/s)
    assert.match(page, /8f92b2501.*solo and seven-mod workshops.*164 Workbench outputs.*packets for two simulated players.*Listening.*open/s)
    assert.match(page, /d5723129e.*strict checkMods.*seven-mod trials for Disposal and the Compactor.*matching 0\.8\.3.*restart/s)
    assert.doesNotMatch(page, /need a partner build|blocked until matching assets|A01–A08 need a Lattice build/i)
    assert.match(page, /04b238a72.*powered Rover.*216-item workshop.*396889fd1.*seven tested JARs/s)
    assert.match(page, /215-item build at b4869ee39.*cooking returns.*9f5583bba.*216-item workshop.*396889fd1.*eight tested JARs.*28b66017c.*Armoury routes.*seven optional crops.*918c8b774.*957039c62/s)
    assert.match(page, /Record a trial[\s\S]*restart[\s\S]*log or screenshot/)
    assert.doesNotMatch(page, /#(?:item|recipe|mod)\/(?:Stowage|Lattice)|--ignore-broken-mods/i)
  }
})

test('examples and next steps agree for each code in Markdown, the full article and filtered results', () => {
  for (const { id, name, next, now, status, guide, versions } of coverageRows) {
    assert.ok(markdown.includes(' | ' + status + (versions ? ' · ' + versions : '') + ' | ' + (now ?? '—') + ' | ' + next + ' |'), id)
    const result = checklistResults(id.toLowerCase())
    assert.match(result, /Showing 1 of 63 checks/)
    for (const page of [html, result]) {
      for (const value of [name, next, status, now, versions].filter(Boolean)) assert.ok(page.includes(esc(value)), id)
      if (guide) {
        assert.ok(byGuide.has(guide), id)
        assert.ok(page.includes('href="#guide/' + guide + '"'), id)
      }
    }
  }
})

test('all current gameplay groups link to worked examples and the checklist', () => {
  assert.equal(gameplay.filter(row => row.status === 'Playable in part').length, 45)
  assert.match(checklistResults('B04', 'Packs'), /stowage-protection.*expiry.*seven bars.*nine.*Slot guards/s)
  for (const row of gameplay) {
    const result = search(row.id)
    assert.ok(result.some(entry => entry.href === checklist), row.id)
    assert.equal(Boolean(row.now), row.status === 'Playable in part', row.id)
    assert.equal(Boolean(row.guide), Boolean(row.now), row.id)
    assert.ok(row.now && row.guide, row.id)
  }
  assert.equal(search('Stowage checklist')[0].href, checklist)
  assert.match(checklistResults('S05'), /stowage-columns.*19,555 mB.*three matching tapes.*solid support/s)
  assert.match(checklistResults('F02'), /stowage-columns.*One tape.*type lock.*8,589,934,588 mB/s)
  assert.match(checklistResults('F03', '', 'Playable in part'), /stowage-finishes.*eleven timbers.*128 patterns.*graphical client/s)
  assert.match(checklistResults('C03'), /stowage-network.*Six label switches.*ID and revision.*orphan isolated/s)
  assert.match(checklistResults('U07', 'Upgrades'), /stowage-processing.*Pin oak.*seven missing items.*Stonecutter.*heat.*restart.*add-on recipes/s)
  assert.match(checklistResults('U11', 'Upgrades'), /stowage-supply.*operator-issued.*Adventure.*seed stayed private.*economy review/s)
  assert.match(checklistResults('', 'Packs', 'Playable in part'), /Showing 10 of 63 checks/)
  assert.match(checklistResults('B07', 'Packs'), /stowage-trades.*Anvil.*Smithy.*Foxglove/s)
  assert.match(checklistResults('U03', 'Upgrades'), /stowage-services.*Apple pie.*Antidote.*immunity/s)
  assert.match(checklistResults('U08', 'Upgrades'), /stowage-reels.*sound packets.*after restart.*real clients/s)
  assert.match(checklistResults('B08', 'Packs'), /field-kit.*Bedroll.*visitor disconnected.*real clients/s)
  assert.match(checklistResults('B09', 'Packs'), /field-kit.*Creature carrier.*original Chicken.*Spider.*restart/s)
  assert.match(checklistResults('B10', 'Packs'), /field-kit.*four personal templates.*80%.*fifth pickup/s)
  assert.match(checklistResults('U09', 'Upgrades'), /stowage-stacks.*2,147,483,718.*90.*45.*25.*20/s)
  assert.match(checklistResults('B06', 'Packs', 'Playable in part'), /pack-tools.*Reservoir.*nine slots.*512 E.*988 E.*1,750 mB.*restart/s)
  assert.match(checklistResults('N02', 'Controllers and links', 'Playable in part'), /stowage-network.*Marked drawers.*Linking Tool/s)
  assert.match(checklistResults('N05', 'Controllers and links', 'Playable in part'), /stowage-shared.*Shared stores.*Link Key/s)
  assert.match(checklistResults('F05', 'Drawers and cabinets', 'Playable in part'), /Echo Drawer.*between worlds/s)
  assert.match(checklistResults('U04', 'Upgrades', 'Playable in part'), /stowage-intake.*Filtered disposal.*allow list.*other six through restart.*third-party items/s)
  assert.match(checklistResults('U05', 'Upgrades', 'Playable in part'), /stowage-intake.*Automatic compaction.*17 Fibre.*irreversible.*nine loose bars.*Advanced Compactor.*packing-list/s)
  assert.match(markdown, /U04 · \[Filtered disposal\]\(Stowage.md#review-a-disposal-rule\)/)
  assert.match(markdown, /U05 · \[Automatic compaction\]\(Stowage.md#compact-a-tray\)/)
  assert.match(checklistResults('U06', 'Upgrades', 'Playable in part'), /stowage-compression.*100 bars.*81 through restart.*Advanced Hopper.*partner network/s)
  assert.match(markdown, /U06 · \[Compression and hoppers\]\(Stowage.md#link-slots-with-compression\)/)
  assert.match(checklistResults('U10', 'Upgrades', 'Playable in part'), /stowage-experience.*250 mB.*500 mB.*Rootstock.*1,200 points.*Mending/s)
  assert.match(checklistResults('nesting', 'Packs', 'Playable in part'), /B03 · .*Nesting/)
  assert.match(checklistResults('nesting', 'Packs', 'Planned'), /No matches/)
})

test('each server result names its build and links to the matching walkthrough or evidence', () => {
  for (const row of trials) {
    assert.ok(row.now && row.next)
    assert.match(row.versions, /\b[0-9a-f]{9}\b/, row.id)
    assert.equal(search(row.id)[0].href, '#guide/stowage-compatibility')
    const hits = checklistResults(row.versions, row.section, row.status)
    assert.ok(hits.includes(row.id + ' · '), row.id)
    assert.ok(hits.includes(esc(row.versions)))
  }
  assert.match(checklistResults('I01', 'Partner trials', 'Verified'), /solo workshop.*19 bars and 560 mB/s)
  assert.match(checklistResults('I02', 'Partner trials', 'Verified'), /stowage-interop.*[0-9a-f]{9}.*native chest and furnace.*Trial Bench.*rotation and replacement/s)
  assert.match(checklistResults('Trial:Brine', 'Partner trials', 'Limited'), /I03 · .*two variants.*17.*725 mB.*13 base units/s)
  assert.match(checklistResults('I04', 'Partner trials', 'Verified'), /stowage-partners.*40-slot vault.*seven.*twelve of eleven.*parcel.*four/s)
  assert.match(checklistResults('I05', 'Partner trials', 'Verified'), /Circuitry.*512 E.*1,500 E.*988 E.*Item Filter.*two iron bars/s)
  assert.match(checklistResults('I06', 'Partner trials', 'Verified'), /Signals Hopper.*one copper bar/s)
  assert.match(checklistResults('I08', 'Partner trials', 'Verified'), /Store Access.*Link Port.*Restock/s)
  assert.match(checklistResults('I07', 'Partner trials', 'Verified'), /stowage-harvest.*918c8b774.*117 base.*three seeds.*seven optional/is)
  assert.match(checklistResults('I09', 'Partner trials', 'Limited'), /stowage-recovery.*27-slot.*five Copper Bars.*511 mB/s)
  assert.match(checklistResults('I10', 'Partner trials', 'Limited'), /stowage-recovery.*172 outputs.*Six original JARs.*separate copies.*Lattice.*Basic Card.*seed recipes/is)
})

test('network trials separate powered routes from longer profiling and live changes', () => {
  assert.match(checklistResults('Rover', 'Partner trials'), /switched off before saving.*04b238a72.*LOW 9.*powered Rover delivered one bar once.*Restricted listing/s)
  assert.match(checklistResults('', 'Lattice'), /Showing 8 of 63 checks.*A01 · .*18 and previewed 14.*11 for both/s)
  assert.match(checklistResults('A01', 'Lattice'), /Four buses.*two Store Access blocks.*64 torches.*Echo pair.*reconnection and restart.*Armoury/s)
  assert.match(checklistResults('9,001', 'Lattice'), /A01 · .*Armoury.*9,001 copper ore once.*25.*Two Interfaces.*two distinct picks/s)
  assert.match(checklistResults('A02', 'Lattice'), /equal priority.*one ore.*797 more.*cell stayed empty.*slot eight.*reserved slots/s)
  assert.match(checklistResults('A03', 'Lattice'), /675.*three waited.*across restart.*673.*leaving five.*Interface.*11 of 12.*Two Interfaces/s)
  assert.match(checklistResults('Compression', 'Lattice'), /A05 · .*Linked Compression slots.*82 bars.*81 left one.*64 independent torches.*private supply/s)
  assert.match(checklistResults('CPU', 'Lattice'), /A04 · .*crafting CPU.*last bar.*1 out to 0 out.*pack empty/s)
  assert.match(checklistResults('A05', 'Lattice'), /Withdrawing 81 left one.*Nine withdrawals of nine.*second balance of 82.*one after reload/s)
  assert.match(checklistResults('A04', 'Lattice'), /dough and an empty tankard to the drive/)
  assert.match(checklistResults('A05', 'Lattice'), /supply seeds stayed hidden.*Disposal barrel held 675.*preview and payment/s)
  assert.match(checklistResults('A07', 'Lattice'), /unload.*both bus directions.*19 copper/s)
  assert.match(checklistResults('A08', 'Lattice', 'Verified'), /114209113.*18 races.*pipe.*Rover.*Return Tag.*CPU.*1, 64 and 256 stores.*claim.*1,800 edits.*restart.*populated servers/s)
  assert.match(checklistResults('', 'Lattice', 'Planned'), /No matches/)
  assert.match(checklistResults('Priority', 'Lattice', 'Verified'), /A02 · .*Priority/)
  assert.match(checklistResults('A06', 'Lattice', 'Verified'), /two faces.*1,250 mB.*2,640 mB.*1,960 mB/s)
  assert.match(checklistResults('A07', 'Lattice', 'Verified'), /f2c1db4e4.*new claim.*Unlinking closed both directions.*three of seven.*four on restart/s)
})
