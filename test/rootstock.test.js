import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { byGuide, byItem, mods, search, byRecipe } from '../src/catalog.js'
import { about, article, chapter, directory, home, results, recipe, batch, detail } from '../src/pages.js'
import { benchResults, oreDepths } from '../src/rootstock-planner.js'
import { rootstockOptions } from '../src/rootstock.js'
import groups from '../data/rootstock.json' with { type: 'json' }
import tips from '../data/rootstock-items.json' with { type: 'json' }
import materials from '../data/rootstock-materials.json' with { type: 'json' }

test('the released Rootstock chapter opens the item and recipe directories', () => {
  const { rootstock } = mods
  assert.equal(rootstock.items.length, 878)
  assert.equal(rootstock.recipes.length, 1492)
  assert.equal(rootstock.guides.length, 11)
  const card = home().split('href="#mod/rootstock"')[1].split('</a>')[0]
  assert.match(card, /Rootstock.*878 items.*1,492 recipes/s)
  assert.doesNotMatch(card, /Unreleased/)
  assert.match(about(), /href="#mod\/rootstock"/)
  const overview = chapter('rootstock')
  assert.match(overview, /Infinite Rootstock 0\.9\.0.*Hytale 0\.8\.x.*Infinite API 0\.9\.0 or later/)
  assert.doesNotMatch(overview, /development|unreleased/i)
  for (const [page, count] of [['items', '878'], ['recipes', '1,492']]) {
    assert.ok(overview.includes('#' + page + '?mod=rootstock'))
    const html = directory(page, new URLSearchParams({ mod: 'rootstock' }))
    assert.ok(html.includes('value="rootstock" selected'))
    assert.ok(html.includes(count + ' results'))
  }
  for (const set of ['release', 'preview'])
    assert.match(results('items', new URLSearchParams({ mod: 'rootstock', set })), /0 results/)
  assert.match(results('items', new URLSearchParams({ set: 'rootstock' })), /878 results/)
  const topics = directory('guides', new URLSearchParams({ mod: 'rootstock' }))
  for (const g of rootstock.guides) {
    assert.ok(overview.includes('#guide/' + g.id))
    assert.ok(topics.includes('#guide/' + g.id))
    assert.doesNotMatch(article(g), /Unreleased|#mod\/lattice|#guide\/lattice/)
    assert.ok(g.items.length, g.id)
  }
})

test('pack 0.0.10 separates the 117 available crops from the seven Lattice crops', () => {
  const extra = ['Lattice_Silicon', 'Prism', 'Sky_Stone', 'Ember_Prism', 'Rift_Dust', 'Phase_Crystal', 'Matter_Ball']
  const seedIds = extra.map(crop => 'Plant_Seeds_Rootstock_' + crop)
  assert.deepEqual(groups.Seeds.filter(row => row.requires === 'Lattice').map(row => row.output).sort(), seedIds.sort())
  assert.equal(groups.Seeds.filter(row => !row.requires || ['Kinetic', 'Circuitry'].includes(row.requires)).length, 117)
  for (const html of [chapter('rootstock'), about(), article(byGuide.get('rootstock-recipes'))])
    assert.match(html, /Launcher pack 0\.0\.10 includes 117 of the 124 crops\. The other 7 need Lattice/)
  for (const crop of extra) {
    for (const id of ['Plant_Crop_Rootstock_' + crop + '_Block', 'Plant_Seeds_Rootstock_' + crop, 'Rootstock_' + crop + '_Essence'])
      assert.match(detail(byItem.get(id)), /Needs Lattice · Outside pack 0\.0\.10/, id)
  }
  assert.equal(byItem.get('Plant_Seeds_Rootstock_Phase').optionalMod, undefined)
  for (const page of ['Seeds', 'Seed_Reprocessor'])
    assert.equal(benchResults(page, 'Lattice', 1).match(/Needs Lattice · Outside pack 0\.0\.10/g).length, 7)
  assert.doesNotMatch(benchResults('Produce', 'glyph', 1), /Outside pack/)
  assert.match(benchResults('Ore_Infuser', 'prism', 1), /Prism Essence comes from the optional Lattice crop/)
  assert.match(benchResults('Seeds', 'phase', 1), /Phase Seeds.*Needs Circuitry/s)
})

test('the directory links all 124 crop blocks to their seeds and all mined ores to the height guide', () => {
  const crops = mods.rootstock.items.filter(i => i.category === 'Crops')
  assert.equal(crops.length, 124)
  for (const crop of crops) {
    const seed = crop.id.replace('Plant_Crop_', 'Plant_Seeds_').replace(/_Block$/, '')
    assert.ok(detail(crop).includes('href="#item/' + seed + '"'), crop.id)
    assert.ok(byItem.get(seed).makes.some(r => r.page === 'Seeds'), seed)
  }
  for (const ore of ['Inferium', 'Prosperity', 'Deepslate_Inferium', 'Deepslate_Prosperity', 'Soulium'])
    assert.match(detail(byItem.get('Rootstock_' + ore + '_Ore')), /href="#guide\/rootstock"/)
  assert.equal(byItem.has('Rootstock_Frosted_Ice'), false)
})

test('catalog recipes use the calculator bills, including full jars, spawns, returns and special inputs', () => {
  const rows = new Set(Object.values(groups).flat())
  for (const r of mods.rootstock.recipes) {
    assert.ok(rows.delete(r.bill), r.id)
    assert.equal(byRecipe.get(r.id), r)
    assert.ok(r.input.every(([id]) => byItem.has(id)), r.id)
    if (r.bill.requires) assert.ok(r.labels.includes('Needs ' + r.bill.requires))
    if (r.bill.canisters) assert.deepEqual(r.output[1], ['Infinite_Canister', r.bill.canisters])
    if (r.bill.anyHoe) assert.ok(r.input.some(([id]) => id === 'Any_Working_Hoe'))
    if (r.bill.anyTrunk) assert.ok(r.input.some(([id]) => id === 'Any_Wood_Trunk'))
  }
  assert.equal(rows.size, 0)
  const jar = byRecipe.get('rootstock-soul-extractor-cow-soul-jar')
  assert.deepEqual(jar.input, [['Rootstock_Soul_Jar', 1], ['Food_Beef_Raw', 16]])
  assert.match(batch(jar, 4), /64 cycles.*4× Soul Jar.*64× Raw Beef/s)
  const spawn = byRecipe.get('rootstock-soulium-spawner-cow-soul-jar')
  assert.deepEqual(spawn.output, [])
  assert.match(batch(spawn, 2), /2× Cow on successful spawns/)
  assert.match(recipe(spawn), /Check the spawn area/)
  assert.match(recipe(byRecipe.get('rootstock-seeds-plant-seeds-diamond')), /href="#guide\/rootstock-recipes"/)
})

test('material and equipment searches lead to the relevant Rootstock instructions', () => {
  for (const [term, id] of [
    ['rootstock', 'rootstock'], ['grafting bench', 'rootstock'], ['bulk seed', 'rootstock'],
    ['living gear', 'rootstock-gear'], ['armour set', 'rootstock-gear'], ['awakening core', 'rootstock-awakening'],
    ['augments', 'rootstock-augments'], ['grafting bench calculator', 'rootstock-recipes'],
    ['Rootstock Ability 2', 'rootstock-augments'], ['Rootstock Ability 3', 'rootstock-augments'],
    ['Rootstock tool offsets', 'rootstock-augments'], ['Pathing AOE', 'rootstock-augments'],
    ['refine inferium', 'rootstock-refine'],
    ['growth accelerators', 'rootstock-growing'], ['cow seeds', 'rootstock-souls'],
    ['Cyan Jellyfish Seeds', 'rootstock-recipes'], ['Blue Jellyfish Seeds', 'rootstock-recipes'],
    ['Yellow Jellyfish', 'rootstock-souls'], ['Green Jellyfish', 'rootstock-souls'],
    ['Goblin Launcher Soul Jar', 'rootstock-souls'], ['Burnt Skeleton Knight Skull', 'rootstock-souls'],
    ['Ember Golem Rod', 'rootstock-recipes'], ['Shadow Knight Pearl', 'rootstock-recipes'],
    ['Awakened Supremium Farmland', 'rootstock-growing'], ['Rootstock Probe', 'rootstock-growing'],
    ['Infused farmland', 'rootstock-growing'], ['XP bottle', 'rootstock-scrolls'], ['XP droplet', 'rootstock-scrolls'],
    ['Rootstock only', 'rootstock-scrolls'],
    ['Soulstone Cobble', 'rootstock-souls'], ['Deepslate Inferium Ore', 'rootstock'],
    ['ore infuser', 'rootstock-machines'], ['night vision', 'rootstock-augments'],
    ['watering can', 'rootstock-tools'], ['Rootstock Fishing Rod', 'rootstock-tools'], ['Fishing bobber', 'rootstock-tools'], ['enchant living gear', 'rootstock-scrolls'],
    ['Fishing pier', 'rootstock-tools'], ['Open water treasure', 'rootstock-tools'],
    ['Hook a creature', 'rootstock-tools'], ['Zone 12 cow pen', 'rootstock-tools'],
    ['Get Lapis Lazuli', 'rootstock-recipes'], ['Enchant a fishing rod', 'rootstock-scrolls'], ['Zone 10', 'rootstock-scrolls'],
    ['Hide helmet', 'rootstock-gear'], ['Spear return', 'rootstock-gear'],
    ['Record Player volume', 'rootstock-recipes'], ['Creature sound records', 'rootstock-recipes'],
    ['Infinite Rootstock', 'rootstock'], ['Rootstock armor', 'rootstock-gear'], ['Rootstock gear', 'rootstock-gear'],
    ['iron seeds', 'rootstock-recipes'], ['diamond seeds', 'rootstock-recipes'], ['Awakened Supremium', 'rootstock-awakening'],
    ['Absorption III Augment', 'rootstock-augments'], ['Rootstock Harvester', 'rootstock-machines'], ['Harvester scan times', 'rootstock-machines'],
    ['Rootstock fuel', 'rootstock-machines'], ['Waiting for spawn space', 'rootstock-machines'],
    ['Rootstock Mobile Deployer', 'rootstock-tools'], ['FakePlayerWatering', 'rootstock'],
    ['Frosted Ice', 'rootstock-scrolls'], ['Fertilized Essence', 'rootstock-tools'], ['Mystical Fertilizer', 'rootstock-tools'],
    ['Record Player', 'rootstock-recipes'], ['Blank Book', 'rootstock-scrolls'], ['Mending Scroll', 'rootstock-scrolls'], ['Fortune Scroll', 'rootstock-scrolls'],
    ['Infusion altar', 'rootstock-awakening'], ['Awakening altar', 'rootstock-awakening'],
    ['Fire Dragon', 'rootstock-scrolls'], ['Voidtaken Bear', 'rootstock-scrolls'], ['XP capsule', 'rootstock-scrolls'],
  ]) {
    const [hit] = search(term)
    assert.equal(hit.href, '#guide/' + id, term)
    assert.ok(hit.sub.startsWith('Rootstock ' + mods.rootstock.version))
  }
})

test('the bench rounds up whole batches and separates seed costs from harvest output', () => {
  assert.match(benchResults('Seeds', 'iron', 3),
    /3× Iron Seeds.*Tier 3.*3× Prosperity Seed Base.*12× Iron Ingot.*12× Tertium Essence/s)
  assert.match(benchResults('Seeds', 'diamond', 8),
    /8× Diamond Seeds.*8× Prosperity Seed Base.*32× Diamond.*32× Supremium Essence/s)
  assert.match(benchResults('Produce', 'iron', 13), /18× Iron Ingot.*3 batches.*5 spare.*24× Iron Essence/s)
  assert.doesNotMatch(benchResults('Produce', 'iron ingot', 12), /spare/)
  assert.match(benchResults('Produce', 'essence of water', 1), /2 recipes.*4× Water Essence.*4× Coral Essence/s)
  assert.match(benchResults('Craft', 'awakening core', 1), /20× Soulstone.*4× Soul Glass.*18× Gold Ingot.*1× Supremium Gemstone/s)
  assert.match(benchResults('Augments', 'flight', 1), /Blank Augment.*4× Cognizant Dust.*4× Supremium Essence.*Fits Cuirass/s)
  assert.match(benchResults('Awaken', 'supremium block', 1), /4× Cognizant Dust.*10× Air Essence.*10× Earth Essence.*10× Water Essence.*10× Fire Essence/s)
  for (const invalid of [NaN, 0, -1, 1.5, 1000000])
    assert.match(benchResults('Produce', 'iron', invalid), /Enter a whole number/)
})

test('creature seeds show both ways to fill the required jars for the whole order', () => {
  assert.match(benchResults('Seeds', 'soul extractor', 1), /30 recipes/)
  assert.match(benchResults('Seeds', 'cow', 1), /4× Cow Soul Jar.*32 souls.*64× Raw Beef.*Passive Soulium Dagger.*22 kills/s)
  assert.match(benchResults('Seeds', 'cow', 2), /8 empty jars.*64 souls.*128× Raw Beef.*43 kills/s)
  assert.match(benchResults('Seeds', 'spider silk', 3), /3× Spider Seeds.*12× Spider Soul Jar.*120 souls.*480× Spider Silk.*Hostile Soulium Dagger.*80 kills/s)
  assert.match(benchResults('Seeds', 'passive', 1), /13 recipes/)
  assert.match(benchResults('Seeds', 'hostile', 1), /17 recipes/)
  assert.match(benchResults('Seeds', 'burnt skeleton knight', 1), /32 souls.*64× Cindersinew.*320× Charcoal/s)
  assert.match(benchResults('Seeds', 'venom sac', 1), /Spider Seeds.*160× Spider Silk.*40× Venom Sac/s)
  assert.match(benchResults('Seeds', 'medium hide', 1), /Cow Seeds.*64× Raw Beef.*128× Medium Leather.*128× Medium Hide/s)
  assert.match(benchResults('Produce', 'amethyst', 1), /20× Purple Crystal Shards.*8× Amethyst Essence/s)
  assert.doesNotMatch(benchResults('Seeds', 'diamond', 1), /fill .*jars/)
})

test('the planner labels optional materials, avoids hidden parts and links only to known items', () => {
  assert.match(benchResults('Seeds', 'honey', 1), /Needs Kinetic.*4× Honey Cluster/s)
  assert.match(benchResults('Produce', 'phase', 1),
    /href="#item\/Circuitry_Phase_Crystal".*Needs Circuitry.*6× Lattice Phase Crystal<.*Needs Lattice/s)
  assert.match(benchResults('Seeds', 'coupler', 1), /No matches/)
  for (const [page, rows] of Object.entries(groups)) {
    const html = benchResults(page, '', 1) + (page === 'Gear' ? benchResults(page, '', 1, 5) : '')
    assert.equal(html.match(/<li>/g).length, rows.length)
    assert.doesNotMatch(html, /NaN|undefined|Kinetic_Coupler_Bar/)
    for (const [, id] of html.matchAll(/href="#item\/(\w+)"/g)) assert.ok(byItem.has(id), id)
  }
})

test('the guide points pack additions to the in-game catalogue and keeps inactive providers out of the calculator', () => {
  const guide = article(byGuide.get('rootstock-recipes')).replace(/<[^>]*>/g, '')
  assert.match(guide, /124 built-in crops.*in-game Field Guide.*Seeds.*full Soul Jars or a cluster.*Soul Extractor.*Craft.*Produce.*search by essence/s)
  assert.doesNotMatch(JSON.stringify([groups, tips]), /Blizz|Blitz|Basalz|Mystical[ _]Flower|Flux[ _]Infused/i)
})

test('starting supplies, farmland and the mixed armour example use the correct tiers', () => {
  const first = article(byGuide.get('rootstock'))
  assert.match(first, /cost per seed stays the same.*8 Wheat Seeds, 32 Prosperity Shards, 32 Stone and 32 Inferium Essence/s)
  assert.match(first, /flat worlds.*natural Basalt or Volcanic Rock.*Y 0 to 128.*5% chance.*Soulium Ore.*Any tier.*Honey crop is disabled/s)
  assert.match(first, /Tinkering.*20 Stone, 18 Gold Ingots and 9 Wool Scraps.*Y 64 to 88.*Y 32 to 63.*8 Inferium Essence.*Craft 8.*512 batches.*Automation Input/s)
  const field = article(byGuide.get('rootstock-growing'))
  assert.match(field, /Tertium Farmland.*20%.*10%.*first crop or sapling.*about every 10 seconds.*11 blocks.*20, 29, 38, 47 and 56/s)
  const gear = article(byGuide.get('rootstock-gear'))
  assert.match(gear, /Inferium Helm and a Prudentium Cuirass.*6 Prosperity Ingots, 6 Prosperity Gemstones, 8 Prudentium Essence and 16 Tertium Essence/s)
  assert.match(gear, /Thorium Pickaxe to a Tertium Pickaxe.*6 Prosperity Ingots, 6 Prosperity Gemstones.*Inferium Pickaxe to Tertium.*4 Prosperity Ingots, 4 Prosperity Gemstones/s)
  assert.match(article(byGuide.get('rootstock-awakening')), /Awakening Core.*reuses it for every batch.*40 each.*50 of each element/s)
  const tools = article(byGuide.get('rootstock-tools'))
  assert.match(tools, /4 Prosperity Ingots, 4 Mystical Fertilizer.*8 essence of that tier per can.*no gemstones/s)
  assert.match(tools, /3 × 3 patch.*25% chance.*13 × 13.*50% chance.*Iron Scythe.*5 × 5 square.*Iron Sickle.*5 × 5 × 5.*17 × 17 × 17 cube/s)
  assert.match(tools, /3 Sticks and 2 Spider Silk.*Fishing Rod.*open water.*right-click to cast.*same rod/s)
  assert.match(article(byGuide.get('rootstock-scrolls')), /1,200 experience.*4 full capsules.*120 Experience Droplets.*64 Experience Essence.*Remove.*Mystical Enlightenment.*4 Cognizant Dust/s)
  assert.match(article(byGuide.get('rootstock-souls')), /one slot each.*16 Raw Beef.*64 Raw Beef.*8 cow souls.*1½.*four full jars of the same species.*22 with a Passive/s)
  assert.match(article(byGuide.get('rootstock-scrolls')), /Feastmaster.*Voidtaken Bear.*final phase of the Gobliterator.*4 Cognizant Dust.*Fire Dragon.*drops 6/s)
  assert.match(article(byGuide.get('rootstock-scrolls')), /Fortune fits a Pickaxe.*25% more block damage.*4% per level on each enchanted armour piece.*2 durability/s)
})

test('all seven rods use the bobber cue and distinguish Lure from Luck', () => {
  const guide = article(byGuide.get('rootstock-tools')).replace(/<[^>]+>/g, '')
  assert.match(guide, /same rod selected in the same hotbar slot.*32 blocks.*Follow the line from the rod tip to the bobber.*approach from different directions/s)
  assert.match(guide, /bobber dips with a splash.*right-click again while it’s down.*Reeling early cancels the cast.*bobber resurfaces.*Leave the line out/s)
  assert.match(guide, /Each catch gives 1–6 XP.*fish or junk.*5 × 5.*source blocks, two blocks deep.*two layers of clear air/s)
  assert.match(guide, /wait varies.*Rain on the bobber, higher rod tiers and Lure.*Luck of the Sea.*reduce junk.*treasure in open water/s)
  assert.match(guide, /more fish varieties.*Rod tier leaves treasure odds unchanged.*successful catch.*5%.*Luck of the Sea III.*11%.*Luck III.*17%.*Outside open water.*0%/s)
  const rods = [...groups.Craft, ...groups.Gear].filter(row => row.output.endsWith('_Fishing_Rod'))
  assert.equal(rods.length, 7)
  for (const { output, tier } of rods) {
    const [label, hint] = tips[output]
    assert.match(hint, /Right-click to cast into open water.*same rod.*approach from different directions.*Right-click again while the bobber dips with a splash.*early to cancel.*Rain, Lure and higher tiers.*random wait.*fish variety.*Luck improves treasure odds in open water/s, label)
    assert.doesNotMatch(hint, /riverbed|same block|seconds/i, label)
    const result = benchResults(tier ? 'Gear' : 'Craft', label, 2, tier ? tier - 1 : 0)
    assert.match(result, /Right-click to cast.*bobber dips.*#guide\/rootstock-tools/s, label)
    if (tier) assert.match(result, /Grafting Bench → Gear/)
    else assert.match(result, /2× Fishing Rod.*6× Stick.*4× Spider Silk/s)
  }
  const spells = benchResults('Enchanter', 'fishing rod', 1)
  assert.match(spells, /Reduces junk.*treasure in open water.*highest Luck rank/s)
  assert.doesNotMatch(spells + guide.slice(guide.indexOf('Cast into open water')), /one second per level|wait \d+ seconds|same block within|riverbed to cast/i)
  assert.match(tips.Rootstock_Lure_Scroll[1], /random wait.*bobber/)
  for (const text of [spells, tips.Rootstock_Luck_Of_The_Sea_Scroll[1]]) {
    assert.match(text, /successful catch.*5%.*III.*11%.*17% with Luck III.*Outside open water.*0%/s)
    assert.match(text, /highest Luck rank/)
  }
})

test('creature hooks hit once, can be released, and show the pull cost of the selected rod', () => {
  const guide = article(byGuide.get('rootstock-tools')).replace(/<[^>]+>/g, '')
  assert.match(guide, /living creature you can damage.*right-click.*attaches on impact.*2 base damage once.*Players cannot be hooked/s)
  assert.match(guide, /right-click again to tug it a short distance towards you.*switch hotbar slots.*no fish or fishing XP/s)
  assert.match(guide, /Adventure.*5 durability.*Inferium through Imperium.*Supremium and Awakened Supremium.*no wear.*Zone 14 pier.*Zone 12 cow pen/s)
  for (const {output, tier} of [...groups.Craft, ...groups.Gear].filter(row => row.output.endsWith('_Fishing_Rod'))) {
    const [label, hint] = tips[output]
    const result = benchResults(tier ? 'Gear' : 'Craft', label, 1, tier ? tier - 1 : 0)
    for (const text of [hint, result]) {
      assert.match(text, /Right-click to hook a living creature you can damage.*Players are excluded.*2 base damage once.*Right-click again to tug it closer.*Switch slots to release.*No fish or fishing XP/s, label)
      assert.match(text, tier >= 5 ? /no wear when pulling creatures/ : /In Adventure, each pull costs 5 durability/, label)
      if (tier >= 5) assert.doesNotMatch(text, /pull costs 5 durability/, label)
    }
  }
  const fromBase = benchResults('Gear', 'fishing rod', 1)
  assert.equal(fromBase.split('Right-click to hook').length - 1, 1)
  assert.equal(fromBase.split('each pull costs 5 durability').length - 1, 4)
  assert.equal(fromBase.split('no wear when pulling creatures').length - 1, 1)
  assert.match(benchResults('Gear', 'fishing rod', 1, 5), /Awakened Supremium Fishing Rod.*no wear when pulling creatures/s)
})

test('open-water catch chances combine the two Luck sources and keep a 1% junk floor', () => {
  const tools = article(byGuide.get('rootstock-tools'))
  const table = tools.split('<table aria-label="Catch chances in open water">')[1].split('</table>')[0]
  const chances = [...table.matchAll(/<tr><th scope="row">(\d)<\/th><td>(\d+)%<\/td><td>(\d+)%<\/td><td>(\d+)%<\/td><\/tr>/g)]
    .map(row => row.slice(1).map(Number))
  assert.deepEqual(chances, [
    [0, 85, 10, 5], [1, 85, 8, 7], [2, 85, 6, 9], [3, 85, 4, 11],
    [4, 85, 2, 13], [5, 84, 1, 15], [6, 82, 1, 17],
  ])
  assert.match(tools, /Luck of the Sea II and Luck III give a total of 5.*shallow or obstructed water.*99% fish and 1% junk/s)
})

test('Zone 10 supplies one direct Luck of the Sea III enchantment and an armour augment', () => {
  const scrolls = article(byGuide.get('rootstock-scrolls')).replace(/<[^>]+>/g, '')
  assert.match(scrolls, /GEAR.*Luck of the Sea.*48 Lapis Lazuli.*192 Experience Essence.*No Blank Book.*Zone 10.*Get kit.*Clear the Fortune supplies and pickaxe.*Awakened Supremium Fishing Rod/s)
  assert.match(scrolls, /Supremium Helm in slot 1.*Luck III Augment in slot 2.*wear the helm.*11% to 17%.*Zone 14/s)
  const quote = (target, options) => benchResults('Enchanter', 'Luck of the Sea', target, 0, options)
  const rod = quote(1, {direct: true, level: 'highest', material: 48, xp: 192})
  assert.match(rod, /Luck of the Sea.*Level 3.*48× Lapis Lazuli.*192× Experience Essence.*48× Blue Crystal Shards.*Grafting Bench → Craft.*does not occur naturally.*Fits Fishing Rod/s)
  assert.doesNotMatch(rod, /Blank Book/)
  assert.match(quote(2, {level: 2}), /64× Lapis Lazuli.*256× Experience Essence.*2× Blank Book.*64× Blue Crystal Shards/s)
  assert.match(benchResults('Craft', 'lapis lazuli', 48), /48× Lapis Lazuli.*48 batches.*48× Blue Crystal Shards/s)
  assert.match(benchResults('Produce', 'lapis lazuli', 48), /48× Lapis Lazuli.*4 batches.*32× Lapis Lazuli Essence/s)
  const recipes = article(byGuide.get('rootstock-recipes')).replace(/<[^>]+>/g, '')
  assert.match(recipes, /one Blue Crystal Shard makes one Lapis Lazuli.*does not occur naturally.*Stone or Deepslate.*6 Lapis Lazuli Essence.*8 Lapis Lazuli Essence makes 12 Lapis Lazuli/s)
  for (const id of ['Lapis_Lazuli', 'Stone_Lapis_Lazuli_Ore', 'Deepslate_Lapis_Lazuli_Ore']) {
    assert.match(tips['Rootstock_' + id][1], /Rootstock Lapis Lazuli Ore does not occur naturally/)
  }
})

test('the saved creature IDs show their Hytale names throughout the crop and recipe cycle', () => {
  const creatures = {
    Squid: 'Cyan Jellyfish', Slime: 'Magma Rhino Toad', Turtle: 'Tortoise', Creeper: 'Goblin Launcher',
    Phantom: 'Wraith', Breeze: 'Thunder Golem', Blaze: 'Ember Golem', Ghast: 'Frost Golem',
    Enderman: 'Shadow Knight', Wither_Skeleton: 'Burnt Skeleton Lancer',
    Jellyfish: 'Blue Jellyfish', Lobber: 'Goblin Lobber', Burnt_Knight: 'Burnt Skeleton Knight',
  }
  const roles = groups.Seeds.filter(row => row.jar).map(row => row.jar.role)
  assert.equal(new Set(roles).size, 30)
  for (const [family, creature] of Object.entries(creatures)) {
    const id = 'Rootstock_' + family + '_Soul_Jar'
    const [jar, hint] = tips[id]
    const dagger = ['Squid', 'Turtle', 'Jellyfish'].includes(family) ? 'Passive' : 'Hostile'
    assert.equal(jar, creature + ' Soul Jar')
    assert.ok(hint.includes(creature), id)
    const seed = 'Plant_Seeds_Rootstock_' + family
    const crop = 'Plant_Crop_Rootstock_' + family + '_Block'
    assert.equal(tips[seed][0], creature + ' Seeds')
    assert.equal(tips[crop][0], creature + ' Crop')
    assert.ok(tips[crop][1].includes(creature + ' Essence'))
    assert.equal(tips['Rootstock_' + family + '_Essence'][0], creature + ' Essence')
    assert.equal(search(creature + ' Seeds')[0].href, '#guide/rootstock-recipes')
    assert.equal(search(jar)[0].href, '#guide/rootstock-souls')
    const seeds = benchResults('Seeds', creature, 1)
    assert.ok(seeds.includes('1× ' + creature + ' Seeds') && seeds.includes('4× ' + jar), id)
    assert.ok(benchResults('Seeds', seed, 1).includes('4× ' + jar), seed)
    if (family === 'Creeper') {
      assert.match(seeds, /40 souls.*16× Goblin Launcher Skull.*80× Gunpowder.*Soul Extractor/s)
      assert.doesNotMatch(seeds + hint, /kills|Soulium Dagger/)
    } else assert.ok(seeds.includes(dagger + ' Soulium Dagger'), id)
    assert.ok(benchResults('Soul_Extractor', creature, 1).includes('1× ' + jar), id)
    const recycled = benchResults('Seed_Reprocessor', creature, 1)
    assert.ok(recycled.includes('2× ' + creature + ' Essence') && recycled.includes('1× ' + creature + ' Seeds'), id)
    const spawned = benchResults('Soulium_Spawner', creature, 1)
    assert.ok(spawned.includes('1× ' + creature) && spawned.includes(creature + ' Essence'), id)
  }
  for (const family of ['Fish', 'Skeleton']) {
    assert.equal(tips['Plant_Seeds_Rootstock_' + family][0], family + ' Seeds')
    assert.equal(tips['Rootstock_' + family + '_Soul_Jar'][0], family + ' Soul Jar')
  }
  for (const family of ['Lobber', 'Creeper', 'Wither_Skeleton', 'Burnt_Knight']) {
    const creature = creatures[family]
    assert.equal(tips['Rootstock_' + family + '_Skull'][0], creature + ' Skull')
    assert.ok(benchResults('Produce', creature + ' Skull', 1).includes('8× ' + creature + ' Essence'))
  }
  assert.match(benchResults('Seeds', 'Cyan Jellyfish', 1), /24 souls.*96× Ink Sac.*16 kills/s)
  assert.match(benchResults('Seeds', 'Burnt Skeleton Lancer', 1), /32 souls.*12× Burnt Skeleton Lancer Skull.*320× Coal.*22 kills/s)
  assert.match(benchResults('Soulium_Spawner', 'green jellyfish', 1), /1× Blue Jellyfish or Green Jellyfish.*12× Blue Jellyfish Essence.*Blue Jellyfish 90%, Green Jellyfish 10%/s)
  assert.match(benchResults('Soulium_Spawner', 'yellow jellyfish', 2), /2× Cyan Jellyfish or Yellow Jellyfish.*24× Cyan Jellyfish Essence.*Cyan Jellyfish 90%, Yellow Jellyfish 10%/s)
  assert.match(benchResults('Seeds', 'yellow jellyfish', 1), /1 recipe ·.*Cyan Jellyfish Seeds.*Cyan Jellyfish or Yellow Jellyfish.*Passive Soulium Dagger/s)
  assert.match(benchResults('Soul_Extractor', 'yellow jellyfish', 1), /Cyan Jellyfish Soul Jar.*Cyan Jellyfish or Yellow Jellyfish/s)
  assert.match(benchResults('Seeds', 'green jellyfish', 1), /1 recipe ·.*Blue Jellyfish Seeds.*Blue Jellyfish or Green Jellyfish/s)
  assert.match(tips.Rootstock_Squid_Essence[1], /Cyan Jellyfish 90%, Yellow Jellyfish 10%/)
  assert.match(benchResults('Soul_Extractor', 'raw wildmeat', 1), /Rabbit Soul Jar.*Sheep Soul Jar.*16 cycles.*16× Raw Wildmeat.*press Automate/s)
  assert.match(benchResults('Soul_Extractor', 'motes of light', 1), /Blue Jellyfish Soul Jar.*Cyan Jellyfish Soul Jar.*press Automate/s)
  assert.doesNotMatch(benchResults('Soul_Extractor', 'ink sac', 1), /press Automate/)
})

test('the creature lookup pairs each crop image with the jar, soul capacity and single-jar costs', () => {
  const guide = article(byGuide.get('rootstock-souls'))
  const rows = guide.split('<ul tabindex="0" aria-label="Creature crops and Soul Jars">')[1].split('</ul>')[0].split('<li>').slice(1)
  assert.equal(rows.length, 30)
  for (const { output, tier, inputs, jar } of groups.Seeds.filter(row => row.jar)) {
    const crop = output.replace('Plant_Seeds_', 'Plant_Crop_') + '_Block'
    const vessel = inputs.find(([id]) => id.endsWith('_Soul_Jar'))[0]
    const row = rows.find(text => text.includes(crop + '.png'))
    assert.ok(row.includes('alt="' + tips[crop][0] + '"'), crop)
    assert.ok(row.includes(vessel + '.png') && row.includes(tips[vessel][0]), vessel)
    assert.ok(row.includes('Tier ' + tier + ' crop · ' + jar.souls + ' souls'), vessel)
    assert.match(row, /<small>\d+× /)
  }
  assert.match(guide, /Blue Jellyfish Soul Jar.*Also accepts Green Jellyfish.*24× Motes of Light/s)
  assert.match(guide, /Cyan Jellyfish Soul Jar.*Also accepts Yellow Jellyfish.*24× Ink Sac/s)
  assert.match(guide, /Goblin Launcher Soul Jar.*20× Gunpowder.*Goblin Lobber Soul Jar.*20× Boom Powder/s)
  assert.match(guide, /80 Charcoal for the Knight or 80 Coal for the Lancer/)
})

test('seven renamed products carry the source name through Produce, Craft and enchanting', () => {
  for (const [id, item, count, crop] of [
    ['Turtle_Scute', 'Tortoise Scute', 4, 'Tortoise'],
    ['Phantom_Membrane', 'Wraith Membrane', 4, 'Wraith'],
    ['Breeze_Rod', 'Thunder Golem Rod', 4, 'Thunder Golem'],
    ['Blaze_Rod', 'Ember Golem Rod', 6, 'Ember Golem'],
    ['Ghast_Tear', 'Frost Golem Tear', 2, 'Frost Golem'],
    ['Ender_Pearl', 'Shadow Knight Pearl', 4, 'Shadow Knight'],
  ]) {
    const tip = tips['Rootstock_' + id]
    assert.equal(tip[0], item)
    assert.ok(tip[1].includes('8× ' + crop + ' Essence'))
    const bill = benchResults('Produce', item, 1)
    assert.ok(bill.includes(count + '× ' + item) && bill.includes('8× ' + crop + ' Essence'), item)
    assert.ok(benchResults('Seeds', item, 1).includes('4× ' + crop + ' Soul Jar'))
  }
  assert.equal(tips.Rootstock_Blaze_Powder[0], 'Ember Golem Powder')
  assert.match(benchResults('Craft', 'ember golem powder', 1), /2× Ember Golem Powder.*1× Ember Golem Rod/s)
  assert.match(benchResults('Craft', 'wind charge', 1), /4× Wind Charge.*1× Thunder Golem Rod/s)
  assert.match(benchResults('Craft', 'magma cream', 1), /1× Slime Ball.*1× Ember Golem Powder/s)
  assert.match(benchResults('Enchanter', 'riptide', 1), /4× Shadow Knight Pearl/)
  assert.match(benchResults('Enchanter', 'flame', 1), /16× Ember Golem Powder/)
  assert.match(benchResults('Enchanter', 'fire aspect', 1), /8× Ember Golem Rod/)
  assert.match(benchResults('Produce', 'ink sac', 1), /6× Ink Sac.*3× Cyan Jellyfish Essence/s)
  assert.match(benchResults('Produce', 'slime ball', 1), /8× Slime Ball.*3× Magma Rhino Toad Essence/s)
  assert.match(benchResults('Produce', 'gunpowder', 1), /6× Gunpowder.*3× Goblin Launcher Essence/s)
})

test('old source IDs are kept out of visible item, guide and calculator text', () => {
  const old = /\b(?:Squid|Slime(?! Balls?\b)|Turtle|Creeper|Phantom|Breeze|Blaze|Ghast|Enderman|Ender Pearls?|Wither Skeleton|Burnt Knight|(?<!Goblin )Lobber|(?<!Blue )(?<!Green )(?<!Cyan )(?<!Yellow )Jellyfish (?:Soul Jar|Essence|Crop|Seeds))\b/
  for (const [id, pair] of Object.entries(tips)) assert.doesNotMatch(pair.join(' '), old, id)
  for (const guide of mods.rootstock.guides) assert.doesNotMatch(article(guide).replace(/<[^>]+>/g, ' '), old, guide.id)
  for (const group of Object.keys(groups)) assert.doesNotMatch(benchResults(group, '', 1).replace(/<[^>]+>/g, ' '), old, group)
})

test('daggers use four different jars and keep the original item data', () => {
  for (const [kind, jars] of [
    ['Passive', ['Pig', 'Chicken', 'Cow', 'Sheep']],
    ['Hostile', ['Zombie', 'Skeleton', 'Goblin Launcher', 'Spider']],
  ]) {
    const bill = benchResults('Craft', kind + ' Soulium Dagger', 2)
    assert.match(bill, /Keeps wear and item data.*2× Soulium Dagger.*4× Soulium Ingot.*4× Soulium Gemstone/s)
    for (const family of jars) assert.ok(bill.includes('2× ' + family + ' Soul Jar'))
    assert.equal(bill.match(/Soul Jar/g)?.length, 4)
  }
  assert.match(benchResults('Craft', 'witherproof glass', 2), /2× Soul Glass.*8× Burnt Skeleton Lancer Essence/s)
  assert.match(benchResults('Craft', 'witherproof bricks', 5), /8× Witherproof Bricks.*8× Witherproof Block/s)
  assert.match(benchResults('Craft', 'soulium spawner', 1), /2× Burnt Skeleton Lancer Skull/)
})

test('clusters and resistance augments return one canister per filled container', () => {
  for (const [group, query, count, fluid] of [
    ['Craft', 'Fire Cluster', 2, 'Lava'], ['Craft', 'Water Cluster', 2, 'Water'],
    ['Augments', 'Nausea Resistance', 4, 'Milk'], ['Augments', 'Poison Resistance', 8, 'Milk'],
  ]) {
    const text = benchResults(group, query, 2).replace(/<[^>]+>/g, '')
    assert.ok(text.includes(count + '× ' + fluid + ' Canister'), query)
    assert.ok(text.includes('Returns ' + count + '× Empty Canister'), query)
  }
  assert.match(benchResults('Augments', 'speed ii', 1), /1× Speed I Augment.*4× Sugar.*4× Tertium Essence/s)
  assert.match(benchResults('Augments', 'night vision', 1), /4× Golden Carrot/)
  assert.match(benchResults('Augments', 'health boost iv', 1), /1× Health Boost III Augment.*2× Golden Apple.*2× Burnt Skeleton Lancer Skull/s)
  assert.match(tips.Rootstock_Speed_II_Augment[1], /Speed I Augment/)
})

test('new crop lines coexist with the local alternatives and can supply partner mods', () => {
  for (const pair of [['Coal', 'Charcoal'], ['Lapis_Lazuli', 'Lapis'], ['Netherite', 'Adamantite'], ['Deepslate', 'Slate']]) {
    const [a, b] = pair.map(crop => tips['Plant_Seeds_Rootstock_' + crop][0])
    assert.notEqual(a, b)
  }
  assert.match(benchResults('Craft', 'netherite ingot', 4), /4× Netherite Ingot.*16× Adamantite Ingot.*16× Gold Ingot/s)
  assert.match(benchResults('Seeds', 'uranium', 1), /Tier 4.*Needs Circuitry.*4× Imperium Essence/s)
  assert.match(benchResults('Produce', 'rose gold', 1).replace(/<[^>]+>/g, ''), /3× Rose Gold Ingot.*8× Rose Gold Essence/s)
  assert.match(benchResults('Produce', 'press', 1), /4 recipes.*Calculation Press.*Logic Press.*Engineering Press.*Silicon Press.*Lattice Silicon/s)
  assert.match(benchResults('Produce', 'crimsite', 1), /16× Crimsite.*8× Stone Essence.*1× Iron Essence/s)
  assert.match(benchResults('Furnace', 'asurine', 2).replace(/<[^>]+>/g, ''), /2× Zinc Bar.*Needs Kinetic.*16× Asurine/s)
  assert.match(benchResults('Furnace', 'clear glass', 2), /2× Clear Glass.*2× White Sand/s)
  assert.match(benchResults('Craft', 'clear glass', 2), /2× Clear Glass.*2× Empty Potion Bottle/s)
  assert.equal(new Set(groups.Produce.filter(row => row.output.endsWith('_Record')).map(row => row.output)).size, 21)
})

test('the item lookup, directory and recipes match the complete released Rootstock catalog', () => {
  const keys = Object.keys(tips)
  assert.equal(keys.length, 878)
  assert.equal(groups.Seeds.length, 124)
  assert.equal(Object.values(groups).flat().length, 1492)
  assert.match(article(byGuide.get('rootstock')), /Look up a Rootstock item.*878 items.*Rootstock Field Guide/s)
  assert.ok(!keys.some(id => id.includes('Coupler')))
  for (const [id, [name, hint]] of Object.entries(tips)) {
    assert.equal(byItem.get(id)?.name, name, id)
    assert.equal(byItem.get(id)?.description, hint, id)
    assert.equal(byItem.get(id)?.preview, false, id)
    assert.equal(readFileSync('data/rootstock/' + id + '.png').readUInt32BE(0), 0x89504e47, id)
  }
  for (const row of Object.values(groups).flat())
    for (const id of [row.output, ...row.inputs.map(([id]) => id)])
      assert.ok(tips[id] || materials[id] || byItem.has(id) || /^(Kinetic|Circuitry|Lattice|Glyph|Signals)_/.test(id), id)
})

test('server settings, field guide and player controls are discoverable without changing chapter order', () => {
  const setup = article(byGuide.get('rootstock'))
  assert.match(setup, /one Wheat Seed Bag, 4 Plant Fiber and one Stick.*Rootstock Field Guide.*left-click/is)
  assert.match(setup, /mods\/Infinite_Rootstock\/Rootstock\.json/)
  const options = Object.values(rootstockOptions).flat()
  assert.equal(options.length, 19)
  for (const key of ['SeedCraftingRecipes', 'UnbreakableSupremiumArmor']) {
    assert.equal(options.find(([name]) => name === key)[1], false)
    assert.equal(search(key)[0].href, '#guide/rootstock')
  }
  for (const [key, value] of options)
    assert.ok(setup.includes('<code>' + key + '</code><span>Default ' + value + '</span>'), key)
  assert.equal(search('RequiresEffectiveFarmland')[0].href, '#guide/rootstock')
  assert.deepEqual(mods.rootstock.guides.map(g => g.id), [
    'rootstock', 'rootstock-growing', 'rootstock-tools', 'rootstock-recipes', 'rootstock-refine',
    'rootstock-souls', 'rootstock-machines', 'rootstock-gear', 'rootstock-augments', 'rootstock-scrolls', 'rootstock-awakening',
  ])
  assert.match(article(byGuide.get('rootstock-scrolls')), /previous level boundary.*next level.*8 to 12 XP.*1 XP to restore 2 durability.*100% of the original durability/s)
  assert.match(article(byGuide.get('rootstock-souls')), /Right-click a jar.*Secondary.*only inspects the jar, even while crouching/s)
  for (const text of [benchResults('Enchanter', 'loyalty', 1), tips.Rootstock_Loyalty_Scroll[1]]) {
    assert.match(text, /Thrown spears return automatically.*Loyalty speeds up the return/)
  }
  assert.match(benchResults('Enchanter', 'riptide', 1), /forward in water/)
})

test('Frost Walker creates a shared path while its temporary ice stays out of the catalog', () => {
  assert.ok(!Object.hasOwn(tips, 'Rootstock_Frosted_Ice'))
  assert.ok(!readdirSync('data/rootstock').includes('Rootstock_Frosted_Ice.png'))
  assert.match(tips.Rootstock_Frost_Walker_Scroll[1], /ice path.*3–6 seconds.*Crouch to dive/)
  assert.match(benchResults('Enchanter', 'frost walker', 2),
    /48× Ice.*128× Experience Essence.*water sources.*3 blocks at level I or 4 blocks at level II.*3 to 6 seconds.*Fits Greaves/s)
  assert.match(article(byGuide.get('rootstock-scrolls')), /Frosted Ice.*Other players can follow.*3 to 6 seconds.*Crouch.*dive/s)
})

test('Awakened Supremium matches every crop, including when matching soil is required', () => {
  const guide = article(byGuide.get('rootstock-growing')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Awakened Supremium Farmland matches every crop.*20% chance of a spare seed.*except Inferium.*separate 20% chance of extra essence/s)
  assert.match(guide, /RequiresEffectiveFarmland.*Inferium still grows.*3.5 Inferium Essence.*20% on Inferium and Awakened Supremium.*10% on the four tiers in between/s)
  assert.match(article(byGuide.get('rootstock')), /matching farmland or Awakened Supremium Farmland/)
  const farm = benchResults('Craft', 'awakened supremium farmland', 2)
  assert.match(farm, /2× Dirt.*2× Awakened Supremium Essence.*Matches every crop.*20%.*3 or 4 essence, averaging 3.5.*separate 20%/s)
})

test('changing an infused bed costs one essence and may return the old essence', () => {
  const guide = article(byGuide.get('rootstock-growing')).replace(/<[^>]+>/g, '')
  assert.match(guide, /right-click tilled dirt or infused farmland.*costs 1 essence.*leaves the crop in place.*same tier does nothing and costs nothing.*25% chance to recover one essence of the old tier/s)
  assert.match(guide, /stays tilled permanently.*before planting.*wet tilled dirt or switch between tiers.*keeps the remaining watering time/s)
  assert.match(article(byGuide.get('rootstock-tools')), /water bare infused farmland before planting/)
  assert.match(guide, /Iron ripens on Inferium Farmland.*Tertium Essence.*recover one Inferium Essence.*EssenceFarmlandConversion/s)
  for (const tier of ['Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium', 'Awakened_Supremium']) {
    assert.match(tips['Rootstock_' + tier + '_Essence'][1], /tilled dirt or infused farmland.*1 essence.*same tier uses none.*25%.*old tier/)
    assert.match(tips['Rootstock_' + tier + '_Farmland'][1], /Stays tilled.*Water before planting.*remaining watering time.*1 essence to change tier.*25%.*old tier/)
  }
  const setting = Object.values(rootstockOptions).flat().find(([key]) => key === 'EssenceFarmlandConversion')
  assert.equal(setting[1], true)
  assert.match(setting[2], /tilled dirt or infused farmland.*25%/)
})

test('the Infinite Probe identifies soil requirements, yields and accelerator reach', () => {
  const field = article(byGuide.get('rootstock-growing'))
  assert.ok(field.includes('href="#item/Infinite_Probe"'))
  assert.match(field, /growth stage.*extra seed chance.*essence bonus.*farmland you need.*All crops/s)
  assert.match(field, /range and interval.*range of 9 reaches a plant 11 blocks above/s)
  assert.match(tips.Rootstock_Field_Guide[1], /Infinite Probe.*soil needs.*seed chance/)
  const tiers = ['Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium', 'Awakened_Supremium']
  for (const [i, tier] of tiers.entries()) {
    const range = (i + 1) * 9
    assert.ok(tips['Rootstock_' + tier + '_Growth_Accelerator'][1].endsWith('Infinite Probe range ' + range + ' + 2 = ' + (range + 2)))
  }
})

test('natural growth depends on light, horizontal player distance, moisture and crop layout', () => {
  const html = article(byGuide.get('rootstock-growing'))
  const field = html.replace(/<[^>]+>/g, '')
  assert.match(field, /stage 0 to stage 7.*68\.27 seconds on average.*128 blocks horizontally.*level 9 or higher/s)
  assert.match(field, /all eight neighbours.*1 in 3.*1 in 6.*diagonally or along both axes.*dry bed.*1 in 13/s)
  assert.match(field, /still or flowing water at soil height or one block above.*4 blocks away.*diagonals.*Rain.*open to the sky/s)
  assert.match(field, /moisture to 7.*dry check removes one level.*separately from the seven moisture levels/s)
  assert.match(field, /unlit field stops growing at midnight.*solid roof blocks.*Snow and sandstorms add no moisture.*survives a server restart/s)
  assert.match(benchResults('Seeds', 'diamond seeds', 1), /href="#guide\/rootstock-growing">Compare planting layouts and growing times/)
  assert.match(article(byGuide.get('rootstock-machines')), /field loaded.*128 blocks horizontally.*light level 9/s)
  for (const term of ['Rootstock growth time', 'Rootstock rain', 'Rootstock irrigation', 'Rootstock crop spacing'])
    assert.equal(search(term)[0].href, '#guide/rootstock-growing')
  for (const { output } of groups.Seeds) {
    const id = output.replace('Plant_Seeds_', 'Plant_Crop_') + '_Block'
    assert.match(tips[id][1], /stage 0 to 7.*light level 9.*68\.27 s.*128 blocks horizontally/, id)
  }
  for (const piece of ['Helm', 'Cuirass', 'Gauntlets', 'Greaves'])
    assert.match(tips['Rootstock_Awakened_Supremium_' + piece][1], /full set.*nearby crops.*light level 9/)
  const figures = [...html.matchAll(/<div class="bedPlan"[^>]*>([\s\S]*?)<\/div>\s*<figcaption>([\s\S]*?)<\/figcaption>/g)]
  assert.equal(figures.length, 3)
  for (const [i, [, cells, caption]] of figures.entries()) {
    const pattern = [...cells.matchAll(/<span><\/span>|Plant_Crop_Rootstock_(Diamond|Gold)_Block\.png/g)].map(m => m[1]?.[0] ?? '.').join('')
    assert.equal(pattern, ['GGGDDDGGG', 'DDDDDDDDD', '....D....'][i])
    const odds = [3, 6, 13][i]
    // 60 draws a second from a section of 4,096 cells, seven advances to ripeness.
    const minutes = Math.round(4096 / 60 * odds * 7 / 60)
    assert.ok(caption.includes('1 in ' + odds + ' · about ' + minutes + ' min'))
  }
})

test('crops, saplings and accelerators use the right kind of growth attempt', () => {
  const growing = article(byGuide.get('rootstock-growing')).replace(/<[^>]+>/g, '')
  assert.match(growing, /soil under a ripe crop.*pick or break.*Tertium Essence/s)
  assert.match(growing, /first crop or sapling.*light level 9.*moisture and spacing.*1 in 7 chance to gain half its total growth/s)
  assert.doesNotMatch(growing, /25% chance to advance|9 to 11 seconds/)
  for (const [key, [, tip]] of Object.entries(tips)) {
    if (key.endsWith('_Growth_Accelerator')) {
      assert.match(tip, /first crop or sapling.*light level 9.*1 in 3.*1 in 6.*1 in 13.*1 in 7.*half their total growth/)
      assert.doesNotMatch(tip, /25%|9 to 11 seconds/)
    }
    if (key.endsWith('_Farmland')) {
      assert.match(tip, /Rain under open sky.*4 blocks.*flowing water.*diagonally.*soil level or 1 above/)
      assert.match(tip, /moisture to 7.*Snow and sandstorms.*Dry checks remove 1.*survives reloads/)
    }
  }
  const tools = article(byGuide.get('rootstock-tools')).replace(/<[^>]+>/g, '')
  assert.match(tools, /Fertilized Essence.*2 to 5 stages.*ripens it immediately.*native Hytale sapling/s)
  assert.match(tools, /Each valid feed uses one essence.*45% chance.*half of its total growth.*Mystical Fertilizer.*tree immediately/s)
  assert.match(tips.Rootstock_Fertilized_Essence[1], /2–5 stages.*each feed costs 1 essence.*45% chance.*half its total growth.*Kinetic/)
  assert.match(tips.Rootstock_Mystical_Fertilizer[1], /ripen a crop instantly.*sapling with room.*tree growth starts immediately.*Kinetic/)
  for (const id of ['Rootstock_Mystical_Fertilizer', 'Rootstock_Fertilized_Essence'])
    assert.match(tips[id][1], /soil, crux and environment/)
  assert.match(benchResults('Craft', 'inferium growth accelerator', 1), /light level 9.*1 in 3.*1 in 6.*1 in 13/)
  assert.match(benchResults('Craft', 'Mystical Fertilizer', 1), /starts a tree immediately/)
})

test('each can rolls once per spray and wets beds through its own radius', () => {
  const guide = article(byGuide.get('rootstock-tools'))
  const tools = guide.replace(/<[^>]+>/g, '')
  assert.match(tools, /water source or the block directly beneath it.*stays full through upgrades.*Right-click once.*hold right-click.*4 times per second.*crouch and right-click to water one block/s)
  assert.match(tools, /rolls once for the whole patch.*3 blocks above or below.*light level 9.*moisture and spacing.*1 in 7 chance.*even when the growth roll fails/s)
  assert.match(tools, /one 30% chance.*1 in 3 chance.*10% per crop per spray/s)
  assert.doesNotMatch(tools, /1 in 4 chance to advance/)
  assert.match(tools, /basic can is manual only.*Ability 1.*crouch and right-click in the air.*selected.*crops, saplings or soil/s)
  assert.doesNotMatch(tools.split('Harvest with a scythe')[0], /chance per plant|riverbed to fill|at the target’s height/)
  const table = guide.split('<table aria-label="Watering Can range by tier">')[1].split('</table>')[0]
  const rows = table.match(/<tr>[\s\S]*?<\/tr>/g).slice(1)
  const tiers = ['Basic', 'Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium', 'Awakened Supremium']
  assert.equal(rows.length, tiers.length)
  for (const [i, tier] of tiers.entries()) {
    const id = 'Rootstock_' + (i ? tier.replaceAll(' ', '_') + '_' : '') + 'Watering_Can'
    const tip = tips[id][1]
    const width = [3, 3, 5, 7, 9, 11, 13][i]
    const area = width + ' × ' + width
    const chance = [25, 25, 30, 35, 40, 45, 50][i] + '%'
    const wet = '±' + (width - 1) / 2
    assert.ok(rows[i].includes(id + '.png'))
    assert.ok(rows[i].includes('<td>' + area + '</td><td>' + chance + '</td><td>' + wet + '</td>'))
    assert.ok(tip.startsWith(area + ' · ' + chance + ' per spray.'))
    assert.ok(tip.includes('Always wets beds within ' + wet))
    assert.match(tip, /crop or sapling within ±3 blocks.*natural growth attempt.*light level 9.*water source.*block beneath.*Right-click once or hold.*Crouch for one block.*4 sprays\/s/)
    assert.match(tip, /FakePlayerWatering.*Kinetic and Signals.*Use supplied item.*2\/s per target.*keep the can/)
    assert.equal(tip.includes('Ability 1 or crouch + right-click in air'), i > 0)
    assert.equal(tip.includes('Manual only'), i === 0)
    const bill = benchResults(i ? 'Gear' : 'Craft', tips[id][0], 1, i === 6 ? 5 : 0)
    assert.ok(bill.includes(area + ' · ' + chance + ' per spray for a growth check within ±3 blocks at light level 9+ · Beds always watered within ' + wet))
    assert.match(bill, /Kinetic hands and Signals Dispensers.*share 2 sprays\/s per target/)
  }
  assert.match(benchResults('Craft', 'watering can', 1), /Fill once at a water source or the block beneath it/)
  assert.match(benchResults('Gear', 'prudentium watering can', 1), /filled can stays full/)
})

test('both Kinetic hands can water beds or feed saplings, including a failed growth roll', () => {
  const tools = article(byGuide.get('rootstock-tools'))
  for (const id of ['Kinetic_Deployer', 'Kinetic_Mobile_Deployer'])
    assert.ok(tools.includes('href="#item/' + id + '"'))
  assert.match(tools, /shared cargo.*bed, crop or sapling.*seven Watering Cans.*2 sprays per second.*claim permissions.*FakePlayerWatering/s)
  assert.match(tools, /5 × 5 patch.*2 blocks above and below.*one 30% chance.*3 blocks above or below/s)
  assert.match(tools, /either fertiliser.*clear sapling.*Each valid use takes one item.*misses its 45% chance/s)
  assert.match(article(byGuide.get('rootstock')), /FakePlayerWatering<\/code><span>Default true/)
})

test('the Utility Dispenser shares watering limits with Kinetic and feeds plants in both programs', () => {
  const page = article(byGuide.get('rootstock-tools'))
  const tools = page.replace(/<[^>]+>/g, '')
  assert.ok(page.includes('href="#item/Signals_Utility_Dispenser"'))
  assert.match(tools, /directly at a bed, crop or sapling.*Use supplied item.*filled Watering Can.*signal pulse.*can stays in the Dispenser/s)
  assert.match(tools, /seven Watering Cans.*2 sprays per second per target.*claim permissions/s)
  assert.match(tools, /Use supplied item and Drop into open air apply the fertiliser.*For watering, select Use supplied item/s)
  assert.match(tools, /Ripe crops, blocked saplings.*lacks permission cost no fertiliser.*45% chance.*FakePlayerWatering.*turned off/s)
  const [, enabled, description] = Object.values(rootstockOptions).flat().find(([id]) => id === 'FakePlayerWatering')
  assert.equal(enabled, true)
  assert.match(description, /Kinetic Deployers, Mobile Deployers and Signals Utility Dispensers.*share a limit of two sprays per second per target/)
  for (const name of ['Fertilized_Essence', 'Mystical_Fertilizer'])
    assert.match(tips['Rootstock_' + name][1], /Kinetic and Signals.*1 per valid feed.*Use or Drop.*Ripe, blocked or denied targets cost nothing/)
  assert.match(benchResults('Craft', 'Mystical Fertilizer', 1), /Signals Dispenser.*Use or Drop/)
  for (const term of ['Rootstock Utility Dispenser', 'Signals watering', 'Dispenser fertiliser'])
    assert.equal(search(term)[0].href, '#guide/rootstock-tools')
})

test('growth by other mods checks the soil tier and add-on requirements', () => {
  const field = article(byGuide.get('rootstock-growing'))
  for (const href of ['item/Kinetic_Field_Dressing', 'item/Circuitry_Fertilizer'])
    assert.ok(field.includes('href="#' + href + '"'), href)
  assert.match(field, /Lattice Growth Accelerator.*soil tier, crux and environment before advancing/s)
  assert.match(tips.Rootstock_Field_Guide[1], /Kinetic, Circuitry and Lattice.*requirements.*tier of the soil/)
})

test('all 124 crops have a one-seed recipe for two matching essence', () => {
  assert.equal(groups.Seed_Reprocessor.length, groups.Seeds.length)
  for (const { output: seed } of groups.Seeds) {
    const essence = seed.slice('Plant_Seeds_'.length) + '_Essence'
    const recipe = groups.Seed_Reprocessor.find(row => row.output === essence)
    assert.deepEqual(recipe?.inputs, [[seed, 1]], seed)
    assert.equal(recipe.count, 2)
  }
  assert.match(benchResults('Seed_Reprocessor', 'inferium', 3), /4× Inferium Essence.*1 spare.*2× Inferium Seeds/s)
  assert.match(article(byGuide.get('rootstock-machines')), /all 124 Rootstock crops.*2 Inferium Essence for one Inferium seed/s)
  assert.match(tips.Plant_Seeds_Rootstock_Inferium[1], /2 Inferium Essence/)
})

test('filled containers cost four essence each and only canisters hold lava', () => {
  const results = query => benchResults('Produce', query, 2).replace(/<[^>]+>/g, '')
  const cans = results('canister')
  assert.match(cans, /3 recipes/)
  for (const [fluid, crop] of [['Water', 'Water'], ['Milk', 'Cow'], ['Lava', 'Fire']]) {
    const recipe = groups.Produce.find(row => row.output === 'Infinite_Canister_' + fluid)
    assert.equal(recipe.count, 1)
    assert.deepEqual(recipe.inputs, [['Infinite_Canister', 1], ['Rootstock_' + crop + '_Essence', 4]])
    assert.ok(cans.includes('2× ' + fluid + ' Canister'))
    assert.ok(cans.includes('2× Empty Canister + 8× ' + crop + ' Essence'))
    const bucket = groups.Produce.find(row => row.output === '*Container_Bucket_State_Filled_' + fluid)
    if (fluid === 'Lava') assert.equal(bucket, undefined)
    else {
      assert.equal(bucket.count, 1)
      assert.deepEqual(bucket.inputs, [['Container_Bucket', 1], ['Rootstock_' + crop + '_Essence', 4]])
      assert.equal(materials[bucket.output], fluid + ' Bucket')
    }
  }
  assert.match(article(byGuide.get('rootstock-recipes')), /1,000 mB.*Water Bucket or Milk Bucket.*Lava requires a canister/s)
  const buckets = results('bucket')
  assert.match(buckets, /2 recipes.*2× Water Bucket.*2× Wooden Bucket.*8× Water Essence.*2× Milk Bucket.*8× Cow Essence/s)
  assert.doesNotMatch(buckets, /Filled|\*Container|Lava|Fire Essence/)
})

test('Workbench and Grafting Bench use the same seed cost and Supremium armour follows server settings', () => {
  const seeds = benchResults('Seeds', 'workbench', 8)
  assert.match(seeds, /1 recipe ·.*8× Inferium Seeds.*Workbench → Tinkering.*8× Wheat Seed Bag.*64× Inferium Essence/s)
  assert.match(benchResults('Seeds', 'diamond seeds', 1), /SeedCraftingRecipes.*same cost/s)
  assert.match(tips.Plant_Seeds_Rootstock_Inferium[1], /Workbench → Tinkering or Grafting Bench → Seeds.*1 Wheat Seed Bag and 8 Inferium Essence/)
  assert.match(article(byGuide.get('rootstock')), /Tinkering.*Inferium Seeds.*one wheat seed and 8 Inferium Essence.*SeedCraftingRecipes.*same at both stations/s)
  for (const kind of ['Helm', 'Cuirass', 'Gauntlets', 'Greaves']) {
    assert.match(benchResults('Gear', 'Supremium ' + kind, 1, 4), /Unbreakable if UnbreakableSupremiumArmor is enabled/)
    assert.match(benchResults('Gear', kind, 1, 5), /Always unbreakable/)
    assert.match(tips['Rootstock_Supremium_' + kind][1], /UnbreakableSupremiumArmor.*off by default/)
    assert.match(tips['Rootstock_Awakened_Supremium_' + kind][1], /Always unbreakable/)
  }
  assert.doesNotMatch(benchResults('Gear', 'sword', 1, 4), /UnbreakableSupremiumArmor/)
})

test('every augment fits only its listed equipment and keeps its minimum tier', () => {
  // Each digit gives the minimum living tier for the corresponding rank, starting at rank I.
  const families = {
    armor: { Absorption: '12345', Health_Boost: '12345', Luck: '135', Fire_Resistance: '3', Poison_Resistance: '4', Mining_Fatigue_Resistance: '4', Wither_Resistance: '5' },
    Helm: { Nausea_Resistance: '1', Night_Vision: '2', Water_Breathing: '2', Blindness_Resistance: '2', Hunger_Resistance: '4' },
    Cuirass: { Haste: '345', Weakness_Resistance: '3', Flight: '5' },
    Greaves: { Speed: '234', Jump_Boost: '234', Step_Assist: '3', No_Fall_Damage: '3', Slow_Falling: '3', Slowness_Resistance: '3' },
    Sword: { Strength: '345', Attack_AOE: '345' },
    'Pickaxe Axe Shovel': { Mining_AOE: '2345' },
    Hoe: { Tilling_AOE: '2345' },
    Shovel: { Pathing_AOE: '1234' },
  }
  const expected = {}
  for (const [slot, entries] of Object.entries(families)) {
    for (const [family, tiers] of Object.entries(entries)) {
      for (const [i, tier] of [...tiers].entries()) {
        const suffix = tiers.length > 1 ? '_' + ['I', 'II', 'III', 'IV', 'V'][i] : ''
        expected['Rootstock_' + family + suffix + '_Augment'] = [slot, Number(tier)]
      }
    }
  }
  assert.equal(groups.Augments.length, 55)
  assert.deepEqual(Object.fromEntries(groups.Augments.map(row => [row.output, [row.slots, row.tier]])), expected)
  const legs = benchResults('Augments', 'Greaves', 1)
  for (const term of ['Legs', 'boots', 'leggings']) assert.equal(benchResults('Augments', term, 1), legs)
  assert.match(legs, /Jump Boost I Augment.*No Fall Damage Augment.*Slow Falling Augment.*Slowness Resistance Augment/s)
  assert.doesNotMatch(benchResults('Augments', 'gauntlets', 1), /Jump Boost|Haste|Weakness Resistance|Slowness Resistance|Hunger Resistance|Slow Falling|No Fall Damage/)
  assert.match(benchResults('Augments', 'Cuirass', 1), /Luck III Augment.*Haste I Augment.*Weakness Resistance Augment/s)
  assert.match(benchResults('Augments', 'Helm', 1), /Hunger Resistance Augment/)
  for (const piece of ['Staff', 'Spear', 'Scythe', 'Gauntlets', 'Pickaxe']) {
    assert.doesNotMatch(benchResults('Augments', piece, 1), /Strength I|Attack AOE I/)
  }
  const guide = article(byGuide.get('rootstock-augments')).replace(/<[^>]+>/g, '')
  assert.match(guide, /remove an older augment.*Supremium Cuirass in slot 1 and Luck III in slot 2.*Only Swords/s)
  assert.doesNotMatch(article(byGuide.get('rootstock-gear')), /Staff accepts Attack AOE/)
})

test('mining, tilling and pathing apply immediately with different crouch controls', () => {
  const tools = article(byGuide.get('rootstock-tools')).replace(/<[^>]+>/g, '')
  const guide = article(byGuide.get('rootstock-augments')).replace(/<[^>]+>/g, '')
  assert.match(tools, /Tilling AOE I.*↔ 0 ↕ 0.*Ability 2.*one block right.*Ability 3.*one block forward.*Crouch and use Ability 1.*3 × 3 square immediately/s)
  assert.match(tools, /Crouch while pressing Ability 2.*left.*Ability 3.*back.*Stand and press Ability 1.*only the block/s)
  assert.match(guide, /Mining AOE.*Pickaxe, Axe or Shovel.*left-click.*Primary.*Right-click.*Secondary.*first block.*same plane break immediately.*Crouch to mine just the first block/s)
  assert.match(guide, /skips block entities.*different tool.*more than 5 hardness points.*hardness 3.*hardness 8/s)
  assert.match(guide, /Tilling AOE.*Ability 1.*Hoe.*Pathing AOE.*right-click.*Shovel.*Stand for one block or crouch for the full area/s)
  assert.match(guide, /Ability 2.*one block right.*Ability 3.*ground or ceiling.*up when mining a wall.*left, back or down/s)
  assert.match(guide, /↔ shows the horizontal shift.*↕ shows the forward shift.*tool saves both offsets.*Removing any augment resets both to zero/s)
  assert.doesNotMatch(guide + tools, /spark outline|outline .*with sparks|within 4 seconds|cancels the preview|preview a scythe/i)
  assert.match(guide, /largest radius.*own radius.*Mining AOE III and Pathing AOE I.*↔ 3 ↕ 0.*stand and left-click.*three blocks right.*crouch and right-click.*one block right.*Pathing takes priority/s)
  assert.match(tips.Rootstock_Tinkering_Table[1], /Removing any augment resets both offsets/)
})

test('all twelve adjustable augments and eligible living tools describe the aim controls', () => {
  const adjustable = groups.Augments.filter(row => /^Rootstock_(Mining|Tilling|Pathing)_AOE_/.test(row.output))
  assert.equal(adjustable.length, 12)
  for (const { output } of adjustable) {
    const [label, tip] = tips[output]
    const width = 3 + 2 * ['I', 'II', 'III', 'IV'].indexOf(output.split('_').at(-2))
    assert.ok(tip.includes(width + ' × ' + width), label)
    if (output.includes('_Mining_')) {
      assert.match(tip, /left-click or right-click.*first block breaks.*plane break immediately.*Crouch for one block.*block entities.*another tool.*more than 5 hardness/)
    } else {
      assert.match(tip, output.includes('_Tilling_') ? /Ability 1 to till/ : /Right-click.*make a path/)
      assert.match(tip, /Stand for one block or crouch for/)
    }
    assert.doesNotMatch(tip, /sparks|preview|within 4 seconds|confirm/i)
    assert.match(tip, /Ability 2.*↔.*Ability 3.*↕.*reverse direction.*saves both offsets.*own limit.*Removing any augment/s)
    assert.equal(tip.includes('up a wall'), output.includes('_Mining_'), label)
    assert.ok(benchResults('Augments', label, 1).includes(tip.split(' · Augments · ')[0]), label)
  }
  for (const [id, [, tip]] of Object.entries(tips)) {
    if (id.endsWith('_Augment')) assert.equal(tip.includes('Ability 2'), adjustable.some(row => row.output === id), id)
  }
  for (const { kind, tier, output } of groups.Gear) {
    const fits = adjustable.some(row => row.tier <= tier && row.slots.split(' ').includes(kind))
    assert.equal(tips[output][1].includes('Ability 2 (↔) or Ability 3 (↕)'), fits, output)
    if (fits) assert.match(tips[output][1], /Crouch while adjusting to reverse direction/)
  }
  assert.doesNotMatch(tips.Rootstock_Inferium_Shovel[1], /Mining AOE/)
  assert.match(tips.Rootstock_Awakened_Supremium_Shovel[1], /Mining AOE or Pathing AOE/)
})

test('the calculator shows each rank’s sword damage, reach, maximum health and shield', () => {
  assert.match(article(byGuide.get('rootstock-augments')), /20 maximum health per rank.*20 points of shielding per rank.*8 minutes of play.*highest rank.*100 maximum health and 100 shielding/s)
  const quote = (key, rank) => {
    const [label, tip] = tips['Rootstock_' + key + '_' + rank + '_Augment']
    const html = benchResults('Augments', label, 2)
    assert.ok(html.includes(tip.split(' · Augments · ')[0]), label)
    assert.doesNotMatch(html, / · Augments · 1× /)
    return tip
  }
  for (const [i, rank] of ['I', 'II', 'III', 'IV', 'V'].entries()) {
    const points = 20 * (i + 1)
    assert.ok(quote('Health_Boost', rank).includes('+' + points + ' maximum health. Only the highest rank counts.'))
    assert.ok(quote('Absorption', rank).includes(points + ' shielding. Only the highest rank counts. Refreshes every 8 minutes of play.'))
    if (i > 2) continue
    assert.ok(quote('Strength', rank).includes('+' + [5, 10, 20][i] + ' sword damage.'))
    const area = quote('Attack_AOE', rank)
    assert.ok(area.includes(1.5 * (i + 1) + ' blocks on each side and ' + 0.25 * (i + 1) + ' above and below'))
    assert.ok(area.includes('Deals ' + [10, 15, 20][i] + ' damage and knocks enemies back.'))
  }
})

test('add-on soil and environment rules are separate from the built-in crop requirements', () => {
  const guide = article(byGuide.get('rootstock-growing')).replace(/<[^>]*>/g, '')
  assert.match(guide, /Infinite Probe.*Under soil.*directly beneath the farmland.*crux.*Environment.*both requirements.*124 built-in crops have neither restriction/s)
  assert.match(guide, /10% each.*separate rolls.*10 percentage points.*Rootstock\/Crops.*environments.*Hytale environment IDs.*secondaryChance.*0 to 1.*respectsEffectiveFarmland.*0\.25 becomes 35%.*capped at 100%/s)
  for (const term of ['Rootstock crux', 'Rootstock environments', 'secondaryChance', 'respectsEffectiveFarmland'])
    assert.equal(search(term)[0].href, '#guide/rootstock-growing')
})

test('the two Field Guide routes scale independently in one calculator result', () => {
  const order = benchResults('Craft', 'field guide', 4)
  assert.match(order, /1 recipe ·.*4× Rootstock Field Guide.*Grafting Bench · 4× Blank Book \+ 4× Inferium Essence.*Or .*Workbench → Tinkering.*4× Wheat Seed Bag \+ 16× Plant Fiber \+ 4× Stick/s)
  for (const q of ['plant fiber', 'workbench']) assert.equal(benchResults('Craft', q, 4), order)
  assert.match(tips.Rootstock_Field_Guide[1], /Workbench → Tinkering.*1× Wheat Seed Bag.*4× Plant Fiber.*1× Stick.*Grafting Bench → Craft.*1× Blank Book.*1× Inferium Essence.*unmet requirements/)
})

test('Soulstone batch shapes on Pack retain the single cuts on Craft', () => {
  const batches = groups.Pack.filter(row => row.output.startsWith('Rootstock_Soulstone_'))
  assert.equal(batches.length, 10)
  for (const { output, count, inputs } of batches) {
    const [source, amount] = inputs[0]
    const single = groups.Craft.find(row => row.output === output && row.inputs[0][0] === source)
    assert.ok(single, output)
    assert.equal(single.inputs[0][1], 1)
    const [batchSize, materials] = output.endsWith('_Slab') ? [6, 3]
      : output.endsWith('_Stairs') ? [4, 6] : output.endsWith('_Wall') ? [6, 6] : [4, 4]
    assert.deepEqual([count, amount], [batchSize, materials])
    assert.equal(single.count, output.endsWith('_Slab') ? 2 : 1)
    const [name, tip] = tips[output]
    assert.ok(tip.includes('Pack · ' + amount + '× ' + tips[source][0] + ' → ' + count + '× ' + name))
  }
  assert.match(benchResults('Pack', 'soulstone', 5), /10 recipes/)
  assert.match(benchResults('Craft', 'soulstone stairs', 5), /5× Soulstone Stairs.*5× Soulstone/s)
  assert.match(article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, ''), /Four Soulstone Stairs cost 4 Soulstone on Craft or 6 on Pack/)
})

test('tilling uses a working hoe per batch and the bench offers both farmland routes', () => {
  const tilling = groups.Craft.filter(row => row.anyHoe)
  assert.equal(tilling.length, 7)
  assert.equal(tilling[0].output, 'Soil_Dirt_Tilled')
  for (const { output, inputs } of tilling.slice(1)) {
    const essence = output.replace('_Farmland', '_Essence')
    assert.deepEqual(inputs, [['Soil_Dirt', 1], [essence, 1], ['Tool_Hoe_Crude', 1]])
    const fromTilled = groups.Craft.find(row => row.output === output && !row.anyHoe)
    assert.deepEqual(fromTilled.inputs, [['Soil_Dirt_Tilled', 1], [essence, 1]])
    assert.match(tips[output][1], /Craft · 1× .* Essence.*1× Tilled Dirt.*1× Dirt.*Any Hoe \(1 use\)/)
  }
  for (const term of ['Iron Hoe', 'Crude Hoe', 'Inferium Hoe', 'Rootstock hoe']) {
    const html = benchResults('Craft', term, 8)
    assert.equal(html.match(/Any Hoe \(8 uses\)/g).length, 7)
    assert.match(html, /Rootstock_Inferium_Hoe\.png.*8× Tilled Dirt.*Hytale or Rootstock hoe.*1 durability unless the hoe is unbreakable/s)
  }
  assert.match(tips.Rootstock_Grafting_Bench[1], /Crude Hoe icon.*Hytale or Rootstock hoe.*1 durability.*unbreakable/)
  const order = benchResults('Craft', 'Inferium Farmland', 8)
  assert.match(order, /2 recipes.*8× Tilled Dirt.*8× Inferium Essence.*8× Dirt.*8× Inferium Essence.*Any Hoe \(8 uses\)/s)
  assert.doesNotMatch(order, /Crude Hoe|8× .*Hoe \(1 use\)/)
  assert.match(benchResults('Craft', 'any hoe', 1), /7 recipes.*1× Tilled Dirt.*1× Dirt.*Any Hoe \(1 use\)/s)
  assert.match(benchResults('Craft', 'watering can', 1), /4× Iron Ingot.*1× Wooden Bucket.*1× Bone Fragments/)
  assert.match(tips.Rootstock_Watering_Can[1], /4× Iron Ingot.*1× Wooden Bucket.*1× Bone Fragments/)
  assert.match(benchResults('Pack', 'soulstone stairs', 5), /8× Soulstone Stairs.*3 spare.*12× Soulstone/s)
  assert.match(benchResults('Pack', 'smooth soulstone slab', 6), /6× Smooth Soulstone Slab.*3× Smooth Soulstone/s)
})

test('basic harvest tools show their actual bills in both the hint and the calculator', () => {
  const basic = groups.Craft.filter(row => /_(Sickle|Scythe)$/.test(row.output))
  assert.equal(basic.length, 14)
  assert.equal(new Set(basic.map(row => row.output)).size, 14)
  for (const { output, inputs, preserve } of basic) {
    if (output.startsWith('Rootstock_Adamantite_')) {
      assert.equal(preserve, true)
      assert.deepEqual(inputs, [[output.replace('Adamantite', 'Diamond'), 1], ['Rootstock_Netherite_Ingot', 1], ['Rootstock_Upgrade_Base', 1]])
      assert.match(tips[output][1], /1× Diamond .*1× Netherite Ingot.*1× Machine Upgrade Base.*Keeps the remaining durability percentage and item data/)
      assert.match(benchResults('Craft', tips[output][0], 2), /same durability percentage.*2× Diamond .*2× Netherite Ingot.*2× Machine Upgrade Base/s)
      continue
    }
    const [sticks, quantity] = output.endsWith('_Scythe') ? [3, 2] : [1, 3]
    assert.deepEqual(inputs[0], ['Ingredient_Stick', sticks])
    assert.equal(inputs[1][1], quantity)
    assert.ok(tips[output][1].includes(sticks + '× Stick + ' + quantity + '× '), output)
  }
})

test('sickles clear cubes and scythes harvest squares or sweep after full recovery', () => {
  const tools = article(byGuide.get('rootstock-tools')).replace(/<[^>]*>/g, '')
  assert.match(tools, /Right-click \(Secondary\) once.*ripe crops.*horizontal 5 × 5.*regrow.*Left-click \(Primary\).*5 × 5 × 5.*33%.*Crouching keeps the full area/s)
  assert.match(tools, /Left-click to attack at any tier.*67% of base damage.*0\.4 knockback.*0\.25 blocks vertically.*radius 2.*1\.25 blocks horizontally/s)
  const widths = {
    Wood: 3, Stone: 3, Copper: 3, Iron: 5, Gold: 5, Diamond: 7, Adamantite: 7,
    Inferium: 7, Prudentium: 9, Tertium: 11, Imperium: 13, Supremium: 15, Awakened_Supremium: 17,
  }
  for (const [grade, width] of Object.entries(widths)) {
    const square = width + ' × ' + width
    const [sickle, cut] = tips['Rootstock_' + grade + '_Sickle']
    const [scythe, harvest] = tips['Rootstock_' + grade + '_Scythe']
    assert.ok(cut.includes(square + ' × ' + width + ' cube'), sickle)
    assert.match(cut, /Left-click.*crops of any age.*leaves, vines, saplings and flowers.*zero hardness.*33%.*1 durability/)
    assert.ok(harvest.includes('horizontal ' + square + ' square'), scythe)
    assert.match(harvest, /Right-click once.*only ripe crops.*regrow.*Left-click to attack.*fully recovered.*67%.*0\.4 knockback.*0\.25 vertically/)
    const reach = 1 + (width - 3) / 8
    assert.ok(harvest.includes('Extra reach is ' + reach + ' block'), scythe)
    assert.doesNotMatch(cut + harvest, /sparks|outline|preview|within 4 seconds|Crouch for one block/i)
    const paid = grade === 'Awakened_Supremium' ? 5 : 0
    const page = groups.Gear.some(row => row.output === 'Rootstock_' + grade + '_Scythe') ? 'Gear' : 'Craft'
    for (const [label, tip] of [[sickle, cut], [scythe, harvest]]) {
      assert.match(tip, /Crouching keeps the full area/)
      const result = benchResults(page, label, 2, paid)
      assert.ok(result.includes(square), label)
      assert.match(result, label === sickle ? /cube.*33%.*Crouching keeps/ : /ripe crops.*67%.*0\.4 knockback/)
    }
  }
})

test('the six weapon tiers agree in the gear guide, item tips and calculator', () => {
  const guide = article(byGuide.get('rootstock-gear'))
  assert.match(guide, /Weapon damage and speed by tier.*Spear column covers jabs only.*Bow draw and Crossbow reload/s)
  const rows = [
    ['8/7', '9/8', '11/10', '5/4', 1.1, 1],
    ['10/7', '11/8', '13/10', '7/4', 1.2, 1.5],
    ['13/7', '14/8', '16/10', '10/4', 1.35, 2],
    ['17/7', '18/8', '20/10', '14/4', 1.55, 2.5],
    ['24/7', '25/8', '27/10', '21/4', 1.8, 3],
    ['29/7', '30/8', '32/10', '26/4', 2.1, 4],
  ]
  for (const [i, values] of rows.entries()) {
    const [sword, scythe, axe, spear, speed, damage] = values
    const tier = ['Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium', 'Awakened Supremium'][i]
    assert.ok(guide.includes(tier + '</th><td>' + [sword, scythe, axe, spear].join('</td><td>') + '</td>'), tier)
    assert.ok(guide.includes(tier + '</th><td>×' + speed + '</td><td>+' + damage + '</td>'), tier)
    const shot = ' speed ×' + speed + '. Projectile damage +' + damage + '.'
    for (const [kind, expected] of Object.entries({
      Sword: sword, Scythe: scythe, Axe: axe, Spear: 'Jab damage is ' + spear, Bow: 'Draw' + shot, Crossbow: 'Reload' + shot,
    })) {
      const id = 'Rootstock_' + tier.replaceAll(' ', '_') + '_' + kind
      assert.ok(tips[id][1].includes(expected), id)
      assert.ok(benchResults('Gear', tips[id][0], 1, i).includes(expected), id)
    }
  }
})

test('living spear, staff and helm controls follow each upgrade and its item tip', () => {
  const guide = article(byGuide.get('rootstock-gear')).replace(/<[^>]+>/g, '')
  assert.match(guide, /tap the left mouse button to jab.*at least 1 second.*release.*flies back automatically.*Loyalty.*return/is)
  assert.match(guide, /hotbar slot empties.*in flight.*same spear flies back.*original slot first.*another free slot.*inventory is full, free a slot.*retries the return/s)
  assert.match(guide, /Left-click to fire a projectile.*Hold and release.*stronger shot.*full charge.*1\.5 seconds.*no Fire Essence/s)
  assert.match(guide, /closed eye beside the helm slot.*helmet visibility.*stays equipped/s)
  for (const [piece, controls] of Object.entries({
    Spear: /jab.*at least 1 second.*release to throw.*slot empties during flight.*same spear flies back on its own.*original slot first.*any free slot.*inventory is full, make room.*Loyalty speeds its return/,
    Staff: /Left-click to fire a projectile.*Hold and release for a stronger shot.*Full charge takes 1\.5 seconds.*no Fire Essence/,
    Helm: /closed eye beside the helm slot.*hide or show your helmet/,
  })) {
    const gear = groups.Gear.filter(row => row.kind === piece)
    assert.equal(gear.length, 6)
    for (const {output, tier} of gear) {
      const [label, hint] = tips[output]
      assert.match(hint, controls, label)
      assert.match(benchResults('Gear', label, 1, tier - 1), controls, label)
    }
  }
})

test('the calculator distinguishes harvest recipes, staff upgrades, nuggets, records and optional crops', () => {
  assert.match(benchResults('Seeds', 'chocolate', 1), /Chocolate Seeds.*Tier 4.*Needs Kinetic.*4× .*Chocolate Bar.*4× Imperium Essence/s)
  assert.match(article(byGuide.get('rootstock-recipes')), /8 Chocolate Essence makes 4 bars.*250 mB of liquid Chocolate/s)
  assert.match(benchResults('Seeds', 'rift dust', 1), /Tier 5.*Needs Lattice/s)
  assert.match(benchResults('Produce', 'stone essence', 1), /20× Stone.*8× Stone Essence.*1× Coal Essence/s)
  assert.match(benchResults('Produce', 'slate essence', 1), /20× Slate.*8× Slate Essence.*1× Charcoal Essence/s)
  assert.match(benchResults('Produce', 'oak log', 1), /16× Oak Log.*3× Wood Essence/s)
  assert.match(benchResults('Produce', 'Glyph', 1), /3× .*#item\/Glyph_Ink.*Needs Glyph.*8× .*#item\/Glyph_Paper.*Needs Glyph/s)
  assert.match(benchResults('Craft', 'Glyph', 1), /3× .*#item\/Glyph_Paper.*Medium Leather/s)
  assert.equal(search('Glyph_Ink')[0].href, '#item/Glyph_Ink')
  assert.equal(search('Rootstock Glyph Ink')[0].href, '#guide/rootstock-recipes')
  assert.match(benchResults('Produce', 'Signals', 1), /Resin Block.*Needs Signals.*2× Frog Essence/s)
  assert.match(benchResults('Craft', 'chiseled', 1), /2 recipes.*Chiseled Soulstone Bricks.*1× Soulstone Bricks/s)
  assert.match(benchResults('Craft', 'smooth soulstone slab', 1), /2× Smooth Soulstone Slab.*1× Smooth Soulstone/s)
  assert.match(benchResults('Produce', 'record', 1), /40 recipes.*Bat Record.*Blank Record.*Goblin Launcher Essence.*Skeleton Essence.*Gray Clay.*Bat Record.*Grey Pigment/s)
  assert.match(benchResults('Produce', 'burnt skeleton knight skull', 1), /1× Blank Skull.*8× Burnt Skeleton Knight Essence/s)
  assert.match(benchResults('Craft', 'diamond scythe', 2), /2× Diamond Scythe.*6× Stick.*4× Diamond/s)
  assert.match(benchResults('Pack', 'prosperity nugget', 10), /18× Prosperity Nugget.*2 batches.*8 spare.*2× Prosperity Ingot/s)
  assert.match(benchResults('Gear', 'inferium staff', 1), /Inferium Staff.*Flame Crystal Staff.*8× Inferium Essence/s)
  assert.match(benchResults('Gear', 'tertium staff', 1, 1), /1× Inferium Staff.*8× Prudentium Essence.*8× Tertium Essence/s)
  assert.match(benchResults('Augments', 'staff', 1), /No matches/)
})

test('experience bottles are thrown singly and only droplets use a whole stack', () => {
  const guide = article(byGuide.get('rootstock-scrolls')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Experience Droplet.*whole stack.*8 to 12 XP.*Secondary.*throw one Experience Bottle.*even when crouched.*impact.*3 to 11 XP/s)
  assert.match(guide, /nearest player within 8 blocks.*capsule.*5 minutes or when the world unloads/s)
  const bottle = benchResults('Craft', 'experience bottle', 2)
  assert.match(bottle, /2× Experience Bottle.*2× Empty Potion Bottle.*2× Experience Droplet/s)
  assert.match(bottle, /throw one bottle, even when crouched.*impact.*3–11 XP.*nearest player within 8 blocks.*capsule.*5 minutes.*world unloads/s)
  assert.doesNotMatch(bottle, /8–12|whole stack/)
  const drops = benchResults('Produce', 'experience droplet', 8)
  assert.match(drops, /8× Experience Droplet.*8× Experience Essence.*8–12 XP.*whole stack/s)
  assert.doesNotMatch(drops, /3–11|throw one/)
})

test('scroll limits, slots and ingredient bills reflect the selected number of levels', () => {
  assert.equal(groups.Enchanter.length, 43)
  for (const { cap, output, slots, inputs } of groups.Enchanter) {
    assert.ok(cap >= 1 && cap <= 5 && slots)
    assert.ok(tips[output][1].includes('Max level ' + cap), output)
    assert.deepEqual(inputs[2], ['Rootstock_Blank_Book', 1])
    const perLevel = inputs.slice(0, 2).map(([id, qty]) => qty + '× ' + (tips[id]?.[0] ?? materials[id] ?? byItem.get(id)?.name)).join(' + ')
    const price = 'Per level · ' + perLevel + ' · Per scroll · 1× Blank Book'
    assert.ok(tips[output][1].endsWith(price), output + ' should cost ' + price)
  }
  const html = article(byGuide.get('rootstock-scrolls'))
  assert.match(html, /Enchanter recipes.*43 recipes.*GEAR.*Level.*Enchant.*Apply.*36 Gold Ingots and 192 Experience Essence/s)
  assert.doesNotMatch(benchResults('Enchanter', '', 1), /<small><\/small>/)
  assert.match(benchResults('Enchanter', 'protection', 1), /Fits any armour piece/)
  assert.match(benchResults('Enchanter', 'lure', 1), /Shortens the random wait for a bite.*bobber is down.*Fits Fishing Rod/s)
  assert.doesNotMatch(html, /can’t apply the same enchantment twice/)
  assert.match(benchResults('Enchanter', 'fortune', 3), /3× Fortune Scroll.*Max level 3.*36× Gold Ingot.*192× Experience Essence.*Fits Pickaxe/s)
  assert.match(benchResults('Enchanter', 'mending', 1), /Max level 1.*3× Burnt Skeleton Lancer Skull.*256× Experience Essence/s)
  assert.match(benchResults('Enchanter', 'fishing rod', 1), /Luck of the Sea Scroll.*Lure Scroll.*Mending Scroll.*Unbreaking Scroll/s)
  assert.doesNotMatch(benchResults('Enchanter', 'staff', 1), /Sharpness Scroll/)
})

test('creature records show preview, playback, effects volume and comparator output', () => {
  const records = new Set(groups.Produce.filter(row => row.output.endsWith('_Record')).map(row => row.output))
  assert.equal(records.size, 21)
  for (const { output, comparator } of groups.Produce.filter(row => records.has(row.output))) {
    assert.ok(comparator >= 1 && comparator <= 15)
    const controls = /22 seconds of creature sounds.*once every 22 seconds.*Press F at a Record Player to play or eject.*Sound Effects volume/
    assert.match(tips[output][1], controls)
    assert.match(benchResults('Produce', tips[output][0], 1), controls)
    assert.ok(tips[output][1].endsWith('Comparator ' + comparator))
  }
  assert.match(benchResults('Produce', 'bat record', 1), /Bat Record.*Comparator 1/s)
  assert.match(benchResults('Produce', 'chicken record', 1), /Chicken Record.*Comparator 1/s)
  for (const text of [tips.Rootstock_Record_Player[1], benchResults('Craft', 'record player', 1)]) {
    assert.match(text, /press F to play for 22 seconds.*Press F to eject.*Signal 15.*stays inside.*extract.*Sound Effects volume/)
  }
  assert.match(benchResults('Craft', 'record player', 1), /1× Record Player.*8× Log \(any mix\).*1× Diamond/s)
  assert.match(article(byGuide.get('rootstock-recipes')), /21 creature sound records.*8 logs in any mix.*Record Player.*22 seconds of creature sounds.*eject it at any time.*Sound Effects.*volume.*keeps the record.*15 while playing.*Comparator.*even after playback stops/s)
})

test('mixed trunks only substitute for oak in Wood Seeds and the Record Player', () => {
  const flexible = Object.values(groups).flat().filter(row => row.anyTrunk)
  assert.deepEqual(flexible.map(row => row.output).sort(), ['Plant_Seeds_Rootstock_Wood', 'Rootstock_Record_Player'])
  assert.match(benchResults('Seeds', 'birch log', 3), /3× Wood Seeds.*12× Log \(any mix\)/s)
  assert.match(benchResults('Craft', 'birch log', 2), /2× Record Player.*16× Log \(any mix\)/s)
  assert.doesNotMatch(benchResults('Craft', 'birch log', 1), /Sickle|Scythe/)
  assert.match(benchResults('Craft', 'wood scythe', 1), /2× Oak Log/)
  assert.match(tips.Plant_Seeds_Rootstock_Wood[1], /4× Log \(any mix\)/)
})

test('one Wood crop supplies the full set of 34 logs in batches of 16', () => {
  const trunks = Object.keys(materials).filter(id => /^Wood_\w+_Trunk$/.test(id))
  const logs = groups.Produce.filter(row => trunks.includes(row.output) && row.inputs.length === 1 && row.inputs[0][0] === 'Rootstock_Wood_Essence')
  assert.equal(trunks.length, 34)
  assert.deepEqual(logs.map(row => row.output).sort(), trunks.sort())
  for (const row of logs) {
    assert.equal(row.count, 16)
    assert.equal(row.inputs[0][1], 3)
  }
  assert.match(article(byGuide.get('rootstock-recipes')), /34 log types.*3 Wood Essence for 16 logs/s)
  assert.match(benchResults('Seeds', 'wood seeds', 1), /34 log types.*3 Wood Essence for 16 logs/s)
  assert.match(tips.Rootstock_Wood_Essence[1], /34 log types/)
})

test('Empty Soul Jar is a one-jar tray action separate from making new jars', () => {
  assert.deepEqual(groups.Craft.filter(row => row.output === 'Rootstock_Soul_Jar'), [
    { output: 'Rootstock_Soul_Jar', count: 1, inputs: [['Rootstock_Soulium_Ingot', 1], ['Rootstock_Soul_Glass', 3]] },
  ])
  const action = benchResults('Craft', 'Empty Soul Jar', 8)
  assert.equal(action, benchResults('Craft', 'empty jar', 1))
  assert.equal(action, benchResults('Craft', 'Empty Soul Jar', NaN))
  assert.match(action, /Tray only.*one partly filled or full jar of any species alone in the input tray.*All souls in it are lost.*one empty jar in the output/s)
  assert.match(action, /never uses your inventory.*blocked output keeps the input intact.*#guide\/rootstock-souls/s)
  assert.doesNotMatch(action, /<li>|batch|8×|Soul Glass|Soulium Ingot|No matches/)
  const fresh = benchResults('Craft', 'new soul jar', 4)
  assert.match(fresh, /1 recipe .*4× Soul Jar.*Makes new jars.*4× Soulium Ingot.*12× Soul Glass/s)
  assert.equal(fresh, benchResults('Craft', 'blank jar', 4))
  assert.doesNotMatch(fresh, /Tray only|souls in it are lost/)
  const jars = benchResults('Craft', 'soul jar', 2)
  assert.equal(jars.match(/class="emptyJarAction"/g)?.length, 1)
  assert.match(jars, /Tray only.*2× Soul Jar.*2× Soulium Ingot.*6× Soul Glass/s)
  assert.doesNotMatch(benchResults('Soul_Extractor', 'cow', 2), /Tray only/)
  assert.equal(search('Empty Soul Jar')[0].href, '#guide/rootstock-souls')
  const guide = article(byGuide.get('rootstock-souls')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Craft → Empty Soul Jar.*discards all souls.*one partly filled or full jar.*Craft 1.*never takes jars from your inventory.*Automate.*one nonempty jar.*blocked output leaves the jar and its souls intact/s)
  assert.match(guide, /lock saved for one species.*only a full jar of that species from the tray.*turn off the old lock.*Empty Soul Jar.*Automate/s)
  for (const [id, [, tip]] of Object.entries(tips)) {
    if (id.endsWith('_Soul_Jar')) {
      assert.match(tip, /Right-click only checks the contents, even while crouching.*Grafting Bench → Craft → Empty Soul Jar.*All souls are lost/, id)
      assert.doesNotMatch(tip, /Crouch and right-click to empty|empties it/i)
    }
  }
})

test('one inventory slot per jar applies before and after filling', () => {
  const jars = Object.keys(tips).filter(id => id.endsWith('_Soul_Jar'))
  assert.equal(jars.length, 31)
  for (const id of jars) assert.match(tips[id][1], /One jar per slot/)
  assert.match(benchResults('Seeds', 'cow', 2), /8× Cow Soul Jar.*Allow 8 slots for jars/s)
  assert.match(benchResults('Craft', 'passive soulium dagger', 3), /Allow 12 slots for jars/)
  assert.match(benchResults('Soul_Extractor', 'raw beef', 1), /Allow 1 slot for jars/)
  assert.match(benchResults('Soul_Extractor', 'raw beef', 4), /Allow 4 slots for jars in your inventory.*Collect each full jar before inserting the next one/s)
  assert.doesNotMatch(benchResults('Seeds', 'cow', 1), /Collect each full jar/)
  assert.match(tips.Rootstock_Soul_Extractor[1], /Collect the full jar before inserting another/)
  assert.match(article(byGuide.get('rootstock-souls')), /accepts the next jar only after you remove the full one/)
  assert.doesNotMatch(benchResults('Soulium_Spawner', 'cow', 1), /slots? for jars/)
})

test('only the four compressed block upgrades require a Master Infusion Crystal', () => {
  const blocks = groups.Refine.filter(row => row.crystal === 'master')
  const loose = groups.Refine.filter(row => row.crystal === 'either')
  assert.equal(blocks.length, 4)
  assert.equal(loose.length, 4)
  assert.ok(blocks.every(row => row.output.endsWith('_Block') && row.inputs[0][1] === 4))
  assert.ok(loose.every(row => row.output.endsWith('_Essence') && row.inputs[0][1] === 4))
  assert.equal(groups.Refine.filter(row => !row.crystal && row.count === 4).length, 8)
  const master = benchResults('Refine', 'master only', 3)
  assert.match(master, /3× Prudentium Block.*Requires a Master Infusion Crystal.*12× Inferium Block/s)
  assert.doesNotMatch(master, /charge|Essence/)
  assert.match(benchResults('Refine', 'ordinary', 5), /Infusion Crystal \(5 charges\).*reusable Master Infusion Crystal.*20× Inferium Essence/s)
  assert.match(tips.Rootstock_Infusion_Crystal[1], /Blocks require a Master Infusion Crystal/)
})

test('eight enchantments require a Rootstock weapon for direct use and stored scrolls', () => {
  const weapons = {
    Infinity: 'Bow', Multishot: 'Crossbow', Quick_Charge: 'Crossbow',
    Loyalty: 'Spear', Riptide: 'Spear', Lunge: 'Spear',
  }
  const restricted = groups.Enchanter.filter(row => row.rootstockOnly)
  assert.equal(restricted.length, 8)
  for (const [spell, weapon] of Object.entries(weapons)) {
    const id = 'Rootstock_' + spell + '_Scroll'
    const requirement = 'Requires a Rootstock ' + weapon
    assert.equal(restricted.find(row => row.output === id)?.slots, weapon)
    assert.ok(tips[id][1].startsWith(requirement + ' · '), id)
    for (const direct of [false, true]) {
      const result = benchResults('Enchanter', spell, 1, 0, { direct })
      assert.ok(result.includes(requirement), spell)
      assert.equal(result.includes('1× Blank Book'), !direct)
    }
  }
  const only = benchResults('Enchanter', 'Rootstock only', 1)
  assert.match(only, /8 recipes/)
  for (const [spell, requirement] of [
    ['Soul_Siphoning', 'Requires a Soulium Dagger'],
    ['Mystical_Enlightenment', 'Requires a tiered Rootstock Sword, Axe or Scythe'],
  ]) {
    assert.ok(tips['Rootstock_' + spell + '_Scroll'][1].startsWith(requirement + ' · '))
    for (const direct of [false, true]) {
      const result = benchResults('Enchanter', spell, 1, 0, { direct })
      assert.ok(result.includes(requirement))
      assert.equal(result.includes('1× Blank Book'), !direct)
    }
  }
  assert.doesNotMatch(benchResults('Enchanter', 'spear', 1), /Soul Siphoning|Mystical Enlightenment/)
  assert.match(tips.Rootstock_Soulium_Dagger[1], /Only Soulium Daggers capture souls/)
  assert.match(benchResults('Seeds', 'Cow Seeds', 1), /22 kills without Soul Siphoning or 15 with level V/)
  for (const direct of [true, false]) {
    const spell = { direct, level: 5 }
    assert.match(benchResults('Enchanter', 'soulium dagger', 1, 0, spell), /Soul Siphoning.*Level 5.*10%.*basic dagger.*Passive or Hostile.*Creative.*Requires a Soulium Dagger/s)
    assert.match(benchResults('Enchanter', 'mystical enlightenment', 1, 0, spell), /Level 5.*Inferium through Awakened Supremium.*Cognizant Dust.*Requires a tiered Rootstock Sword, Axe or Scythe/s)
  }
  assert.match(article(byGuide.get('rootstock-souls')), /Only a .*Soulium Dagger.*1\.5 souls per kill.*2\.25 per matching kill/s)
  assert.match(article(byGuide.get('rootstock-souls')), /Enchant the dagger with.*Soul Siphoning.*10% more souls per level/s)
  assert.equal(only.match(/Requires a Rootstock /g).length, 6)
  assert.doesNotMatch(only, /Fortune|Piercing|Channeling/)
  for (const [spell, fit] of [['Fortune', 'Pickaxe'], ['Piercing', 'Crossbow'], ['Impaling', 'Spear']]) {
    const standard = benchResults('Enchanter', spell, 1, 0, { direct: true })
    assert.ok(standard.includes('Fits ' + fit))
    assert.doesNotMatch(standard, /Requires a Rootstock/)
  }
  const guide = article(byGuide.get('rootstock-scrolls')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Fortune on a standard Hytale Pickaxe.*Infinity requires a Rootstock Bow.*Multishot and Quick Charge require a Rootstock Crossbow.*Loyalty, Riptide and Lunge require a Rootstock Spear/s)
  assert.match(guide, /Soul Siphoning requires a Soulium Dagger.*Mystical Enlightenment requires a Rootstock Sword, Axe or Scythe of Inferium tier or higher/s)
  assert.match(guide, /before taking any materials.*Tinkering Table leaves the scroll intact/s)
})

test('each soul spell quotes its own level for a single kill in both Enchanter modes', () => {
  const basic = [1.1, 1.2, 1.3, 1.4, 1.5]
  const matched = [1.65, 1.8, 1.95, 2.1, 2.25]
  for (const [index, level] of [1, 2, 3, 4, 5].entries()) {
    for (const direct of [true, false]) {
      const siphon = benchResults('Enchanter', 'soul siphoning', 2, 0, { direct, level })
      assert.ok(siphon.includes(basic[index] + ' souls per kill with a basic dagger or ' + matched[index] + ' with a matching Passive or Hostile dagger'))
      const dust = benchResults('Enchanter', 'mystical enlightenment', 2, 0, { direct, level })
      assert.ok(dust.includes([4, 5, 6, 7, 8][index] + ' Cognizant Dust from the Feastmaster'))
      assert.ok(dust.includes([6, 8, 10, 12, 14][index] + ' from the Ember Dragon'))
    }
  }
})

test('the Enchanter scales both ingredients by level and charges only one book per stored scroll', () => {
  const fortune = (quantity, options) => benchResults('Enchanter', 'fortune', quantity, 0, options)
  assert.match(fortune(1, { level: 3 }), /1× Fortune Scroll.*Level 3.*36× Gold Ingot.*192× Experience Essence.*1× Blank Book/s)
  assert.match(fortune(2, { level: 3 }), /2× Fortune Scroll.*72× Gold Ingot.*384× Experience Essence.*2× Blank Book/s)
  const gear = fortune(2, { level: 2, direct: true })
  assert.match(gear, /2× Fortune.*Level 2.*48× Gold Ingot.*256× Experience Essence/s)
  assert.doesNotMatch(gear.replace(/<[^>]+>/g, ''), /Blank Book|Fortune Scroll/)
  assert.match(fortune(1, { level: 4 }), /highest level for this search is 3/)
  assert.match(benchResults('Enchanter', 'mending', 1, 0, { level: 2 }), /highest level for this search is 1/)
  assert.match(benchResults('Craft', 'blank book', 1), /4 recipes.*Rootstock Field Guide.*1× Blank Book.*1× Inferium Essence.*Needs Kinetic.*Needs Glyph.*3× Tall Water Reeds.*1× Medium Leather/s)
  assert.match(tips.Rootstock_Blank_Book[1], /Medium Leather.*Tall Water Reeds.*Paper.*GEAR/s)
  assert.match(tips.Rootstock_Enchanter[1], /GEAR.*Highest.*Automate.*level/)
  assert.match(tips.Rootstock_Tinkering_Table[1], /level stored on the scroll/)
})

test('Highest checks the material budget, essence budget and level cap for the whole order', () => {
  const quote = (material, xp, quantity = 1) => benchResults('Enchanter', 'fortune', quantity, 0, { level: 'highest', material, xp })
  assert.match(quote(36, 128), /Level 2.*24× Gold Ingot.*128× Experience Essence.*1× Blank Book/s)
  assert.match(quote(35, 192), /Level 2/)
  assert.match(quote(120, 640), /Level 3/)
  assert.match(quote(48, 256, 2), /Level 2.*48× Gold Ingot.*256× Experience Essence.*2× Blank Book/s)
  assert.match(quote(11, 64), /Insufficient materials/)
  assert.match(quote(12, 0), /Insufficient materials/)
  assert.match(quote(1.5, 100), /whole numbers/)
  assert.match(quote(36, NaN), /whole numbers/)
})

test('capsules receive XP before Mending and the personal reserve', () => {
  const guide = article(byGuide.get('rootstock-scrolls')).replace(/<[^>]+>/g, '')
  assert.match(guide, /active utility slot.*capsules in your inventory.*Mending.*held item.*armour.*personal reserve/s)
  assert.match(guide, /keeps the selected level across restarts, including level I.*higher-level scroll.*lock both recipe and level/s)
  assert.doesNotMatch(guide, /once per level|3 scrolls|Each press uses one scroll|Remaining experience fills carried capsules/)
  assert.match(tips.Rootstock_Experience_Capsule[1], /active utility capsule.*inventory capsules.*Mending.*reserve/)
  assert.match(tips.Rootstock_Mending_Scroll[1], /After capsules fill/)
})

test('Looting and Luck share a material bonus and leave the separate Inferium roll unchanged', () => {
  const guide = article(byGuide.get('rootstock-scrolls')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Looting II and Luck I.*0 to 3 extra.*Gear and filled containers.*20% chance.*one Inferium Essence/s)
  assert.match(benchResults('Enchanter', 'looting', 1), /Looting and Luck add together.*one roll.*Gear and filled containers.*one Inferium Essence.*20%/s)
  assert.match(tips.Rootstock_Looting_Scroll[1], /roll per stackable material.*Looting \+ Luck.*1 Inferium rolls separately.*20%/s)
  for (const rank of ['I', 'II', 'III']) {
    assert.match(tips['Rootstock_Luck_' + rank + '_Augment'][1], /any living armour piece.*highest worn rank.*Fortune, Looting or Luck of the Sea once/)
  }
  for (const id of ['Fortune', 'Looting', 'Luck_Of_The_Sea']) {
    assert.match(tips['Rootstock_' + id + '_Scroll'][1], /highest Luck rank on worn armour/)
  }
  assert.doesNotMatch(guide, /extra Inferium|possible amount of Inferium/)
})

test('machine input slots match hand loading, automatic insertion and older saves', () => {
  const guide = article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Press F.*Input.*Drop and Jar.*starts automatically.*Craft 1, Craft 8 and Max.*Grafting Bench/s)
  assert.match(guide, /locked recipe or a match for its loaded ingredients.*counts show what’s in the machine.*Automate.*Change lock/s)
  assert.match(guide, /spawner hides its empty output tray.*creature appears in the world/s)
  assert.match(guide, /Ore Infuser.*Coal to Fuel or connect power.*Upgrade slot takes a machine upgrade.*Grafting Bench → Gear/s)
  assert.match(article(byGuide.get('rootstock-gear')).replace(/<[^>]+>/g, ''), /upgrade living equipment only on the Gear page of the Grafting Bench/)
  for (const name of ['Ore_Infuser', 'Furnace', 'Seed_Reprocessor', 'Soul_Extractor', 'Soulium_Spawner', 'Harvester']) {
    assert.match(tips['Rootstock_' + name][1], /Connect power or use the Fuel slot/, name)
    if (name !== 'Harvester') assert.match(benchResults(name, '', 1), /Connect power or put fuel in the Fuel slot.*runs automatically.*signal setting/s, name)
  }
  assert.match(guide, /Furnace, Seed Reprocessor and Soulium Spawner each have one ingredient slot.*Ore Infuser has two/s)
  assert.match(guide, /Soul Extractor takes drops in slot 1 and a jar in slot 2.*Harvester takes fuel and has no ingredient slots/s)
  assert.match(guide, /Upgrade, Fuel and Output are separate.*same limits apply when loading by hand or through item ports/s)
  assert.match(guide, /older save.*extra input slots.*take them out.*disappear when empty/s)
  assert.match(guide, /add-on recipe.*more than one stack.*lock it first.*open the extra slots/s)
  for (const name of ['Furnace', 'Seed_Reprocessor', 'Soulium_Spawner'])
    assert.match(tips['Rootstock_' + name][1], /1 ingredient slot\./)
  assert.match(tips.Rootstock_Ore_Infuser[1], /2 ingredient slots/)
  assert.match(tips.Rootstock_Soul_Extractor[1], /drops in slot 1 and a jar in slot 2/)
  assert.match(tips.Rootstock_Harvester[1], /No ingredient slots/)
  assert.match(tips.Rootstock_Machine_Frame[1], /Item ports.*hand loading.*old saves.*Lock an add-on recipe.*extra slots/s)
})

test('a power shortage pauses work while empty inputs and lock changes can reset it', () => {
  const guide = article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, '')
  assert.match(guide, /faster upgrade.*costs energy for the final step/s)
  assert.match(guide, /Furnace, Seed Reprocessor, Ore Infuser and Soulium Spawner keep their progress.*enough power for a step, an empty input resets progress.*Ore Infuser needs the full recipe/s)
  assert.match(guide, /Collect the full jar from below before inserting another.*changing or clearing a lock resets progress/s)
  for (const name of ['Furnace', 'Seed_Reprocessor', 'Soulium_Spawner'])
    assert.match(tips['Rootstock_' + name][1], /Progress pauses when power runs low.*With power, an empty input resets it/)
  assert.match(tips.Rootstock_Ore_Infuser[1], /Progress pauses when power runs low.*With power, missing ingredients reset it/)
  assert.doesNotMatch(tips.Rootstock_Soul_Extractor[1], /With power, an empty input resets it/)
  for (const [id, [, tip]] of Object.entries(tips))
    if (id.endsWith('_Upgrade')) assert.match(tip, /last step of a recipe still costs energy/, id)
})

test('machine instructions distinguish fuel from inputs and failed spawns from blocked output', () => {
  const guide = article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Fuel slot.*2,000 E.*6,000 E.*32,000 E.*48,000 E.*400 E per point of FuelQuality/s)
  assert.match(guide, /top line shows the machine’s status, stored energy and capacity.*Fuel.*burning item.*carries over when you reload/s)
  assert.match(guide, /twice.*40 E while spending 20 E/s)
  assert.match(guide, /top for ingredients.*horizontal side for fuel.*Collect products from below.*bottom rejects all inputs except Harvester fuel/s)
  assert.match(guide, /Ore Infuser.*Horizontal ports fill slot 1 and the top port fills slot 2.*rock through a side and essence through the top, or swap them/s)
  assert.match(article(byGuide.get('rootstock-souls')), /empty or partly filled Soul Jars.*horizontal side.*Collect full jars from below/s)
  assert.match(guide, /drops through the top of a Soul Extractor.*jars through a side.*Charcoal makes Burnt Skeleton Knight souls.*Coal makes Burnt Skeleton Lancer souls.*directly in Fuel/s)
  assert.match(guide, /one output slot.*Harvester has 15.*Unlock restores automatic matching.*resets progress/s)
  assert.match(guide, /one output slot for a single stack.*Saved output trays keep their size and contents/s)
  assert.match(tips.Rootstock_Machine_Frame[1], /1 output stack.*15 for a Harvester.*Saved output trays keep their size and contents/)
  for (const machine of ['Furnace', 'Seed_Reprocessor', 'Soul_Extractor', 'Ore_Infuser', 'Soulium_Spawner'])
    assert.match(tips['Rootstock_' + machine][1], /1 output stack.*Saved output trays keep their size and contents/)
  assert.match(guide, /Grafting Bench or Enchanter.*Unlock stops automatic crafting.*Tinkering Table needs a player/s)
  assert.match(guide, /Paused by signal.*Always.*High.*Low.*signal pause preserves progress/s)
  assert.match(guide, /failed attempt uses a full cycle of energy and keeps the essence.*another full cycle/s)
  assert.match(guide, /blocked output.*resumes from the saved progress/s)
  assert.doesNotMatch(guide, /waits at the same ripe plant|Leave space in the output/)
  assert.match(guide, /Harvesters and Soulium Spawners start on Low. A high signal pauses them/)
  for (const id of ['Rootstock_Harvester', 'Rootstock_Soulium_Spawner'])
    assert.match(tips[id][1], /Starts on Low/)
  assert.match(tips.Rootstock_Soul_Extractor[1], /drops through the top.*jars through a side.*Coal and Charcoal fed from above.*side for fuel.*Automate/)
  for (const machine of ['Furnace', 'Seed_Reprocessor', 'Soulium_Spawner'])
    assert.match(tips['Rootstock_' + machine][1], /ingredients through the top and fuel through a side/)
  assert.match(tips.Rootstock_Ore_Infuser[1], /Side ports fill slot 1 and the top fills slot 2.*rock through one and essence through the other.*Automate/)
  for (const machine of ['Furnace', 'Seed_Reprocessor', 'Ore_Infuser', 'Soul_Extractor'])
    assert.match(tips['Rootstock_' + machine][1], /Collect output from below/)
  assert.match(tips.Rootstock_Harvester[1], /fuel through any face.*harvest from below/)
})

test('the Harvester replants and drops overflow even when every output slot is occupied', () => {
  const guide = article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, '')
  assert.match(guide, /Empty ground costs nothing.*growing plant costs 10 E.*40 E before upgrades/s)
  assert.match(guide, /replanting even with all 15 output slots occupied.*tops up matching stacks.*overflow beside the crop/s)
  assert.match(article(byGuide.get('rootstock-growing')), /replants even when its output is full/)
  assert.match(benchResults('Craft', 'harvester', 1), /matching stacks across 15 slots.*Replants even when full.*overflow beside the crop/s)
})

