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
  if (e.target.closest('[data-copy]')) {
    try {
      await navigator.clipboard.writeText(location.href)
      message('Link copied')
    } catch {
      message('Copy the page address from your browser.')
    }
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
  e.preventDefault()
  filter()
})
document.addEventListener('input', (e) => {
  if (e.target.closest('#filters')) filter()
  const bench = e.target.closest('[data-bench-planner]')
  if (bench) updateBench(bench)
  const finder = e.target.closest('[data-ore-finder]')
  if (finder) updateOreFinder(finder)
})
document.addEventListener('reset', (e) => {
  e.preventDefault()
  for (const element of e.target.elements) if (element.name) element.value = ''
  filter()
})
document.addEventListener('change', (e) => {
  if (e.target.matches('#batch input')) scale(0)
})
window.addEventListener('hashchange', navigate)
navigate()
