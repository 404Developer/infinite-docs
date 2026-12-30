import { matches, norm } from './catalog.js'
import { baselineManifest, bySection, coverageRows, trialKey, workshopRevision, guideRevision, workshopEvidence, latticeEvidence } from './stowage-coverage.js'
import { esc, link, list } from './ui.js'

const choices = key => list([...new Set(coverageRows.map(row => row[key]))], text => `<option>${esc(text)}</option>`)

export function checklistResults(query = '', section = '', status = '') {
  const rows = coverageRows.filter(row => (!section || row.section === section) && (!status || row.status === status) &&
    matches(norm([row.id, row.section, row.name, row.status, row.versions, row.now, row.next].join(' ')), query))
  if (!rows.length) return '<p role="status">No matches. Clear the search or change a filter.</p>'
  return `<p role="status">Showing ${rows.length} of ${coverageRows.length} checks.</p>` +
    list([...bySection(rows)], ([title, group]) => `<section>
      <h2>${esc(title)}</h2>
      <dl>${list(group, ({ id, guide, name, status, now, next, versions }) => `<div>
        <dt>${esc(id)} · ${guide ? link('#guide/' + guide, esc(name)) : esc(name)}
          <small>${esc(status)}${versions ? ' · ' + esc(versions) : ''}</small></dt>
        <dd>${now ? '<span>' + esc(now) + '</span>' : ''}<strong>Next</strong> · ${esc(next)}</dd>
      </div>`)}</dl>
    </section>`)
}

export function migrationManifest() {
  return `<details class="stowageManifest">
    <summary>Pack 0.0.10 · SHA-256 for the six original JARs</summary>
    <p>Compare these values with the files in the baseline directory before starting. The development JARs have their own checksums.</p>
    <dl>${list(baselineManifest.split('\n'), line => {
      const [digest, file] = line.split('  ')
      return '<dt>' + esc(file) + '</dt><dd><code>' + esc(digest) + '</code></dd>'
    })}</dl>
  </details>`
}

export function stowageChecklist() {
  return `<section class="stowageChecklist" data-stowage-checklist>
    <p>Find a code, item or build. Linked names open walkthroughs. ${esc(trialKey)}</p>
    <details><summary>Workshop and Lattice build history</summary>
      <p>${esc(workshopEvidence)}</p><p>${esc(latticeEvidence)}</p>
    </details>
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
