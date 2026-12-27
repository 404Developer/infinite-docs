import groups from '../data/rootstock.json' with { type: 'json' }
import items from '../data/rootstock-items.json' with { type: 'json' }
import materials from '../data/rootstock-materials.json' with { type: 'json' }
import { byItem, label, matches, norm, number } from './catalog.js'
import { esc, icon as uiIcon, itemLink, list } from './ui.js'
import { cropAvailability, deposits, optionalItems, outsidePack, rootstockOptions } from './rootstock.js'

const names = {
  Lattice_Prism: 'Prism',
  Lattice_Silicon: 'Lattice Silicon',
  Lattice_Phase_Crystal: 'Lattice Phase Crystal',
  Lattice_Matter_Ball: 'Matter Ball',
  Glyph_Ink: 'Ink',
  Glyph_Paper: 'Paper',
  Jellyfish_Blue: 'Blue Jellyfish',
  Jellyfish_Cyan: 'Cyan Jellyfish',
  Jellyfish_Green: 'Green Jellyfish',
  Jellyfish_Yellow: 'Yellow Jellyfish',
  Toad_Rhino_Magma: 'Magma Rhino Toad',
  Trout_Rainbow: 'Rainbow Trout',
  Frog_Green: 'Frog',
  Spirit_Thunder: 'Thunder Spirit',
  Spirit_Ember: 'Ember Spirit',
  Spirit_Frost: 'Frost Spirit',
  Skeleton_Burnt_Knight: 'Burnt Skeleton Knight',
  Skeleton_Burnt_Lancer: 'Burnt Skeleton Lancer',
  Golem_Crystal_Thunder: 'Thunder Golem',
  Golem_Crystal_Flame: 'Ember Golem',
  Golem_Crystal_Frost: 'Frost Golem',
  Finch_Green: 'Greenfinch',
  Shark_Hammerhead: 'Hammerhead Shark',
}
function name(id) {
  return items[id]?.[0] ?? materials[id] ?? names[id] ?? byItem.get(id)?.name ?? label(id.replace(/^Lattice_/, ''))
}

const part = (id, amount) => number(amount) + '× ' +
  (/^(Infinite|Kinetic|Circuitry|Signals)_/.test(id) && byItem.has(id) ? itemLink(id) : esc(name(id)))
const inferiumSeed = 'Plant_Seeds_Rootstock_Inferium'
const soulJar = 'Rootstock_Soul_Jar'
const trunks = Object.keys(materials).filter(id => /^Wood_\w+_Trunk$/.test(id))
const hoes = [...Object.keys(materials).filter(id => id.startsWith('Tool_Hoe_')), ...groups.Gear.filter(row => row.kind === 'Hoe').map(row => row.output)]

// An unlocked extractor can choose the first matching recipe for a fresh jar.
const sharedDrops = new Set()
const dropOutputs = new Map()
for (const { inputs, output } of groups.Soul_Extractor) {
  const drop = inputs[1][0]
  if (dropOutputs.has(drop) && dropOutputs.get(drop) !== output) sharedDrops.add(drop)
  dropOutputs.set(drop, output)
}

// The two jellyfish colours in each pair fill the same jar, even when caught in the wild.
const jellyfish = { Jellyfish_Cyan: 'Jellyfish_Yellow', Jellyfish_Blue: 'Jellyfish_Green' }
const soulSource = role => jellyfish[role] ? name(role) + ' or ' + name(jellyfish[role]) : name(role)

// A machine can choose a variant on each cycle. The recipe output ID is a lookup key.
const spawnOptions = {
  Trout_Rainbow: ['Fish', 'Rainbow Trout 40%, Salmon 40%, Clownfish 15%, Pufferfish 5%'],
  ...Object.fromEntries(Object.entries(jellyfish).map(([main, other]) =>
    [main, [soulSource(main), name(main) + ' 90%, ' + name(other) + ' 10%']])),
  Skeleton_Fighter: ['Skeleton', 'Skeleton Fighter 90%, Archer 5%, wandering Fighter 5%'],
  Zombie: ['Zombie', 'Zombie 90%, Frost Zombie 5%, Sand Zombie 5%'],
}

// A matched specialisation collects 30 twentieths of a soul, a basic dagger 20.
const soulsPerKill = (specialised, level) => (specialised ? 3 : 2) * (10 + level) / 20
const killsFor = (souls, level) => number(Math.ceil(souls / soulsPerKill(true, level)))
const effects = {
  Aqua_Affinity: 'Multiplies block damage by five while you’re in water.',
  Bane_Of_Arthropods: 'Adds 2.5 damage per level against spiders, Scaraks, scorpions and crabs.',
  Blast_Protection: 'Reduces explosion damage by 8% per level.',
  Breach: 'Increases damage by 15% per level.',
  Channeling: 'Adds 5 damage on a projectile hit.',
  Density: 'Adds 0.5 damage per level for each block fallen, up to 30 blocks.',
  Depth_Strider: 'Helps you move forward in water.',
  Efficiency: 'Adds 25% block damage per level.',
  Feather_Falling: 'Reduces fall damage by 12% per level.',
  Fire_Aspect: 'Sets a creature on fire with a melee hit.',
  Fire_Protection: 'Reduces fire and lava damage by 8% per level.',
  Flame: 'Sets a creature on fire with a projectile hit.',
  Fortune: 'For Hytale and Rootstock ores, multiply drops by up to 1 + Fortune + the highest Luck rank on worn armour. XP stays the same.',
  Frost_Walker: 'Make an ice path over water sources within 3 blocks at level I or 4 blocks at level II. Others can follow before it melts in 3 to 6 seconds. Crouch to dive.',
  Impaling: 'Adds 2.5 damage per level against wet targets, fish and jellyfish.',
  Infinity: 'Restores the bow’s arrow after a shot. Start with ammunition.',
  Knockback: 'Pushes a creature away on a melee hit.',
  Looting: 'Looting and Luck add together. Count the highest Luck rank on worn armour once. Each type of stackable material gets one roll for up to that many extras. Gear and filled containers are excluded. The separate chance for one Inferium Essence defaults to 20%.',
  Loyalty: 'Thrown spears return automatically. Loyalty speeds up the return.',
  Luck_Of_The_Sea: 'Reduces junk and raises the chance of treasure in open water by 2 percentage points per level. Add the highest Luck rank on worn armour once. Each successful catch starts at 5%. Level III gives 11%, or 17% with Luck III as well. Outside open water the chance is 0%.',
  Lunge: 'Propels you in the direction of a charged spear throw.',
  Lure: 'Shortens the random wait for a bite. Reel in while the bobber is down.',
  Mending: 'Repairs 2 durability per experience point, starting with the item in hand.',
  Multishot: 'Adds two projectiles to each crossbow shot.',
  Mystical_Enlightenment: level => `Inferium through Awakened Supremium. Land the finishing blow to earn ${3 + level} Cognizant Dust from the Feastmaster, Voidtaken Grizzly or final Gobliterator, or ${4 + 2 * level} from the Ember Dragon. Boss drops must be enabled.`,
  Piercing: 'Hits up to one additional creature per level behind the target.',
  Power: 'Adds 25% projectile damage per level.',
  Projectile_Protection: 'Reduces damage from projectiles by 8% per level.',
  Protection: 'Reduces damage by 4% per level. Protection effects together cap at 80%.',
  Punch: 'Pushes a creature away when a projectile hits.',
  Quick_Charge: 'Speeds up crossbow reloads.',
  Respiration: 'Slows air loss underwater.',
  Riptide: 'A charged spear throw propels you forward in water.',
  Sharpness: 'Adds 3 melee damage per level.',
  Silk_Touch: 'Collect eligible ores and rocks intact, including Soulstone. Rootstock ores give no mining XP this way. Smelt each Prosperity, Inferium or Soulium ore for one shard, essence or dust.',
  Smite: 'Adds 2.5 damage per level against skeletons, zombies and other undead.',
  Soul_Siphoning: level => `Carry a Soul Jar. Each level adds 10% to the dagger’s usual yield. At level ${level}, collect ${number(soulsPerKill(false, level))} souls per kill with a basic dagger or ${number(soulsPerKill(true, level))} with a matching Passive or Hostile dagger. The Creative dagger already fills all matching jars.`,
  Soul_Speed: 'Adds 15% movement speed per level on Soulstone.',
  Sweeping_Edge: 'Deals part of your melee damage to nearby creatures.',
  Swift_Sneak: 'Adds 50% crouching speed per level.',
  Thorns: 'Gives a 15% chance per level to hurt an attacker.',
  Unbreaking: 'Each level adds 100% of the item’s base durability. Level III gives four times the original durability.',
  Wind_Burst: 'Hitting a creature after falling more than one block launches you upward.',
}

