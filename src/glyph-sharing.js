import { list } from './ui.js'

// The sample cable enters the back. Only the Chime and Display have network names.
const faces = [
  ['Bottom', 'Empty'],
  ['Top', 'Empty'],
  ['Back', 'Network connection'],
  ['Front', 'speaker', 'speaker_7k'],
  ['Left', 'monitor', 'monitor_3c'],
  ['Right', 'Empty'],
]

export function glyphSharing() {
  return `<section class="panel padded glyph glyphSharing" data-glyph-sharing>
    <h2>Try the far Link Port</h2>
    <p>The copper socket marks Front. Choose <strong>Hide</strong> beside the speaker, then <strong>Share</strong> to reconnect it. Your network names will differ from these examples.</p>
    <table aria-label="Faces of the far Link Port">
      <thead><tr><th scope="col">Face</th><th scope="col">Device</th><th scope="col">Network Name</th>
        <th scope="col">Access</th><th scope="col">Action</th></tr></thead>
      <tbody>${list(faces, ([face, device, name = '']) =>
        `<tr>
          <th scope="row">${face}</th>
          <td>${device}</td>
          <td data-name="${name}">${name}</td>
          <td data-access>Shared</td>
          <td><button type="button" class="button" data-port-face="${face}" aria-label="Hide ${face}">Hide</button></td>
        </tr>`
      )}</tbody>
    </table>
    <p role="status">6 of 6 faces shared. The Terminal can reach the Chime and the Display.</p>
  </section>`
}

export function updateGlyphSharing(button) {
  const panel = button.closest('[data-glyph-sharing]')
  const row = button.closest('tr')
  const hidden = row.toggleAttribute('data-hidden')
  const cell = row.querySelector('[data-name]')
  const name = cell.dataset.name
  cell.textContent = hidden ? '' : name
  row.querySelector('[data-access]').textContent = hidden ? 'Hidden' : 'Shared'
  button.textContent = hidden ? 'Share' : 'Hide'
  button.setAttribute('aria-label', button.textContent + ' ' + button.dataset.portFace)

  const count = faces.length - panel.querySelectorAll('[data-hidden]').length
  const event = name ? (hidden ? 'peripheral_detach' : 'peripheral') + ' · ' + name + '.' :
    button.dataset.portFace === 'Back' ? 'The cable still carries messages.' : 'No device on this face.'
  const chime = panel.querySelector('[data-name^="speaker_"]').textContent
  const display = panel.querySelector('[data-name^="monitor_"]').textContent
  const result = chime && display ? 'Both devices are visible.' : chime ? 'Only the Chime is visible.' :
    display ? 'Only the Display is visible.' : 'Neither device is visible here.'
  panel.querySelector('[role=status]').textContent = `${count} of 6 faces shared. ${event} ${result}`
}
