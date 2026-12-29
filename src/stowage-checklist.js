import { matches, norm } from './catalog.js'
import { bySection, coverageRows, workshopRevision, guideRevision } from './stowage-coverage.js'
import { esc, link, list } from './ui.js'

const choices = key => list([...new Set(coverageRows.map(row => row[key]))], text => `<option>${esc(text)}</option>`)

export function checklistResults(query = '', section = '', status = '') {
  const rows = coverageRows.filter(row => (!section || row.section === section) && (!status || row.status === status) &&
    matches(norm([row.id, row.section, row.name, row.status, row.now, row.next].join(' ')), query))
  if (!rows.length) return '<p role="status">No matches. Clear the search or change a filter.</p>'
  return `<p role="status">Showing ${rows.length} of ${coverageRows.length} checks.</p>` +
    list([...bySection(rows)], ([title, group]) => `<section>
      <h2>${esc(title)}</h2>
      <dl>${list(group, ({ id, guide, name, status, now, next }) => `<div>
        <dt>${esc(id)} · ${guide ? link('#guide/' + guide, esc(name)) : esc(name)}
          <small>${esc(status)}</small></dt>
        <dd>${now ? '<span>' + esc(now) + '</span>' : ''}<strong>Next</strong> · ${esc(next)}</dd>
      </div>`)}</dl>
    </section>`)
}

export function stowageChecklist() {
  return `<section class="stowageChecklist" data-stowage-checklist>
    <p>Filter by family or enter a code, item or test. Linked names open walkthroughs.
    Standard checkMods, the solo workshop and the seven playtest JARs passed with matching 0.8.3 assets at 5c390b148. The standalone storage wall test at 9b45ce5aa passed through a restart. The strict seven-mod run also passed after reload. A Circuitry Electric Drill took 512 E and left 988 E in the pack. P, Y and O were simulated.
    Earlier diagnostics used server 0.8.3 with 0.7.7 assets. Lattice 0.1.0 at 4b724e0d8 ran separately in build 362ac99d8. A01, A02, A05 and A06 have partial evidence. Real clients and full trials remain open.</p>
    <div class="benchInputs">
      <label>Find a check<input type="search" placeholder="Try F04 or Rover"></label>
      <label>Family<select data-family><option value="">All families</option>${choices('section')}</select></label>
      <label>Progress<select data-progress><option value="">All stages</option>${choices('status')}</select></label>
    </div>
    <div data-checks>${checklistResults()}</div>
    <p>Workshop source and previous guide · ${link('https://github.com/404Developer/infinite-mods/blob/' + workshopRevision + '/docs/stowage/development.md', 'mods ' + workshopRevision.slice(0, 9))} and
    ${link('https://github.com/404Developer/infinite-docs/tree/' + guideRevision, 'guide ' + guideRevision.slice(0, 7))}.</p>
  </section>`
}

export function updateStowageChecklist(panel) {
  panel.querySelector('[data-checks]').innerHTML = checklistResults(panel.querySelector('input').value,
    panel.querySelector('[data-family]').value, panel.querySelector('[data-progress]').value)
}
