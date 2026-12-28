import { esc } from './ui.js'

// The server example leaves column 1 transparent. Each mark is one cell.
const strokes = [
  ['   ', 'Start with a blank picture. Leave the first cell empty.'],
  ['  0', 'Left-click cell 3 with the default white brush.'],
  ['  0', 'Left-click orange at the top right of the palette. The canvas stays the same.'],
  [' 10', 'Left-click cell 2 with the orange brush.'],
  ['  0', 'Right-click cell 2 to erase the orange mark.'],
  [' 10', 'Choose Undo to bring back orange. Save the picture, then quit.'],
]
const colours = { ' ': 'Transparent', 0: 'White', 1: 'Orange' }

export function paintStep(n) {
  const [row, action] = strokes[n]
  const cells = [...row].map((key, i) =>
    `<span><b class="paint${colours[key]}" aria-hidden="true"></b>${i + 1} · ${key === ' ' ? 'Empty' : colours[key]}</span>`,
  ).join('')
  return `<div class="glyphPixels">${cells}</div>
    <p><strong>Step ${n} of ${strokes.length - 1}</strong> · ${action}</p>`
}

export function glyphPaint() {
  const end = strokes.length - 1
  return `<section class="panel padded glyph glyphPaint" data-glyph-paint>
    <h2>First row of crest.nfp</h2>
    <p>Move the slider back to the start to follow the brush strokes. The checkerboard marks a transparent cell.</p>
    <div role="status">${paintStep(end)}</div>
    <label>Paint step<input type="range" min="0" max="${end}" value="${end}"></label>
  </section>`
}

export function updateGlyphPaint(panel) {
  panel.querySelector('[role=status]').innerHTML = paintStep(panel.querySelector('input').valueAsNumber)
}

export function glyphSign({ text, foreground, background }) {
  return `<figure class="glyph glyphSign">
    <div aria-hidden="true">${esc(text)}</div>
    <figcaption>One row of coloured text
      <dl><dt>text</dt><dd>${esc(text)}</dd>
        <dt>foreground</dt><dd>${esc(foreground)}</dd>
        <dt>background</dt><dd>${esc(background)}</dd></dl>
    </figcaption>
  </figure>`
}
