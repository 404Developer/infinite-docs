import { commandButton } from './glyph-handbook.js'
import { esc } from './ui.js'

// Each example starts on a fresh eight-column window.
const samples = [
  ['Wrap words', 'write("red birch")', 'red', 'birch', 'The second word fits on a fresh row. It starts at column 1 of row 2.'],
  ['Draw one line', 'term.write("red birch")', 'red birc', '', 'The first eight characters fit. The final h falls outside the window and row 2 stays empty.'],
  ['Split a long word', 'term.setCursorPos(6, 1)\nwrite("ABCDEFGHIJK")', '     ABC', 'DEFGHIJK', 'Start at column 6. The word is wider than eight cells, so ABC fills the first row and DEFGHIJK fills the second.'],
  ['Separate values', 'print("a", "b")', 'a\tb', '', 'The arrow marks the tab in column 2. It takes one cell, so b lands in column 3.'],
  ['Choose two spaces', 'print("a" .. "  " .. "b")', 'a  b', '', 'The two spaces occupy columns 2 and 3. The b lands in column 4.'],
]

function sampleGrid(index) {
  const [, code, top, bottom, note] = samples[index]
  const text = top.padEnd(8) + bottom.padEnd(8)
  const cells = Array.from(text, char => `<span>${char === '\t' ? '⇥' : esc(char)}</span>`).join('')
  return `<code>${esc(code)}</code><div class="glyphCells" aria-hidden="true">${cells}</div><p>${note}</p>`
}

export function glyphWindow() {
  return `<section class="panel padded glyph glyphWindow" data-glyph-window>
    <h2>Try an eight-cell window</h2>
    <label>Text layout<select>${samples.map(([label]) => `<option>${label}</option>`).join('')}</select></label>
    <div role="status">${sampleGrid(0)}</div>
  </section>`
}

export function updateGlyphWindow(panel) {
  panel.querySelector('[role=status]').innerHTML = sampleGrid(panel.querySelector('select').selectedIndex)
}

function sharedWall(step) {
  const rows = ['', '', '        ABC', step === 2 ? '               END' : '', '']
  const cursor = [2 * 18 + 11, 3 * 18 + 15, -1][step]
  const cells = rows.map(row => row.padEnd(18)).join('')
  const notes = [
    'ABC starts in column 9 of row 3. The A ends the left tile. BC starts the right tile and the cursor is at (12, 3).',
    'ABC stays put. The right Terminal moves the cursor to (16, 4). This is the position to save.',
    'The left Terminal uses the saved position. END fills columns 16 to 18 of row 4 and ABC stays on row 3.',
  ]
  return `<div class="glyphJoined" aria-hidden="true">${Array.from(cells, (char, i) =>
    `<span${i === cursor ? ' class="pen"' : ''}>${char}</span>`).join('')}</div><p>${notes[step]}</p>`
}

export function glyphPanels() {
  return `<section class="panel padded glyph glyphWindow" data-glyph-panels>
    <h2>Follow the cursor across two tiles</h2>
    <p>The centre line marks the join. The diagram shows character positions on the normal grid.</p>
    <label>Wall state<select>
      <option>1. Write ABC</option>
      <option>2. Move the cursor</option>
      <option>3. Write END after loading</option>
    </select></label>
    <div role="status">${sharedWall(0)}</div>
  </section>`
}

export function updateGlyphPanels(panel) {
  panel.querySelector('[role=status]').innerHTML = sharedWall(panel.querySelector('select').selectedIndex)
}

const options = (count, selected, step = 1) => Array.from({ length: count }, (_, i) => {
  const n = (i + 1) * step
  return `<option${n === selected ? ' selected' : ''}>${n}</option>`
}).join('')

// DisplayWall.Grid rounds the whole glass, then assigns each panel its slice.
export function wallMetrics(columns, rows, scale, column, row, fine = false) {
  const width = fine ? Math.floor(29 / scale) * columns : Math.round((64 * columns - 20) / (6 * scale))
  const height = fine ? Math.floor(12 / scale) * rows : Math.round((64 * rows - 20) / (9 * scale))
  const left = Math.floor(width * (column - 1) / columns)
  const top = Math.floor(height * (row - 1) / rows)
  return {
    width, height, x: left + 1, y: top + 1,
    tileWidth: Math.floor(width * column / columns) - left,
    tileHeight: Math.floor(height * row / rows) - top,
  }
}

