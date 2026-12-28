const limit = 16
const sheetOptions = Array.from({ length: limit }, (_, i) =>
  `<option value="${i + 1}">${i ? 'Folio · ' + (i + 1) + ' pages' : 'Print · 1 page'}</option>`
).join('')

export function bindingPlan(held, next) {
  const total = held + next
  const pages = held === 1 ? '1 page' : held + ' pages'
  let add
  if (!next) add = 'Put a Print or Folio in the next slot to add pages.'
  else if (next < 0) add = 'A sealed Journal cannot supply pages.'
  else if (total > limit) add = total + ' pages would exceed the 16-page limit. Choose a smaller group.'
  else add = `One Fibre joins both items into a ${total}-page Folio. The added pages start at page ${held + 1}.`
  return `<div class="glyphBinding"><img src="./glyph/Glyph_Folio.png" width="52" height="52" alt="">
      <div><strong>Add pages</strong><p>${add}</p></div></div>
    <div class="glyphBinding"><img src="./glyph/Glyph_Journal.png" width="52" height="52" alt="">
      <div><strong>Bind journal now</strong><p>One Fibre and one Leather seal ${pages}. Any pages in the next slot stay separate.</p></div></div>`
}

export function glyphReader() {
  return `<section class="panel padded glyph benchPlanner glyphReader" data-glyph-reader>
    <h2>Plan a binding</h2>
    <p>Choose what’s in the two hotbar slots. Compare what each button would do with those same items.</p>
    <div class="benchInputs">
      <label>Held item<select name="held">${sheetOptions}</select></label>
      <label>Next hotbar slot<select name="next">${sheetOptions}
        <option value="0">Empty slot</option><option value="-1">Sealed Journal</option>
      </select></label>
    </div>
    <div role="status">${bindingPlan(1, 1)}</div>
  </section>`
}

export function updateGlyphReader(panel) {
  const pages = name => Number(panel.querySelector('[name="' + name + '"]').value)
  panel.querySelector('[role=status]').innerHTML = bindingPlan(pages('held'), pages('next'))
}

// Multiple pages span strengths 1 through 15. The turn pulse is independent.
export function standReading(pages, page) {
  if (pages <= 1) return pages === 0 ? 0 : 15
  return 1 + Math.floor(14 * (page - 1) / (pages - 1))
}

function standResult(pages, page) {
  const position = pages === -1 ? 'Pocket Terminal' : pages === 0 ? 'Empty' : 'Page ' + page + ' of ' + pages
  const turn = pages > 1 ? 'Turning a page briefly sends strength 15. The comparator keeps the reading above.' : 'There is no page to turn.'
  return `<strong>${position} · Comparator ${standReading(pages, page)}</strong><p>${turn}</p>`
}

export function glyphStand() {
  const books = Array.from({ length: limit - 1 }, (_, i) =>
    `<option value="${i + 2}"${i === 1 ? ' selected' : ''}>Book · ${i + 2} pages</option>`
  ).join('')
  return `<section class="panel padded glyph benchPlanner glyphReader" data-glyph-stand>
    <h2>Check a Script Stand signal</h2>
    <div class="benchInputs">
      <label>Stand contents<select name="contents">
        <option value="0">Empty</option>
        <option value="-1">Pocket Terminal</option>
        <option value="1">Single page</option>
        ${books}
      </select></label>
      <label>Open page<input type="range" min="1" max="3" value="2" name="page"></label>
    </div>
    <div class="glyphBinding">
      <img src="./glyph/Glyph_Script_Stand.png" width="52" height="52" alt="">
      <div role="status">${standResult(3, 2)}</div>
    </div>
  </section>`
}

export function updateGlyphStand(panel, input) {
  const pages = Number(panel.querySelector('select').value)
  const slider = panel.querySelector('input')
  slider.closest('label').hidden = pages <= 1
  slider.max = Math.max(1, pages)
  if (input !== slider) slider.value = '1'
  panel.querySelector('[role=status]').innerHTML = standResult(pages, slider.valueAsNumber)
}
