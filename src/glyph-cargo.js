import { byItem } from './catalog.js'
import { picture } from './pictures.js'
import { list } from './ui.js'

const slots = Array.from({ length: 16 }, (_, i) => i + 1)

// The Dock and its Disk are separate drops. All occupied slots in this example are full.
export function dockPickup(start, load) {
  const order = slots.slice(start - 1).concat(slots.slice(0, start - 1))
  const free = load === 'full' ? [] : load === 'one' ? [start] : load === 'skip' ? order.slice(1) : order
  const [dock, disk] = free
  const result = !dock ? 'Both the Dock and the Disk fall to the ground.' :
    !disk ? `Dock in slot ${dock}. The Disk falls to the ground.` :
    `Dock in slot ${dock}. Disk in slot ${disk}.`
  const items = slots.map(slot => slot === dock ? 'Dock' : slot === disk ? 'Disk' : free.includes(slot) ? 'Empty' : 'Full')
  return { items, result }
}

function contents(slot, item) {
  const picture = item === 'Dock' ? 'Disk_Dock' : item === 'Disk' ? 'Disk' : ''
  return `<span>${slot}</span>${picture ? `<img src="./glyph/Glyph_${picture}.png" alt="${item}" width="38" height="38">` : item === 'Full' ? 'Full' : ''}`
}

export function glyphCargo() {
  const { items, result } = dockPickup(16, 'empty')
  return `<section class="panel padded glyph glyphCargo" data-glyph-cargo>
    <h2>Where will the Dock and Disk land?</h2>
    <p>Choose the Rover’s starting slot. The grid previews Cargo after digging up a Dock with one Disk inside.</p>
    <div class="glyphCargoPlan">
      <div class="glyphCargoSlots" role="group" aria-label="Starting cargo slot">
        ${list(slots, slot => `<button type="button" data-cargo-slot="${slot}" aria-label="Slot ${slot}"
          aria-pressed="${slot === 16}">${contents(slot, items[slot - 1])}</button>`)}
      </div>
      <div>
        <label>Cargo before digging<select>
          <option value="empty">All slots empty</option>
          <option value="skip">Starting slot full</option>
          <option value="one">Only starting slot free</option>
          <option value="full">All slots full</option>
        </select></label>
        <p role="status"><code>turtle.select(16)</code> ${result}</p>
      </div>
    </div>
  </section>`
}

export function updateGlyphCargo(panel, selected) {
  const start = Number(selected ?? panel.querySelector('[aria-pressed=true]').dataset.cargoSlot)
  const { items, result } = dockPickup(start, panel.querySelector('select').value)
  panel.querySelectorAll('[data-cargo-slot]').forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i + 1 === start))
    button.innerHTML = contents(i + 1, items[i])
  })
  panel.querySelector('[role=status]').innerHTML = `<code>turtle.select(${start})</code> ${result}`
}

// The server exercise starts after the Workbench has been fitted to the left arm.
const craftSteps = [
  ['Check the recipe', 'bench.craft(0, core)', 0, 'Slot 1 holds four Copper Bars and slot 2 holds two Cyan Crystals. The check leaves them in place. Slot 16 has room for two more cores.'],
  ['Fill slot 16', 'bench.craft(1, core)', 2, 'The Workbench adds two cores to the selected stack of 98. Slot 16 is now full. One batch of materials remains.'],
  ['Wrap to slot 1', 'turtle.craft(1, core)', 2, 'The Rover spends the last ingredients. Slot 16 stays selected, so the two new cores go into the newly empty slot 1.'],
  ['Try without ingredients', 'turtle.craft(1, core)', 0, 'The call returns false, “No matching recipes”. Cargo stays the same and the last count resets to zero.'],
]

export function craftSlots(step) {
  const items = { 16: ['Logic Cores', step === 0 ? 98 : 100] }
  if (step < 2) {
    items[1] = ['Copper Bars', step === 0 ? 4 : 2, 'Ingredient_Bar_Copper']
    items[2] = [step === 0 ? 'Cyan Crystals' : 'Cyan Crystal', step === 0 ? 2 : 1, 'Ingredient_Crystal_Cyan']
  } else items[1] = ['Logic Cores', 2]
  return list(slots, slot => {
    const [name, count, id] = items[slot] ?? []
    const icon = id ? picture(byItem.get(id)) : '<img src="./glyph/Glyph_Logic_Core.png" width="36" height="36" alt="">'
    return `<li aria-label="Slot ${slot}${slot === 16 ? ', selected' : ''} · ${name ? count + ' ' + name : 'Empty'}">
      <small>${slot}</small>${name ? icon + '<b>' + count + '</b>' : ''}</li>`
  })
}

function craftResult(step) {
  const [title, call, made, result] = craftSteps[step]
  return `<strong>${step + 1} of ${craftSteps.length} · ${title}</strong>
    <code>${call}</code><p>${result}</p><p>Last craft count · <strong>${made}</strong></p>`
}

export function glyphCraft() {
  return `<section class="panel padded glyph glyphCargo glyphCraft" data-glyph-craft>
    <h2>Where do the new cores go?</h2>
    <p>Move the slider to replay the server test. Slot 16 stays selected. The fitted Workbench and the Rover both make Logic Cores. In this preview, <strong>core</strong> means Glyph_Logic_Core.</p>
    <label>Crafting step<input type="range" min="1" max="${craftSteps.length}" value="1" aria-valuetext="${craftSteps[0][0]}"></label>
    <div class="glyphCargoPlan">
      <ol class="glyphCraftSlots" aria-label="Rover Cargo">${craftSlots(0)}</ol>
      <div role="status">${craftResult(0)}</div>
    </div>
  </section>`
}

export function updateGlyphCraft(panel) {
  const slider = panel.querySelector('input')
  const step = slider.valueAsNumber - 1
  slider.setAttribute('aria-valuetext', craftSteps[step][0])
  panel.querySelector('ol').innerHTML = craftSlots(step)
  panel.querySelector('[role=status]').innerHTML = craftResult(step)
}
