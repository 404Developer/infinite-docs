import topics from '../data/glyph-help.json' with { type: 'json' }
import { esc, icon, link, list } from './ui.js'

const shortcuts = {
  'glyph-console': ['intro', 'programming'],
  'glyph-input': ['keys', 'import'],
  'glyph-lua': ['io', 'keys'],
  'glyph-parallel': ['parallel', 'time'],
  'glyph-time': ['time'],
  'glyph-editor': ['edit', 'printers'],
  'glyph-display': ['monitor', 'monitors'],
  'glyph-panels': ['monitors', 'term'],
  'glyph-windows': ['term', 'window'],
  'glyph-move': ['turtle'],
  'glyph-tools': ['craft', 'workbench', 'turtle'],
  'glyph-tunnel': ['tunnel'],
  'glyph-docked': ['disk', 'drives'],
  'glyph-wireless': ['modems', 'radio'],
  'glyph-colours': ['disk', 'refit', 'dye'],
  'glyph-archive': ['archive'],
  'glyph-refit': ['refit', 'disk'],
  'glyph-finishes': ['dye', 'refit', 'disk'],
  'glyph-case': ['case'],
  'glyph-plate': ['plate', 'modems'],
  'glyph-ports': ['peripherals', 'modems', 'printers'],
  'glyph-signals': ['redstoneapi'],
  'glyph-inspect': ['peripherals', 'turtle'],
  'glyph-operators': ['operators'],
  'glyph-radio': ['modems', 'radio'],
  'glyph-rednet': ['rednet', 'modems'],
  'glyph-devices': ['peripherals', 'peripheral'],
  'glyph-sharing': ['peripherals', 'peripheral'],
  'glyph-repeat': ['repeat', 'rednet'],
  'glyph-wheat': ['orchard'],
  'glyph-pocket': ['pocket'],
  'glyph-press': ['printers'],
  'glyph-stand': ['stand', 'pocket'],
  'glyph-disks': ['disk', 'drives', 'fs'],
  'glyph-files': ['copy', 'move', 'type'],
  'glyph-paths': ['fs', 'io'],
  'glyph-pulse': ['redstone', 'bundled'],
}

export function commandButton(text, wrapArguments = false) {
  // Keep quoted filenames together while letting long commands wrap between arguments.
  const content = wrapArguments
    ? '<samp>' + text.match(/"[^"]*"|\S+/g).map(arg => `<span>${esc(arg)}</span>`).join(' ') + '</samp>'
    : `<span>${esc(text)}</span>`
  return `<button type="button" class="glyphCommand" data-copy-command aria-label="Copy command ${esc(text)}">${content}${icon('Copy')}</button>`
}

function topicButtons(names) {
  return list(names, name => commandButton('help ' + name))
}

export function matchingTopics(input) {
  const prefix = input.trim().toLowerCase()
  const found = prefix ? topics.filter(name => name.startsWith(prefix)) :
    ['modems', 'radio', 'orchard', 'pocket', 'printers']
  const count = found.length
  const message = !prefix ? 'Try a topic' : !count ? 'No matching topics. Try fewer letters.' :
    count === 1 ? '1 matching topic' : count + ' matching topics'
  return { message, found }
}

export function updateGlyphHandbook(panel) {
  const { message, found } = matchingTopics(panel.querySelector('input').value)
  panel.querySelector('[role=status]').textContent = message
  panel.querySelector('[data-topic-results]').innerHTML = topicButtons(found)
}

export function glyphHandbook(id) {
  if (id === 'glyph-rom') {
    const { message, found } = matchingTopics('')
    return `<section class="panel padded glyph glyphHelp" data-glyph-help>
      <h2>In-game handbook</h2>
      <p>Search ${topics.length} topics by their first letters. Choose a command to copy it, then paste it at the computer’s prompt and choose <strong>Send</strong>.</p>
      <label>Topic starts with<input type="search" placeholder="Try mod, r or print" autocomplete="off" spellcheck="false"></label>
      <p role="status">${message}</p>
      <div class="tools" data-topic-results>${topicButtons(found)}</div>
    </section>`
  }
  const names = shortcuts[id]
  return names ? `<div class="tools glyph glyphHelp">
    ${link('#guide/glyph-rom', 'In-game handbook')}${topicButtons(names)}
  </div>` : ''
}