test('Harvester scan intervals cover every field size and the extra first tick', () => {
  const guide = article(byGuide.get('rootstock-machines'))
  assert.match(guide, /20 ticks per second.*first scan takes one extra tick.*0.05 s/)
  const table = guide.split('<table aria-label="Harvester scan times by upgrade">')[1].split('</table>')[0]
  const rows = [...table.matchAll(/<tr>\s*<th scope="row">([\s\S]*?)<\/tr>/g)]
  const upgrades = ['Base', 'Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium', 'Awakened Supremium']
  const intervals = [101, 84, 63, 41, 13, 3, 1]
  assert.equal(rows.length, upgrades.length)
  for (const [i, grade] of upgrades.entries()) {
    const width = 3 + 2 * i
    const ticks = intervals[i]
    const duration = ticks + (ticks === 1 ? ' tick' : ' ticks')
    const id = i === 0 ? 'Rootstock_Harvester' : 'Rootstock_' + grade.replaceAll(' ', '_') + '_Upgrade'
    assert.ok(rows[i][1].includes('rootstock/' + id + '.png'))
    const row = rows[i][1].replace(/<[^>]+>/g, ' ').trim().replace(/\s+/g, ' ')
    assert.equal(row, [grade, width + ' × ' + width, duration, ticks / 20 + ' s', ticks * width * width / 20 + ' s'].join(' '))
    assert.ok(tips[id][1].includes('First cell after ' + (ticks + 1) + ' ticks, then ' + (i ? duration : 'one every 101')), id)
  }
})

