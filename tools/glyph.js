// Read generated definitions, artwork and the shipped help index from the mod sources.
import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const repo = process.argv[2] && process.argv[2] !== '--workshop' ? process.argv[2] : '../infinite-mods'
const root = join(repo, 'mods/glyph/src/main/resources')
// Only the topic names are needed to build help commands. The pages live in the game.
const handbook = readFileSync(join(root, 'glyph/rom/help.txt'), 'utf8')
const topics = Array.from(handbook.matchAll(/^@([\w-]+)\.(?:txt|md)$/gm), match => match[1]).sort()
assert.ok(topics.includes('modems') && !topics.includes('index'))
assert.equal(new Set(topics).size, topics.length)
assert.equal(topics.length, handbook.match(/^@/gm).length)
const dir = join(root, 'Server/Item/Items/Infinite')
const lang = readFileSync(join(root, 'Server/Languages/en-US/glyph.lang'), 'utf8')
const names = new Map(Array.from(lang.matchAll(/^items\.(Glyph_\w+)\.name = (.+)$/gm), m => [m[1], m[2]]))
const descriptions = new Map(Array.from(lang.matchAll(/^items\.(Glyph_\w+)\.description = (.+)$/gm), m => [m[1], m[2]]))
const sections = {
  Components: ['Logic_Core'],
  'Terminals and displays': ['Terminal', 'Gilded_Terminal', 'Pocket_Terminal', 'Gilded_Pocket_Terminal', 'Display', 'Gilded_Display'],
  Rovers: ['Rover', 'Quarry_Rover', 'Orchard_Rover', 'Gilded_Rover'],
  'Cables, signals and radios': ['Radio', 'Rift_Radio', 'Link_Port', 'Link_Plate', 'Data_Cable', 'Signal_Relay'],
  'Storage, printing and sound': ['Disk_Dock', 'Field_Case', 'Copper_Sign', 'Press', 'Paper', 'Ink', 'Print_Frame', 'Script_Stand', 'Chime'],
  'Writable Disks': ['White_Disk', 'Orange_Disk', 'Magenta_Disk', 'Light_Blue_Disk', 'Yellow_Disk', 'Lime_Disk',
    'Pink_Disk', 'Gray_Disk', 'Light_Gray_Disk', 'Cyan_Disk', 'Purple_Disk', 'Disk', 'Brown_Disk', 'Green_Disk', 'Red_Disk', 'Black_Disk'],
}
const icons = new Map()
function read(id) {
  const item = JSON.parse(readFileSync(join(dir, id + '.json'), 'utf8'))
  assert.equal(item.Icon, 'Icons/ItemsGenerated/' + id + '.png')
  icons.set(id, readFileSync(join(root, 'Common', item.Icon)))
  return item.Recipe
}

for (const id of ['Glyph_Print', 'Glyph_Folio', 'Glyph_Journal', 'Glyph_Runic_Terminal', 'Glyph_Rune_Relay',
  'Glyph_Archive_Disk', 'Glyph_Lenskeeper_Head', 'Glyph_Archivist_Head']) {
  assert.ok(names.get(id), id)
  assert.equal(read(id), undefined, id + ' has no Workbench recipe')
}
const groups = Object.entries(sections).map(([title, keys]) => {
  const rows = keys.map(key => {
    const id = 'Glyph_' + key
    const name = names.get(id)
    assert.ok(name, id)
    const recipe = read(id)
    assert.deepEqual(recipe.BenchRequirement, [{ Type: 'Crafting', Id: 'Workbench', Categories: ['Workbench_Tinkering'] }], id)
    const inputs = recipe.Input.map(({ ItemId, Quantity }) => [ItemId, Quantity])
    return '    ' + JSON.stringify({ id, name, count: recipe.OutputQuantity, inputs })
  })
  return '  ' + JSON.stringify(title) + ': [\n' + rows.join(',\n') + '\n  ]'
})
assert.deepEqual([...icons.keys()].map(id => id + '.json').sort(), readdirSync(dir).filter(f => /^Glyph_\w+\.json$/.test(f)).sort())
mkdirSync('data/glyph', { recursive: true })
const details = Object.fromEntries([...icons.keys()].sort().map(id => {
  assert.ok(names.get(id) && descriptions.get(id), id)
  return [id, [names.get(id), descriptions.get(id)]]
}))
writeFileSync('data/glyph-items.json', JSON.stringify(details, null, 2) + '\n')
mkdirSync('data/glyph/examples', { recursive: true })
writeFileSync('data/glyph/examples/checkin.lua', readFileSync(join(repo, 'mods/glyph/examples/checkin.lua')))
writeFileSync('data/glyph-help.json', JSON.stringify(topics, null, 2) + '\n')
for (const [id, image] of icons) writeFileSync('data/glyph/' + id + '.png', image)
writeFileSync('data/glyph.json', '{\n' + groups.join(',\n') + '\n}\n')

// The four fitted Rovers are alternate views, never extra inventory items.
if (process.argv.includes('--workshop')) {
  const previews = join(repo, 'build/glyph/previews')
  const rigs = ['Rig71', 'Rig28', 'Rig93', 'Rig45']
  const models = [...icons.keys()].map(id => id.slice('Glyph_'.length)).concat(rigs)
  const clips = ['Terminal', 'Gilded_Terminal', 'Runic_Terminal', ...sections.Rovers,
    'Radio', 'Link_Port', 'Rift_Radio', 'Chime', 'Press', 'Rune_Relay',
    'Link_Plate', 'Disk_Dock', 'Print_Frame', 'Script_Stand', 'Lenskeeper_Head', 'Archivist_Head', ...rigs]
  const coats = readdirSync(previews).filter(name => /^Coat\d+-[0-3]\.png$/.test(name))
  assert.equal(coats.length, 4 * 16 * 3)
  // A concurrent render can leave an MP4 with just a valid file header.
  // Check the entire set before replacing working previews.
  const snapshot = [...models.map(id => id + '.png'), ...clips.map(id => id + '.mp4'), ...coats].map(name => {
    const data = readFileSync(join(previews, name))
    if (name.endsWith('.mp4')) {
      assert.ok(data.toString('ascii', 4, 8) === 'ftyp' && data.includes('moov') && data.includes('mdat'),
        name + ' is incomplete. Wait for the workshop render to finish.')
    } else assert.equal(data.subarray(-8, -4).toString('ascii'), 'IEND', name)
    return [name.replace('-', '_'), data]
  })
  mkdirSync('data/glyph/workshop', { recursive: true })
  for (const [name, data] of snapshot) writeFileSync(join('data/glyph/workshop', name), data)
}