function effect(output, level) {
  const description = effects[output.slice('Rootstock_'.length, -'_Scroll'.length)]
  return typeof description === 'function' ? description(level) : description
}
// Use the same weapon requirement as the scroll tooltip in both Enchanter modes.
const weaponRequirement = output => items[output][1].split(' · ', 1)[0]

const tiers = ['Base item', 'Inferium', 'Prudentium', 'Tertium', 'Imperium', 'Supremium']
const livingTiers = [...tiers.slice(1), 'Awakened Supremium']
const armour = ['Helm', 'Cuirass', 'Gauntlets', 'Greaves']
const tools = groups.Gear.filter(row => row.tier === 1 && !armour.includes(row.kind)).map(row => name(row.kind))

function modelPreview(file, width, height, alt) {
  const src = './rootstock/Rootstock_' + file + '.png'
  return `<a class="cropView" href="${src}" title="Open full-size model render">
    <img src="${src}" width="${width}" height="${height}" alt="${esc(alt)}">
  </a>`
}

export const benchIcon = '<img class="benchIcon" src="./rootstock/Rootstock_Grafting_Bench.png" width="64" height="64" alt="">'

export function fieldPreview() {
  return modelPreview('Field', 1360, 603, 'A green seed floats over a stone Grafting Bench with gold inlay. Diamond flowers grow in front of it, with Gold stalks and Amethyst trellises behind.')
}

// The spear multiplier is for a jab. Ranged weapons use a flat bonus on the projectile.
const weaponStats = [
  { Sword: '8/7', Scythe: '9/8', Axe: '11/10', Spear: '5/4', speed: 1.1, damage: 1 },
  { Sword: '10/7', Scythe: '11/8', Axe: '13/10', Spear: '7/4', speed: 1.2, damage: 1.5 },
  { Sword: '13/7', Scythe: '14/8', Axe: '16/10', Spear: '10/4', speed: 1.35, damage: 2 },
  { Sword: '17/7', Scythe: '18/8', Axe: '20/10', Spear: '14/4', speed: 1.55, damage: 2.5 },
  { Sword: '24/7', Scythe: '25/8', Axe: '27/10', Spear: '21/4', speed: 1.8, damage: 3 },
  { Sword: '29/7', Scythe: '30/8', Axe: '32/10', Spear: '26/4', speed: 2.1, damage: 4 },
]

// The first two phrases are shared by all rods. Wear depends on the individual rod.
function rodTips(output) {
  const [fishing, hook, wear] = items[output][1].split(' · ')
  return { fishing, hook, wear }
}

function gearHint(output, kind, tier) {
  if (output.endsWith('_Fishing_Rod')) return `<small>${esc(rodTips(output).wear)}</small>`
  if (/^Rootstock_.*_(Sickle|Scythe)$/.test(output)) {
    // Reuse the reach and controls from the tip, leaving the scaled bill above it.
    const tip = items[output][1]
    const controls = kind ? tip.split(' · Gear · ', 1)[0] : tip.split(' · ').at(-1)
    return `<small>${esc(controls)} <a href="#guide/rootstock-tools">Compare field tools</a></small>`
  }
  const stats = kind && weaponStats[tier - 1]
  if (!stats) return ''
  // Controls come before the single-item cost in the in-game tip.
  const controls = ['Spear', 'Staff', 'Helm'].includes(kind) ? esc(items[output][1].split(' · ', 1)[0]) : ''
  if (kind === 'Helm' || kind === 'Staff') return `<small>${controls}</small>`
  const bonus = kind === 'Bow' || kind === 'Crossbow'
    ? `${kind === 'Bow' ? 'Draw' : 'Reload'} speed ×${stats.speed}. Projectile damage +${stats.damage}.`
    : stats[kind] && `${kind === 'Spear' ? 'Jab' : 'Melee'} damage is ${stats[kind]} of base damage.`
  return bonus ? `<small>${controls ? controls + ' ' : ''}${bonus} <a href="#guide/rootstock-gear">Compare weapons</a></small>` : ''
}

