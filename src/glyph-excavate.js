export function glyphPitResults(drop) {
  return {
    className: 'glyphShell',
    caption: 'Quarry results with two Charcoal, a standard tank and a protected floor',
    headers: ['Command', 'Chest contents and fuel on return'],
    rows: [
      ['excavate 2', `7 ${drop} and 1 spare Charcoal. The Rover returned with 70 fuel and reported “Mined 8 items total.”`],
      ['excavate 3', `17 ${drop} and 1 spare Charcoal. The Rover returned with 62 fuel and reported “Mined 18 items total.”`],
      ['excavate 2 1', `4 ${drop} only. The Rover left the surface intact, kept the spare Charcoal in Cargo and came home with 74 fuel.`],
    ],
  }
}

// Tile numbers follow digging order. The descent and ascent share the starting corner.
const moves = [
  [1, 'Start above the near left corner. The chest is behind the Rover at the same height.'],
  [1, 'Dig down and enter the first block directly below the starting corner.'],
  [2, 'Dig ahead and move forward one block.'],
  [3, 'Turn right, dig and move across to the far right corner.'],
  [4, 'Turn right again and clear the near right corner. All four blocks are now clear.'],
  [1, 'Move across the open row to the first corner, still one block below the start.'],
  [1, 'Climb back up. Try to unload behind the Rover and face forward again.'],
]

export function excavationStep(step) {
  const [at, action] = moves[step]
  const cleared = Math.min(step, 4)
  const cells = [2, 3, 1, 4].map(cell => {
    const rover = cell === at ? '<img src="./glyph/Glyph_Quarry_Rover.png" width="52" height="52" alt="">' : ''
    return `<span class="${cell <= cleared ? 'dug' : 'stone'}${rover ? ' here' : ''}">${cell}${rover}</span>`
  }).join('')
  return `<div class="glyphDigMap" aria-hidden="true">
      <b>↑ Forward</b>${cells}<span class="chest">Storage</span>
    </div>
    <div>
      <strong>Move ${step} of 6 · ${53 - step} fuel</strong>
      <p>${action}</p>
      <p>${cleared} of 4 blocks cleared</p>
    </div>`
}

export function glyphExcavation() {
  return `<section class="panel padded glyph glyphExcavation" data-glyph-excavation>
    <h2>One layer, six moves</h2>
    <p>This route uses <code>excavate 2 1</code>. The final <strong>1</strong> limits the cut to one layer below the Rover. The map looks down on that layer. Move the slider or use the arrow keys to follow the numbered blocks.</p>
    <div class="glyphRoute" role="status">${excavationStep(0)}</div>
    <label>Rover move<input name="move" type="range" min="0" max="6" step="1" value="0"></label>
  </section>`
}

export function updateGlyphExcavation(panel) {
  panel.querySelector('.glyphRoute').innerHTML = excavationStep(panel.querySelector('input').valueAsNumber)
}
