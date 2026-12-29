import assert from 'node:assert/strict'
import { isDeepStrictEqual } from 'node:util'
import { tinkering } from '../src/stowage-paths.js'

const positive = n => Number.isSafeInteger(n) && n > 0
const identifier = value => typeof value === 'string' && /^[\w.-]+$/.test(value)

// A separate recipe is named by its file, not by its product. Keep each recipe
// under its primary output. A secondary product never generates another bill.
export function addRecipes(rows, entries) {
  const byId = new Map(rows.map(row => [row.id, row]))
  const seen = new Set()
  for (const { key, owner, recipe } of entries) {
    assert.ok(!seen.has(key), 'Duplicate Stowage recipe ' + key)
    seen.add(key)
    // A new cost, probability or item variant needs review before the guide
    // can represent the result as a guaranteed stack.
    function checkFields(value, fields) {
      for (const field of Object.keys(value))
        assert.ok(fields.includes(field), key + ' unsupported recipe field ' + field)
    }
    checkFields(recipe, ['Input', 'Output', 'PrimaryOutput', 'OutputQuantity', 'BenchRequirement', 'TimeSeconds'])
    const { Input, Output, PrimaryOutput, OutputQuantity, BenchRequirement, TimeSeconds } = recipe
    const stack = (part, output = false) => {
      checkFields(part, ['ItemId', 'ResourceTypeId', 'Quantity'])
      const { ItemId, ResourceTypeId, Quantity = 1 } = part
      assert.ok(positive(Quantity) && (ItemId === undefined) !== (ResourceTypeId === undefined) &&
        identifier(ItemId ?? ResourceTypeId) && (!output || ItemId), key + (output ? ' invalid output' : ' invalid ingredient'))
      if (ItemId?.startsWith('Stowage_'))
        assert.ok(byId.has(ItemId), key + (output ? ' unknown output ' : ' unknown ingredient ') + ItemId)
      return [ItemId ?? 'Any_' + ResourceTypeId, Quantity]
    }

    assert.ok(Array.isArray(BenchRequirement) && BenchRequirement.length, key + ' unsupported bench')
    const stations = BenchRequirement.map(bench => {
      checkFields(bench, ['Type', 'Id', 'Categories', 'RequiredTierLevel'])
      const { Type, Id, Categories = [], RequiredTierLevel } = bench
      assert.ok(identifier(Type) && identifier(Id) && Array.isArray(Categories) && Categories.every(identifier),
        key + ' invalid station')
      const station = { id: Id, type: Type, categories: Categories }
      if (RequiredTierLevel !== undefined) {
        assert.ok(Number.isSafeInteger(RequiredTierLevel) && RequiredTierLevel >= 0, key + ' invalid station tier')
        station.tier = RequiredTierLevel
      }
      return station
    })
    assert.ok(Array.isArray(Input) && Input.length, key + ' missing recipe inputs')
    const inputs = Input.map(part => stack(part))
    const outputs = Output ?? (PrimaryOutput ? [PrimaryOutput] : owner ? [{ ItemId: owner, Quantity: OutputQuantity }] : [])
    assert.ok(Array.isArray(outputs) && outputs.length, key + ' missing recipe output')
    const [[id, output], ...also] = outputs.map(part => stack(part, true))
    assert.ok(!owner || owner === id, key + ' inline output must match ' + owner)
    assert.ok(byId.has(id), key + ' unknown output ' + id)
    if (PrimaryOutput) assert.deepEqual(stack(PrimaryOutput, true), [id, output], key + ' mismatched primary output')
    if (OutputQuantity !== undefined)
      assert.equal(OutputQuantity, output, key + ' conflicting output quantities')
    const row = byId.get(id)
    if (owner && !row.inputs && !row.paths && !also.length && TimeSeconds === undefined &&
        isDeepStrictEqual(stations, [tinkering])) {
      if (output !== 1) row.output = output
      row.inputs = inputs
      continue
    }
    const path = { key, inputs, output, stations }
    if (TimeSeconds !== undefined) {
      assert.ok(Number.isFinite(TimeSeconds) && TimeSeconds >= 0, key + ' invalid duration')
      path.seconds = TimeSeconds
    }
    if (also.length) {
      path.also = also
      for (const [part] of also) {
        if (byId.has(part)) (byId.get(part).byproductOf ??= []).push(id)
      }
    }
    row.paths ??= []
    row.paths.push(path)
  }
}