export function gearGallery() {
  return `<figure class="rootstock gearGallery">
    ${modelPreview('Armor_Progression', 1500, 510, 'Six suits of living armour on stands. From left to right the sets are yellow, green, orange, blue, red and purple.')}
    <ol aria-label="Living gear tiers from left to right">${list(livingTiers, tier => '<li>' + tier + '</li>')}</ol>
    ${modelPreview('Tool_Progression', 1500, 735, 'Living swords, pickaxes and axes in three rows, following the same six tiers as the armour above.')}
    <figcaption>Model renders · Read the tiers from left to right. Each suit of armour sits above its matching sword, pickaxe and axe. Open either image for a closer look.</figcaption>
  </figure>
  <details class="panel rootstock benchPlanner fieldComparison weaponStats">
    <summary>Weapon damage and speed by tier ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <p>Multiply the base item’s damage by the fraction shown. The Spear column covers jabs only. See <a href="#guide/rootstock-tools">scythe sweeps</a> for the extra hit after full recovery.</p>
      <table aria-label="Melee damage relative to the base item">
        <thead><tr><th scope="col">Tier</th><th scope="col">Sword</th><th scope="col">Scythe</th><th scope="col">Axe</th><th scope="col">Spear jab</th></tr></thead>
        <tbody>${list(weaponStats, (row, i) => `<tr><th scope="row">${livingTiers[i]}</th><td>${row.Sword}</td><td>${row.Scythe}</td><td>${row.Axe}</td><td>${row.Spear}</td></tr>`)}</tbody>
      </table>
      <p>Speed applies to Bow draw and Crossbow reload. Each projectile gains the damage shown.</p>
      <table aria-label="Bow and Crossbow bonuses">
        <thead><tr><th scope="col">Tier</th><th scope="col">Speed</th><th scope="col">Damage</th></tr></thead>
        <tbody>${list(weaponStats, (row, i) => `<tr><th scope="row">${livingTiers[i]}</th><td>×${row.speed}</td><td>+${row.damage}</td></tr>`)}</tbody>
      </table>
    </div>
  </details>`
}

function growthLayouts() {
  const layouts = [
    ['Alternating rows', 'GGGDDDGGG', 'Nine wet beds. A row of Diamond between two rows of Gold.', 3],
    ['One crop', 'DDDDDDDDD', 'Nine wet beds. Diamond grows on both axes and diagonally.', 6],
    ['Dry and isolated', '....D....', 'One dry bed with no neighbouring farmland.', 13],
  ]
  return `<details class="panel benchPlanner fieldLayouts">
    <summary>Compare planting layouts and growing times ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <p>Follow the centre Diamond from stage 0 to 7. The odds apply to one growth check. Times are averages for seven advances with light level 9 or higher, the field loaded and a player within 128 blocks horizontally. These estimates exclude extra growth checks and fertiliser.</p>
      <div class="layoutExamples">${list(layouts, ([label, cells, explanation, odds]) => {
        const minutes = Math.round(7 * odds * 68.27 / 60)
        return `<figure>
          <div class="bedPlan" aria-hidden="true">${list([...cells], cell => cell === '.' ? '<span></span>' :
            `<img src="./rootstock/Plant_Crop_Rootstock_${cell === 'D' ? 'Diamond' : 'Gold'}_Block.png" alt="" width="36" height="36" loading="lazy">`)}
          </div>
          <figcaption><strong>${label}</strong>
            <b>1 in ${odds} · about ${minutes} min</b>
            ${explanation}</figcaption>
        </figure>`
      })}</div>
      <figure class="cropGrowth">
        ${modelPreview('Amethyst_Field', 1208, 272, 'Three views of rows of Diamond, Amethyst and Gold at increasing distances.')}
        <figcaption>Model render · Amethyst trellises separate the Diamond and Gold rows. Keep a different crop on either side of each row.</figcaption>
      </figure>
    </div>
  </details>`
}

export function cropGallery() {
  const crops = [
    ['Diamond', 'A blue gem fills the open ivory flower.'],
    ['Gold', 'A cluster of gold nuggets tops the stalks.'],
    ['Amethyst', 'Purple crystals hang in a bunch between two climbing vines.'],
  ]
  return `<div class="rootstock cropGallery">
    <figure class="cropGrowth">
      ${modelPreview('Diamond_Growth', 1420, 410, 'Eight stages of Diamond growing on farmland, from a tiny sprout on the left to a ripe flower on the right.')}
      <figcaption>Diamond model render · From stage 0 to 7, the sprout grows broad leaves and an ivory bud. The gem is visible before the flower is fully open. Wait for the harvest prompt before picking.</figcaption>
    </figure>
    ${growthLayouts()}
    <h2>Ripe crop model renders and matching farmland</h2>
    <div class="cropExamples">${list(crops, ([crop, cue]) => {
      const { tier } = groups.Seeds.find(row => row.output === 'Plant_Seeds_Rootstock_' + crop)
      const soil = tiers[tier]
      return `<figure class="panel">
        ${modelPreview('Ripe_' + crop, 620, 620, 'Ripe ' + crop + ' crop')}
        <figcaption><strong>${crop}</strong>${cue}
          <span><img src="./rootstock/Rootstock_${soil}_Farmland.png" alt="" width="36" height="36">${soil} Farmland</span>
        </figcaption>
      </figure>`
    })}</div>
  </div>`
}

// The regular gear recipes are cumulative. Awakening already lists the required Supremium piece.
function upgrades(paid) {
  const eligible = groups.Gear.filter(row => row.tier > paid && (row.tier < 6 || paid === 5))
  if (!paid || paid === 5) return eligible
  return eligible.map(row => {
    const previous = groups.Gear.find(old => old.kind === row.kind && old.tier === paid)
    const credit = new Map(previous.inputs)
    const rest = row.inputs.map(([id, qty]) => [id, qty - (credit.get(id) || 0)]).filter(([, qty]) => qty > 0)
    return { ...row, inputs: [[previous.output, 1], ...rest] }
  })
}

// Each spell row lists one level's catalyst and Experience Essence, followed by the book.
// A higher level multiplies the first two costs. Each stored scroll still uses just one book.
function spellQuote(row, quantity, { level = 1, direct, material, xp }) {
  const [catalyst, essence, book] = row.inputs
  if (level === 'highest') {
    level = Math.min(row.cap, Math.floor(material / (quantity * catalyst[1])), Math.floor(xp / (quantity * essence[1])))
  }
  if (!Number.isInteger(level) || level < 1 || level > row.cap) return null
  const inputs = [catalyst, essence].map(([id, cost]) => [id, cost * level])
  if (!direct) inputs.push(book)
  return { ...row, inputs, level, direct }
}

function sprayStats(tier = 0) {
  const radius = Math.max(1, tier)
  const width = 2 * radius + 1
  return { area: width + ' × ' + width, chance: (20 + 5 * radius) + '%', wet: '±' + radius }
}

function wateringHint(tier) {
  const { area, chance, wet } = sprayStats(tier)
  const fill = tier ? 'A filled can stays full through upgrades.' : 'Fill once at a water source or the block beneath it.'
  return `<small>${area} · ${chance} per spray for a growth check within ±3 blocks at light level 9+ · Beds always watered within ${wet} vertically.
    ${fill} Kinetic hands and Signals Dispensers in Use mode share 2 sprays/s per target. <a href="#guide/rootstock-tools">Compare watering cans</a></small>`
}

