import { updateGlyphBench } from './glyph-bench.js'
import { updateStowageChecklist } from './stowage-checklist.js'
import { updateStowageBench, updateStowageFinishes, updateStowageMeters, updateStowageReadout } from './stowage-workshop.js'
import { updateGlyphFinish, updateGlyphMix } from './glyph-finishes.js'
import { updateGlyphCargo, updateGlyphCraft } from './glyph-cargo.js'
import { updateGlyphPress } from './glyph-press.js'
import { updateGlyphBundles } from './glyph-bundles.js'
import { updateGlyphPanels, updateGlyphWall, updateGlyphWindow } from './glyph-display.js'
import { updateGlyphExcavation } from './glyph-excavate.js'
import { updateGlyphHandbook } from './glyph-handbook.js'
import { updateGlyphWheat } from './glyph-wheat.js'
import { updateGlyphGps } from './glyph-gps.js'
import { updateGlyphPaint } from './glyph-paint.js'
import { updateGlyphRadio } from './glyph-radio.js'
import checkinBase64 from '../data/glyph/examples/checkin.lua'
import { updateGlyphReader, updateGlyphStand } from './glyph-reader.js'
import { playGlyphClip } from './glyph-workshop.js'
import { updateGlyphSharing } from './glyph-sharing.js'
import { updateBench, updateOreFinder } from './rootstock-planner.js'
import { mods, byItem, byGuide, byRecipe, search } from './catalog.js'
import { icon, link, esc, box, typeIcon, list, saved, savedKey, saveButton, arrow } from './ui.js'
import { home, chapter, directory, detail, recipe, article, results, batch, bookmarks, about } from './pages.js'
import { picture } from './pictures.js'

const $ = (selector) => document.querySelector(selector)
const main = $('main'),
  dialog = $('dialog')
const nav = [
  ['home', 'Home', 'Compass'],
  ['guides', 'Guides', 'BookOpen'],
  ['items', 'Items', 'Package'],
  ['recipes', 'Recipes', 'Anvil'],
]
$('header').innerHTML = `<div class="wrap">
  <a class="brand" href="#home"><img src="./mark.svg" alt="" width="42" height="35">Hytale: Infinite</a>
  <nav aria-label="Main">${list(nav, ([href, title, glyph]) => link('#' + href, icon(glyph) + title))}</nav>
  <div class="right">
    <button data-search aria-label="Search" aria-keyshortcuts="Control+k Meta+k /">${icon('Search')}</button>
    <a href="#saved" aria-label="Saved pages">${icon('Bookmark')}<span>Saved</span></a>
  </div>
</div>`
$('footer').innerHTML =
  `<div class="wrap"><small>Unofficial fan project. Not affiliated with Hypixel Studios.</small>
<nav aria-label="More"><a href="#about">About this guide</a><a href="#guide/problems">Help</a><a href="https://github.com/404Developer/infinite-docs">GitHub ${icon('ArrowUpRight')}</a></nav></div>`
dialog.innerHTML = `<div class="query">${icon('Search')}<input type="search" aria-label="Search all pages" autocomplete="off" placeholder="Search items, recipes and guides…" autofocus><button data-close aria-label="Close search">${icon('X')}</button></div>
  <div id="hits"></div><small class="tips">↑ ↓ Choose a page　 Enter Open　 Esc Close</small>`
