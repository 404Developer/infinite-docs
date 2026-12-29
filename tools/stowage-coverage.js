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
}

if (repo) {
  for (const [name, rows] of [['coverage', gameplay], ['compatibility', trials]]) {
    const path = 'docs/stowage/' + name + '.md'
    const upstream = execFileSync('git', ['-C', repo, 'show', workshopRevision + ':' + path], { encoding: 'utf8' })
    // The introduction also mentions individual codes before the detailed tables.
    const tables = upstream.slice(upstream.indexOf('## '))
    const ids = [...tables.matchAll(/^\| ([A-Z]\d\d) \|/gm)].map(match => match[1])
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
  'Choose a section or find a code such as **F04**. A link opens the closest walkthrough. **Playable in part** covers only the example shown. **Planned** rows describe work still to do.',
  '',
  [...sections.keys()].map(title => '[' + title + '](#' + slug(title) + ')').join(' · '),
  '',
  '**Diagnostic only.** Both the API and Stowage setup and the seven-mod setup reopened their worlds on server 0.8.3 with 0.7.7 assets. The players were simulated. Strict validation is blocked until matching assets are available. Physical clients, multiplayer and full partner tests remain open.',
  '',
  '**Blocked.** A01–A08 need a Lattice build and agreed interfaces. Keep simulations separate from real network results.',
  '',
  'Based on [mods ' + workshopRevision.slice(0, 9) + '](' + source + 'development.md) and [guide ' + guideRevision.slice(0, 7) + '](' + docs + '). See the [full plan](' + source + 'coverage.md), [registered variants](' + source + 'variants.md) and [partner tests](' + source + 'compatibility.md).',
]

for (const [title, rows] of sections) {
  output.push('', '## ' + title, '', '| Check | Status | Current example or evidence | Still to build or test |', '| --- | --- | --- | --- |')
  for (const { id, name, status, now, next, guide } of rows) {
    const anchor = id === 'N06' ? 'your-first-trip-home' : id === 'S06' ? 'convert-a-small-chest' : anchors[guide?.slice(8)]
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
