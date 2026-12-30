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

test('players install a new instance in Infinite, then update only that variant', () => {
  for (const text of [install, preview]) {
    assert.match(text, /intact .*\.infpack.*Hytale: Infinite.*Modpacks.*Install.*dedicated test server/s)
    assert.match(text, /Browse modpacks.*Install from elsewhere.*From a \.infpack file….*installation immediately/s)
    assert.match(text, /own new instance.*Go play.*close the installer.*Mods.*Play.*in Hytale: Infinite.*official Hytale Launcher.*sign-in.*let Infinite continue/s)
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

test('offline installation and server packet checks remain separate from a real client pass', () => {
  for (const text of [field, page('stowage-compatibility'), ...authors])
    assert.match(text, /strict 0\.8\.3 server checks.*offline installer.*52 login asset packets.*game client and live multiplayer untested/s)
  for (const text of authors) {
    assert.match(text, /pack\.json.*Trial or SelfTest.*same pack ID.*published 0\.0\.10 pack/s)
    assert.match(text, /accepted both packs offline.*preserved a save.*refused an update across pack IDs/s)
    assert.match(text, /stowageLogin.*52 asset packets.*216 Stowage items.*Authentication.*still need a game client/s)
  }
})