test('ore finder follows inclusive Hytale heights and shares attempts across the two ore variants', () => {
  const setup = article(byGuide.get('rootstock'))
  assert.match(setup, /Find ores by height.*16 × 16 column of new terrain.*Deepslate variants share.*smaller or missing/s)
  assert.match(setup, /Y −64.*add 64.*Y 0 in Hytale/s)
  assert.match(tips.Rootstock_Field_Guide[1], /Y −64.*add 64/)
  for (const term of ['Rootstock ore heights', 'Find ores by height', 'Rootstock ore veins'])
    assert.equal(search(term)[0].href, '#guide/rootstock')
  const expected = [
    ['Deepslate_Prosperity_Ore', 4, 63, 12, 8], ['Prosperity_Ore', 64, 88, 12, 8],
    ['Deepslate_Inferium_Ore', 32, 63, 16, 8], ['Inferium_Ore', 64, 128, 16, 8],
    ['Soulstone', 0, 128, 4, 64],
  ]
  for (let y = 0; y <= 128; y++) {
    const possible = oreDepths(y).filter(row => row.available)
    assert.deepEqual(possible.map(row => [row.id.slice('Rootstock_'.length), row.min, row.max, row.attempts, row.size]),
      expected.filter(([, low, high]) => y >= low && y <= high), 'Y ' + y)
  }
  for (const [id, low, high, attempts, size] of expected) {
    const tip = tips['Rootstock_' + id][1]
    assert.ok(tip.includes('Y ' + low + '–' + high))
    assert.ok(tip.includes('New terrain only.') && tip.includes('16 × 16 column'))
    assert.ok(tip.includes(attempts + ' attempts') && tip.includes('up to ' + size + ' blocks'))
  }
  for (const id of ['Rootstock_Soulstone', 'Rootstock_Soulium_Ore'])
    assert.match(tips[id][1], /Basalt or volcanic rock.*Y 0–128.*4 attempts.*64 blocks.*5% chance.*Soulium Ore by default/)
})

