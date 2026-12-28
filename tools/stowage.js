// Keep this unreleased snapshot separate from the item and recipe catalogues.
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const repo = process.argv.slice(2).find(arg => arg !== '--check') ?? '../infinite-mods'
const root = join(repo, 'mods/stowage/src/main/resources')
const dir = join(root, 'Server/Item/Items/Infinite')
const lang = readFileSync(join(root, 'Server/Languages/en-US/stowage.lang'), 'utf8')
const labels = new Map([...lang.matchAll(/^(items\.\w+\.\w+) = (.+)$/gm)].map(([, key, value]) => [key, value]))
const blocks = ['Field_Chest', 'Drawer', 'Store_Controller']
const packs = ['Field_Pack', 'Iron_Pack']
const names = [...blocks, 'Field_Pack', 'Iron_Kit', 'Return_Tag', 'Pickup', 'Deposit', 'Restock', 'Iron_Pack']
assert.deepEqual(readdirSync(dir).filter(file => file.endsWith('.json')).sort(),
  names.map(name => 'Stowage_' + name + '.json').sort(), 'Review the Stowage item list before refreshing')

const files = new Map()
function image(file, source) {
  const bytes = readFileSync(source)
  assert.equal(bytes.readUInt32BE(0), 0x89504e47, source)
  assert.equal(bytes.subarray(-8, -4).toString('ascii'), 'IEND', source)
  files.set('data/stowage/' + file, bytes)
}
const rows = names.map(key => {
  const id = 'Stowage_' + key
  const item = JSON.parse(readFileSync(join(dir, id + '.json'), 'utf8'))
  const name = labels.get('items.' + id + '.name')
  const description = labels.get('items.' + id + '.description')
  assert.ok(name && description, id)
  assert.deepEqual(item.TranslationProperties, { Name: 'stowage.items.' + id + '.name', Description: 'stowage.items.' + id + '.description' })
  assert.equal(item.Icon, 'Icons/ItemsGenerated/' + id + '.png')
  image(id + '.png', join(root, 'Common', item.Icon))
  if (blocks.includes(key)) {
    assert.equal(item.BlockType.Interactions.Use.Interactions[0].Page.Id, 'StowageStore')
    assert.ok(item.Tags.Infinite.includes('ItemPort'))
    image(key + '.png', join(repo, 'build/stowage/previews', key + '.png'))
  }
  if (packs.includes(key)) {
    assert.equal(item.Interactions.Secondary.Interactions[0].Type, 'StowageOpenPack')
    assert.ok(item.Tags.Infinite.includes('PortableStorage'))
  }
  if (key === 'Return_Tag') assert.equal(item.Interactions.Secondary.Interactions[0].Type, 'StowageUseTag')
  const recipe = item.Recipe
  if (key === 'Iron_Pack') assert.equal(recipe, undefined, 'Review the in-place upgrade')
  else {
    assert.deepEqual(recipe.BenchRequirement, [{ Type: 'Crafting', Id: 'Workbench', Categories: ['Workbench_Tinkering'] }], id)
    assert.equal(recipe.OutputQuantity, 1, id)
  }
  const inputs = recipe?.Input.map(({ ItemId, ResourceTypeId, Quantity }) => {
    assert.ok((ItemId || ResourceTypeId) && Number.isInteger(Quantity) && Quantity > 0, id)
    return [ItemId ?? 'Any_' + ResourceTypeId, Quantity]
  })
  return '  ' + JSON.stringify({ id, name, description, maxStack: item.MaxStack, inputs })
})
files.set('data/stowage.json', Buffer.from('[\n' + rows.join(',\n') + '\n]\n'))

const check = process.argv.includes('--check')
if (!check) mkdirSync('data/stowage', { recursive: true })
for (const [file, bytes] of files) {
  if (check) assert.ok(readFileSync(file).equals(bytes), 'Stowage snapshot has changed at ' + file)
  else writeFileSync(file, bytes)
}
console.log((check ? 'Checked' : 'Imported') + ' Stowage definitions, Workbench recipes, icons and block renders.')
