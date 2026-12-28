import { list } from './ui.js'

const models = ['Rover', 'Quarry Rover', 'Orchard Rover', 'Gilded Rover']
const bands = ['Plain', 'Rainbow', 'Trans pride']
const colours = ['White', 'Orange', 'Magenta', 'Light Blue', 'Yellow', 'Lime', 'Pink', 'Gray',
  'Light Gray', 'Cyan', 'Purple', 'Blue', 'Brown', 'Green', 'Red', 'Black']
const pigments = ['White Petals', 'Orange Petals', null, 'Azure Petals', 'Yellow Petals', null, 'Pink Petals', 'Storm Petals',
  null, 'Cyan Petals', 'Purple Petals', 'a Blue Crystal', null, 'Green Petals', 'Red Petals', 'Black Petals']

// GlyphPalette.NATIVE, in the same order as the chassis models.
const hex = ['e6f7ed', 'ffac4c', 'ef84df', '86caff', 'ffdf68', '95de55', 'ffa2b0', '758487',
  'beccca', '26ddd5', 'be8dfa', '6888ed', 'b98265', '50b968', 'fe756a', '0b1216']
const palette = hex.map(value => value.match(/../g).map(byte => parseInt(byte, 16)))

export function mixPigments(slots) {
  const inks = slots.map(i => palette[i])
  // PigmentMix rounds down each channel before restoring average brightness.
  // Match the game's single-precision arithmetic near a byte boundary.
  const mean = channel => inks.reduce((sum, ink) => sum + channel(ink), 0) / inks.length
  const channels = [0, 1, 2].map(i => Math.floor(mean(ink => ink[i])))
  const brightness = Math.fround(mean(ink => Math.max(...ink)))
  const peak = Math.max(...channels)
  const rgb = channels.map(n => Math.floor(Math.fround(Math.fround(n * brightness) / peak)))
  const distances = palette.map(ink => ink.reduce((sum, n, i) => sum + (n - rgb[i]) ** 2, 0))
  const nearest = distances.indexOf(Math.min(...distances))
  return { rgb: '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join(''), enamel: colours[nearest], hex: '#' + hex[nearest] }
}

function swatches(slots) {
  const { rgb, enamel, hex } = mixPigments(slots)
  const chip = (label, value) => `<div>
    <svg width="48" height="48" aria-hidden="true"><rect width="48" height="48" rx="8" fill="${value}"/></svg>
    <span>${label}<strong>${value}</strong></span></div>`
  return chip('Saved RGB', rgb) + chip(enamel + ' enamel', hex)
}

function pigmentMixer() {
  const initial = [14, 11]
  const picker = i => `<label>Pigment ${i + 1}<select>
    ${i ? '<option value="-1">Empty</option>' : ''}
    ${colours.map((colour, n) => `<option value="${n}"${initial[i] === n ? ' selected' : ''}>${colour}</option>`).join('')}
  </select></label>`
  return `<section class="panel padded glyph benchPlanner" data-glyph-mix>
    <h2>Mix pigments in Cargo</h2>
    <p>Try up to three pigment slots here. Each filled slot contributes one unit. Choose Red in the third slot to see how the shade changes.</p>
    <div class="benchInputs">${[0, 1, 2].map(picker).join('')}</div>
    <div role="status" class="glyphSwatches">${swatches(initial)}</div>
    <p>Use Refit for a packed Pocket or Rover. For a <a href="#guide/glyph-colours">writable Disk</a>, use <code>turtle.craft(1)</code>. Leave the Stick out when mixing paint.</p>
  </section>`
}

export function updateGlyphMix(panel) {
  const slots = Array.from(panel.querySelectorAll('select'), s => Number(s.value)).filter(i => i >= 0)
  panel.querySelector('[role=status]').innerHTML = swatches(slots)
}

export function finishPreview(model, colour, band) {
  const name = colours[colour]
  // Coat numbers skip the unpainted chassis at the start of each set.
  const path = './glyph/workshop/Coat' + (1 + colour + 17 * band) + '_' + model + '.png'
  const pigment = (pigments[colour] ? pigments[colour] + ' or ' : '') + (name === 'Orange' ? 'an ' : 'a ') + name + ' Lattice paintball'
  const parts = ['One Stick removes existing bands.', 'One Stick plus Red, Orange, Yellow, Green, Blue and Purple.',
    'One Stick plus Azure, Pink and White.'][band]
  return `<img width="240" height="240" src="${path}" alt="${name} ${models[model]}, ${bands[band]}">
    <div><strong>${name} ${models[model]}</strong>
    <p>Dye Rover with ${pigment}.</p>
    <strong>${bands[band]}</strong><p>${parts}</p></div>`
}

export function glyphFinishes() {
  const options = (names, selected) => list(names, name =>
    `<option${name === selected ? ' selected' : ''}>${name}</option>`)
  return `<section class="panel padded glyph benchPlanner" data-glyph-finish>
    <h2>Preview the finish</h2>
    <div class="benchInputs">
      <label>Model<select name="model">${options(models, 'Quarry Rover')}</select></label>
      <label>Colour<select name="colour">${options(colours, 'Light Blue')}</select></label>
      <label>Bands<select name="band">${options(bands, 'Plain')}</select></label>
    </div>
    <div class="glyphCoat" role="status">${finishPreview(1, 3, 0)}</div>
    <small>Model preview · Dye the panels on this Rover. Refit the bands in another Rover’s Cargo.</small>
  </section>${pigmentMixer()}`
}

export function updateGlyphFinish(panel) {
  const index = name => panel.querySelector('[name="' + name + '"]').selectedIndex
  panel.querySelector('[role=status]').innerHTML = finishPreview(index('model'), index('colour'), index('band'))
}