function fillJars(jar, batches) {
  const jars = jar.jars * batches
  const souls = jars * jar.souls
  const drops = jar.sources.map(([id, qty]) => part(id, jars * qty)).join(' or ')
  const extraction = `${drops} in the <a href="#guide/rootstock-souls">Soul Extractor</a>.`
  const goal = `To fill ${number(jars)} empty jars, collect ${number(souls)} souls`
  // The native Goblin Launcher is an invulnerable mount. Its jar still has both extraction bills.
  if (jar.role === 'Goblin_Launcher') return `<small>${goal}. Use ${extraction}</small>`
  return `<small>${goal} from ${esc(soulSource(jar.role))}. For extraction, use ${extraction}
    With a ${esc(jar.dagger)} Soulium Dagger, allow ${killsFor(souls, 0)} kills without Soul Siphoning or ${killsFor(souls, 5)} with level V.</small>`
}

function bill({ output, count, inputs, tier, kind, anyHoe, workbench, requires, slots, crystal, crop, jar, units, souls: capacity, spawn, cap, role, preserve, canisters, level, direct, comparator, anyTrunk, rootstockOnly }, target, paid) {
  const batches = Math.ceil(target / count)
  const extra = batches * count - target
  const perJar = units ? Math.ceil(capacity * 20 / units) : 0
  const notes = [
    tier && 'Tier ' + tier,
    kind && tier < 6 && tier - paid > 1 && (tier - paid) + ' tiers per piece',
    level ? 'Level ' + level : perJar ? number(perJar * batches) + ' cycles' : number(batches) + (batches === 1 ? ' batch' : ' batches'),
    extra && number(extra) + ' spare',
    requires && 'Needs ' + requires,
    outsidePack(requires) && 'Outside pack 0.0.9',
    output === 'Rootstock_Stone_Prism_Ore' && 'Prism Essence comes from the optional Lattice crop',
    tier === 6 && 'Fit an Awakening Core',
    crystal === 'master' && 'Requires a Master Infusion Crystal (reusable)',
    crystal === 'either' && 'Infusion Crystal (' + number(batches) + (batches === 1 ? ' charge)' : ' charges)') + ' or a reusable Master Infusion Crystal',
    cap && 'Max level ' + cap,
    preserve && 'Keeps wear and item data (same durability percentage)',
    output === inferiumSeed && 'Also at Workbench → Tinkering',
    output === soulJar && 'Makes new jars',
    armour.includes(kind) && tier === 5 && 'Unbreakable if UnbreakableSupremiumArmor is enabled',
    armour.includes(kind) && tier === 6 && 'Always unbreakable',
    comparator && 'Comparator ' + comparator,
  ].filter(Boolean)
  // The item tip includes the minimum tier and the rank’s effect. Costs are already scaled above it.
  const augment = slots && output.endsWith('_Augment') && items[output][1].split(' · Augments · ', 1)[0]
  const fits = slots === 'armor' ? 'any armour piece' : slots === 'any' ? 'gear with durability'
    : slots?.split(' ').map(name).join(', ')
  const icon = spawn ? inputs[0][0] : crop ? 'Plant_Crop_Rootstock_' + crop + '_Block'
    : items[output] ? output : anyHoe ? 'Rootstock_Inferium_Hoe' : items[inputs[0][0]] ? inputs[0][0] : 'Rootstock_Furnace'
  const jarSlots = batches * (output === soulJar ? count :
    inputs.reduce((sum, [id, qty]) => sum + (id.endsWith('_Soul_Jar') ? qty : 0), 0))
  const cost = inputs.map(([id, qty]) => {
    if (anyHoe && id === 'Tool_Hoe_Crude') return 'Any Hoe (' + number(batches) + (batches === 1 ? ' use)' : ' uses)')
    if (anyTrunk && id === 'Wood_Oak_Trunk') return number(qty * batches) + '× Log (any mix)'
    return part(id, qty * batches * (perJar && id !== 'Rootstock_Soul_Jar' ? perJar : 1))
  })
  const [creature, variants] = spawnOptions[spawn] ?? []
  const shared = units && sharedDrops.has(inputs[1][0]) || jar?.sources.some(([id]) => sharedDrops.has(id))
  const enchantment = direct && name(output).replace(/ Scroll$/, '')
  const ingredient = inputs[0][0]
  const lapisNeeded = cap && ingredient === 'Rootstock_Lapis_Lazuli' && batches * inputs[0][1]
  const showTip = output.endsWith('_Growth_Accelerator') || output.endsWith('_Farmland') || output.endsWith('_Upgrade') || output === 'Rootstock_Harvester' ||
    output === 'Rootstock_Experience_Bottle' || output === 'Rootstock_Experience_Droplet'
  const minedOre = /^Rootstock_(Deepslate_)?(Prosperity|Inferium|Soulium)_Ore$/.test(ingredient)
  const result = direct ? number(batches) + '× ' + esc(enchantment) : part(creature || spawn || output, batches * count)
  return `<li><img src="./rootstock/${esc(icon)}.png" width="48" height="48" alt="" title="${esc(enchantment || name(icon))}" loading="lazy">
    <div><strong>${result}</strong>
    <small>${esc(notes.join(' · '))}</small>
    <div>${workbench ? 'Grafting Bench · ' : ''}${cost.join(' + ')}</div>
    ${anyHoe ? '<small>Use a working Hytale or Rootstock hoe. Each block costs 1 durability unless the hoe is unbreakable.</small>' : ''}
    ${workbench ? '<div>Or <a href="#guide/rootstock">Workbench → Tinkering</a> · ' + workbench.map(([id, qty]) => part(id, qty * batches)).join(' + ') + '</div>' : ''}
    ${jarSlots ? '<small>Allow ' + number(jarSlots) + (jarSlots === 1 ? ' slot' : ' slots') + ' for jars in your inventory. ' +
      (units ? 'Collect each full jar before inserting the next one.' : 'Full jars also take one slot each.') + '</small>' : ''}
    ${output === 'Plant_Seeds_Rootstock_Wood' ? '<small>' + esc(items.Rootstock_Wood_Essence[1]) + '</small>' : ''}
    ${output.endsWith('_Watering_Can') ? wateringHint(tier) : ''}
    ${gearHint(output, kind, tier)}
    ${output === 'Rootstock_Record_Player' ? '<small>' + esc(items[output][1].split(' · ').at(-1)) + '</small>' : ''}
    ${output === 'Rootstock_Mystical_Fertilizer' ? '<small>Ripens a crop or starts a tree immediately. Check the crop’s soil, crux and environment first. Aim a Signals Dispenser at the plant in Use or Drop mode. <a href="#guide/rootstock-tools">Compare fertilisers</a></small>' : ''}
    ${showTip ? '<small>' + esc(items[output][1].split(' · Craft · ', 1)[0]) + '</small>' : ''}
    ${minedOre ? '<small>' + esc(items[ingredient][1]) + '</small>' : ''}
    ${canisters ? '<small>Returns ' + part('Infinite_Canister', batches * canisters) + '</small>' : ''}
    ${variants ? '<small>' + esc(variants) + '</small>' : ''}
    ${units ? `<small>${number(units / 20)} ${units === 20 ? 'soul' : 'souls'} per drop · ${number(capacity)} souls per jar · ${number(perJar)} drops per empty jar · ${esc(soulSource(role))}</small>` : ''}
    ${jar ? fillJars(jar, batches) : ''}
    ${shared ? '<small>Some drops fill more than one kind of jar. Select the recipe in the Soul Extractor and press Automate before loading it.</small>' : ''}
    ${cap ? '<small>' + esc(effect(output, level)) + '</small>' : ''}
    ${lapisNeeded ? `<small>For this order, convert ${part('Ingredient_Crystal_Blue', lapisNeeded)} into Lapis Lazuli on <a href="#guide/rootstock-recipes">Grafting Bench → Craft</a>. Rootstock Lapis Lazuli Ore does not occur naturally.</small>` : ''}
    ${fits ? '<small>' + esc(augment || (rootstockOnly ? weaponRequirement(output) : 'Fits ' + fits)) + '</small>' : ''}</div></li>`
}

