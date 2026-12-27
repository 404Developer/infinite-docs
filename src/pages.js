import {
  mods,
  modName,
  items,
  recipes,
  guides,
  byGuide,
  byRecipe,
  byItem,
  summary,
  number,
  release,
  allItems,
  stations,
  stationName,
  matches,
  equipmentFor,
  getItem,
  isFluid,
} from './catalog.js'
import {
  icon,
  link,
  arrow,
  itemRow,
  recipeRow,
  guideRow,
  list,
  tag,
  box,
  heading,
  action,
  note,
  categoryIcon,
  esc,
  itemLink,
  ingredient,
  grid,
  crumbs,
  rich,
  moreRows,
  tools,
  modJump,
  saved,
} from './ui.js'
import { emblem } from './art.js'
import { picture } from './pictures.js'
import {
  benchIcon, benchPlanner, creatureCrops, cropGallery, fieldPreview, fishingOdds, gearGallery,
  itemTips, recipeHelp, serverOptions, wateringRanges,
} from './rootstock-planner.js'

const start = ['setup', 'rotation', 'energy', 'signals', 'controls']
function card([id, m]) {
  return link(
    '#mod/' + id,
    `<div class="cardTop">${emblem(id)}${icon('ArrowUpRight')}</div>
    <h3>${m.name}</h3><p>${m.intro}</p>
    <small>${number(m.items.length)} items <span>·</span> ${number(m.recipes.length)} recipes</small>`,
    'chapter ' + id,
  )
}
export function home() {
  return `<section class="hero"><div class="wrap">
    <div class="kicker">${icon('BookOpen')} Player handbook</div>
    <h1>Infinite Field Guide</h1>
    <p>Build your first machine, look up a recipe, or find out why your workshop stopped running.</p>
    <button class="find" data-search>${icon('Search')}<span>Search items, recipes and guides…</span><kbd>Ctrl K</kbd></button>
    <div class="try"><span>Popular</span>${itemLink('Kinetic_Water_Wheel')}${itemLink('Circuitry_Assembler')}${itemLink('Signals_Wire')}</div>
  </div></section>
  <div class="wrap home">
    ${heading('Explore by mod', '#items', 'All ' + number(items.length) + ' items')}
    <div class="chapters">${list(Object.entries(mods), card)}</div>
    <div class="start">
      <section>${heading('Start here', '#guides', 'All guides')}<div class="panel">${list(start, (id, n) => guideRow(byGuide.get(id), String(n + 1).padStart(2, '0')))}</div></section>
      <section>${heading('Quick reference')}
        <div class="panel">
          ${list(
            [
              [
                'recipes',
                'Anvil',
                'Recipe finder',
                number(recipes.length) + ' ways to craft and process materials',
              ],
              ['guide/problems', 'Wrench', 'Troubleshooting', 'Power, blocked outputs and missing mods'],
              ['guide/units', 'Settings2', 'Units and measurements', 'RPM, stress, energy and fluid volume'],
              ['guide/worlds', 'Layers', 'Worlds and updates', 'Manage your mods and saves'],
              ['about', 'Info', 'What’s covered', 'Development features and pack versions'],
            ],
            ([href, g, title, detail]) =>
              link(
                '#' + href,
                box(g) +
                  '<div class="grow"><strong>' +
                  title +
                  '</strong><small>' +
                  detail +
                  '</small></div>' +
                  icon('ChevronRight'),
                'row',
              ),
          )}
        </div>
      </section>
    </div>
  </div>`
}
export function chapter(id) {
  const m = mods[id]
  return `<div class="wrap">${crumbs(m.name)}
    <div class="intro ${id}">${emblem(id)}<div><h1>${m.name}</h1><p>${m.intro}</p>
      ${m.version ? '<p>' + esc(m.requirements) + '</p>' : ''}${m.availability ? '<p>' + esc(m.availability) + '</p>' : ''}</div>
      ${id === 'rootstock' ? fieldPreview() : ''}</div>
    <div class="tools">${action('#guide/' + m.start, 'Start learning ' + arrow, true)}${action('#items?mod=' + id, icon('Package') + number(m.items.length) + ' items')}${action('#recipes?mod=' + id, icon('Anvil') + number(m.recipes.length) + ' recipes')}
      ${id === 'rootstock' ? action('#guide/rootstock-recipes', 'Grafting Bench calculator') : ''}</div>
    <div class="split"><section>${heading('Guides')}${moreRows(m.guides, guideRow, 50)}</section><aside>
    ${m.limits ? '<div class="panel padded facts"><h2>' + esc(m.factsTitle) + '</h2><dl>' +
      list(Object.entries(m.limits), ([k, v]) => '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>') + '</dl></div>' : ''}
    ${heading('Items by category')}<div class="panel">${list(
      [...new Set(m.items.map((i) => i.category))].sort(),
      (cat) =>
        link(
          '#items?mod=' + id + '&category=' + cat,
          box(categoryIcon[cat], id) +
            '<strong class="grow">' +
            cat +
            '</strong>' +
            m.items.filter((i) => i.category === cat).length +
            icon('ChevronRight'),
          'row',
        ),
    )}</div>
    ${id === 'rootstock' ? note('Plant your first crop', 'Start with Inferium at Workbench → Tinkering. The full recipe list includes optional Lattice and Glyph recipes. Check the required mod before gathering supplies.') :
      note('Check your version', m.items.some((i) => !i.preview) ? 'Some entries cover development features. Look for the version label on each item.' : 'This chapter covers development features beyond the ' + release.tag + ' pack. ' + link('#about', 'Check coverage'))}
    </aside></div></div>`
}
function select(key, label, pairs, params) {
  return (
    '<select name="' +
    key +
    '" aria-label="' +
    label +
    '"><option value="">' +
    label +
    '</option>' +
    list(
      pairs,
      ([val, name]) =>
        '<option value="' +
        esc(val) +
        '" ' +
        (params.get(key) === val ? 'selected' : '') +
        '>' +
        esc(name) +
        '</option>',
    ) +
    '</select>'
  )
}
const titles = { items: 'Items', recipes: 'Recipes', guides: 'Guides' }
const pageSize = 24
export function directory(type, params) {
  const isItems = type === 'items',
    isGuides = type === 'guides'
  const modules = Object.keys(mods)
  if (isGuides) modules.unshift('general')
  const categories = Array.from(new Set(items.map((x) => x.category))).sort()
  return `<div class="wrap">${crumbs(titles[type])}<h1>${titles[type]}</h1>
    <p class="lead">${isItems ? 'Choose an item for its controls, crafting routes and uses.' : isGuides ? 'Follow a build from start to finish or look up a particular skill.' : 'Search by input, output or machine. Select a recipe to scale the batch.'}</p>
    <form id="filters" class="filters">
      <label>${icon('Search')}<input type="search" name="q" value="${esc(params.get('q'))}" placeholder="Search ${type}…" aria-label="Search ${type}" autocomplete="off"></label>
      ${select(
        'mod',
        isGuides ? 'All topics' : 'All mods',
        modules.map((m) => [m, modName(m)]),
        params,
      )}
      ${
        isItems
          ? select(
              'category',
              'All categories',
              categories.map((c) => [c, c]),
              params,
            )
          : isGuides
            ? ''
            : select(
                'station',
                'All stations',
                stations.map((s) => [s, stationName(s)]),
                params,
              )
      }
      ${
        isItems
          ? select(
              'set',
              'All versions',
              [
                ['release', 'In ' + release.tag],
                ['rootstock', 'Rootstock ' + mods.rootstock.version],
                ['preview', 'Development'],
                ['materials', 'Other ingredients'],
              ],
              params,
            )
          : ''
      }
      <button class="button" type="reset">Reset</button>
    </form>
    <div id="results">${results(type, params)}</div>
  </div>`
}
export function results(type, params) {
  const mod = params.get('mod'),
    cat = params.get('category'),
    station = params.get('station'),
    set = params.get('set'),
    q = params.get('q') || ''
  const group =
    type === 'items'
      ? set === 'materials'
        ? allItems.filter((i) => i.reference)
        : items
      : type === 'guides'
        ? guides
        : recipes
  const found = group.filter(
    (x) =>
      (!mod || x.mod === mod) &&
      (!cat || cat === x.category) &&
      (!station || x.station === station || x.alternate === station) &&
      (set !== 'release' || (!x.preview && !x.version)) &&
      (set !== 'rootstock' || x.mod === 'rootstock') &&
      (set !== 'preview' || x.preview) &&
      matches(x.text, q),
  )
  const pages = Math.ceil(found.length / pageSize)
  const current = Math.max(1, Math.min(pages, parseInt(params.get('page'), 10) || 1))
  const url = (n) => {
    const p = new URLSearchParams(params)
    p.set('page', n)
    return '#' + type + '?' + p
  }
  const pagination =
    pages < 2
      ? ''
      : '<nav class="pagination" aria-label="Result pages">' +
        (current > 1 ? action(url(current - 1), icon('ArrowLeft') + 'Previous') : '<span></span>') +
        '<span>Page ' +
        current +
        ' of ' +
        pages +
        '</span>' +
        (current < pages ? action(url(current + 1), 'Next' + arrow) : '<span></span>') +
        '</nav>'
  let html =
    '<div class="tally" role="status">' +
    number(found.length) +
    ' ' +
    (found.length === 1 ? 'result' : 'results') +
    '</div>'
  if (!found.length)
    return (
      html +
      note(
        'No matches',
        link('#' + type, 'Clear the filters') +
          ' or try a shorter search. ' +
          (type === 'items' ? link('#recipes?q=' + encodeURIComponent(q), 'Check recipe ingredients') : ''),
      )
    )
  if (type === 'guides')
    return (
      html +
      list(['general', ...Object.keys(mods)], (id) => {
        const group = found.filter((g) => g.mod === id)
        return group.length
          ? heading(modName(id), mods[id] ? '#mod/' + id : null, 'Overview') + moreRows(group, guideRow, 100)
          : ''
      })
    )
  const shown = found.slice((current - 1) * pageSize, current * pageSize)
  return (
    html +
    '<div class="' +
    (type === 'items' ? 'itemList' : 'panel') +
    '">' +
    list(shown, type === 'items' ? itemRow : recipeRow) +
    '</div>' +
    pagination
  )
}
function recipeSection(title, rows) {
  return rows?.length ? heading(title + ' (' + number(rows.length) + ')') + moreRows(rows, recipeRow, 5) : ''
}
function assembly(i) {
  const { parts, layers } = i.assembly
  return (
    heading('Build the machine') +
    '<div class="panel padded"><p>Place the controller (★) first. Stand facing its front. Read each layer from back to front, starting at the bottom. Leave blank cells empty.</p>' +
    grid(layers, parts) +
    list(i.kit, (part) => ingredient(part)) +
    '<p>Press <kbd>F</kbd> on the controller to check the outline. Hold each part and use the controller to fit it. Step out of the outline and clear any red spaces.</p></div>'
  )
}
function obtain(i) {
  if (i.makes?.length) return recipeSection('How to make it', i.makes)
  if (i.reference) return ''
  if (i.category === 'Crops' && i.mod === 'rootstock') {
    const seed = i.id.replace('Plant_Crop_', 'Plant_Seeds_').replace(/_Block$/, '')
    return note('Plant this crop', 'Start with ' + itemLink(seed) + '. ' + link('#guide/rootstock-growing', 'Compare soils and growing times.'))
  }
  if (i.id === 'Rootstock_Grafting_Bench')
    return note('Workbench → Tinkering', 'Combine 20 Stone, 18 Gold Ingots and 9 Wool Scraps. ' + link('#guide/rootstock', 'Make seeds at the bench.'))
  if (i.mod === 'rootstock' && !i.id.includes('Creative_'))
    return note('Where to find it', link('#guide/' + i.guides[0].id, esc(i.guides[0].title)))
  if (i.id.includes('Creative_'))
    return note(
      'Creative item',
      'Open the Infinite tab in the Creative library. Some supplies switch off when another player leaves Creative mode.',
    )
  if (i.id.includes('Package'))
    return note(
      'Packed in transit',
      'Load goods at a ' +
        itemLink('Kinetic_Packager') +
        ' and send the sealed shipment through your delivery network.',
    )
  if (i.id.includes('_Seam_'))
    return note(
      'Find in the world',
      'Use a ' + itemLink('Circuitry_Prospector') + ' to search fresh terrain, then consult the mining guide.',
    )
  return note(
    'Where to find it',
    'Check the Infinite tab in Creative and the linked guide for in-world interactions. No direct crafting recipe is listed.',
  )
}
function info(i) {
  const rows = { ...i.stats }
  if (i.stack) rows['Stack limit'] = i.stack
  if (!i.reference) rows['Availability'] = i.optionalMod ? 'Needs ' + i.optionalMod + ' · Outside pack 0.0.9' : i.version ? modName(i.mod) + ' ' + i.version : i.preview ? 'Development' : 'In ' + release.tag
  return (
    '<div class="panel padded facts"><h2>At a glance</h2><dl>' +
    list(Object.entries(rows), ([k, v]) => '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>') +
    '</dl><details><summary>Item ID ' +
    icon('ChevronDown') +
    '</summary><code>' +
    esc(i.id) +
    '</code></details></div>'
  )
}
export function detail(i) {
  const control =
    i.hint ||
    i.actions?.map((k) => ({ Use: 'Use (F)', Primary: 'Left-click', Secondary: 'Right-click' })[k]).join(' · ')
  return `<div class="wrap">${crumbs(['#items', 'Items'], ...(mods[i.mod] ? [['#mod/' + i.mod, modName(i.mod)]] : []), i.name)}
    <div class="split article">
      <article>
        <div class="meta">${tag(i.mod)}${esc(i.category)}${i.preview ? link('#about', 'Development', 'badge') : ''}</div>
        <div class="itemTitle">${picture(i)}<h1>${esc(i.name)}</h1></div><p class="lead">${esc(summary(i))}</p>
        ${control ? '<div class="control">' + icon('MousePointer2') + esc(control) + '</div>' : ''}
        ${tools('#item/' + i.id)}
        ${i.guides?.length ? heading('How to use it') + moreRows(i.guides, guideRow) : ''}
        ${i.assembly ? assembly(i) : ''}
        ${obtain(i)}
        ${recipeSection('Used in', i.uses)}
        ${i.builtInto?.length ? heading('Builds into') + moreRows(i.builtInto, itemRow) : ''}
        ${recipeSection('Recipes at this station', i.processes)}
      </article>
      <aside>${info(i)}${modJump(i.mod)}
        ${i.reference ? '' : note('Need help?', link('#guide/controls', 'Read the controls') + ' or ' + link('#guide/problems', 'troubleshoot a machine') + '.')}
      </aside>
    </div></div>`
}

