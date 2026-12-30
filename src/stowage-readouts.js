// One front of a four-part Drawer holds eight normal stacks of Copper Ore.
// The water readings follow cell four in FrontTests.
export const frontExamples = [
  { title: 'Start with seven', unit: 'Copper Ore', amount: 7, capacity: 200 },
  { title: 'Take one at the pull', unit: 'Copper Ore', amount: 6, capacity: 200 },
  { title: 'Empty a locked front', unit: 'Copper Ore', amount: 0, capacity: 200, lock: true },
  { title: 'Fill all eight stacks', unit: 'Copper Ore', amount: 200, capacity: 200 },
  { title: 'Water in cell four', unit: 'mB of water', amount: 1234, capacity: 8000 },
  { title: 'Lock and fit Capacity 8', unit: 'mB of water', amount: 1234, capacity: 64000, lock: true, fitted: 1 },
  { title: 'Drain the locked cell', unit: 'mB of water', amount: 0, capacity: 64000, lock: true, fitted: 1 },
]

// Fronts.cell groups decimal digits from the left. The world gauge uses
// eight segments, separately from the placed pack's ten marks.
export function frontReading({ amount, capacity, lock, fitted }) {
  const digits = String(amount).match(/\d{1,2}/g).map(pair =>
    (pair.length === 1 ? 'Digit' : 'Pair') + Number(pair))
  const level = amount <= 0 || capacity <= 0 ? 0 : Math.min(8, 1 + Math.floor(7 * amount / capacity))
  const tiles = [...digits, 'Level' + level]
  if (lock) tiles.push('Lock')
  if (fitted) tiles.push('Fitted' + fitted)
  return { level, tiles }
}
