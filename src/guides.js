import glyph from './glyph.js'
import rootstock from './rootstock.js'
import basics from './basics.js'
import kinetic from './kinetic.js'
import circuitry from './circuitry.js'
import signals from './signals.js'
import stowage from './stowage.js'

export const guides = []
function guide(mod, id, title, summary, pattern, body, { aliases = [] } = {}) {
  guides.push({ mod, id, title, summary, aliases, pattern: new RegExp('^(?:' + pattern + ')$'), body: body.trim() })
}
basics(guide)
kinetic(guide.bind(null, 'kinetic'))
circuitry(guide.bind(null, 'circuitry'))
signals(guide.bind(null, 'signals'))
rootstock(guide.bind(null, 'rootstock'))
glyph(guide.bind(null, 'glyph'))
stowage(guide.bind(null, 'stowage'))
