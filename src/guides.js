import basics from './basics.js'
import kinetic from './kinetic.js'
import circuitry from './circuitry.js'
import signals from './signals.js'

export const guides = []
function guide(mod, id, title, summary, pattern, body) {
  guides.push({ mod, id, title, summary, pattern: new RegExp('^(?:' + pattern + ')$'), body: body.trim() })
}
basics(guide)
kinetic(guide.bind(null, 'kinetic'))
circuitry(guide.bind(null, 'circuitry'))
signals(guide.bind(null, 'signals'))