// The bench checks the contents of a single jar in its tray at run time.
// Keep this action separate from the recipes that scale with the requested quantity.
const emptyJarAction = `<div class="emptyJarAction">
  <strong>Empty Soul Jar · Tray only</strong>
  <p>Select <b>Craft → Empty Soul Jar</b>. Put exactly one partly filled or full jar of any species alone in the input tray. <b>All souls in it are lost.</b> Press <b>Craft 1</b> to receive one empty jar in the output.</p>
  <small>This action handles one jar at a time and never uses your inventory. A blocked output keeps the input intact. <a href="#guide/rootstock-souls">Inspect jars and use Automate</a></small>
</div>`

// The directory and the calculator use the same special costs and conditions.
export function recipeHelp(r, batches) {
  const row = r.bill
  const bench = r.station === 'Rootstock_Grafting_Bench'
  const dest = bench ? 'recipes' : row.cap ? 'scrolls' : 'machines'
  const text = bench ? 'Grafting Bench calculator' : row.cap ? 'Enchanter calculator' : 'Machine calculator'
  const special = row.units || row.spawn || row.kind || row.jar || row.workbench || row.cap ||
    row.anyHoe || row.slots || row.crystal || row.preserve || row.comparator || row.output === inferiumSeed
  const quote = row.cap ? spellQuote(row, batches, { level: 1 }) : row
  return '<p><a class="textLink" href="#guide/rootstock-' + dest + '">' + text + '</a></p>' +
    (special ? '<div class="rootstock benchPlanner"><ul>' +
      bill(quote, row.count * batches, row.tier === 6 ? 5 : 0) + '</ul></div>' : '')
}

export function benchResults(group, query, target, paid = 0, spell = {}) {
  const recipes = group === 'Gear' ? upgrades(paid) : groups[group]
  let found = recipes.filter(({ output, inputs, tier, requires, slots, crystal, jar, spawn, role, canisters, anyTrunk, anyHoe, workbench, rootstockOnly }) => {
    const ingredients = group === 'Enchanter' && spell.direct ? inputs.slice(0, 2) : inputs
    const ids = [spawn || output, ...ingredients.map(([id]) => id)]
    if (spawnOptions[spawn]) ids.push(...spawnOptions[spawn])
    if (jar) ids.push(jar.role, ...jar.sources.map(([id]) => id), 'Soul Extractor', jar.dagger + ' Soulium Dagger')
    if (role) ids.push(role)
    const other = jellyfish[jar?.role || role || spawn]
    if (other) ids.push(other)
    if (canisters) ids.push('Infinite_Canister')
    if (rootstockOnly) ids.push('Rootstock only', weaponRequirement(output))
    if (workbench) ids.push(...workbench.map(([id]) => id))
    if (output === inferiumSeed || workbench) ids.push('Workbench Tinkering')
    if (output === soulJar) ids.push('new blank jar')
    // Keep tool aliases from making a search for Inferium Farmland match every soil tier.
    if (anyHoe && norm(query).includes('hoe')) ids.push('any hoe', 'Hytale hoe', 'Rootstock hoe', ...hoes)
    if (slots === 'Greaves' || slots === 'armor' || slots === 'any') ids.push('Legs', 'boots', 'leggings')
    if (anyTrunk) ids.push(...trunks, 'any trunk', 'mixed logs')
    if (crystal) ids.push('Rootstock_Master_Infusion_Crystal', crystal === 'master' ? 'master only' : 'ordinary infusion crystal')
    const fits = slots === 'armor' ? ['armour', ...armour] : slots === 'any' ? ['armour', ...armour, ...tools, 'Dagger'] : []
    const terms = [...ids.map(name), ...ids, tier && 'Tier ' + tier, requires, slots, ...fits]
    return matches(norm(terms.join(' ')), query)
  })
  const furnace = group === 'Furnace'
  const more = 'For more Hytale recipes, select Furnace in your in-game Field Guide.'
  const showEmptyJar = group === 'Craft' && norm(query).includes('jar') && matches('empty soul jar', query)
  if (showEmptyJar && !found.length) return `<div role="status" data-jar-only>${emptyJarAction}</div>`
  if (!Number.isSafeInteger(target) || target < 1 || target > 999999)
    return '<p role="status">Enter a whole number from 1 to 999,999.</p>'
  if (!found.length)
    return furnace ? `<p role="status">No matching built-in recipes. ${more}</p>`
      : '<p role="status">No matches on this page. Try a shorter name or another ingredient.</p>'
  if (group === 'Enchanter') {
    const highest = spell.level === 'highest'
    if (highest && ![spell.material, spell.xp].every(n => Number.isSafeInteger(n) && n >= 0))
      return '<p role="status">Enter the available material and Experience Essence as whole numbers.</p>'
    const cap = Math.max(...found.map(row => row.cap))
    found = found.map(row => spellQuote(row, target, spell)).filter(Boolean)
    if (!found.length) return highest
      ? '<p role="status">Insufficient materials for level 1. Try a smaller order or check the level 1 costs.</p>'
      : `<p role="status">The highest level for this search is ${cap}. Choose a lower level.</p>`
  }
  const seedNote = group === 'Seeds' && found.some(row => row.output !== inferiumSeed)
    ? ' Enable SeedCraftingRecipes to make seeds beyond Inferium at Workbench → Tinkering for the same cost.' : ''
  const stationNote = group === 'Gear' ? ' Upgrade living equipment only at Grafting Bench → Gear.'
    : machines.includes(group) ? ' Connect power or put fuel in the Fuel slot. The machine runs automatically when loaded and enabled by its signal setting.' : ''
  const rods = found.every(row => row.output.endsWith('_Fishing_Rod')) && rodTips(found[0].output)
  const recordsOnly = found.every(row => row.comparator)
  return `<p role="status">${found.length} ${furnace ? 'built-in ' : ''}${found.length === 1 ? 'recipe' : 'recipes'} · Each row is a separate order.${furnace ? ' Each built-in batch takes 10 seconds before upgrades. Imported recipes can take a different time. ' + more : seedNote}${stationNote}</p>
    ${rods ? `<p>${esc(rods.fishing)} <a href="#guide/rootstock-tools">Fishing tips</a></p><p>${esc(rods.hook)}</p>` : ''}
    ${recordsOnly ? '<p>' + esc(items[found[0].output][1].split(' · ', 1)[0]) + '</p>' : ''}
    ${showEmptyJar ? emptyJarAction : ''}
    <ul tabindex="0" aria-label="Matching recipes">${list(found, row => bill(row, target, paid))}</ul>
    ${group === 'Seeds' ? '<a href="#guide/rootstock-growing">Compare planting layouts and growing times</a>' : ''}`
}

