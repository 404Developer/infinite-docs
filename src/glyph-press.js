const steps = [
  ['Start with a full tray', 'Slot 2 holds a Print that reads “Oak”. The Press will use it before the blank Paper in slots 3 to 7.'],
  ['Open the Print', 'Choose blue, then call <code>p.newPage()</code>. It uses one Ink and takes the Print from slot 2. “Oak” stays red.'],
  ['The output is full', 'Add “ gate” in blue at column 4 on line 1. All six outputs are full, so <code>p.endPage()</code> returns false. The page stays open.'],
  ['Free one output slot', 'Collect the old Print from slot 8. Leave the current page open and keep the remaining Ink.'],
  ['Finish the same page', 'Retry <code>p.endPage()</code> once. It returns true and puts “Oak gate” in slot 8 without using more Ink or Paper.'],
]

function slot(number, item, label = item) {
  const image = item ? `<img src="./glyph/Glyph_${item}.png" width="40" height="40" alt="">` : ''
  return `<li data-slot="${number}" class="${item ? 'loaded' : 'empty'}" title="Slot ${number} · ${label}">
    <small>${number}</small>${image}<span>${label}</span></li>`
}

export function pressStep(step) {
  const [title, text] = steps[step]
  const open = step > 0 && step < 4
  const sheet = step === 0 ? slot(2, 'Print') : slot(2, null, 'Empty')
  const output = step === 3 ? slot(8, null, 'Empty') : slot(8, 'Print')
  const remaining = (start, item) => Array.from({ length: 5 }, (_, i) => slot(start + i, item)).join('')
  return `<div>
      <div class="glyphPressHead">
        <ol class="glyphTray" aria-label="Ink">${slot(1, 'Ink', step === 0 ? '2 Ink' : '1 Ink')}</ol>
        <div>${open ? `Page in progress · Cursor ${step === 1 ? 1 : 9}, 1
          <samp><span>Oak</span>${step === 1 ? '' : ' gate'}<i aria-hidden="true"></i></samp>` : 'No page in progress'}</div>
      </div>
      <h3>Paper or Print · 2–7</h3>
      <ol class="glyphTray" start="2" aria-label="Paper or Print">${sheet}${remaining(3, 'Paper')}</ol>
      <h3>Finished Prints · 8–13</h3>
      <ol class="glyphTray" start="8" aria-label="Finished Prints">${output}${remaining(9, 'Print')}</ol>
    </div>
    <div role="status"><strong>${step + 1} of ${steps.length} · ${title}</strong><p>${text}</p></div>`
}

export function glyphPressTray() {
  return `<section class="panel padded glyph glyphPress" data-glyph-press>
    <h2>The 13-slot Press tray</h2>
    <p>Move the slider to add a word to a Print and recover from a full output row.</p>
    <label>Press step<input type="range" min="1" max="${steps.length}" value="1" aria-valuetext="${steps[0][0]}"></label>
    <div class="glyphRoute">${pressStep(0)}</div>
  </section>`
}

export function updateGlyphPress(panel) {
  const slider = panel.querySelector('input')
  const step = slider.valueAsNumber - 1
  slider.setAttribute('aria-valuetext', steps[step][0])
  panel.querySelector('.glyphRoute').innerHTML = pressStep(step)
}