const query = $('dialog input')
let current, id, toast, activeHit
function message(text) {
  clearTimeout(toast)
  $('#status').textContent = text
  toast = setTimeout(() => ($('#status').textContent = ''), 2600)
}
function navigate(event) {
  const [route, params] = location.hash.slice(1).split('?')
  ;[current, id] = (route || 'home').split('/')
  dialog.close()
  const active = { guide: 'guides', recipe: 'recipes', item: 'items', mod: 'home' }[current] || current
  for (const a of document.querySelectorAll('header a:not(.brand)')) {
    if (a.hash === '#' + active) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  }
  let html
  if (current === 'home') html = home()
  if (current === 'saved') html = bookmarks()
  if (current === 'about') html = about()
  if (current === 'mod' && Object.hasOwn(mods, id)) html = chapter(id)
  if (current === 'guide' && byGuide.has(id)) html = article(byGuide.get(id))
  if (current === 'recipe' && byRecipe.has(id)) html = recipe(byRecipe.get(id))
  if (current === 'item' && byItem.has(id)) html = detail(byItem.get(id))
  if (['items', 'guides', 'recipes'].includes(current)) html = directory(current, new URLSearchParams(params))
  main.innerHTML =
    html ||
    '<div class="wrap missing"><h1>Page not found</h1><p><a href="#home">Back to the guide</a></p></div>'
  // Browsers can ignore download links to neighbouring file:// URLs.
  if (location.protocol === 'file:' && current === 'guide' && id === 'glyph-radio') {
    $('a[download="checkin.lua"]').href = 'data:application/octet-stream;base64,' + checkinBase64
  }
  if (current === 'items' && $('#filters [name=set]').value === 'materials') filter()
  document.title = $('h1').textContent + ' · Hytale: Infinite'
  if (event) main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
function filter() {
  const form = $('#filters')
  const params = new URLSearchParams(new FormData(form))
  for (const key of [...params.keys()]) if (!params.get(key)) params.delete(key)
  if (params.get('set') === 'materials') {
    for (const key of ['mod', 'category']) {
      params.delete(key)
      form.elements[key].value = ''
    }
  }
  for (const el of form.querySelectorAll('[name=category],[name=mod]'))
    el.disabled = params.get('set') === 'materials'
  history.replaceState(null, '', '#' + current + (params.size ? '?' + params : ''))
  $('#results').innerHTML = results(current, params)
}
function scale(delta, selector) {
  const n = Math.min(999, Math.max(1, Math.floor(Number($('#batch input').value) || 1) + delta))
  $('#batch').innerHTML = batch(byRecipe.get(id), n)
  if (selector) $('#batch ' + selector).focus({ preventScroll: true })
}
function showHits() {
  const q = query.value.trim()
  const results = search(q)
  const hits = $('#hits')
  activeHit = 0
  hits.innerHTML = q
    ? (results.length
        ? list(results, (x) =>
            link(
              x.href,
              (x.type === 'item' ? picture(byItem.get(x.href.slice(6))) : box(typeIcon[x.type], x.mod)) +
                '<div class="grow"><strong>' +
                esc(x.title) +
                '</strong><small>' +
                esc(x.sub) +
                '</small></div>' +
                arrow,
              'row',
            ),
          )
        : '<p role="status">No matches. Try a shorter name or search for a material.</p>') +
      '<div class="jump">' +
      list(nav.slice(1), ([page, title]) =>
        link('#' + page + '?q=' + encodeURIComponent(q), 'Search ' + title.toLowerCase() + arrow),
      ) +
      '</div>'
    : '<small class="tally">Jump to</small>' +
      list(
        [
          ['guide/setup', 'Get started'],
          ['guide/rotation', 'Power a Millstone'],
          ['item/Circuitry_Grinder', 'Grinder'],
          ['item/Signals_Lever', 'Signal Lever'],
          ['recipes', 'Browse recipes'],
        ],
        ([href, name]) =>
          link(
            '#' + href,
            box(typeIcon[href.split('/')[0]] || 'Anvil') + '<strong class="grow">' + name + '</strong>' + arrow,
            'row',
          ),
      )
  hits.scrollTop = 0
  hits.querySelector('a')?.classList.add('selected')
}
query.addEventListener('input', showHits)
query.addEventListener('keydown', (e) => {
  const links = $('#hits').querySelectorAll('a')
  if (e.key === 'Enter') {
    e.preventDefault()
    links[activeHit]?.click()
    return
  }
  if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return
  e.preventDefault()
  links[activeHit]?.classList.remove('selected')
  activeHit = (activeHit + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length
  links[activeHit].classList.add('selected')
  links[activeHit].scrollIntoView({ block: 'nearest' })
})
function openSearch() {
  query.value = ''
  showHits()
  dialog.showModal()
  query.focus()
}
document.addEventListener('keydown', (e) => {
  if (
    (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) ||
    (e.key === '/' && !e.target.closest('input,select'))
  ) {
    e.preventDefault()
    if (!dialog.open) openSearch()
  }
})
document.addEventListener('click', async (e) => {
  if (e.target.closest('.skip')) {
    e.preventDefault()
    main.focus()
    return
  }
  if (e.target.closest('[data-search]')) return openSearch()
  if (e.target === dialog || e.target.closest('[data-close],dialog a')) dialog.close()
  const radioExample = e.target.closest('[data-radio-gap]')
  const wheatSlot = e.target.closest('[data-wheat-slot]')
  if (wheatSlot) return updateGlyphWheat(wheatSlot)
  const cargoSlot = e.target.closest('[data-cargo-slot]')
  if (cargoSlot) return updateGlyphCargo(cargoSlot.closest('[data-glyph-cargo]'), cargoSlot.dataset.cargoSlot)
  const clip = e.target.closest('[data-glyph-clip]')
  if (clip) return playGlyphClip(clip)
  const face = e.target.closest('[data-port-face]')
  if (face) return updateGlyphSharing(face)
  if (radioExample) return updateGlyphRadio(radioExample.closest('[data-glyph-radio]'), radioExample.dataset)
  const copy = e.target.closest('[data-copy], [data-copy-lua], [data-copy-command], [data-copy-path]')
  if (copy) {
    const command = copy.matches('[data-copy-command]')
    const path = copy.closest('.glyphPath')?.querySelector('input')
    const code = command ? copy.firstElementChild : copy.closest('.glyphProgram')?.querySelector('code')
    const label = path ? 'Path' : command ? copy.dataset.copyCommand || 'Command' : 'Lua'
    try {
      await navigator.clipboard.writeText(path?.value ?? code?.textContent ?? location.href)
      message(path || code ? label + ' copied' : 'Link copied')
    } catch {
      if (path) {
        path.focus()
        path.select()
      } else if (code) window.getSelection().selectAllChildren(code)
      else return message('Copy the page address from your browser.')
      message(label + ' selected. Use your browser’s Copy command.')
    }
    return
  }
  const button = e.target.closest('[data-save]')
  if (button) {
    const key = button.dataset.save
    if (saved.has(key)) saved.delete(key)
    else saved.add(key)
    try {
      localStorage.setItem(savedKey, JSON.stringify([...saved]))
      message(saved.has(key) ? 'Added to saved pages' : 'Removed from saved pages')
    } catch {
      message('Storage unavailable. Saved for this visit only.')
    }
    button.outerHTML = saveButton(key)
    $('[data-save]').focus({ preventScroll: true })
  }
  const change = e.target.closest('[data-change]')
  if (change) scale(Number(change.dataset.change), '[data-change="' + change.dataset.change + '"]')
})
document.addEventListener('submit', (e) => {
  if (!e.target.matches('#filters')) return
  e.preventDefault()
  filter()
})
document.addEventListener('input', (e) => {
  if (e.target.closest('#filters')) filter()
  const bench = e.target.closest('[data-bench-planner]')
  if (bench) updateBench(bench)
  const finder = e.target.closest('[data-ore-finder]')
  if (finder) updateOreFinder(finder)
  const handbook = e.target.closest('[data-glyph-help]')
  if (handbook) updateGlyphHandbook(handbook)
  const glyph = e.target.closest('[data-glyph-bench]')
  if (glyph) updateGlyphBench(glyph)
  const stowage = e.target.closest('[data-stowage-bench]')
  if (stowage) updateStowageBench(stowage)
  const checklist = e.target.closest('[data-stowage-checklist]')
  if (checklist) updateStowageChecklist(checklist)
  const samples = e.target.closest('[data-stowage-finishes]')
  if (samples) updateStowageFinishes(samples)
  const meters = e.target.closest('[data-stowage-meters]')
  if (meters) updateStowageMeters(meters)
  const readout = e.target.closest('[data-stowage-readout]')
  if (readout) updateStowageReadout(readout)
  const finish = e.target.closest('[data-glyph-finish]')
  if (finish) updateGlyphFinish(finish)
  const mix = e.target.closest('[data-glyph-mix]')
  if (mix) updateGlyphMix(mix)
  const cargo = e.target.closest('[data-glyph-cargo]')
  if (cargo) updateGlyphCargo(cargo)
  const craft = e.target.closest('[data-glyph-craft]')
  if (craft) updateGlyphCraft(craft)
  const press = e.target.closest('[data-glyph-press]')
  if (press) updateGlyphPress(press)
  const bundles = e.target.closest('[data-glyph-bundles]')
  if (bundles) updateGlyphBundles(bundles)
  const radio = e.target.closest('[data-glyph-radio]')
  if (radio) updateGlyphRadio(radio)
  const gps = e.target.closest('[data-glyph-gps]')
  if (gps) updateGlyphGps(gps)
  const dig = e.target.closest('[data-glyph-excavation]')
  if (dig) updateGlyphExcavation(dig)
  const reader = e.target.closest('[data-glyph-reader]')
  if (reader) updateGlyphReader(reader)
  const stand = e.target.closest('[data-glyph-stand]')
  if (stand) updateGlyphStand(stand, e.target)
  const picture = e.target.closest('[data-glyph-paint]')
  if (picture) updateGlyphPaint(picture)
  const wall = e.target.closest('[data-glyph-wall]')
  if (wall) updateGlyphWall(wall, e.target.name)
  const textWindow = e.target.closest('[data-glyph-window]')
  if (textWindow) updateGlyphWindow(textWindow)
  const panels = e.target.closest('[data-glyph-panels]')
  if (panels) updateGlyphPanels(panels)
})
document.addEventListener('reset', (e) => {
  if (!e.target.matches('#filters')) return
  e.preventDefault()
  for (const element of e.target.elements) if (element.name) element.value = ''
  filter()
})
document.addEventListener('change', (e) => {
  if (e.target.matches('#batch input')) scale(0)
})
window.addEventListener('hashchange', navigate)
navigate()
