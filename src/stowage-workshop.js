import items from '../data/stowage.json' with { type: 'json' }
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

function ingredients(entries) {
  return list(entries, ([id, count]) => `<span>${count}× ${link('#item/' + id, esc(materials[id]))}</span>`)
}

function part({ id, name, description, inputs }) {
  return `<li><img src="./stowage/${id}.png" width="54" height="54" alt=""><div>
    <strong>${esc(name)}</strong><small>${esc(id)}</small>
    ${inputs ? '<p class="stowageInputs">' + ingredients(inputs) + '</p>' : ''}
    <p>${esc(description)}</p></div></li>`
}

export function stowageBench() {
  const totals = new Map()
  for (const { inputs } of items)
    for (const [id, count] of inputs ?? []) totals.set(id, (totals.get(id) ?? 0) + count)
  return `<section class="stowageBench">
    <h2>Workbench → Tinkering</h2>
    <p>These materials cover one of each craft, including Pickup.</p>
    <p class="stowageInputs">${ingredients([...totals])}</p>
    <ul>${list(items.filter(item => item.inputs), part)}</ul>
    <h2>In-place upgrade</h2>
    <ul>${list(items.filter(item => !item.inputs), part)}</ul>
  </section>`
}
