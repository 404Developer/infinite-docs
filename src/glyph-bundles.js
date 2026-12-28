const white = 1, lime = 32, red = 16384, black = 32768
const channels = [
  [white, 'White'], [black, 'Black'], [red, 'Red'], [lime, 'Lime'],
]
const stages = [
  [white | black, 0, 'The sender switches on white and black.'],
  [white | black, red, 'The receiver adds red as its reply.'],
  [lime, red, 'The sender replaces white and black with lime.'],
  [lime, 0, 'The receiver clears red. Lime is still on.'],
  [0, 0, 'Clear the sender to switch off the last colour.'],
]

export function bundleStep(n) {
  const [left, right, action] = stages[n]
  const wire = left | right
  const active = channels.filter(([bit]) => bit & wire).map(([, name]) =>
    `<span class="bundle${name}">${name}</span>`).join('')
  return `<div class="glyphOutputs"><span>Left sends <b>${left}</b></span><span>Right sends <b>${right}</b></span></div>
    <div class="glyphChannels"><strong>Wire reads ${wire}</strong>${active || '<span class="bundleOff">All off</span>'}</div>
    <p>Step ${n + 1} of ${stages.length} · ${action}</p>`
}

export function glyphBundles() {
  const computer = '<img src="./glyph/Glyph_Terminal.png" alt="">'
  const wire = '<img src="./icons/Signals_Bundled_Wire.png" alt="">'
  return `<section class="panel padded glyph glyphBundles" data-glyph-bundles>
    <h2>Follow the colours on the wire</h2>
    <p>Drag the slider or use the arrow keys to step through the exchange. Each colour counts once, even if both ends send it.</p>
    <div class="glyphWiring">${computer}${wire.repeat(3)}${computer}</div>
    <div role="status">${bundleStep(0)}</div>
    <label>Signal step<input type="range" min="1" max="${stages.length}" value="1"></label>
  </section>`
}

export function updateGlyphBundles(panel) {
  panel.querySelector('[role=status]').innerHTML = bundleStep(panel.querySelector('input').valueAsNumber - 1)
}