test('all five natural ores distinguish mining drops and XP from smelting intact blocks', () => {
  const setup = article(byGuide.get('rootstock'))
  assert.match(setup, /Y 64 to 88.*shale, calcite, limestone or sandstone.*Inferium Ore continues up to Y 128.*Y 32 to 63.*down to Y 4.*2 to 4 Inferium Essence.*1 to 4 Prosperity Shards/s)
  assert.doesNotMatch(setup, /Y 32 to 191|Y 0 to 31|below Y 64/)
  assert.match(tips.Rootstock_Soulstone[1], /Basalt or volcanic rock · Y 0–128/)
  const bands = {
    Soulium: [['', '0–128']],
    Inferium: [['', '64–128'], ['Deepslate_', '32–63']],
    Prosperity: [['', '64–88'], ['Deepslate_', '4–63']],
  }
  for (const [ore, drop, quantity, xp] of [
    ['Inferium', 'Essence', '2–4', '2–5'], ['Prosperity', 'Shard', '1–4', '2–5'], ['Soulium', 'Dust', '1–3', '3–7'],
  ]) {
    for (const [prefix, height] of bands[ore]) {
      const [name, tip] = tips['Rootstock_' + prefix + ore + '_Ore']
      assert.ok(tip.includes('Y ' + height + ' · Mining → ' + quantity + '× ' + ore + ' ' + drop + ' + ' + xp + ' XP'))
      assert.match(tip, /Silk Touch.*intact block, no XP.*Rootstock Furnace.*1×/)
      const result = benchResults('Furnace', name.toLowerCase(), 3)
      assert.ok(result.includes('3× ' + ore + ' ' + drop))
      assert.ok(result.includes('3× ' + name))
      assert.ok(result.includes(tip))
    }
  }
  assert.match(benchResults('Furnace', 'soulstone cobble', 3), /3× Soulstone.*3× Soulstone Cobble/s)
  assert.match(tips.Rootstock_Soulstone[1], /Mining → Soulstone Cobble.*Silk Touch → Soulstone/)
  assert.match(article(byGuide.get('rootstock-souls')), /Soulstone Cobble.*restore the Soulstone.*Smooth Soulstone.*Soul Dust/s)
  assert.match(benchResults('Enchanter', 'silk touch', 1), /intact, including Soulstone.*no mining XP/)
  const fortune = benchResults('Enchanter', 'fortune', 1)
  const scroll = tips.Rootstock_Fortune_Scroll[1]
  const guide = article(byGuide.get('rootstock-scrolls'))
  assert.match(fortune, /Hytale and Rootstock ores.*1 \+ Fortune \+ the highest Luck rank.*XP stays the same/)
  assert.match(scroll, /Hytale and Rootstock ores.*Maximum drop multiplier = 1 \+ Fortune \+ Luck.*highest Luck rank/)
  assert.match(guide, /Hytale and Rootstock ores.*Fortune II and Luck I.*four times the usual drops.*XP stays the same/s)
  assert.doesNotMatch(fortune + scroll + guide, /18% chance per level|18% chance of one extra drop/)
})

