import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, search } from '../src/catalog.js'
import { about, article } from '../src/pages.js'

const read = file => readFileSync(file, 'utf8')
const page = id => article(byGuide.get(id))
const field = read('Stowage.md')
const install = field.split('## Install the playtest in Hytale: Infinite\n')[1].split('\n## ')[0]
const preview = page('stowage-playtest')
const authors = [read('Stowage-API.md'), page('stowage-api')]
const link = '#guide/stowage-playtest'

test('the launcher and author pages agree on the two local pack identities and contents', () => {
  for (const [branch, file, id, name, count] of [
    ['feature/stowage', 'Infinite-Stowage-playtest.infpack', 'hytale-infinite-stowage', 'Hytale: Infinite - Stowage', 'seven'],
    ['feature/stowage-lattice', 'Infinite-Stowage-Lattice-playtest.infpack', 'hytale-infinite-stowage-lattice', 'Hytale: Infinite - Stowage + Lattice', 'eight'],
  ]) {
    for (const text of [install, preview]) {
      const entry = text.split(name)[1].split('\n')[0]
      for (const part of [file, id, count + ' bundled JARs']) assert.ok(entry.includes(part), part)
    }
    for (const text of authors) {
      const row = text.split('build/stowage-test/' + file)[0].split('\n').at(-1)
      assert.ok(row.includes(branch))
      assert.ok(text.split('build/stowage-test/' + file)[1].split('\n')[0].includes(id))
    }
    for (const query of [file, id]) assert.equal(search(query)[0].href, link)
  }
  for (const text of [install, preview, ...authors]) {
    assert.match(text, /Hytale 0\.8\.3/)
    assert.match(text, /Infinite API, Kinetic, Circuitry, Signals, Rootstock, Glyph and Stowage/)
    assert.match(text, /JDK 25.*\.\/gradlew stowagePlaytest/s)
  }
})

test('the Windows file picker starts the import without a second Install action', () => {
  const path = 'Library → Browse modpacks → From a .infpack file…'
  for (const text of [read('README.md'), page('packs'), install, preview, ...authors]) {
    assert.ok(text.includes(path))
    const steps = text.split(path)[1].replace(/<[^>]*>|[\x60*]/g, '')
    assert.match(steps, /under Install from elsewhere.*[Ss]elect.*installs .*immediately.*Go play.*7\/7 mods.*8\/8 mods.*[Pp]ress Play.*new disposable world/s)
    assert.doesNotMatch(steps.split('Go play')[0], /(?:press|choose|click|select) Install\b/i)
  }
  for (const text of [read('README.md'), page('setup'), page('packs'), install, preview])
    assert.match(text, /Install.*button.*card.*six-mod release/s)
})

test('players install a new instance in Infinite, then update only that variant', () => {
  for (const text of [install, preview]) {
    assert.match(text, /intact .*\.infpack.*installs immediately as its own new instance.*no extra .*Install.* step/s)
    assert.match(text, /Available packs.*six-mod release.*0\.0\.10.*dedicated test server/s)
    assert.match(text, /Go play.*close the installer.*7\/7 mods.*Stowage.*8\/8 mods.*Stowage \+ Lattice.*Press Play once.*in Hytale: Infinite.*official Hytale Launcher.*sign-in.*let Infinite continue/s)
    assert.match(text, /new disposable world.*same build.*back up the test world.*Instance → Update from file….*other variant separately.*0\.0\.10/s)
  }
  for (const text of [field, page('stowage-coop')])
    assert.match(text, /install the same playtest.*both Hytale builds.*\.infpack.*filename.*whether it includes Lattice/s)
  for (const text of [read('README.md'), install, preview, ...authors, ...['setup', 'worlds', 'packs', 'problems'].map(page)])
    assert.doesNotMatch(text, /UserData[\\/]|Mods folder|Saves folder|extract (?:the |this )?(?:ZIP|\.infpack)|(?:launch|open|start|press Play in) the official (?:Hytale )?launcher/i)
})

test('launcher help, search and the preview checklist lead readers to the installer', () => {
  for (const id of ['setup', 'worlds', 'packs', 'problems', 'stowage', 'stowage-recipes', 'stowage-api', 'stowage-coverage'])
    assert.ok(page(id).includes('href="' + link + '"'), id)
  assert.ok(about().includes('href="' + link + '"'))
  for (const query of ['.infpack', 'Stowage launcher', 'stowagePlaytest', 'Update from file', 'Stowage playtest'])
    assert.equal(search(query)[0].href, link, query)
  for (const text of [read('Stowage-Coverage.md'), page('stowage-coverage')])
    assert.match(text, /launcher playtest.*\.infpack filename and instance name/s)
})

test('the offline update kept both preview instances separate and preserved player data', () => {
  for (const text of [install, preview, ...authors, read('Stowage-Coverage.md'), page('stowage-coverage')]) {
    assert.match(text, /validated both archives offline.*updated each instance from .*0\.0\.10-stowage\.2.*to .*0\.0\.10-stowage\.3/s)
    assert.match(text, /Only the Stowage JAR changed.*kept saves and settings.*rejected a switch between pack IDs/s)
  }
  assert.match(read('README.md'), /back up the world.*Update from file….*same pack.*kept saves and settings/s)
  for (const query of ['Update Stowage', 'Stowage saves and settings', 'Pickup test'])
    assert.equal(search(query)[0].href, link)
})

test('only the eight-mod preview has a confirmed Windows import and new-world activation', () => {
  for (const text of [field, page('stowage-compatibility'), ...authors])
    assert.match(text, /strict 0\.8\.3 server checks.*offline installer.*52 login asset packets/s)
  for (const text of [install, preview, page('stowage-compatibility'), read('Stowage-Coverage.md'), page('stowage-coverage'), ...authors]) {
    assert.match(text, /On Windows, Hytale: Infinite 0\.1\.0 imported the Stowage \+ Lattice preview and activated 8\/8 mods in a new Hytale 0\.8\.3 world.*Full client gameplay and live multiplayer checks remain open/s)
    assert.doesNotMatch(text, /activated 7\/7 mods|actual game client and live multiplayer untested/)
  }
  for (const text of authors) {
    assert.match(text, /pack\.json.*Trial or SelfTest.*same pack ID.*published 0\.0\.10 pack/s)
    assert.match(text, /new worlds enabled seven or eight mods.*restored the original files/s)
    assert.match(text, /stowageLogin.*52 asset packets.*216 Stowage items.*packet contents.*still need gameplay tests/s)
  }
})
