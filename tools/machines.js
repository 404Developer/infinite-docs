import assert from 'node:assert/strict'

// These declarations are part of the open-source mods. Extract a narrow grammar,
// never execute source. Count checks catch changes to the declaration format.
function declarations(source, marker, pattern) {
  const result = [...source.matchAll(pattern)]
  assert.ok(
    result.length && result.length === source.split(marker).length - 1,
    'Review ' + marker + ' recipe declarations',
  )
  return result
}
const quoted = (s) => [...s.matchAll(/"([^"]*)"/g)].map((m) => m[1])
const fluid = (name, qty) => ['Fluid_' + name, +qty]
export function byproducts(java) {
  const source = java('circuitry', 'machine/PoweredMachine')
  return new Map(
    declarations(source, 'new Separation(', /entry\("(\w+)", new Separation\("(\w+)", (\d+)\)/g).map(
      ([, id, name, qty]) => [id, fluid(name, qty)],
    ),
  )
}
function craft(java, put) {
  const source = java('kinetic', 'crafting/MechanicalRecipes')
  const key = Object.fromEntries(
    [...source.matchAll(/Map.entry\('(.)', "(\w+)"\)/g)].map(([, k, id]) => [
      k,
      id === 'Wood_Planks' ? 'Any_Wood_Planks' : id,
    ]),
  )
  const seen = {}
  function pattern(name, count, lines) {
    const quantity = {},
      rows = lines.map((row) =>
        [...row].map((c) => {
          if (c === '.') return null
          assert.ok(key[c], c)
          quantity[key[c]] = (quantity[key[c]] || 0) + 1
          return key[c]
        }),
      )
    seen[name] = (seen[name] || 0) + 1
    put('kinetic', 'grid_' + name + '_' + seen[name], {
      station: 'Kinetic_Mechanical_Crafter',
      input: Object.entries(quantity),
      output: [['Kinetic_' + name, +count]],
      grid: rows,
    })
  }
  for (const [, name, n, rows] of declarations(source, 'recipe("', /recipe\("(\w+)", (\d+), ([^)]*)\)/g))
    pattern(name, n, quoted(rows))
  const cuts = declarations(source, 'all.add(recipe(', /all\.add\(recipe\(line \+ "(\w+)", (\d+), (.*?)\)\);/g)
  for (const [, finish, letters] of declarations(source, 'fittings(all,', /fittings\(all, "(\w+)", (.+)\);/g)) {
    const [material, panel, window, railing, girder] = [...letters.matchAll(/'(.)'/g)].map((x) => x[1])
    const code = { finish: material, panel, window, railing, girder }
    for (const [letter, part] of [
      [panel, 'Casing'],
      [window, 'Window'],
      [railing, 'Railing'],
      [girder, 'Girder'],
    ])
      key[letter] = 'Kinetic_' + finish + '_' + part
    for (const [, name, count, rule] of cuts) {
      const lines = rule
        .replace(/String.valueOf\((\w+)\)/g, '$1')
        .split(', ')
        .map((row) =>
          row
            .split(' + ')
            .map((x) => (x.startsWith('"') ? JSON.parse(x) : code[x]))
            .join(''),
        )
      pattern(finish + '_' + name, count, lines)
    }
  }
}
function lab(java, put) {
  const source = java('circuitry', 'augmentation/Augment')
  const chips = [
    ...source.matchAll(/^\s*([A-Z_]+)\("(\w+)", "[^"]+", (\w+), (\d+),\s*"(\w+)", "(\w+)", (\d+), "(\w+)"\)/gm),
  ]
  assert.ok(chips.length >= 6)
  for (const [_, key, title, previous, energy, board, base, count, part] of chips) {
    const need = previous === 'null' ? undefined : 'Circuitry_Chip_' + chips.find((m) => m[1] === previous)[2]
    put('circuitry', 'research_' + key, {
      station: 'Circuitry_Research_Station',
      prerequisite: need,
      energy: +energy,
      input: [
        ['Circuitry_' + board, 1],
        ['Circuitry_' + base, +count],
        ['Circuitry_' + part, 1],
      ],
      output: [['Circuitry_Chip_' + title, 1]],
    })
  }
  const forge = java('circuitry', 'forge/ForgeRecipe')
  const cost = Number(forge.match(/STEP_COST = (\d+)/)[1])
  const metals = quoted(forge.match(/for \(String metal : List.of\(([^)]+)\)/)[1])
  for (const [, name, loop, n, steps, water, charge] of declarations(
    forge,
    'list.add(make(',
    /list.add\(make\("(\w+)"( \+ metal)?, (\d+), (\d+), (\d+),([\s\S]+?)\)\);/g,
  )) {
    for (const metal of loop ? metals : ['']) {
      const input = [...charge.matchAll(/take\("(\w+)"( \+ metal)?, (\d+)\)/g)].map(([, id, add, count]) => [
        'Circuitry_' + id + (add ? metal : ''),
        +count,
      ])
      assert.equal(input.length, 3)
      put('circuitry', 'forge_' + name + metal, {
        station: 'Circuitry_Atomic_Forge',
        energy: cost * steps,
        input: [...input, fluid('Water', water)],
        output: [['Circuitry_' + name + metal, +n]],
      })
    }
  }
}
function processors(java, put) {
  const code = java('circuitry', 'machine/ProcessRecipe')
  const symbols = Object.fromEntries([...code.matchAll(/String (\w+) = "(\w+)";/g)].map(([, k, v]) => [k, v]))
  const split = code.indexOf('> CHILLER =')
  assert.ok(split > 0)
  const passes = {}
  function run(id, station, f, q, src, dst, n, seconds, products, chambers) {
    const input = [fluid(f, q)],
      output = []
    if (src) input.push([src, 1])
    if (dst) output.push([dst, +n])
    output.push(...products)
    put('circuitry', 'fluid_' + id, { station, input, output, seconds: +seconds, chambers })
  }
  const entries = declarations(
    code,
    'new ProcessRecipe("',
    /new ProcessRecipe\("(\w+)", "(\w+)", (\d+), ("?\w*"?), ("?\w*"?), (\d+), ([\d.]+),\s*List.of\(((?:new Product\([^)]+\)(?:, )?)*)\)(?:, (\d+), List.of\(\))?\)/g,
  )
  for (const entry of entries) {
    const [, id, f, q, src, dst, n, t, fluids, min] = entry
    const products = [...fluids.matchAll(/new Product\("(\w+)", (\d+)(?:, (\d+))?\)/g)].map(
      ([, f, q, outlet]) => [...fluid(f, q), null, +outlet || 0],
    )
    const chambers = min ? +min : undefined
    const machine = entry.index > split ? 'Circuitry_Industrial_Chiller' : 'Circuitry_Refinery'
    const item = (x) => symbols[x] ?? JSON.parse(x)
    run(id, machine, f, q, item(src), item(dst), n, t, products, chambers)
    if (min)
      passes[id.toUpperCase()] = { f, q: +q, src: item(src), dst: item(dst), seconds: +t, products, chambers }
  }
  for (const [, id, steps] of declarations(code, 'cascade("', /cascade\("(\w+)", List.of\(([^)]+)\)/g)) {
    const seq = steps.split(', ').map((s) => passes[s])
    const total = (k) => seq.reduce((sum, s) => sum + s[k], 0)
    run(
      id,
      'Circuitry_Refinery',
      seq[0].f,
      total('q'),
      seq[0].src,
      seq.at(-1).dst,
      1,
      total('seconds'),
      seq.flatMap((s) => s.products),
      Math.max(...seq.map((s) => s.chambers)),
    )
  }
}
export function extras(java, put, items) {
  advanced(java, put)
  craft(java, put)
  lab(java, put)
  processors(java, put)
  const polish = java('kinetic', 'workshop/DepotTools')
  const stones = quoted(polish.match(/String stone : List\.of\(([^)]+)\)/)[1])
  const lens = polish.match(/recipes.put\("(\w+)", WorkshopKit.LENS/)[1]
  for (const id of [lens, ...stones.map((s) => 'Rock_' + s + '_Brick')])
    put('kinetic', 'polish_' + id, {
      station: 'Kinetic_Polishing_Cloth',
      input: [[id, 1]],
      output: [[id === lens ? 'Kinetic_Polished_Lens' : id + '_Smooth', 1]],
    })
  for (const { id } of items.filter((i) => i.id.startsWith('Infinite_Canister_'))) {
    const liquid = fluid(id.slice('Infinite_Canister_'.length), 1000)
    const input = [['Infinite_Canister', 1], liquid],
      output = [[id, 1]]
    put('kinetic', 'fill_' + id, { station: 'Kinetic_Spout', input, output })
    put('kinetic', 'empty_' + id, { station: 'Kinetic_Item_Drain', input: output, output: input })
  }
}

