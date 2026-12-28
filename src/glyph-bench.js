import groups from '../data/glyph.json' with { type: 'json' }
import { byItem, label, norm, number } from './catalog.js'
import { esc, itemLink, list } from './ui.js'
import { radioNotes } from './glyph-radio.js'

const glyphNames = new Map(Object.values(groups).flat().map(({ id, name }) => [id, name]))
const printing = ['Glyph_Press', 'Glyph_Paper', 'Glyph_Ink']
const nameOf = id => glyphNames.get(id) ?? label(id)
const picture = id => `<img src="./glyph/${id}.png" width="48" height="48" alt="">`

function bill({ id, name, count, inputs }, target) {
  const batches = Math.ceil(target / count)
  const made = batches * count
  const parts = list(inputs, ([item, n]) => {
    const ingredient = byItem.has(item) ? itemLink(item) : esc(label(item))
    return `<span>${number(n * batches)}× ${ingredient}</span>`
  })
  return `<li>${picture(id)}<div>
    <a href="#item/${id}"><strong>${number(made)}× ${esc(name)}</strong></a>
    <small>${number(batches)} ${batches === 1 ? 'batch' : 'batches'}${made > target ? ' · ' + number(made - target) + ' spare' : ''}</small>
    <div class="glyphInputs">${parts}</div>
    ${radioNotes[id] ? `<small>${esc(radioNotes[id])} <a href="#guide/glyph-wireless">Set up two computers</a> · <a href="#guide/glyph-radio">Check a radio link</a></small>` : ''}
    ${id === 'Glyph_Disk' ? '<small>Original blue Disk · <a href="#guide/glyph-colours">Change the colour</a></small>' : ''}
    ${id === 'Glyph_Link_Plate' || id === 'Glyph_Link_Port' ? '<small><a href="#guide/glyph-refit">Swap fittings in Rover Cargo</a></small>' : ''}
    ${id === 'Glyph_Script_Stand' ? '<small><a href="#guide/glyph-stand">Read shared pages or mount a Pocket</a></small>' : ''}
  </div></li>`
}

export function glyphBills(query, target) {
  if (!Number.isSafeInteger(target) || target < 1 || target > 999999)
    return '<p role="status">Enter a whole number from 1 to 999,999.</p>'
  const words = norm(query).split(' ')
  const matches = terms => {
    const tokens = norm(terms.join(' ')).split(' ')
    // Match Ink without also matching Link Port.
    return words.every(word => tokens.some(token => token.startsWith(word)))
  }
  let total = 0, showPrint = false
  const sections = list(Object.entries(groups), ([group, recipes]) => {
    const found = recipes.filter(({ id, name, inputs }) => {
      const terms = [id, name, ...inputs.flatMap(([item]) => [item, nameOf(item), byItem.get(item)?.name ?? ''])]
      if (printing.includes(id)) terms.push('printing')
      if (radioNotes[id]) terms.push('wireless radio')
      if (id === 'Glyph_Disk') terms.push('blue disk')
      if (id === 'Glyph_Rift_Radio') terms.push('cross world')
      return matches(terms)
    })
    total += found.length
    if (found.some(({ id }) => printing.includes(id))) showPrint = true
    return found.length ? `<h3>${esc(group)}</h3><ul>${list(found, row => bill(row, target))}</ul>` : ''
  })
  const extras = [
    ['Print', 'Made in the Press with Paper and Ink. No Workbench recipe.', 'glyph-press', 'printing'],
    ['Folio', 'Choose Add pages while reading a Print or Folio. Joining the next item costs 1 Fibre.', 'glyph-reader', 'add pages fibre'],
    ['Journal', 'Choose Bind journal while reading a Print or Folio. Sealing it costs 1 Fibre and 1 Leather.', 'glyph-reader', 'bind journal fibre leather'],
  ]
  const outputs = list(extras, ([name, description, guide, keywords]) => {
    const id = 'Glyph_' + name
    if (!showPrint && !matches([id, keywords])) return ''
    return `<div class="pressPage">${picture(id)}<div><strong>${name}</strong>
      <small>${description} <a href="#guide/${guide}">How to make a ${name}</a></small></div></div>`
  })
  const operators = list(['Runic Terminal', 'Rune Relay'], name => {
    const id = 'Glyph_' + name.replace(' ', '_')
    if (!matches([id, 'operator only blocks'])) return ''
    const info = name === 'Runic Terminal'
      ? 'Colour screen with <a href="#guide/glyph-tabs">tabs</a>. <a href="#guide/glyph-runic">Inspect blocks</a>.'
      : 'An approved instruction makes the <a href="#guide/glyph-workshop">front dial spin</a> when submitted. <a href="#guide/glyph-relay">Save a block check</a>.'
    return `<div class="pressPage">${picture(id)}<div><strong>${name}</strong>
      <small>${info} No Workbench recipe. <a href="#guide/glyph-refit">Rover Cargo refit</a></small></div></div>`
  })
  const collectibles = list([
    ['Archive_Disk', 'Find it in certain treasure chests. The original is read-only.', 'archive', 'loot goblin archivist firefly survey'],
    ['Lenskeeper_Head', 'In Rover Cargo, use a Display with 8 Bone Fragments or a Pile of Skulls.', 'collectibles', 'display bone fragments skulls'],
    ['Archivist_Head', 'In Rover Cargo, use a fresh Gilded Terminal with 8 Bone Fragments or a Pile of Skulls.', 'collectibles', 'gilded terminal bone fragments skulls'],
  ], ([key, text, route, keywords]) => matches(['Glyph_' + key, key.replaceAll('_', ' '), keywords])
    ? `<div class="pressPage">${picture('Glyph_' + key)}<div><strong>${key.replaceAll('_', ' ')}</strong>
        <small>${text} <a href="#guide/glyph-${route}">How to get it</a></small></div></div>` : '')
  if (!total && !outputs && !operators && !collectibles) return '<p role="status">No matching Tinkering recipes. Try a shorter name or an ingredient.</p>'
  const status = total ? total + (total === 1 ? ' recipe' : ' recipes') + ' · Each row shows a separate order.' : 'No Workbench recipe. See below.'
  return `<p role="status">${status}</p>${sections}${outputs ? '<h3>Made outside the Workbench</h3>' + outputs : ''}
    ${collectibles ? '<h3>Treasure and Rover crafts</h3>' + collectibles : ''}
    ${operators ? '<h3>Operator-only blocks</h3>' + operators : ''}`
}

export function glyphBench() {
  return `<section class="panel padded glyph benchPlanner glyphBench" data-glyph-bench>
    <h2>Workbench → Tinkering</h2>
    <div class="benchInputs">
      <label>Items wanted<input type="number" min="1" max="999999" value="1" required></label>
      <label>Find a recipe<input type="search" placeholder="Try Rover or Copper Bar"></label>
    </div>
    <div data-bills>${glyphBills('', 1)}</div>
  </section>`
}

export function updateGlyphBench(panel) {
  const query = panel.querySelector('[type=search]').value
  const target = panel.querySelector('[type=number]').valueAsNumber
  panel.querySelector('[data-bills]').innerHTML = glyphBills(query, target)
}
