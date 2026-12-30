import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Compass,
  BookOpen,
  Package,
  Anvil,
  Bookmark,
  BookmarkCheck,
  Search,
  X,
  Lightbulb,
  Settings2,
  Layers,
  TriangleAlert,
  MousePointer2,
  Link,
  Plus,
  Minus,
  Cog,
  Box,
  Route,
  Zap,
  FlaskConical,
  Wrench,
  Info,
  Blocks,
  Boxes,
  Download,
  Copy,
} from 'lucide'
import { modName, mods, getItem, number, stationName, summary, byItem, isFluid } from './catalog.js'
import { picture } from './pictures.js'

const icons = {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Compass,
  BookOpen,
  Package,
  Anvil,
  Bookmark,
  BookmarkCheck,
  Search,
  X,
  Lightbulb,
  Settings2,
  Layers,
  TriangleAlert,
  MousePointer2,
  Link,
  Plus,
  Minus,
  Cog,
  Box,
  Route,
  Zap,
  FlaskConical,
  Wrench,
  Info,
  Blocks,
  Boxes,
  Download,
  Copy,
}
const glyphs = new Map()
export function icon(name) {
  if (!glyphs.has(name)) {
    let body = ''
    for (const [el, attrs] of icons[name] || Box) {
      body +=
        '<' +
        el +
        ' ' +
        Object.entries(attrs)
          .map(([k, v]) => k + '="' + v + '"')
          .join(' ') +
        '/>'
    }
    glyphs.set(
      name,
      '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        body +
        '</svg>',
    )
  }
  return glyphs.get(name)
}
export const typeIcon = { guide: 'BookOpen', recipe: 'Anvil', item: 'Package', mod: 'Layers' }
export const categoryIcon = {
  Tools: 'Wrench',
  Logistics: 'Route',
  Materials: 'Boxes',
  Building: 'Blocks',
  Machines: 'Cog',
  Signals: 'Zap',
  Power: 'Zap',
  Transmission: 'Settings2',
  Fluid: 'FlaskConical',
}
export const esc = (x) =>
  String(x ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export const link = (href, label, cl = '') => '<a class="' + cl + '" href="' + esc(href) + '">' + label + '</a>'
export const arrow = icon('ArrowRight')
export const list = (array, fn) => array.map(fn).join('')
export const tag = (mod) => '<span class="tag ' + mod + '">' + modName(mod) + '</span>'
export const box = (glyph, mod = '') => '<span class="symbol ' + mod + '">' + icon(glyph) + '</span>'
export const itemLink = (id) => link('#item/' + id, picture(getItem(id)) + esc(getItem(id).name), 'inline')
const keysOrItem = /~[^~\n]+~|@(\w+)/g
export function guideItemIds(text) {
  return [...text.matchAll(keysOrItem)].map((m) => m[1]).filter(Boolean)
}
function guideInput(literal, guide) {
  // Count visible characters in the escaped text. Longer Glyph examples
  // need space to wrap on phones while remaining one copyable value.
  if (guide?.mod !== 'glyph' || literal.replace(/&(?:amp|quot|lt|gt|#39);/g, '_').length <= 28)
    return '<kbd>' + literal + '</kbd>'
  const label = literal.startsWith('mods/') ? 'Path' : literal.startsWith('[{') ? 'JSON' : 'Code'
  return `<button type="button" class="glyphCommand glyphLiteral" data-copy-command="${label}" aria-label="Copy ${label} ${literal}"><code>${literal}</code>${icon('Copy')}</button>`
}
export function rich(text, guide) {
  if (guide && guide.mod !== 'rootstock' && guide.mod !== 'glyph') {
    const seen = new Set(guideItemIds(text))
    const terms = guide.items
      .filter((x) => x.name.length >= 5 && /^[\w -]+$/.test(x.name) && text.includes(x.name))
      .sort((a, b) => b.name.length - a.name.length)
    if (terms.length) {
      const pattern = new RegExp('~[^~\\n]+~|\\b(' + terms.map((x) => x.name).join('|') + ')\\b', 'g')
      text = text.replace(pattern, (part, name) => {
        if (!name) return part
        const item = terms.find((x) => x.name === name)
        if (seen.has(item.id) || seen.size >= 3) return name
        seen.add(item.id)
        return '@' + item.id
      })
    }
  }
  return esc(text)
    .replace(keysOrItem, (part, id) => {
      if (!id) return part
      return byItem.has(id) ? itemLink(id) : id.replaceAll('_', ' ')
    })
    // Parse both together so a multiplication sign in a command stays literal.
    .replace(/~([^~]+)~|\*([^*]+)\*/g, (_, keys, bold) =>
      keys ? guideInput(keys, guide) : '<strong>' + bold + '</strong>')
    .replace(/\[([^\]]+)\]\((#[\w/-]+|https:\/\/[\w./-]+(?:#[\w-]+)?)\)/g, '<a href="$2">$1</a>')
}
export const crumbs = (...steps) =>
  '<nav class="crumb" aria-label="Breadcrumb">' +
  link('#home', 'Home') +
  list(
    steps,
    (step) =>
      icon('ChevronRight') +
      (Array.isArray(step) ? link(...step) : '<span aria-current="page">' + esc(step) + '</span>'),
  ) +
  '</nav>'
export const heading = (title, url, more = 'View all') =>
  '<div class="sectionHead"><h2>' +
  esc(title) +
  '</h2>' +
  (url ? link(url, esc(more) + arrow, 'textLink') : '') +
  '</div>'
export const action = (href, body, primary = false) => link(href, body, 'button' + (primary ? ' primary' : ''))
export const note = (title, body, tone = '') =>
  '<aside class="note ' +
  tone +
  '">' +
  icon(tone === 'warning' ? 'TriangleAlert' : 'Lightbulb') +
  '<div><strong>' +
  esc(title) +
  '</strong><p>' +
  body +
  '</p></div></aside>'
export const guideRow = (g, num = '') =>
  link(
    '#guide/' + g.id,
    (num ? '<span class="num">' + num + '</span>' : box('BookOpen', g.mod)) +
      '<div class="grow"><strong>' +
      esc(g.title) +
      '</strong><small>' +
      esc(g.summary) +
      '</small></div>' +
      icon('ChevronRight'),
    'row',
  )
export function itemRow(i) {
  return link(
    '#item/' + i.id,
    picture(i) +
      '<div class="grow"><strong>' +
      esc(i.name) +
      '</strong>' +
      '<small>' +
      modName(i.mod) +
      ' · ' +
      esc(i.category) +
      (i.optionalMod ? ' · Needs ' + esc(i.optionalMod) : '') +
      '</small><p>' +
      esc(summary(i)) +
      '</p></div>' +
      icon('ChevronRight'),
    'row itemRow',
  )
}
export const qty = ([id, n], mult = 1) => number(n * mult) + (isFluid(id) ? ' mB' : '×')
export function ingredient([id, n, chance, port], mult = 1, showNext = false) {
  const i = getItem(id)
  const next = showNext ? i.makes?.find((r) => !r.input.some((x) => x[0] === id)) : null
  return link(
    '#item/' + id,
    picture(i) +
      '<div class="grow"><strong>' +
      esc(i.name) +
      '</strong>' +
      (chance != null ? '<small>' + number(chance * 100) + '% chance per batch</small>' : '') +
      (port != null ? '<small>Outlet ' + (port + 1) + '</small>' : '') +
      (next ? '<small>Made with ' + esc(stationName(next.station)) + '</small>' : '') +
      '</div><b>' +
      qty([id, n], mult) +
      '</b>' +
      icon('ChevronRight'),
    'row part',
  )
}
export function recipeRow(r) {
  const strip = (xs) =>
    list(
      xs,
      ([id, n, chance]) =>
        '<span>' +
        picture(getItem(id)) +
        '<b>' +
        qty([id, n]) +
        '</b> ' +
        esc(getItem(id).name) +
        (chance != null ? ' (' + number(chance * 100) + '%)' : '') +
        '</span>',
    )
  return link(
    '#recipe/' + r.id,
    '<div class="method ' +
      r.mod +
      '"><small>' +
      icon('Anvil') +
      esc(stationName(r.station)) +
      '</small>' +
      '<small>' +
      [...(r.labels || []), r.tier ? 'Tier ' + r.tier : '', r.alternate ? 'or ' + stationName(r.alternate) : '']
        .filter(Boolean)
        .join(' · ') +
      '</small></div>' +
      '<div class="equation"><div>' +
      strip(r.input) +
      '</div>' +
      arrow +
      '<div>' +
      (r.spawn ? esc(r.name) : strip(r.output)) +
      '</div></div>' +
      icon('ChevronRight'),
    'row recipeRow',
  )
}
export function grid(layers, key) {
  return (
    '<div class="layouts">' +
    list(
      layers,
      (rows, j) =>
        '<div><small>' +
        (layers.length > 1 ? 'Layer ' + (j + 1) + (j === 0 ? ' · bottom' : '') : 'Top view') +
        '</small>' +
        '<div class="layout" style="--cols:' +
        rows[0].length +
        '">' +
        list(rows, (row) =>
          list([...row], (c) => {
            if (c === '*') return '<b title="Controller">★</b>'
            if (key[c])
              return link('#item/' + key[c], c).replace(
                '<a ',
                '<a aria-label="' + c + ' · ' + esc(getItem(key[c]).name) + '" ',
              )
            return '<i></i>'
          }),
        ) +
        '</div></div>',
    ) +
    '</div><ul class="legend">' +
    list(Object.entries(key), ([k, id]) => '<li><kbd>' + k + '</kbd>' + itemLink(id) + '</li>') +
    '</ul>'
  )
}
export const savedKey = 'infinite-guide-saved'
export function readSaved() {
  try {
    const v = JSON.parse(localStorage.getItem(savedKey))
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
export const saved = new Set(readSaved())
export const saveButton = (href) =>
  '<button class="button" data-save="' +
  esc(href) +
  '" aria-pressed="' +
  saved.has(href) +
  '">' +
  (saved.has(href) ? icon('BookmarkCheck') + 'Saved' : icon('Bookmark') + 'Save') +
  '</button>'
export const tools = (href) =>
  '<div class="tools">' +
  saveButton(href) +
  '<button class="button" data-copy>' +
  icon('Link') +
  'Copy link</button></div>'
export function moreRows(array, formatter, limit = 8) {
  if (!array?.length) return ''
  const more = array.length - limit
  return (
    '<div class="panel">' +
    list(array.slice(0, limit), (x) => formatter(x)) +
    (more > 0
      ? '<details><summary>Show ' +
        number(more) +
        ' more' +
        icon('ChevronDown') +
        '</summary>' +
        list(array.slice(limit), (x) => formatter(x)) +
        '</details>'
      : '') +
    '</div>'
  )
}
export const modJump = (id) =>
  mods[id] ? link('#mod/' + id, tag(id) + ' Mod overview ' + arrow, 'textLink') : ''
