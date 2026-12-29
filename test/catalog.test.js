import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import {
  guides,
  items,
  allItems,
  byItem,
  recipes,
  byRecipe,
  byGuide,
  mods,
  stations,
  coverage,
  release,
  equipmentFor,
  isPart,
  search,
} from '../src/catalog.js'
import {
  home,
  directory,
  results,
  chapter,
  article,
  detail,
  recipe,
  about,
  bookmarks,
  batch,
} from '../src/pages.js'
import { guideItemIds } from '../src/ui.js'
import coreVariants from '../data/variants.json' with { type: 'json' }
import { technical } from '../src/rootstock-catalog.js'
import materials from '../data/rootstock-materials.json' with { type: 'json' }
const variants = [...coreVariants, ...technical]

test('every mod definition is inventoried once', () => {
  const totals = Object.values(coverage.modules)
  assert.deepEqual(Object.keys(coverage.modules).sort(), Object.keys(mods).sort())
  assert.equal(
    totals.reduce((n, m) => n + m.definitions, 0),
    items.length + variants.length,
  )
  assert.equal(
    new Set(items.map((x) => x.id).concat(variants.map((x) => x[1]))).size,
    items.length + variants.length,
  )
  assert.equal(
    coverage.fileRecipes,
    totals.reduce((n, m) => n + m.files + m.inline, 0),
  )
  assert.equal(coverage.playerItems, items.length)
  assert.equal(coverage.stateVariants, variants.length)
  assert.equal(coverage.recipes, recipes.length)
  assert.equal(coverage.multiblocks, items.filter((i) => i.kit).length)
  assert.equal(
    coverage.fileRecipes + Object.values(coverage.additionalRecipes).reduce((a, b) => a + b, 0),
    recipes.length,
  )
  assert.equal(byRecipe.size, recipes.length)
  assert.equal(byGuide.size, guides.length)
  assert.equal(
    coverage.missingItems.length + coverage.missingNames.length + coverage.missingSeparations.length,
    0,
  )
  assert.ok(release.items.length && release.items.every(isPart))
  console.log(
    items.length +
      ' items, ' +
      variants.length +
      ' state variants, ' +
      recipes.length +
      ' recipes at ' +
      stations.length +
      ' stations and ' +
      guides.length +
      ' guides',
  )
})

