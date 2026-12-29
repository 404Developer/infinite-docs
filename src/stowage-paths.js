// Keep the original one-recipe snapshot compact. A path may have several
// eligible stations and secondary products, but still counts only once.
export const tinkering = { id: 'Workbench', type: 'Crafting', categories: ['Workbench_Tinkering'] }

export function pathsFor(row) {
  if (!row.inputs) return row.paths ?? []
  return [{ inputs: row.inputs, output: row.output ?? 1, stations: [tinkering] }, ...(row.paths ?? [])]
}

export function recipeSummary(rows) {
  const paths = rows.flatMap(pathsFor)
  const workbench = paths.every(path => path.stations.every(station => station.id === 'Workbench'))
  return paths.length + (workbench ? ' Workbench recipes' : ' recipes')
}

export const routeLabels = { upgrade: 'Upgrade', loot: 'Loot', 'admin-only': 'Admin only' }

// This small, reviewed file lives in the guide. Item names, missing recipes
// and creative categories are insufficient evidence of how to obtain items.
export function withGuide(rows, guide) {
  const byId = new Map(rows.map(row => [row.id, row]))
  for (const [id, entry] of Object.entries(guide)) {
    const item = byId.get(id)
    if (!item) throw new Error('Unknown Stowage guide item ' + id)
    const text = value => typeof value === 'string' && value.trim().length > 0
    if (!entry || (!entry.family && !entry.route) ||
      (entry.family !== undefined && !text(entry.family)) ||
      (entry.route !== undefined && (!Object.hasOwn(routeLabels, entry.route) || !text(entry.detail) || !text(entry.evidence))))
      throw new Error('Invalid family or acquisition evidence for ' + id)
    if (entry.route && (pathsFor(item).length || item.byproductOf))
      throw new Error('Review acquisition after recipe change for ' + id)
  }
  return rows.map(row => Object.hasOwn(guide, row.id) ? { ...row, guide: guide[row.id] } : row)
}