test('the Furnace distinguishes built-in batch times from imported recipe durations', () => {
  const guide = article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, '')
  assert.match(guide, /85 built-in Furnace recipes.*200 steps.*20 steps per second.*10 seconds/s)
  assert.match(guide, /Hytale or other mods.*TimeSeconds.*by 20.*nearest whole step.*missing, zero or negative duration defaults to 200 steps.*multiplier.*round down.*minimum of one step/s)
  assert.match(guide, /Iron Ore - Stone.*10 seconds.*Ore_Iron\).*14 seconds.*Ingredient_Bar_Iron.*280 steps.*5,600 E.*Prudentium Upgrade.*175 steps.*8\.75 seconds.*14,000 E/s)
  assert.match(benchResults('Furnace', 'iron ore', 1), /Each built-in batch takes 10 seconds before upgrades.*Imported recipes/)
  assert.doesNotMatch(benchResults('Furnace', 'basalt cobble', 1), /takes 10 seconds/)
  assert.ok(!groups.Furnace.some(row => row.inputs.some(([id]) => id === 'Ore_Iron')))
})

test('the furnace directs players to their world for extra Hytale recipes', () => {
  assert.match(chapter('rootstock'), /Built-in recipes.*1,492/s)
  const guide = article(byGuide.get('rootstock-machines')).replace(/<[^>]+>/g, '')
  assert.match(guide, /1,492 built-in recipes.*Field Guide.*Search recipes.*Furnace/s)
  assert.match(guide, /one ingredient.*resource family or tag.*exclusions.*Sands.*Empty Potion Bottle.*2 Basalt Cobble for 1 Basalt.*Unlocks and bench requirements/s)
  assert.match(benchResults('Furnace', '', 1), /85 built-in recipes.*in-game Field Guide/s)
  assert.match(benchResults('Furnace', 'smooth soulstone', 1), /2 built-in recipes ·.*1× Smooth Soulstone.*1× Soul Dust/s)
  for (const term of ['empty bottle', 'basalt cobble']) {
    assert.equal(search('Rootstock ' + term)[0].href, '#guide/rootstock-machines')
    const empty = benchResults('Furnace', term, 1)
    assert.match(empty, /No matching built-in recipes.*select Furnace.*in-game Field Guide/)
    assert.doesNotMatch(empty, /<li>/)
  }
  assert.doesNotMatch(benchResults('Ore_Infuser', '', 1), /in-game Field Guide/)
})

