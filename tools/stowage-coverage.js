// Generate the offline checklist from the same reviewed rows as the guide.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { baselineManifest, bySection, coverageRows, coverageSummary, trialKey, gameplay, trials, guideRevision, workshopRevision, workshopEvidence, latticeEvidence } from '../src/stowage-coverage.js'

const args = process.argv.slice(2)
const repo = args.find(arg => arg !== '--check')
const file = 'Stowage-Coverage.md'
const source = 'https://github.com/404Developer/infinite-mods/blob/' + workshopRevision + '/docs/stowage/'
const docs = 'https://github.com/404Developer/infinite-docs/tree/' + guideRevision
const anchors = {
  stores: 'local-stores', fronts: 'use-the-drawer-front', settings: 'personal-settings-and-store-cards', finishes: 'finish-a-store',
  liquids: 'cisterns-and-fluid-drawers', controls: 'pack-and-store-controls', compatibility: 'compatibility',
  fittings: 'fittings-and-filters', drawers: 'compacting-drawers-and-armoury',
  'pack-tools': 'open-and-equip-a-pack', network: 'link-a-storage-wall',
  shared: 'share-one-inventory', automation: 'move-supplies-on-a-timer',
  intake: 'disposal-and-compaction', compression: 'link-slots-with-compression',
  services: 'feeding-and-consumables', trades: 'portable-anvil-and-smithy',
  experience: 'store-experience-and-mend-gear', reels: 'listen-to-a-field-reel',
  processing: 'keep-a-recipe-and-pack-the-costs', supply: 'issue-a-private-supply',
  columns: 'move-a-column-intact', glyph: 'set-a-stock-alarm-with-glyph',
  partners: 'feed-a-drawer-and-read-its-signals', harvest: 'bring-back-three-seeds',
  recovery: 'recover-a-pack-or-a-saved-world', interop: 'test-an-add-on-against-stowage',
  'field-kit': 'open-the-field-kit', protection: 'protect-a-pack-and-collect-drops', stacks: 'change-the-stack-limit',
}
const specific = {
  N06: 'your-first-trip-home', S06: 'convert-a-small-chest', C01: 'slots-and-pocket-moves',
  B03: 'nest-a-pack', F07: 'drawer-capacity-and-utilities', F08: 'drawer-capacity-and-utilities',
  U04: 'review-a-disposal-rule', U05: 'compact-a-tray',
  B08: 'camp-with-a-bedroll', B09: 'carry-a-creature', B10: 'manage-lists-and-load',
  B05: 'select-a-tool', B06: 'fit-a-reservoir-or-cell', N03: 'choose-a-wall-entrance', N04: 'choose-a-wall-entrance',
}

if (repo) {
  const pinned = path => execFileSync('git', ['-C', repo, 'show', workshopRevision + ':' + path], { encoding: 'utf8' }).replaceAll('\r', '')
  assert.equal(baselineManifest, pinned('tools/selftest/pack-0.0.10.sha256').trimEnd(), 'Check the original migration JARs')
  for (const [source, pattern, guide] of [
    ['PARTNERS.md', /```lua\nlocal drawer = [\s\S]*?\n```/, 'Stowage.md'],
    ['INTEROP.md', /```java\nregistrations\.record\([\s\S]*?\n```/, 'Stowage-API.md'],
    ['INTEROP.md', /```java\nvar filter = [\s\S]*?\n```/, 'Stowage-API.md'],
  ]) {
    const example = pinned('mods/stowage/' + source).match(pattern)
    assert.ok(example && readFileSync(guide, 'utf8').replaceAll('\r', '').includes(example[0]), 'Compare ' + guide + ' with the example in ' + source)
  }
  for (const [name, rows] of [['coverage', gameplay], ['compatibility', trials]]) {
    const path = 'docs/stowage/' + name + '.md'
    const upstream = pinned(path)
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
  'Choose a section or find a code such as **F04**. A link opens the closest walkthrough. **Playable in part** covers only the example shown. Each gameplay group now has an example. Check the last column for the remaining work. ' + trialKey,
  '',
  'Try [a drawer front](Stowage.md#use-the-drawer-front) in Adventure mode. For two people, [test a chest with a friend](Stowage.md#test-a-chest-with-a-friend). With Circuitry, [run water and lava through one pipe](Stowage.md#run-water-and-lava-through-one-pipe).',
  '',
  [...sections.keys()].map(title => '[' + title + '](#' + slug(title) + ')').join(' · '),
  '',
  '<details>',
  '<summary>Workshop and Lattice build history</summary>',
  '',
  '**Server tested.** ' + workshopEvidence,
  '',
  '**Lattice.** ' + latticeEvidence,
  '',
  '</details>',
  '',
  'Workshop source and previous guide · [mods ' + workshopRevision.slice(0, 9) + '](' + source + 'development.md) and [guide ' + guideRevision.slice(0, 7) + '](' + docs + '). See the [full plan](' + source + 'coverage.md), [registered variants](' + source + 'variants.md) and [partner tests](' + source + 'compatibility.md).',
]

for (const [title, rows] of sections) {
  output.push('', '## ' + title, '', '| Check | Status | Current example or evidence | Still to build or test |', '| --- | --- | --- | --- |')
  for (const { id, name, status, now, next, guide, versions } of rows) {
    const anchor = specific[id] ?? anchors[guide?.slice(8)]
    if (guide) assert.ok(anchor, id + ' needs a Markdown walkthrough')
    const link = anchor ? '[' + name + '](Stowage.md#' + anchor + ')' : name
    output.push('| ' + id + ' · ' + link + ' | ' + status + (versions ? ' · ' + versions : '') + ' | ' + (now ?? '—') + ' | ' + next + ' |')
  }
}

output.push('', '## Record a trial', '',
  'For a [launcher playtest](Stowage.md#install-the-playtest-in-hytale-infinite), record the .infpack filename and instance name. Record the check ID, item or recipe path, both build revisions, server and asset versions, client or simulation, and any access restrictions. Give the steps, expected and observed quantities before and after restart, and a log or screenshot. Record remaining gaps even when a step passes.',
  '',
  'For shared storage, count each backing store once. Repeat a confirmation, change permissions during the preview and check for missing or duplicated items. For large networks, compare idle and busy runs at 1, 64 and 256 stores.',
  '',
  'Maintainers can [refresh this checklist](README.md#refresh-from-the-mod-project) after reviewing new evidence.', '')

const markdown = output.join('\n')
if (args.includes('--check')) {
  assert.equal(readFileSync(file, 'utf8').replaceAll('\r\n', '\n'), markdown, 'Regenerate ' + file)
} else writeFileSync(file, markdown)
console.log(`${args.includes('--check') ? 'Checked' : 'Wrote'} ${gameplay.length} groups and ${trials.length} trials at ${workshopRevision.slice(0, 9)}.`)
