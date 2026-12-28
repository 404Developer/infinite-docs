import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, guides, items, mods, recipes, search } from '../src/catalog.js'
import { about, article, directory, home } from '../src/pages.js'
import { stowageChecks } from '../src/stowage.js'

test('Stowage is a guide-only preview outside pack 0.0.10', () => {
  assert.deepEqual(Object.keys(mods).sort(), ['api', 'circuitry', 'glyph', 'kinetic', 'rootstock', 'signals'])
  assert.equal(items.length, 1711)
  assert.equal(recipes.length, 3981)
  assert.equal(guides.filter(g => g.mod !== 'stowage').length, 138)
  assert.doesNotMatch(home(), /#mod\/(stowage|lattice)/)
  for (const type of ['items', 'recipes'])
    assert.doesNotMatch(directory(type, new URLSearchParams()), /value="(stowage|lattice)"/)
  assert.match(about(), /0\.0\.10.*#mod\/glyph.*0\.9\.0.*#guide\/stowage.*unreleased.*Lattice/i)
  const index = directory('guides', new URLSearchParams({ mod: 'stowage' }))
  assert.match(index, /value="stowage" selected.*3 results.*Stowage · Unreleased/s)
  for (const id of ['stowage', 'stowage-compatibility', 'stowage-api']) {
    assert.ok(index.includes('href="#guide/' + id + '"'))
    const page = article(byGuide.get(id))
    assert.match(page, /href="#guides\?mod=stowage">Stowage · Unreleased/)
    assert.doesNotMatch(page, /#(?:mod|item|recipe)\/(?:stowage|lattice)/i)
  }
})

test('search separates the proposed trip, compatibility trials and author reference', () => {
  for (const [query, id] of [
    ['Stowage', 'stowage'], ['Return Tag', 'stowage'], ['Travel Trunk', 'stowage'],
    ['storage bus', 'stowage-compatibility'], ['Lattice priority', 'stowage-compatibility'],
    ['storageKey', 'stowage-api'], ['stock catalogue', 'stowage-api'],
  ]) {
    const result = search(query)[0]
    assert.equal(result.href, '#guide/' + id, query)
    assert.match(result.sub, /Unreleased/)
  }
  const preview = article(byGuide.get('stowage'))
  assert.match(preview, /stowage\.svg.*Glyph_Field_Case.*Circuitry_Carry_Case/s)
  assert.match(preview, /48 copper ore.*40.*eight.*16.*13.*pickaxe/s)
  const author = article(byGuide.get('stowage-api'))
  assert.match(author, /0\.9\.0.*ItemLookup\.registerComponent.*previewInsertFrom.*storageKey.*FluidLookup\.identity/s)
  assert.match(author, /Proposed catalogue.*0\.9\.0.*revision/s)
})

test('each integration check has an open result and no tested pairing', () => {
  const rows = stowageChecks.flatMap(table => table.rows)
  const expected = [
    ...Array.from({ length: 10 }, (_, i) => 'I' + String(i + 1).padStart(2, '0')),
    ...Array.from({ length: 8 }, (_, i) => 'A0' + (i + 1)),
  ]
  assert.deepEqual(rows.map(([name]) => name.slice(0, 3)), expected)
  const html = article(byGuide.get('stowage-compatibility'))
  for (const [name, target, versions, status] of rows) {
    assert.ok(target && html.includes(name))
    assert.equal(versions, 'None', name)
    assert.equal(status, 'Planned', name)
    assert.equal(search(name.slice(0, 3))[0].href, '#guide/stowage-compatibility')
  }
  assert.equal(html.match(/<td>None<\/td><td>Planned<\/td>/g).length, 18)
  assert.match(html, /Test double only.*Verified.*real pairing/s)
  const chapter = readFileSync('Stowage.md', 'utf8')
  const checks = [...chapter.matchAll(/^\| ([IA]\d\d) \|[^|]+\|[^|]+\| (.+?) \| (.+?) \|$/gm)]
  assert.deepEqual(checks.map(match => match.slice(1)), rows.map(([name, , versions, status]) => [name.slice(0, 3), versions, status]))
  assert.match(chapter, /\(Stowage-API\.md\).*\(src\/stowage\.svg\).*18 checks/s)
  assert.match(readFileSync('Stowage-API.md', 'utf8'), /0\.9\.0.*Proposed catalogue extension/s)
})