const machines = ['Ore_Infuser', 'Furnace', 'Seed_Reprocessor', 'Soul_Extractor', 'Soulium_Spawner']
const pages = Object.keys(groups).filter(key => key !== 'Enchanter' && !machines.includes(key))
const levels = Array.from({ length: Math.max(...groups.Enchanter.map(row => row.cap)) }, (_, i) => i + 1)
const scrollHint = 'Leave GEAR empty. Each scroll needs one Blank Book at any level.'

export function wateringRanges() {
  const cans = [{ output: 'Rootstock_Watering_Can', tier: 0 }, ...groups.Gear.filter(row => row.kind === 'Watering_Can')]
    .sort((a, b) => a.tier - b.tier)
  return `<details class="panel rootstock benchPlanner fieldComparison wateringRanges">
    <summary>Watering Can range by tier ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <p>Each spray rolls once for the whole area. On success, growing crops and saplings within 3 blocks above or below the target get a natural growth attempt at light level 9 or higher. The last column shows how far water reaches up and down, even in darkness or when the roll fails.</p>
      <p>Players can spray up to 4 times per second. With FakePlayerWatering enabled, Kinetic hands and Signals Utility Dispensers share up to 2 sprays per second per target. Use a filled can and choose Use supplied item on the Dispenser.</p>
      <table aria-label="Watering Can range by tier">
        <thead><tr><th scope="col">Can</th><th scope="col">Area</th><th scope="col">Per spray</th><th scope="col">Water reach</th></tr></thead>
        <tbody>${list(cans, ({ output: id, tier }) => {
          const { area, chance, wet } = sprayStats(tier)
          const label = tier ? name(id).replace(/ Watering Can$/, '') : 'Basic'
          return `<tr>
            <th scope="row"><span><img src="./rootstock/${esc(id)}.png" alt="" width="32" height="32" loading="lazy">${esc(label)}</span></th>
            <td>${area}</td><td>${chance}</td><td>${wet}</td>
          </tr>`
        })}</tbody>
      </table>
    </div>
  </details>`
}

export function fishingOdds() {
  // Fishing.catchId combines Luck of the Sea I–III with the highest worn Luck I–III.
  return `<details class="panel rootstock benchPlanner fieldComparison fishingOdds">
    <summary>Fishing odds at the pier ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <p>Cast past the pier. For treasure, centre the bobber over a 5 × 5 pool of source water at least two blocks deep. Keep two blocks of air clear above the pool.</p>
      <p>These odds apply to each successful catch. Add the level of Luck of the Sea on the rod to the highest Luck rank on your armour. For example, Luck of the Sea II and Luck III give a total of 5. Rod tier affects bite speed and fish variety only.</p>
      <table aria-label="Catch chances in open water">
        <thead><tr><th scope="col">Total luck</th><th scope="col">Fish</th><th scope="col">Junk</th><th scope="col">Treasure</th></tr></thead>
        <tbody>${list([0, 1, 2, 3, 4, 5, 6], luck => {
          const treasure = 5 + 2 * luck
          const junk = Math.max(1, 10 - 2 * luck)
          return `<tr><th scope="row">${luck}</th><td>${100 - treasure - junk}%</td><td>${junk}%</td><td>${treasure}%</td></tr>`
        })}</tbody>
      </table>
      <p>Treasure drops to 0% in shallow or obstructed water. That chance goes to fish. At 5 total luck that gives 99% fish and 1% junk. Each successful catch earns 1–6 XP.</p>
    </div>
  </details>`
}

function harvesterTimes() {
  const upgrades = ['Base', ...livingTiers]
  const intervals = [101, 84, 63, 41, 13, 3, 1]
  return `<details class="panel rootstock benchPlanner fieldComparison harvesterTimes">
    <summary>Harvester scan times by upgrade ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <p>At 20 ticks per second, the first scan takes one extra tick (0.05 s). A full pass checks every cell once, including empty ground. These times assume continuous power and no signal pauses.</p>
      <table aria-label="Harvester scan times by upgrade">
        <thead><tr><th scope="col">Upgrade</th><th scope="col">Field</th><th scope="col">Per cell</th><th scope="col">Full pass</th></tr></thead>
        <tbody>${list(intervals, (ticks, i) => {
          const width = 3 + 2 * i
          const icon = i ? upgrades[i].replaceAll(' ', '_') + '_Upgrade' : 'Harvester'
          return `<tr>
            <th scope="row"><span><img src="./rootstock/Rootstock_${icon}.png" alt="" width="32" height="32" loading="lazy">${upgrades[i]}</span></th>
            <td>${width} × ${width}</td>
            <td>${ticks} ${ticks === 1 ? 'tick' : 'ticks'}<small>${number(ticks / 20)} s</small></td>
            <td>${number(width * width * ticks / 20)} s</td>
          </tr>`
        })}</tbody>
      </table>
    </div>
  </details>`
}