function tiles(columns, rows, column, row) {
  return Array.from({ length: columns * rows }, (_, i) => {
    const c = i % columns + 1, r = Math.floor(i / columns) + 1
    return `<label>
      <input type="radio" name="tile" value="${c},${r}" aria-label="Tile ${i + 1}, column ${c}, row ${r}"${c === column && r === row ? ' checked' : ''}>
      <span>${i + 1}</span>
    </label>`
  }).join('')
}

function reading(columns, rows, scale, column, row, fine) {
  const { width, height, tileWidth, tileHeight, x, y } = wallMetrics(columns, rows, scale, column, row, fine)
  return `<strong>${width} × ${height} characters</strong> on the wall · ${tileWidth} × ${tileHeight} on this tile
    <p>Tile ${(row - 1) * columns + column} covers X ${x}–${x + tileWidth - 1} and Y ${y}–${y + tileHeight - 1}.
    On a Gilded Display, touching its top-left corner sends <strong>(${x}, ${y})</strong>.
    Its bottom-right corner sends <strong>(${x + tileWidth - 1}, ${y + tileHeight - 1})</strong>.</p>`
}

export function glyphWallPlanner() {
  return `<section class="panel padded glyph benchPlanner glyphWall" data-glyph-wall>
    <h2>Plan a Display wall</h2>
    <div class="benchInputs">
      <label>Tiles across<select name="columns">${options(32, 2)}</select></label>
      <label>Tiles down<select name="rows">${options(32, 1)}</select></label>
      <label>Text scale<select name="scale">${options(10, 1, 0.5)}</select></label>
      <label>Character grid<select name="fine"><option value="0">Normal</option><option value="1">Fine</option></select></label>
    </div>
    <p>The default limit is 8 tiles across and 6 down. Check your server’s limits and enter the size of one joined wall. Larger rectangles can split into separate screens.</p>
    <p>Pick a tile by number, or by column and row if the wall is wider than 8 or taller than 6. As you face the wall, count from (1, 1) at the top left of the whole wall. The numbers continue across tile edges.</p>
    <div data-tile-picker class="glyphTiles" role="group" aria-label="Display tiles" style="--cols:2">${tiles(2, 1, 2, 1)}</div>
    <div role="status">${reading(2, 1, 1, 2, 1, false)}</div>
    <p>Raising the server limit alone kept the test wall intact. Changing the actual grid size clears the entire wall. Set the grid in Lua with a Display on the right, then send the scale command.</p>
    <p><code data-grid-code>peripheral.wrap("right").setFineGrid(false)</code></p>
    <div data-scale-command>${commandButton('monitor scale right 1')}</div>
  </section>`
}

export function updateGlyphWall(panel, changed) {
  const value = name => Number(panel.querySelector('[name="' + name + '"]').value)
  const columns = value('columns'), rows = value('rows')
  const grid = panel.querySelector('[data-tile-picker]')
  const cell = grid.querySelector('input:checked')
  const [c, r] = cell ? cell.value.split(',').map(Number) : [value('tileColumn'), value('tileRow')]
  const column = Math.min(columns, c), row = Math.min(rows, r)
  if (changed === 'columns' || changed === 'rows') {
    const large = columns > 8 || rows > 6
    grid.className = large ? 'benchInputs' : 'glyphTiles'
    grid.style.setProperty('--cols', columns)
    grid.innerHTML = large
      ? `<label>Tile column<select name="tileColumn">${options(columns, column)}</select></label>
         <label>Tile row<select name="tileRow">${options(rows, row)}</select></label>`
      : tiles(columns, rows, column, row)
  }
  const fine = Boolean(value('fine'))
  panel.querySelector('[role=status]').innerHTML = reading(columns, rows, value('scale'), column, row, fine)
  panel.querySelector('[data-grid-code]').textContent = 'peripheral.wrap("right").setFineGrid(' + fine + ')'
  if (changed === 'scale') panel.querySelector('[data-scale-command]').innerHTML = commandButton('monitor scale right ' + value('scale'))
}
