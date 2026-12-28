const beds = {
  dirt: 'Bare dirt · 2 packets left',
  tilled: 'Tilled dirt · 2 packets left',
  wheat: 'Wheat planted · 1 packet left',
}

export function placeWheat(bed, slot) {
  if (slot === 1 && bed === 'dirt')
    return ['dirt', 'False. The seeds need tilled soil. Try the empty slot first.']
  if (slot === 2 && bed === 'dirt')
    return ['tilled', 'True. Selecting an empty slot lets the Hoe till the dirt. Now use the seeds.']
  if (slot === 1 && bed === 'tilled')
    return ['wheat', 'True. The Rover plants one packet. Try the seeds again to check the spare.']
  if (slot === 2 && bed === 'tilled')
    return ['tilled', 'False. The soil is already tilled. Choose the seeds.']
  if (bed === 'wheat' && slot)
    return ['wheat', 'False. Wheat already occupies this space. The spare packet stays in Cargo.']
  return ['dirt', 'Choose a slot to try planting or tilling.']
}

function reading([bed, message]) {
  return `<strong>${beds[bed]}</strong><p>${message}</p>`
}

export function glyphWheat() {
  return `<section class="panel padded glyph glyphWheat" data-bed="dirt">
    <h2>Try the two cargo slots</h2>
    <p>Each choice previews one call to <code>turtle.place()</code> with that slot selected.</p>
    <div class="tools">
      <button class="button" type="button" data-wheat-slot="1">Slot 1 · Wheat Seeds</button>
      <button class="button" type="button" data-wheat-slot="2">Slot 2 · Empty</button>
      <button class="button" type="button" data-wheat-slot="0">Reset bed</button>
    </div>
    <div class="glyphBed"><img src="./glyph/Glyph_Orchard_Rover.png" alt="" width="72" height="72">
      <div role="status">${reading(placeWheat('dirt', 0))}</div>
    </div>
  </section>`
}

export function updateGlyphWheat(button) {
  const panel = button.closest('.glyphWheat')
  const result = placeWheat(panel.dataset.bed, Number(button.dataset.wheatSlot))
  panel.dataset.bed = result[0]
  panel.querySelector('[role=status]').innerHTML = reading(result)
}