test('the machine calculator rounds extractor drops per jar and shows a creature for each spawner recipe', () => {
  const html = article(byGuide.get('rootstock-machines'))
  assert.match(html, /Machine recipes.*one cell per cycle.*10 E.*40 E.*2 Burnt Skeleton Lancer Skulls/s)
  assert.match(benchResults('Soul_Extractor', 'skeleton skull', 2), /2× Skeleton Soul Jar.*8 cycles.*2× Soul Jar.*8× Skeleton Skull.*3 souls per drop/s)
  assert.match(benchResults('Soul_Extractor', 'raw beef', 4), /64 cycles.*4× Soul Jar.*64× Raw Beef.*0\.5 souls per drop/s)
  assert.match(benchResults('Soulium_Spawner', 'cow', 2), /2× Cow.*24× Cow Essence/s)
  assert.equal(groups.Soulium_Spawner.length, 32)
  assert.match(benchResults('Soulium_Spawner', 'greenfinch', 1), /1× Greenfinch.*12× Honey Essence/s)
  assert.match(benchResults('Soulium_Spawner', 'hammerhead', 1), /1× Hammerhead Shark.*16× Prismarine Essence/s)
  assert.match(benchResults('Soulium_Spawner', 'salmon', 1), /Fish Essence.*Salmon 40%/s)
  assert.doesNotMatch(benchResults('Soulium_Spawner', '', 1), /Soul Jar|Honey Seeds|Prismarine Seeds/)
  assert.match(benchResults('Ore_Infuser', 'diamond', 2), /2× Stone Diamond Ore.*16× Diamond Essence/s)
  const gold = benchResults('Ore_Infuser', 'gold ore', 2)
  assert.match(gold, /2× Gold Ore - Volcanic.*2× Volcanic Rock.*8× Gold Essence/s)
  assert.match(gold, /2× Netherrack Gold Ore.*2× Netherrack.*8× Gold Essence/s)
  assert.equal(gold.match(/12× Gold Essence/g)?.length, 7)
  assert.match(benchResults('Seed_Reprocessor', 'chocolate', 3), /4× Chocolate Essence.*1 spare.*2× Chocolate Seeds/s)
})

