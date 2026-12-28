import { esc, list } from './ui.js'
import groups from '../data/glyph.json' with { type: 'json' }

const pairs = [
  ['Rig71', 'Quarry Rover', 'Rift Radio', 'Pickaxe', 'Right Pickaxe swings.'],
  ['Rig28', 'Orchard Rover', 'Hoe', 'Chime', 'Left Hoe swings.'],
  ['Rig93', 'Gilded Rover', 'Workbench', 'Sword', 'Right Sword swings.'],
  ['Rig45', 'Rover', 'Hatchet', 'Shovel', 'Left Hatchet swings.'],
]

const motion = [
  ['Rover', 'Wheels and treads move together.'],
  ['Quarry_Rover', 'Travels with a Pickaxe on the right.'],
  ['Orchard_Rover', 'Travels with a Hoe on the right.'],
  ['Gilded_Rover', 'Travels with a Sword on the right.'],
  ['Press', 'The sheet feeds through as a page finishes.'],
  ['Chime', 'The cone pulses when a sound plays.'],
  ['Radio', 'The beacon dips and three indicator lights move as the Radio transmits.'],
  ['Link_Port', 'The contact lifts on transmit and when you choose Hide or Share.'],
  ['Rift_Radio', 'The crystal hovers and spins even at rest.'],
  ['Rune_Relay', 'The front dial spins on submission of an approved instruction. Operator only.'],
  ['Disk_Dock', 'The Disk slides into the tray. Green means the Dock can read it.'],
  ['Link_Plate', 'Four cyan lights pulse in order when the plate sends a message.'],
  ['Print_Frame', 'The brass clips shift when you insert a Print or turn a page.'],
  ['Script_Stand', 'Load a Journal or a Pocket Terminal to trigger the stand. The clips lift and the foot gem moves on a page turn.'],
  ['Lenskeeper_Head', 'The turquoise eye scans the room.'],
  ['Archivist_Head', 'The ceramic brows move as the Archivist looks around.'],
]

const boot = {
  Terminal: 'The switch presses in and two lamps rise. The screen stays fixed.',
  Gilded_Terminal: 'Watch the two side vents move as the lamps rise.',
  Runic_Terminal: 'The top seal spins as the switch moves. Operator only.',
}

const models = [
  ['Computers and screens', [
    ['Terminal', 'console'], ['Gilded_Terminal', 'tabs'], ['Runic_Terminal', 'runic'], ['Logic_Core', 'recipes'],
    ['Pocket_Terminal', 'console'], ['Gilded_Pocket_Terminal', 'equipment'], ['Display', 'display'], ['Gilded_Display', 'display'],
  ]],
  ['Connections and storage', [
    ['Signal_Relay', 'devices'], ['Data_Cable', 'plate'], ['Field_Case', 'case'], ['Archive_Disk', 'archive'],
  ]],
  ['Writable Disks', groups['Writable Disks'].map(({id}) => [id.slice(6), 'colours', id === 'Glyph_Disk' ? 'Original blue Disk' : ''])],
  ['Printing and binding', [
    ['Paper', 'press'], ['Ink', 'press'], ['Print', 'reader'], ['Folio', 'reader'], ['Journal', 'reader'], ['Copper_Sign', 'sign'],
  ]],
]

function clip(id, name, description, { equipment = '', guide } = {}) {
  const label = `<strong>${esc(name)}</strong>`
  const path = './glyph/workshop/' + id
  return `<li>
    <button type="button" data-glyph-clip aria-label="Play ${esc(name)} ${equipment ? 'tool' : 'motion'} preview">
      <video muted playsinline preload="none" width="320" height="320" aria-hidden="true"
        poster="${path}.png" src="${path}.mp4"></video>
      <span>Play</span>
    </button>
    ${guide ? `<a href="#guide/glyph-${guide}">${label}</a>` : label}${equipment}<small>${esc(description)}</small>
  </li>`
}

function model([id, guide, note]) {
  const name = id.replaceAll('_', ' ')
  if (boot[id]) return clip(id, name, boot[id], { guide })
  return `<li><a href="#guide/glyph-${guide}">
    <img src="./glyph/workshop/${id}.png" loading="lazy" width="320" height="320" alt="">
    <strong>${esc(name)}</strong></a>${note ? '<small>' + esc(note) + '</small>' : ''}
  </li>`
}

export function glyphWorkshop() {
  return `<section class="glyph glyphWorkshop">
    <h2>Four ways to fit a Rover</h2>
    <p><a href="#guide/glyph-finishes">Try all four chassis with different colours and bands</a></p>
    <p>Choose a picture to play its silent clip once. Choose it again to pause. The sides below match the Rover’s equipment slots.</p>
    <ul>${list(pairs, ([id, name, left, right, action]) => clip(id, name, action, {
      equipment: `<small>Left · ${esc(left)}<br>Right · ${esc(right)}</small>`,
    }))}</ul>
    <h2>Moving parts</h2>
    <p>Local server tests confirmed two cycles of loading, sending messages, playing a Chime note, finishing a Print and starting all three Terminals. Two simulated visitors received the motion and return to rest for the Disk Dock, Radio, Chime, Press and Gilded Terminal. Separate file checks matched the animations to the model parts and checked that each keyframe falls within its animation’s duration. Appearance and timing need separate checks in the game client. The clips are silent, and Chime playback still needs a listening check.</p>
    <ul>${list(motion, ([id, action]) => clip(id, id.replaceAll('_', ' '), action))}</ul>
    <p role="status"></p>
    ${list(models, ([heading, items]) => `<h2>${heading}</h2><ul>${list(items, model)}</ul>`)}
  </section>`
}

export async function playGlyphClip(button) {
  const panel = button.closest('.glyphWorkshop')
  const video = button.querySelector('video')
  const status = panel.querySelector('[role=status]')
  status.textContent = ''
  if (!video.paused) return video.pause()
  for (const other of panel.querySelectorAll('video')) if (!other.paused) other.pause()
  if (video.ended) video.currentTime = 0
  const label = button.querySelector('span')
  const name = button.getAttribute('aria-label').split(' ').slice(1).join(' ')
  const update = () => {
    label.textContent = video.paused ? 'Play' : 'Pause'
    button.setAttribute('aria-label', label.textContent + ' ' + name)
  }
  video.onplay = video.onpause = update
  try {
    await video.play()
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = 'This browser couldn’t play the clip. The caption describes the motion.'
    update()
  }
}
