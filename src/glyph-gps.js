import { commandButton } from './glyph-handbook.js'
import { icon } from './ui.js'

// Same station offsets as GlyphTests, with each Radio mounted on top for easy console access.
const stations = [
  ['Host A', 0, 0, 0],
  ['Host B', 10, 0, 0],
  ['Host C', 0, 0, 6],
  ['Host D', 10, 3, 6],
  ['Receiver', 4, 2, 3],
]

function planContents(x, y, z) {
  if (![x, y, z].every(Number.isSafeInteger)) return { status: 'Enter whole block coordinates for X, Y and Z.' }
  if (y < 0 || y > 315) return { status: 'Choose a first Terminal at Y 0 to 315. Host D’s Radio sits four blocks above the first Terminal.' }
  if (stations.some(([, dx, , dz]) => Math.abs(x + dx) >= 1e9 || Math.abs(z + dz) >= 1e9))
    return { status: 'The plan is outside GPS range. Each coordinate must be less than a billion blocks from zero.' }
  const positions = stations.map(([name, dx, dy, dz]) => ({
    name, terminal: [x + dx, y + dy, z + dz], radio: [x + dx, y + dy + 1, z + dz],
  }))
  const status = `<table class="glyphShell">
    <caption>Block positions (X, Y, Z)</caption>
    <thead><tr><th scope="col">Station</th><th scope="col">Terminal</th><th scope="col">Radio</th></tr></thead>
    <tbody>${positions.map(({ name, terminal, radio }) =>
      `<tr><th scope="row">${name}</th><td>${terminal.join(', ')}</td><td>${radio.join(', ')}</td></tr>`
    ).join('')}</tbody>
  </table>`
  const commands = positions.slice(0, 4).map(({ name, radio }) =>
    `<li><strong>${name}</strong>${commandButton('gps host ' + radio.join(' '), true)}</li>`
  ).join('')
  return { status, commands }
}

export function gpsPlan(x, y, z) {
  const { status, commands } = planContents(x, y, z)
  return `<div role="status">${status}</div>
  <details${commands ? '' : ' hidden'}>
    <summary>Copy host commands with Radio coordinates${icon('ChevronDown')}</summary>
    <p>These commands use a Radio one block above each Terminal. Send each command on the matching host. For a Rover, park first and send <kbd>gps host</kbd> to read the position of the Radio on top or in front. Choose <strong>Stop</strong> before moving.</p>
    <ul>${commands ?? ''}</ul>
  </details>`
}

export function glyphGpsPlanner() {
  return `<section class="panel padded glyph benchPlanner glyphGps" data-glyph-gps>
    <h2>Plan four GPS hosts and a receiver</h2>
    <p>This plan uses four stationary Terminals and a fifth as the receiver. Put a Radio on top of each. Send <kbd>gps local</kbd> on Host A and enter that Terminal’s coordinates below. Leave room for ten blocks along positive X and six along positive Z.</p>
    <div class="benchInputs">
      <label>Host A X<input type="number" name="x" step="1" value="100"></label>
      <label>Host A Y<input type="number" name="y" min="0" max="315" step="1" value="79"></label>
      <label>Host A Z<input type="number" name="z" step="1" value="100"></label>
    </div>
    ${gpsPlan(100, 79, 100)}
  </section>`
}

export function updateGlyphGps(panel) {
  const coordinate = name => panel.querySelector('[name="' + name + '"]').valueAsNumber
  const { status, commands } = planContents(coordinate('x'), coordinate('y'), coordinate('z'))
  panel.querySelector('[role=status]').innerHTML = status
  panel.querySelector('details').hidden = !commands
  panel.querySelector('ul').innerHTML = commands ?? ''
}