test('the setup guide and calculator show the Grafting Bench made at the Workbench', () => {
  const setup = article(byGuide.get('rootstock'))
  const calculator = article(byGuide.get('rootstock-recipes'))
  const icon = './rootstock/Rootstock_Grafting_Bench.png'
  for (const page of [setup, calculator]) assert.ok(page.includes('src="' + icon + '"'))
  const png = readFileSync('data/' + icon)
  assert.equal(png.readUInt32BE(16), 64)
  assert.equal(png.readUInt32BE(20), 64)
  assert.match(setup, /green seed floating above carved gray stone with gold inlay.*needs no power/s)
})

test('full-size model links preserve the dimensions of all eleven renders', () => {
  const creatures = article(byGuide.get('rootstock-souls'))
  assert.match(creatures, /Rootstock_Creature_Field\.png.*Blue Jellyfish and Cyan Jellyfish.*front left/s)
  assert.match(creatures, /Rootstock_Mob_Crops\.png.*All 30 creature crops.*Rootstock_Hytale_Crops\.png.*seed packet, essence and filled Soul Jar/s)
  const html = chapter('rootstock') + article(byGuide.get('rootstock-growing')) + article(byGuide.get('rootstock-gear')) + creatures
  const previews = [...html.matchAll(/<a class="cropView" href="(.+?)"[^>]*>\s*<img src="(.+?)" width="(\d+)" height="(\d+)" alt="[^"]+">/g)]
  assert.equal(new Set(previews.map(match => match[1])).size, 11)
  for (const [, href, src, width, height] of previews) {
    assert.equal(href, src)
    const png = readFileSync('data/' + src)
    assert.equal(png.readUInt32BE(16), +width)
    assert.equal(png.readUInt32BE(20), +height)
  }
})

test('the living gear guide aligns both model renders with the six tiers', () => {
  const gear = article(byGuide.get('rootstock-gear')).split('<figure class="rootstock gearGallery">')[1].split('</figure>')[0]
  assert.match(gear, /Rootstock_Armor_Progression\.png.*Rootstock_Tool_Progression\.png.*Model renders/s)
  assert.deepEqual([...gear.matchAll(/<li>([^<]+)<\/li>/g)].map(match => match[1]),
    ['Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium', 'Awakened Supremium'])
})

test('the chapter and growing guide use the field and crop renders with matching farmland', () => {
  const gallery = article(byGuide.get('rootstock-growing'))
  const html = chapter('rootstock') + gallery
  assert.match(html, /Rootstock_Field\.png.*Rootstock_Diamond_Growth\.png.*Diamond model render.*Rootstock_Amethyst_Field\.png.*Model render/s)
  for (const [crop, soil] of [['Diamond', 'Supremium'], ['Gold', 'Imperium'], ['Amethyst', 'Prudentium']]) {
    const figure = gallery.split('<figure').find(block => block.includes('Rootstock_Ripe_' + crop + '.png'))
    assert.ok(figure?.includes('Rootstock_' + soil + '_Farmland.png'), crop)
    assert.ok(figure.includes(soil + ' Farmland'))
  }
  const icons = readdirSync('data/rootstock')
  const cropImages = icons.filter(file => /^Plant_Crop_Rootstock_\w+_Block\.png$/.test(file))
  assert.deepEqual(cropImages.sort(), groups.Seeds.map(row => row.output.replace('Plant_Seeds_', 'Plant_Crop_') + '_Block.png').sort())
  assert.equal(icons.filter(file => /^Rootstock_\w+_Farmland\.png$/.test(file)).length, 6)
})

test('each planner result has a local item or crop illustration', () => {
  const checked = new Set()
  for (const [page, rows] of Object.entries(groups)) {
    const html = benchResults(page, '', 1) + (page === 'Gear' ? benchResults(page, '', 1, 5) : '')
    const images = [...html.matchAll(/src="\.\/rootstock\/(\w+)\.png"/g)]
    assert.equal(images.length, rows.length)
    for (const [, id] of images) {
      if (checked.has(id)) continue
      const bytes = readFileSync('data/rootstock/' + id + '.png')
      assert.equal(bytes.readUInt32BE(0), 0x89504e47, id)
      checked.add(id)
    }
  }
})

test('each of the 18 gear lines pays for all five regular tiers and its tip quotes one step', () => {
  const tiers = ['Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium']
  const regular = groups.Gear.filter(row => row.tier <= 5)
  assert.equal(regular.length, 18 * tiers.length)
  for (const { kind, tier, output, inputs } of regular) {
    const can = kind === 'Watering_Can'
    const perTier = can ? 4 : 2
    const second = can ? 'Mystical_Fertilizer' : 'Prosperity_Gemstone'
    assert.deepEqual(inputs.slice(1), [
      ['Rootstock_Prosperity_Ingot', perTier * tier],
      ['Rootstock_' + second, perTier * tier],
      ...tiers.slice(0, tier).map(t => ['Rootstock_' + t + '_Essence', 8]),
    ], output)
    const tip = tips[output][1]
    const cost = '8× ' + tiers[tier - 1] + ' Essence + ' + perTier + '× Prosperity Ingot + ' + perTier + '× ' + second.replace('_', ' ')
    assert.ok(tip.includes(cost), output)
    if (can) assert.doesNotMatch(tip, /Gemstone/)
  }
})

test('upgrades credit every paid tier per piece and only Supremium can awaken', () => {
  const base = benchResults('Gear', 'tier 3 pickaxe', 1)
  assert.match(base, /3 tiers per piece.*Thorium Pickaxe.*6× Prosperity Ingot.*6× Prosperity Gemstone.*8× Inferium Essence.*8× Prudentium Essence.*8× Tertium Essence/s)
  const upgrade = benchResults('Gear', 'tier 3 pickaxe', 1, 1)
  assert.match(upgrade, /2 tiers per piece.*Inferium Pickaxe.*4× Prosperity Ingot.*4× Prosperity Gemstone.*8× Prudentium Essence.*8× Tertium Essence/s)
  assert.doesNotMatch(upgrade, /Inferium Essence|Thorium/)
  assert.match(benchResults('Gear', 'tier 3 helm', 1, 1), /Inferium Helm.*4× Prosperity Ingot.*4× Prosperity Gemstone.*8× Prudentium Essence.*8× Tertium Essence/s)
  assert.match(benchResults('Gear', 'tier 3 cuirass', 1, 2), /Prudentium Cuirass.*2× Prosperity Ingot.*2× Prosperity Gemstone.*8× Tertium Essence/s)
  assert.match(benchResults('Gear', 'tier 4 sword', 3, 2), /3× Prudentium Sword.*12× Prosperity Ingot.*12× Prosperity Gemstone.*24× Tertium Essence.*24× Imperium Essence/s)
  const cans = benchResults('Gear', 'tier 5 watering can', 2, 2)
  assert.match(cans, /3 tiers per piece.*2× Prudentium Watering Can.*24× Prosperity Ingot.*24× Mystical Fertilizer.*16× Tertium Essence.*16× Imperium Essence.*16× Supremium Essence/s)
  assert.doesNotMatch(cans, /Gemstone|Inferium Essence|Prudentium Essence/)
  assert.match(benchResults('Gear', 'awakened', 1, 4), /No matches/)
  assert.match(benchResults('Gear', 'watering can', 1, 5),
    /Awakening Core.*Supremium Watering Can.*4× Awakened Supremium Ingot.*40× Air Essence/s)
  assert.match(benchResults('Augments', 'helm', 1), /Absorption I Augment/)
})
