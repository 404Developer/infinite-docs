import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byGuide, search } from '../src/catalog.js'
import { article } from '../src/pages.js'
import { stowageItems } from '../src/stowage.js'
import { checklistResults } from '../src/stowage-checklist.js'

const field = readFileSync('Stowage.md', 'utf8')
const page = id => article(byGuide.get('stowage-' + id))
const players = [field.split('### Move and back up shared stores\n')[1].split('\n### ')[0], page('shared')]
const authors = [readFileSync('Stowage-API.md', 'utf8'), page('api')]

test('operators can tell a normal version 1 upgrade from a bank that needs recovery', () => {
  for (const text of players) {
    assert.match(text, /one server per save.*atomic replacement.*version 1 save.*menu.*first successful change.*Channels\.bson\.receipt.*clean stop/s)
    assert.match(text, /before changing.*before asking for payment.*payment is refused.*uncertain.*recover the save/s)
    assert.match(text, /Needs backup recovery.*Other groups.*damaged marker.*version 2 receipt.*whole bank.*Clear retired/s)
    assert.match(text, /interrupted save.*temporary files.*Channels\.bson\.session.*Never delete or edit.*complete directories.*stale marker.*duplicate a paid item.*second endpoint.*player inventories/s)
    assert.doesNotMatch(text, /Save both files/)
  }
  for (const text of [field, page('recovery')])
    assert.match(text, /shared storage recovery steps.*version 2 receipt.*76e94cec9.*16-boot.*rollback.*original six JARs/s)
})

test('paid routes stage a reversible change and stop if the outcome is uncertain', () => {
  for (const text of authors) {
    assert.match(text, /Channels\.commit.*duplicate IDs.*revision-only.*ChannelFiles\.java.*rollback copies.*actual bytes.*marker, ledger, receipt.*payer once.*after success/s)
    assert.match(text, /reverse order.*uncertain result.*failed rollback.*payment succeeded.*suspend further transfers/s)
    assert.match(text, /ChannelPackPort.*stockSources\(\).*stockInputs.*expires old handles.*competing withdrawal/s)
    assert.match(text, /version 1 bank.*reads, rejected payments and no-ops.*Channels\.bson\.receipt.*marker or its absence.*older copy/s)
    assert.match(text, /one sixteenth.*2,147,483,639 bytes.*128th.*64 MiB.*Never truncate/s)
    assert.match(text, /ChannelFaultChecks.*short writes.*duplicate marker IDs.*7 and 11 to 8 and 12.*interrupted Echo stayed closed/s)
  }
})

test('the six-boot backup and file fault trials have distinct endpoints and limits', () => {
  for (const text of players) {
    assert.match(text, /six-boot.*ten bars.*twelve.*twelve.*nine.*separate test.*missing marker.*same-length older ledger.*truncated receipt.*both worlds/s)
    assert.match(text, /without the receipt.*One pack withdrawal.*pack, controller and remote Echo.*nine bars in the Echo, eleven in the chest and ten in the pack after restart/s)
  }
  for (const text of authors)
    assert.match(text, /six boots.*separate fault trial.*cached and fresh routes.*before payment.*previews and transfers failed.*four bars moved.*9, 11 and 10.*partial backups/s)
  assert.match(checklistResults('Channels.bson.receipt'), /N05 .*first paid change.*blocked the version 2 bank/s)
  assert.match(checklistResults('16-boot repeat'), /I10 .*76e94cec9/s)
})

test('the developer backup guide links both suites and makes the expected refusals searchable', () => {
  const source = 'https://github.com/404Developer/infinite-mods/blob/17378d99fee5a708940518b7f24b81d18bd326aa/mods/stowage/NETWORKS.md'
  const command = '.\\gradlew.bat selfTest -PkineticTest=stowageFileFaults'
  const live = 'Stowage channel files unavailable or changed. Transfers suspended.'
  const cold = 'Cannot load Stowage channels. Preserving the original file.'
  for (const anchor of ['reproduce-an-interrupted-save', 'test-a-damaged-shared-save']) {
    assert.ok(authors[0].includes('](' + source + '#' + anchor + ')'))
    assert.ok(authors[1].includes('href="' + source + '#' + anchor + '"'))
  }
  for (const text of authors) {
    const backup = text.split('Back up shared data')[1].split('Recovery from partial backups')[0]
    const plain = backup.replace(/<[^>]*>|\x60/g, '')
    assert.ok(plain.includes(command))
    assert.match(plain, /own stopped backup and disposable copy.*no player save.*affected files untouched/s)
    assert.ok(plain.includes(live + ' three times in stowageFileFaultsProbe.log'))
    assert.ok(plain.includes(cold + ' once in stowageFileFaultsBlocked.log'))
    assert.match(plain, /independently checked.*receipt.*ledger and session marker.*seven-mod \.4 preview/s)
  }
  for (const term of [command, 'stowageFileFaults', live, cold, 'Transfers suspended', 'Cannot load Stowage channels'])
    assert.equal(search(term)[0].href, '#guide/stowage-api', term)
})

test('the Trial chain quotes alternative forms once per store across a restart', () => {
  for (const text of [field, page('interop')]) {
    assert.match(text, /67 pearls.*3d0541d00.*three bundles for one casket.*107 loose pearls, 26 whole bundles or eight whole caskets/s)
    assert.match(text, /direct Storage Bus.*controller route.*640 overlapping orders per boot.*107 through restart/s)
    assert.match(text, /casket cost.*loose pearls available.*closed the affected Compression slots.*Trial items only/s)
    assert.match(text, /seven Copper Ore.*512 pearls.*544 waiting.*2,048 pearls delivered once.*none waiting/s)
  }
  for (const text of authors)
    assert.match(text, /Trial_Pearl.*Trial_Bundle.*Trial_Casket.*4:1 then 3:1.*1, 4 and 12.*107 canonical pearls.*4 and 4.*paid base units.*refused settlement/s)
  for (const id of ['A05', 'F04', 'U06']) assert.ok(checklistResults('3d0541d00').includes(id + ' · '))
  assert.doesNotMatch(JSON.stringify(stowageItems), /Trial_Casket/)
})

test('the seven-mod workshop and separate combined build keep their own references', () => {
  for (const text of [field, page('compatibility'), ...authors]) {
    assert.match(text, /216-item workshop at 76e94cec9.*strict seven-mod.*0\.8\.3.*16 boots.*StowageRecovery\.java/s)
    assert.match(text, /separate combined build at 3d0541d00.*PartnerPearls\.java.*LatticePartnerTests\.java.*4:1 then 3:1.*real multiplayer sessions remain open.*bc76bc0c5/s)
  }
})
