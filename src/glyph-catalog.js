import groups from '../data/glyph.json' with { type: 'json' }
import details from '../data/glyph-items.json' with { type: 'json' }
import { glyphChapter } from './glyph.js'

const categories = new Map(Object.entries(groups).flatMap(([category, rows]) =>
  rows.map(({ id }) => [id, category])))
const other = {
  Glyph_Print: ['Printing', 'glyph-press', 'Print a page with Ink and Paper in a Press.'],
  Glyph_Folio: ['Printing', 'glyph-reader', 'Add pages to a Print using Fibre.'],
  Glyph_Journal: ['Printing', 'glyph-reader', 'Bind a Print or Folio with Fibre and Light Leather.'],
  Glyph_Archive_Disk: ['Treasure', 'glyph-archive', 'Search Goblin chests and portal caches for this read-only Disk.'],
  Glyph_Runic_Terminal: ['Operator equipment', 'glyph-runic', 'Ask the server owner for a Rune Relay. Refit it with seven Gold Bars and a Cyan Crystal. Using it requires approval.'],
  Glyph_Rune_Relay: ['Operator equipment', 'glyph-relay', 'The server owner supplies this relay. Check permissions before connecting it.'],
  Glyph_Lenskeeper_Head: ['Decorations', 'glyph-collectibles', 'Surround a Display with eight Bone Fragments in Rover Cargo.'],
  Glyph_Archivist_Head: ['Decorations', 'glyph-collectibles', 'Surround a fresh Gilded Terminal with eight Bone Fragments in Rover Cargo.'],
}

export const glyphItems = Object.entries(details).map(([id, [name, description]]) => {
  const [category, guide, obtain] = other[id] ?? [categories.get(id)]
  return { id, name, description, category, guide, obtain, mod: 'glyph', version: glyphChapter.version }
})

export const glyphRecipes = Object.values(groups).flat().map(({ id, count, inputs }) => ({
  id: 'glyph-make-' + id.toLowerCase().replaceAll('_', '-'),
  mod: 'glyph', station: 'Workbench', labels: ['Tinkering'], input: inputs, output: [[id, count]],
}))

export function withGlyph(core) {
  const items = glyphItems.length
  const inline = glyphRecipes.length
  return {
    ...core,
    modules: { ...core.modules, glyph: { definitions: items, items, states: 0, inline, files: 0 } },
    playerItems: core.playerItems + items,
    icons: core.icons + items,
    fileRecipes: core.fileRecipes + inline,
    recipes: core.recipes + inline,
  }
}