test('all obtainable items have names, usage notes, guides, images and acquisition information', () => {
  const icons = readdirSync('data/icons')
  assert.equal(icons.length + mods.rootstock.items.length + mods.glyph.items.length, items.length)
  for (const item of items) {
    const { id, description, name, hint, guides, kit } = item
    assert.ok(name && description && guides.length, id)
    assert.doesNotMatch([description, name, hint].join(' '), /\{.*\}|<\w+>/)
    if (item.mod === 'rootstock' && !item.makes?.length) {
      assert.match(id, /^(Plant_Crop_Rootstock_|Rootstock_((Deepslate_)?(Inferium|Prosperity)_Ore|Soulium_Ore|Cognizant_Dust|Grafting_Bench|Creative_Soulium_Dagger|Fertilized_Essence)$)/)
      assert.match(detail(item), /Plant this crop|Where to find it|Creative item|Workbench → Tinkering/, id)
    } else if (item.mod === 'glyph' && !item.makes?.length) {
      assert.ok(item.obtain && byGuide.has(item.guide), id)
      assert.ok(detail(item).includes(item.obtain), id)
    } else assert.ok(item.makes?.length || /Creative_|^Circuitry_Seam_|^Kinetic_(Large_)?Package$/.test(id), id)
    assert.match(id, /^\w+$/)
    const image = readFileSync((item.mod === 'rootstock' ? 'data/rootstock/' : item.mod === 'glyph' ? 'data/glyph/' : 'data/icons/') + id + '.png')
    assert.equal(image.readUInt32BE(0), 0x89504e47, id)
    assert.ok(image.length > 80 && image.readUInt32BE(16) > 0 && image.readUInt32BE(20) > 0, id)
    assert.doesNotMatch(image.toString('latin1'), /(?:iTXt|tEXt|zTXt|eXIf)/)
    if (kit) {
      const cells = item.assembly.layers.flat().join('')
      assert.equal(cells.split('*').length, 2, id)
      for (const [part, n] of kit)
        assert.ok(n > 0 && byItem.get(part)?.builtInto.includes(item), id + ' ' + part)
    }
  }
})
test('bidirectional production chains, probabilities, grids and material references', () => {
  for (const r of recipes) {
    assert.match(r.id, /^[\w-]+$/)
    assert.ok(r.input.length && (r.output.length || (r.station === 'Rootstock_Soulium_Spawner' && r.spawn)) && r.station, r.id)
    for (const [key, list] of [
      ['uses', r.input],
      ['makes', r.output],
    ]) {
      for (const [id, n, chance] of list) {
        assert.ok(byItem.get(id)?.[key].includes(r), r.id)
        assert.ok(n > 0 && Number.isInteger(n), r.id)
        assert.ok(chance == null || (chance > 0 && chance <= 1), r.id)
      }
    }
    for (const machine of equipmentFor(r.station))
      assert.ok(byItem.get(machine)?.processes.includes(r), machine)
    if (r.prerequisite) assert.ok(byItem.has(r.prerequisite))
    if (r.grid) {
      assert.ok(r.grid.every((row) => row.length === r.grid[0].length))
      for (const [id, n] of r.input) assert.equal(r.grid.flat().filter((x) => x === id).length, n)
    }
  }
  // Rootstock uses some materials introduced after the four older chapters' snapshot.
  for (const i of allItems.filter((i) => i.reference && isPart(i.id))) {
    assert.ok(Object.hasOwn(materials, i.id), i.id)
    assert.ok([...(i.makes || []), ...(i.uses || [])].every((r) => r.mod === 'rootstock'), i.id)
  }
  const wheat = byItem.get('Ingredient_Flour').makes.find((x) => x.station === 'Kinetic_Millstone')
  assert.match(batch(wheat, 3), /15×/)
  assert.ok(
    recipes.some(
      (r) => r.station === 'Circuitry_Centrifuge' && r.output.some((x) => x[0] === 'Fluid_CrudeOil'),
    ),
  )
  assert.ok(
    recipes.some(
      (r) => r.station === 'Kinetic_Compacting' && r.input.some((x) => x[0] === 'Fluid_Lava' && x[1] === 100),
    ),
  )
  assert.ok(
    recipes.some(
      (r) => r.station === 'Circuitry_Washing' && r.input.some((x) => x[0] === 'Fluid_Water' && x[1] === 1000),
    ),
  )
})
test('all guide references resolve', () => {
  for (const g of guides) {
    if (g.mod === 'general' || g.mod === 'stowage') assert.equal(g.items.length, 0, g.id)
    else assert.ok(g.items.length, g.id)
    for (const id of guideItemIds(g.body)) assert.ok(byItem.has(id), g.id + ' ' + id)
    for (const line of g.body.split('\n')) {
      const fields = line.split('|')
      assert.equal(fields.length, 2, g.id + ' ' + line)
      if (fields[0] === '>') for (const id of fields[1].split(' ')) assert.ok(byItem.has(id), id)
    }
  }
})
test('render every detail page and directory, check internal links and images', () => {
  const paths = new Set(['home', 'saved', 'about', 'items', 'guides', 'recipes'])
  for (const id of Object.keys(mods)) paths.add('mod/' + id)
  for (const [type, group] of [
    ['item', allItems],
    ['recipe', recipes],
    ['guide', guides],
  ])
    for (const x of group) paths.add(type + '/' + x.id)
  let count = 0
  const referenced = new Set()
  function check(html) {
    count++
    assert.ok(
      html.length > 50 && !html.includes('undefined') && !html.includes('[object Object]'),
      'Render failed ' + count,
    )
    for (const [, href] of html.matchAll(/href="#([^"?]+)/g)) referenced.add(href)
    for (const [, icon] of html.matchAll(/src="\.\/icons\/(.+?)\.png"/g)) assert.ok(byItem.has(icon))
  }
  check(home())
  check(about())
  check(bookmarks())
  for (const id of Object.keys(mods)) check(chapter(id))
  for (const [type, group] of [
    ['items', items],
    ['recipes', recipes],
    ['guides', guides],
  ]) {
    check(directory(type, new URLSearchParams()))
    for (let p = 2; p <= Math.ceil(group.length / 24); p++)
      check(results(type, new URLSearchParams({ page: p })))
  }
  for (const item of allItems) check(detail(item))
  for (const r of recipes) check(recipe(r))
  for (const g of guides) check(article(g))
  for (const href of referenced) assert.ok(paths.has(href), href)
  for (const path of paths) if (path.includes('/')) assert.ok(referenced.has(path), 'Orphan ' + path)
  console.log(count + ' page renders, ' + referenced.size + ' distinct linked pages')
})
test('search finds names, controls and recipes and escapes URL filters', () => {
  assert.equal(search('water wheel')[0].href, '#item/Kinetic_Water_Wheel')
  assert.ok(search('copper grinder').some((x) => x.type === 'recipe'))
  assert.ok(search('crouch').some((x) => x.type === 'guide'))
  assert.doesNotMatch(directory('guides', new URLSearchParams({ q: '"><mark>test' })), /<mark>/)
})
