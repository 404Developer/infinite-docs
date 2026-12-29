import items from '../data/stowage.json' with { type: 'json' }
import { byItem, label } from './catalog.js'
import { materials } from './stowage.js'
import { esc, link, list } from './ui.js'

export function stowageLayout() {
  const stores = [
    ['Drawer', 'Room for 40 ore'],
    ['Store_Controller', 'Hold the Return Tag'],
    ['Field_Chest', '16 torches'],
  ]
  return `<figure class="stowageSetup">
    <div>${list(stores, ([id, detail]) => `<div>
      <img src="./stowage/${id}.png" alt="" width="320" height="320">
      <strong>${id.replaceAll('_', ' ')}</strong><small>${detail}</small>
    </div>`)}</div>
    <figcaption>Example layout. Place all three blocks in a row with no gaps. The controller can also reach stores directly above or below it.</figcaption>
  </figure>`
}

export function stowageBench(rows = items) {
  const names = new Map(rows.map(item => [item.id, item.name]))
  const totals = new Map()
  for (const { inputs } of rows)
    for (const [id, count] of inputs ?? []) totals.set(id, (totals.get(id) ?? 0) + count)

  function ingredients(entries) {
    return list(entries, ([id, count]) => {
      // Only existing catalogue entries have item pages. Never create a reference
      // item for a development dependency just to display its name.
      const known = byItem.get(id)
      const name = esc(names.get(id) ?? materials[id] ?? known?.name ?? label(id))
      return `<span>${count}× ${known ? link('#item/' + id, name) : name}</span>`
    })
  }
  function part({ id, name, description, inputs, output }) {
    return `<li><img src="./stowage/${id}.png" width="54" height="54" alt=""><div>
      <strong>${output ? output + '× ' : ''}${esc(name)}</strong><small>${esc(id)}</small>
      ${inputs ? '<p class="stowageInputs">' + ingredients(inputs) + '</p>' : ''}
      <p>${esc(description)}</p></div></li>`
  }
  const other = rows.filter(item => !item.inputs)
  return `<section class="stowageBench">
    <h2>Workbench → Tinkering</h2>
    <p>These are the direct ingredients for one batch of each recipe.</p>
    <p class="stowageInputs">${ingredients([...totals])}</p>
    <ul>${list(rows.filter(item => item.inputs), part)}</ul>
    ${other.length ? '<h2>No Workbench recipe</h2><ul>' + list(other, part) + '</ul>' : ''}
  </section>`
}