const directions = {
  Kinetic_Deployer:
    'Place the first ingredient on the work surface. Load the second into the Deployer’s hand. Power its gear and let it finish before moving the workpiece.',
  Circuitry_Washing:
    'Choose Wash only and fill a Fluid Attachment or Fluid Module. Supply a full bucket from one inlet per batch.',
  Kinetic_Press:
    'Place the item on a Depot or moving Belt. Keep one block clear between the Press and the work surface.',
  Kinetic_Compacting:
    'Use a Basin below the Press. Pipe the listed fluid into it and leave a clear route for the result.',
  Kinetic_Liquid_Mixing:
    'Pipe the listed fluid into a Basin, then add the items. Leave capacity for any liquid outputs.',
  Kinetic_Crushing:
    'Feed the gap between inward-turning wheels. Keep your character clear. Unmatched items can be destroyed.',
  Kinetic_Blasting:
    'Blow through a Kiln Screen or lava. Incompatible items can burn away. Test a single batch first.',
  Kinetic_Smoking:
    'Send air through an Ember Screen or fire. Let the ingredients sit in the hot air beyond it.',
  Kinetic_Washing: 'Blow air through water or a Mist Screen and place the batch in the airflow beyond it.',
  Kinetic_Haunting: 'Blow air through a Veil Brazier onto the ingredients.',
  Circuitry_Research_Station:
    'Place the board, substrate and final component in the listed order. Fit the result at an Augmentation Station.',
  Circuitry_Atomic_Forge:
    'Use three separate slots in the listed order, even for identical materials. Supply the water through a pipe.',
  Circuitry_Assembler:
    'Divide the ingredients between the input trays in any order. Supply power and leave output space.',
  Kinetic_Polishing_Cloth:
    'Put the item on a Depot. Right-click with a Polishing Cloth. Each finish costs one use.',
  Kinetic_Spout: 'Feed the liquid into a Spout above the container on a Depot or Belt.',
  Kinetic_Item_Drain:
    'Put the full container on the Item Drain. Connect an outlet for the liquid and collect the empty container.',
  Furnace: 'Use a Furnace with fuel. A Powered Furnace can also handle furnace recipes using electricity.',
  Kinetic_Mechanical_Crafter:
    'Read the wall from the front. Put one item per filled cell and leave gaps blank. Point the arrows towards one exit. Pulse the wall to skip gaps.',
  Signals_Soldering: 'Open the Soldering Bench and select the listed category.',
}
function layout(r) {
  const letters = Object.fromEntries(r.input.map(([id], j) => [id, String.fromCharCode(65 + j)]))
  const key = Object.fromEntries(Object.entries(letters).map(([id, l]) => [l, id]))
  return (
    heading('Crafter wall') +
    '<div class="panel padded">' +
    grid([r.grid.map((row) => row.map((v) => letters[v] || ' ').join(''))], key).replace(
      'Top view',
      'Front view',
    ) +
    '</div>'
  )
}
export function batch(r, n = 1) {
  return (
    '<div class="sectionHead"><h2>Ingredients</h2><div class="counter"><button aria-label="One fewer batch" data-change="-1" ' +
    (n === 1 ? 'disabled' : '') +
    '>' +
    icon('Minus') +
    '</button><label><input aria-label="Batches" type="number" min="1" max="999" value="' +
    n +
    '"> ' +
    (n === 1 ? 'batch' : 'batches') +
    '</label><button aria-label="One more batch" data-change="1" ' +
    (n === 999 ? 'disabled' : '') +
    '>' +
    icon('Plus') +
    '</button></div></div>' +
    '<div class="panel">' +
    list(r.input, (x) => ingredient(x, n, true)) +
    '</div>' +
    (r.energy ? '<p>Energy required · ' + number(r.energy * n) + ' E</p>' : '') +
    heading('Output') +
    '<div class="panel">' +
    (r.spawn ? '<p class="padded">' + number(n) + '× ' + esc(r.spawn) + ' on successful spawns</p>' : list(r.output, (x) => ingredient(x, n))) +
    '</div>' +
    (r.bill ? recipeHelp(r, n) : '') +
    (r.output.some((x) => x[2] != null)
      ? '<p>Chance quantities show the maximum if every batch succeeds. Each batch rolls separately.</p>'
      : '')
  )
}
export function recipe(r) {
  const equip = equipmentFor(r.station).map(getItem)
  const related = [...new Set(equip.flatMap((i) => i.guides || []))]
  const conditions = [...(r.labels || [])]
  if (
    r.seconds &&
    ![
      'Kinetic_Crushing',
      'Kinetic_Press',
      'Kinetic_Deployer',
      'Kinetic_Compacting',
      'Kinetic_Mixer',
      'Kinetic_Liquid_Mixing',
    ].includes(r.station)
  )
    conditions.push(number(r.seconds) + ' s base')
  if (r.tier) conditions.push('Tier ' + r.tier)
  if (r.chambers) conditions.push(r.chambers + ' chamber' + (r.chambers === 1 ? '' : 's') + ' required')
  const oil =
    r.station === 'Circuitry_Refinery' && !r.chambers && r.output.filter(([id]) => isFluid(id)).length > 1
  const method =
    r.bill ? (r.station === 'Rootstock_Grafting_Bench' ? 'Select ' + r.page + ' at the Grafting Bench. ' +
      (r.bill.kind ? 'The calculator credits tiers you already own.' : 'Use the calculator to plan an order by output quantity.') :
      r.bill.cap ? 'One level I scroll is shown. To enchant equipment directly, put it in GEAR and omit the Blank Book.' :
      'Load the ' + stationName(r.station) + ' and connect power or supply fuel in the Fuel slot.') :
    directions[r.station] || equip[0]?.description || 'Open the bench and choose the listed recipe.'
  return `<div class="wrap">${crumbs(['#recipes', 'Recipes'], stationName(r.station))}
    <div class="split article">
      <article>
        <div class="meta">${tag(r.mod)}${esc(stationName(r.station))}</div>
        <h1>${esc(r.name)}</h1>
        <p class="lead">${esc(method)}</p>
        <div class="meta">${list(conditions, (c) => '<span class="badge">' + esc(c) + '</span>')}</div>
        ${r.prerequisite ? '<p>First complete the research for ' + itemLink(r.prerequisite) + ' here.</p>' : ''}
        ${r.alternate ? note('Also works with ' + stationName(r.alternate), esc(r.alternativeText) + ' ' + itemLink(equipmentFor(r.alternate)[0])) : ''}
        ${r.labels?.some((x) => /heated/i.test(x)) ? note('Heat required', 'Fit a ' + itemLink('Kinetic_Burner') + ' below the Basin. ' + (r.labels.includes('Superheated') ? 'Feed it fire essence for fierce heat.' : 'Supply fuel and keep the flame lit.')) : ''}
        ${tools('#recipe/' + r.id)}
        <div id="batch" aria-live="polite">${batch(r)}</div>
        ${oil ? note('Full tower yields shown', 'With no chamber, collect double the first liquid only. With one chamber, collect the first liquid plus double the second. Fit two chambers for the full list.') : ''}
        ${r.grid ? layout(r) : ''}
        ${related.length ? heading('Setup and controls') + moreRows(related, guideRow) : ''}
      </article>
      <aside>
        ${equip.length ? '<h2>Equipment</h2>' + moreRows(equip, itemRow) : ''}
        ${action('#recipes?station=' + r.station, 'All ' + esc(stationName(r.station)) + ' recipes ' + arrow)}
        ${r.spawn ? note('Check the spawn area', 'Leave space within three blocks. A failed attempt spends energy and keeps the essence. ' + link('#guide/rootstock-machines', 'Check the machine settings.')) :
          note('Follow the chain', 'Open any ingredient to see how to make it. Open an output to find its uses. ' + (r.seconds ? 'Actual time can vary with drive speed, machine type and upgrades.' : ''))}
      </aside>
    </div></div>`
}
export function article(g) {
  const steps = g.body.split('\n').map((line) => line.split('|'))
  const family = guides.filter((x) => x.mod === g.mod),
    next = family[family.indexOf(g) + 1]
  return `<div class="wrap">${crumbs(['#guides', 'Guides'], [mods[g.mod] ? '#mod/' + g.mod : '#guides?mod=general', modName(g.mod)], g.title)}
    <div class="split article"><article>
      <div class="meta">${tag(g.mod)} Guide</div><h1>${esc(g.title)}</h1>
      <p class="lead">${g.id === 'rootstock' ? benchIcon : ''}${esc(g.summary)}</p>${tools('#guide/' + g.id)}
      ${g.id === 'rootstock' ? itemTips() : ''}
      ${g.id === 'rootstock-growing' ? cropGallery() : ''}
      ${g.id === 'rootstock-tools' ? wateringRanges() + fishingOdds() : ''}
      ${g.id === 'rootstock-recipes' ? benchPlanner() : ''}
      ${g.id === 'rootstock-souls' ? creatureCrops() : ''}
      ${g.id === 'rootstock-machines' ? benchPlanner('machines') : ''}
      ${g.id === 'rootstock-gear' ? gearGallery() : ''}
      ${g.id === 'rootstock-scrolls' ? benchPlanner('scrolls') : ''}
      <div class="steps">${list(steps, ([title, text]) => {
        if (title.startsWith('!')) return note(title.slice(1), rich(text, g))
        if (title.startsWith('>'))
          return (
            '<div class="chain">' + list(text.split(' '), (id, n) => (n ? arrow : '') + itemLink(id)) + '</div>'
          )
        return '<section><h2>' + esc(title) + '</h2><p>' + rich(text, g) + '</p></section>'
      })}</div>
      ${g.id === 'rootstock' ? serverOptions() : ''}
      ${next ? heading('Next guide') + moreRows([next], guideRow) : ''}
    </article><aside>
      ${g.items.length ? '<h2>Items in this guide</h2>' + moreRows(g.items, (i) => link('#item/' + i.id, picture(i) + '<strong class="grow">' + esc(i.name) + '</strong>' + icon('ChevronRight'), 'row'), 7) : ''}
      ${modJump(g.mod)}
      ${heading('In this chapter')}<div class="panel">${list(family, (other) => link('#guide/' + other.id, esc(other.title), 'chapterLink' + (other === g ? ' active' : '')))}</div>
    </aside></div></div>`
}
export function bookmarks() {
  const content = []
  for (const href of saved) {
    const [type, id] = String(href).slice(1).split('/')
    const row = { guide: [byGuide, guideRow], recipe: [byRecipe, recipeRow], item: [byItem, itemRow] }[type]
    if (Array.isArray(row) && row[0].has(id)) content.push(row[1](row[0].get(id)))
  }
  return (
    '<div class="wrap">' +
    crumbs('Saved') +
    '<h1>Saved pages</h1><p class="lead">Saved in this browser. Select Saved on a page to remove it.</p>' +
    (content.length
      ? '<div class="panel">' + content.join('') + '</div>'
      : note(
          'Keep a build handy',
          'Use the bookmark on any item, recipe or guide to find it here. ' + link('#guides', 'Browse guides'),
        )) +
    '</div>'
  )
}
export function about() {
  return `<article class="wrap narrow">${crumbs('About')}<h1>What’s covered</h1>
    <p class="lead">Check your launcher for the mods and versions installed in your world.</p>
    <p>${link('#mod/rootstock', 'Rootstock ' + mods.rootstock.version)} covers ${mods.rootstock.items.length} player items and ${number(mods.rootstock.recipes.length)} built-in recipes, including optional Lattice and Glyph recipes. ${mods.rootstock.availability} The other chapters cover an earlier development build.</p>
    ${note('Which version am I playing?', 'Check the mod versions in your launcher. The ' + link('#items?set=release', release.tag + ' filter') + ' shows items with definitions in that release. Their recipes and controls here reflect newer development work.')}
    <h2>Inside the guide</h2><p>Explore ${number(items.length)} player items, ${number(recipes.length)} recipes and ${guides.length} guides. Charge levels, moving copies, cable spans and other automatic parts are counted separately from items you can collect.</p>
    <p>Recipes cover Infinite additions, including shaped crafts, processing and tool interactions. The game and other mods can supply extra recipes. For example, a Powered Furnace accepts your world’s furnace recipes. Use the in-game crafting menu for those.</p>
    <p>Ingredient names and illustrations outside Infinite are reading aids based on recipe references. Your inventory may look different. Each item page gives the ID under At a glance.</p>
    <p>Unchanged item icons from the <a href="https://github.com/404Developer/infinite-mods">Infinite mods by 404Developer</a> are licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
    <h2>Project links</h2>
    <p>${link('https://github.com/404Developer/hytale-infinite', 'Launcher')} · ${link('https://github.com/404Developer/infinite-mods', 'Mods')} · ${link('https://github.com/404Developer/infinite-docs', 'Field guide')} · ${link('./NOTICE.md', 'Credits')}</p>
    <p>There is no sign-in. Saved pages use local browser storage. Search runs on your device.</p>
    </article>`
}
