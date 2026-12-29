// Generate the offline checklist from the same reviewed rows as the guide.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { bySection, coverageRows, coverageSummary, gameplay, trials, guideRevision, workshopRevision } from '../src/stowage-coverage.js'

const args = process.argv.slice(2)
const repo = args.find(arg => arg !== '--check')
const file = 'Stowage-Coverage.md'
const source = 'https://github.com/404Developer/infinite-mods/blob/' + workshopRevision + '/docs/stowage/'
const docs = 'https://github.com/404Developer/infinite-docs/tree/' + guideRevision
const anchors = {
  stores: 'local-stores', settings: 'personal-settings-and-store-cards', finishes: 'finish-a-store',
  liquids: 'cisterns-and-fluid-drawers', controls: 'pack-and-store-controls', compatibility: 'compatibility',
  fittings: 'fittings-and-filters', drawers: 'compacting-drawers-and-armoury',
  'pack-tools': 'open-and-equip-a-pack', network: 'link-a-storage-wall',
}
const specific = {
  N06: 'your-first-trip-home', S06: 'convert-a-small-chest', C01: 'slots-and-pocket-moves',
  B03: 'nest-a-pack', F07: 'drawer-capacity-and-utilities', F08: 'drawer-capacity-and-utilities',
  B05: 'select-a-tool', B06: 'fit-a-reservoir-or-cell', N03: 'choose-a-wall-entrance', N04: 'choose-a-wall-entrance',
}

if (repo) {
  for (const [name, rows] of [['coverage', gameplay], ['compatibility', trials]]) {
    const path = 'docs/stowage/' + name + '.md'
    const upstream = execFileSync('git', ['-C', repo, 'show', workshopRevision + ':' + path], { encoding: 'utf8' })
    // The separate results tables can repeat a subset of the formal trial IDs.
    const tables = upstream.split(/\r?\n\r?\n/).filter(block => block.startsWith('| ID |'))
    const ids = [...tables.join('\n').matchAll(/^\| ([A-Z]\d\d) \|/gm)].map(match => match[1])
    assert.deepEqual(rows.map(row => row.id), ids, path + ' has different checks at the pinned revision')
  }
}

const sections = bySection(coverageRows)
const slug = title => title.toLowerCase().replaceAll(' ', '-')
const output = [
  '# Stowage checklist · Unreleased',
  '',
  '[Field Guide](Stowage.md) · [Search the checklist](http://127.0.0.1:4173/#guide/stowage-coverage) · [Compatibility](Stowage.md#compatibility) · [For mod authors](Stowage-API.md)',
  '',
  '**' + coverageSummary + '** Pack 0.0.10 includes neither Stowage nor Lattice.',
  '',
  'Choose a section or find a code such as **F04**. A link opens the closest walkthrough. **Playable in part** covers only the example shown. **Planned** means the full check still needs evidence here. The development branch may contain further work.',
  '',
  [...sections.keys()].map(title => '[' + title + '](#' + slug(title) + ')').join(' · '),
  '',
  '**Server tested.** Standard checkMods, the solo workshop and the seven playtest JARs passed with matching 0.8.3 assets at 5c390b148. The standalone storage wall test at 9b45ce5aa passed through a restart. The strict seven-mod run also passed after reload. A Circuitry Electric Drill took 512 E and left 988 E in the pack. P, Y and O were simulated. Earlier diagnostic runs with simulated players used server 0.8.3 with 0.7.7 assets. Physical clients, multiplayer and full partner trials remain open.',
  '',
  '**Under test.** Lattice 0.1.0 at 4b724e0d8 ran separately in build 362ac99d8. A01, A02, A05 and A06 have partial evidence. The two-bus count and withdrawal preview are separate from the priority and compacting transfers.',
  '',
  'Workshop source and previous guide · [mods ' + workshopRevision.slice(0, 9) + '](' + source + 'development.md) and [guide ' + guideRevision.slice(0, 7) + '](' + docs + '). See the [full plan](' + source + 'coverage.md), [registered variants](' + source + 'variants.md) and [partner tests](' + source + 'compatibility.md).',
]

for (const [title, rows] of sections) {
  output.push('', '## ' + title, '', '| Check | Status | Current example or evidence | Still to build or test |', '| --- | --- | --- | --- |')
  for (const { id, name, status, now, next, guide } of rows) {
    const anchor = specific[id] ?? anchors[guide?.slice(8)]
    if (guide) assert.ok(anchor, id + ' needs a Markdown walkthrough')
    const link = anchor ? '[' + name + '](Stowage.md#' + anchor + ')' : name
    output.push('| ' + id + ' · ' + link + ' | ' + status + ' | ' + (now ?? '—') + ' | ' + next + ' |')
  }
}

output.push('', '## Record a trial', '',
  'Record the check ID, item or recipe path, both build revisions, server and asset versions, client or simulation, and any access restrictions. Give the steps, expected and observed quantities before and after restart, and a log or screenshot. Record remaining gaps even when a step passes.',
  '',
  'For shared storage, count each backing store once. Repeat a confirmation, change permissions during the preview and check for missing or duplicated items. For large networks, compare idle and busy runs at 1, 64 and 256 stores.',
  '',
  'Maintainers can [refresh this checklist](README.md#refresh-from-the-mod-project) after reviewing new evidence.', '')

const markdown = output.join('\n')
if (args.includes('--check')) {
  assert.equal(readFileSync(file, 'utf8').replaceAll('\r\n', '\n'), markdown, 'Regenerate ' + file)
} else writeFileSync(file, markdown)
console.log(`${args.includes('--check') ? 'Checked' : 'Wrote'} ${gameplay.length} groups and ${trials.length} trials at ${workshopRevision.slice(0, 9)}.`)