export function benchPlanner(section = 'bench') {
  const bench = section === 'bench'
  const scrolls = section === 'scrolls'
  const options = bench ? pages : scrolls ? ['Enchanter'] : machines
  const title = bench ? 'Grafting Bench calculator' : scrolls ? 'Enchanter recipes' : 'Machine recipes'
  const icon = bench ? benchIcon :
    `<img class="benchIcon" src="./rootstock/Rootstock_${options[0]}.png" width="64" height="64" alt="">`
  return `<section class="panel padded rootstock benchPlanner" data-bench-planner>
    <h2>${icon}${title}</h2>
    ${bench ? '<p>' + cropAvailability + ' The full catalog also lists optional Glyph recipes.</p>' : ''}
    <div class="benchInputs">
      ${scrolls ? `<label>Result<select name="result"><option value="scroll">Stored scroll</option><option value="gear">Enchant gear</option></select></label>` : `<label>${bench ? 'Bench page' : 'Machine'}<select name="group">${list(options, group =>
        '<option value="' + group + '">' + esc(bench ? group : name('Rootstock_' + group)) + '</option>')}</select></label>`}
      <label>${scrolls ? 'Spell, item or gear' : 'Find a recipe'}<input type="search" placeholder="${scrolls ? 'Try Fortune' : bench ? 'Try iron or diamond' : 'Try gold or cow'}"></label>
      ${scrolls ? `<label>Enchantment level<select name="level">${list(levels, n => '<option>' + n + '</option>')}<option value="highest">Highest affordable</option></select></label>` : ''}
      <label><span data-target>${scrolls ? 'Scrolls wanted' : 'Items wanted'}</span><input name="quantity" type="number" min="1" max="999999" value="1" required></label>
      ${bench ? `<label hidden>Current gear tier<select name="paid">${list(tiers, (name, index) => '<option value="' + index + '">' + name + '</option>')}</select></label>` : ''}
    </div>
    ${scrolls ? `<div data-budget hidden>
      <div class="benchInputs">
        <label>Material available<input name="material" type="number" min="0" placeholder="e.g. 36 Gold Ingots"></label>
        <label>Experience Essence available<input name="xp" type="number" min="0" placeholder="e.g. 192"></label>
      </div>
      <small>Enter totals for the whole order from one tray or your inventory.</small>
    </div>
    <small data-method>${scrollHint}</small>` : ''}
    <div data-bills>${benchResults(options[0], '', 1)}</div>
  </section>${section === 'machines' ? harvesterTimes() : ''}`
}

function tips(query) {
  const found = Object.keys(items).filter(id => matches(norm(name(id) + ' ' + id), query))
    .sort((a, b) => name(a).localeCompare(name(b), 'en'))
  if (!found.length) return '<p role="status">No matching items. Try a shorter name or item ID.</p>'
  const limit = 40
  return `<p role="status">${found.length} ${found.length === 1 ? 'item' : 'items'}${found.length > limit ? ' · Showing the first 40. Type more to narrow the list.' : ''}</p>
    <ul tabindex="0" aria-label="Matching items">${list(found.slice(0, limit), id =>
      `<li><img src="./rootstock/${esc(id)}.png" width="48" height="48" alt="" loading="lazy">
       <div><strong>${esc(name(id))}</strong>${optionalItems.has(id) ? '<small>Optional · Needs ' + esc(optionalItems.get(id)) + '</small>' : ''}<div>${esc(items[id][1])}</div></div></li>`)}
    </ul>`
}

// Art still uses the saved crop IDs. Display names come from the translated items.
const creatureRows = groups.Seeds.filter(row => row.jar).map(({ output, tier, inputs, jar }) => {
  const crop = output.replace('Plant_Seeds_', 'Plant_Crop_') + '_Block'
  const vessel = inputs.find(([id]) => id.endsWith('_Soul_Jar'))[0]
  const variant = jellyfish[jar.role]
  const terms = [name(crop).replace(/ Crop$/, ''), name(crop), name(output), name(vessel), soulSource(jar.role),
    ...jar.sources.map(([drop]) => name(drop))].map(norm)
  return { crop, tier, vessel, jar, variant, terms }
}).sort((a, b) => name(a.crop).localeCompare(name(b.crop), 'en'))

function creatureResults(query) {
  // Keep the Fish family above Jellyfish, and Coal above Charcoal.
  const text = norm(query)
  const found = creatureRows.filter(row => matches(row.terms.join(' '), text))
    .sort((a, b) => Number(b.terms.includes(text)) - Number(a.terms.includes(text)))
  if (!found.length) return '<p role="status">No matching crops. Try a creature or a drop such as Gunpowder.</p>'
  return `<p role="status">${found.length} ${found.length === 1 ? 'crop' : 'crops'} · Each option fills one empty jar in the Soul Extractor.</p>
    <ul tabindex="0" aria-label="Creature crops and Soul Jars">${list(found, ({ crop, tier, vessel, jar, variant }) =>
      `<li><img src="./rootstock/${crop}.png" width="48" height="48" alt="${esc(name(crop))}" loading="lazy">
        <div><strong>${esc(name(vessel))}</strong>
          <div>Tier ${tier} crop · ${jar.souls} souls${variant ? ' · Also accepts ' + esc(name(variant)) : ''}</div>
          <small>${jar.sources.map(([id, qty]) => part(id, qty)).join(' or ')}</small>
        </div>
        <img src="./rootstock/${vessel}.png" width="48" height="48" alt="" loading="lazy">
      </li>`)}
    </ul>`
}

export function creatureCrops() {
  return `<details class="panel rootstock benchPlanner" data-bench-planner data-creature-crops>
    <summary>Match a creature crop to a Soul Jar ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <div class="benchInputs"><label>Find a creature or drop<input type="search" placeholder="Try Yellow Jellyfish or Gunpowder"></label></div>
      <div data-bills>${creatureResults('')}</div>
    </div>
  </details>
  <details class="panel rootstock benchPlanner creatureGallery">
    <summary>Identify creature crops and their symbols ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <figure>
        ${modelPreview('Creature_Field', 1416, 580, 'Two rows of ripe creature crops. Blue Jellyfish and Cyan Jellyfish grow side by side at the front left.')}
        <figcaption>Model render · Compare the two jellyfish crops at the front left. The dark blue cap marks Blue Jellyfish and the turquoise cap marks Cyan Jellyfish. Open any image for a closer look.</figcaption>
      </figure>
      <figure>
        ${modelPreview('Mob_Crops', 1110, 1045, 'All 30 creature crops in five labelled rows, from Pig to Burnt Skeleton Lancer.')}
        <figcaption>Model render · Look for the goggles on the Goblin Lobber crop and the cannon on the Goblin Launcher crop.</figcaption>
      </figure>
      <figure>
        ${modelPreview('Hytale_Crops', 984, 1368, 'Sixteen creature crops with their inventory icons, including the two jellyfish colours and the Burnt Skeleton Knight and Lancer.')}
        <figcaption>Model render · Under each name, read the icons from left to right. The crop comes first, then the seed packet, essence and filled Soul Jar. The last three share a creature symbol.</figcaption>
      </figure>
    </div>
  </details>`
}