function advanced(java, put) {
  const fields = java('circuitry', 'accelerator/FieldDevice')
  const names = Object.fromEntries(
    [...fields.matchAll(/String (\w+) = "(Circuitry_\w+)";/g)].map((m) => [m[1], m[2]]),
  )
  const resolve = (key) => names[key] ?? JSON.parse(key)
  for (const [file, station] of [
    ['Accelerator', 'Circuitry_Field_Accelerator'],
    ['QuantumResearch', 'Circuitry_Quantum_Research'],
  ]) {
    const source = java('circuitry', 'accelerator/' + file)
    for (const [, id, title, first, n, next, output, count, rate, duration, tier] of declarations(
      source,
      'new Process("',
      /new Process\("(\w+)", "([^"]+)", ("?\w+"?), (\d+), ("?\w*"?), ("?\w+"?), (\d+), (\d+), (\d+), (\d+)\)/g,
    )) {
      const input = [[resolve(first), +n]],
        labels = [title, rate + ' E/tick']
      if (resolve(next)) input.push([resolve(next), 1])
      const loop = file === 'Accelerator'
      if (loop)
        labels.push(
          duration + ' laps',
          duration * 4 + '+ sections',
          +duration === 2 ? '1+ detector' : '2+ detectors',
        )
      put('circuitry', 'quantum_' + id, {
        station,
        input,
        output: [[resolve(output), +count]],
        labels,
        seconds: loop ? undefined : +duration,
        prerequisite: [undefined, names.ECHO, names.CORE][+tier],
      })
    }
  }
  const react = java('circuitry', 'reactor/CellReclaimer')
  const products = { FLAKES: 'Star_Flakes', CELL: 'Prism_Cell', RESONANT: 'Resonant_Cell' }
  for (const [, mode, n, addon, out, count, ticks, rate] of declarations(
    react.split('enum Mode {')[1].split(';')[0],
    ', Reactors.',
    /^\s*([A-Z]+)\((\d+), "(\w*)", Reactors\.(\w+), (\d+), (\d+), (\d+)\)/gm,
  )) {
    const input = [['Circuitry_Faded_Cell', +n]]
    if (addon) input.push([addon, 1])
    put('circuitry', 'reclaim_' + mode, {
      station: 'Circuitry_Cell_Reclaimer',
      input,
      output: [['Circuitry_' + products[out], +count]],
      energy: ticks * rate,
      labels: [ticks + ' ticks', rate + ' E/tick'],
    })
  }
  for (const [type, q] of [
    ['Prism', 3600],
    ['Resonant', 7200],
  ]) {
    put('circuitry', 'spend_' + type, {
      station: 'Circuitry_Crystal_Reactor',
      input: [['Circuitry_' + type + '_Cell', 1]],
      output: [['Circuitry_Faded_Cell', 1]],
      labels: [q + ' sparks'],
    })
  }
}