// Heights are inclusive. Only the ore block changes at the Deepslate boundary.
export function oreDepths(height) {
  return deposits.map(({ material, low, high, attempts, size }) => {
    const soul = material === 'Soulstone'
    const deep = height < 64
    const id = soul ? 'Rootstock_Soulstone' : 'Rootstock_' + (deep ? 'Deepslate_' : '') + material + '_Ore'
    const min = soul || deep ? low : 64
    const max = soul || !deep ? high : 63
    return {
      id, min, max, attempts, size, available: height >= min && height <= max,
      title: soul ? name(id) + ' and ' + name('Rootstock_Soulium_Ore') : name(id),
    }
  })
}

function oreReadout(rows) {
  return list(rows, ({ id, title, min, max, attempts, size, available }) =>
    `<div class="oreBand">
      <img src="./rootstock/${id}.png" alt="" width="44" height="44" loading="lazy">
      <div>
        <div class="oreHeading"><strong>${esc(title)}</strong><span>${available ? 'In range' : 'Out of range'}</span></div>
        <div class="oreTrack" aria-hidden="true" style="--low:${min};--high:${max}"></div>
        <small>Y ${min}–${max} · ${attempts} attempts · up to ${size} blocks each</small>
      </div>
    </div>`)
}

function availableOres(rows) {
  return rows.filter(row => row.available).map(row => row.title).join(', ')
}

function oreFinder() {
  const rows = oreDepths(64)
  const available = esc(availableOres(rows))
  return `<details class="panel rootstock benchPlanner oreFinder" data-ore-finder>
    <summary>Find ores by height ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <div class="oreHeading"><label for="oreHeight">Hytale height</label><output for="oreHeight" aria-hidden="true">Y 64</output></div>
      <div class="oreAxis">
        <input type="range" id="oreHeight" min="0" max="128" step="1" value="64" aria-valuetext="Y 64 · ${available}" aria-describedby="oreScope">
        <div class="oreScale" aria-hidden="true"><span>0</span><span>32</span><span>64</span><span>96</span><span>128</span></div>
      </div>
      <div class="oreRows" data-ore-bands="${available}" style="--ore-y:64">${oreReadout(rows)}</div>
      <p id="oreScope">Attempts are per 16 × 16 column of new terrain. Regular and Deepslate variants share each ore’s attempts. A vein can be smaller or missing where the rock is unsuitable.</p>
      <p>For Soulstone, search natural Basalt or Volcanic Rock. Each block in a patch has a 5% chance to be Soulium Ore by default.</p>
    </div>
  </details>`
}

export function updateOreFinder(panel) {
  const input = panel.querySelector('input')
  const y = input.valueAsNumber
  const rows = oreDepths(y)
  const available = availableOres(rows)
  const bands = panel.querySelector('[data-ore-bands]')
  panel.querySelector('output').value = 'Y ' + y
  input.setAttribute('aria-valuetext', 'Y ' + y + ' · ' + available)
  bands.style.setProperty('--ore-y', y)
  // Keep the current icons while the slider moves inside the same range.
  if (bands.dataset.oreBands !== available) {
    bands.innerHTML = oreReadout(rows)
    bands.dataset.oreBands = available
  }
}

export function itemTips() {
  return `<details class="panel rootstock benchPlanner" data-bench-planner>
    <summary><span>Look up a Rootstock item <small>${number(Object.keys(items).length)} items</small></span>${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <div class="benchInputs"><label>Find an item by name or ID<input type="search" placeholder="Try Chocolate or Soulstone"></label></div>
      <div data-bills>${tips('')}</div>
    </div>
  </details>${oreFinder()}`
}

export function serverOptions() {
  return `<details class="panel rootstock rootstockOptions">
    <summary>Rootstock server settings ${uiIcon('ChevronDown')}</summary>
    <div class="padded">
      <p>These guides use the defaults below. Server owners can check <code>mods/Infinite_Rootstock/Rootstock.json</code> for their values. Chances range from 0 to 1.</p>
      ${list(Object.entries(rootstockOptions), ([section, options]) =>
        `<h2>${esc(section)}</h2>
        <dl>${list(options, ([key, value, text]) =>
          `<dt><code>${esc(key)}</code><span>Default ${esc(value)}</span></dt>
           <dd>${esc(text)}</dd>`)}</dl>`)}
    </div>
  </details>`
}

export function updateBench(panel) {
  const query = panel.querySelector('[type=search]').value
  const results = panel.querySelector('[data-bills]')
  if (panel.matches('details')) {
    results.innerHTML = panel.hasAttribute('data-creature-crops') ? creatureResults(query) : tips(query)
    return
  }
  const group = panel.querySelector('[name=group]')?.value ?? 'Enchanter'
  const paid = panel.querySelector('[name=paid]')
  if (paid) paid.closest('label').hidden = group !== 'Gear'
  if (machines.includes(group)) {
    panel.querySelector('.benchIcon').src = './rootstock/Rootstock_' + group + '.png'
    panel.querySelector('[data-target]').textContent =
      group === 'Soul_Extractor' ? 'Full jars wanted' : group === 'Soulium_Spawner' ? 'Creatures wanted' : 'Items wanted'
  }
  const quantity = panel.querySelector('[name=quantity]')
  const target = quantity.valueAsNumber
  if (group === 'Enchanter') {
    const direct = panel.querySelector('[name=result]').value === 'gear'
    const choice = panel.querySelector('[name=level]').value
    const level = choice === 'highest' ? choice : Number(choice)
    panel.querySelector('[data-budget]').hidden = level !== 'highest'
    panel.querySelector('[data-target]').textContent = direct ? 'Pieces wanted' : 'Scrolls wanted'
    panel.querySelector('[data-method]').textContent = direct
      ? 'Place one compatible item at a time in GEAR. Choose a level above its current enchantment. No book required.'
      : scrollHint
    const material = panel.querySelector('[name=material]').valueAsNumber
    const xp = panel.querySelector('[name=xp]').valueAsNumber
    results.innerHTML = benchResults(group, query, target, 0, { level, direct, material, xp })
    return
  }
  results.innerHTML = benchResults(group, query, target, Number(paid?.value ?? 0))
  quantity.disabled = !!results.querySelector('[data-jar-only]')
  quantity.closest('label').hidden = quantity.disabled
}
