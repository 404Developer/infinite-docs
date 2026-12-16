// Draw the guide's illustration from geometric primitives. No image inputs.
export function landscape() {
  let seed = 44
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pick = (a) => a[Math.floor(random() * a.length)]
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 360"><defs>'
  function gradient(id, colors, radial = false) {
    const kind = radial ? 'radialGradient' : 'linearGradient'
    svg +=
      '<' +
      kind +
      ' id="' +
      id +
      '" ' +
      (radial ? '' : 'x2="0" y2="1"') +
      '>' +
      colors
        .map(
          (c, n) =>
            '<stop offset="' +
            n / (colors.length - 1) +
            '" stop-color="' +
            c +
            '" stop-opacity="' +
            (id === 'horizon' && n === 2 ? 0 : 1) +
            '"/>',
        )
        .join('') +
      '</' +
      kind +
      '>'
  }
  gradient('sky', ['#0b192d', '#19435a', '#528688', '#f1b66e'])
  gradient('horizon', ['#ffca79', '#fdac63', '#325868'], true)
  gradient('sun', ['#ffffdb', '#ffcf77'])
  gradient('fall', ['#53ead3', '#2195ae', '#133958'])
  gradient('ground', ['#204053', '#0b1220'])
  svg += '</defs>'
  const rect = (x, y, w, h, c) => {
    svg +=
      '<rect x="' +
      Math.round(x) +
      '" y="' +
      Math.round(y) +
      '" width="' +
      Math.round(w) +
      '" height="' +
      Math.round(h) +
      '" fill="' +
      c +
      '"/>'
  }
  const p = (points, c) => {
    svg += '<path fill="' + c + '" d="M' + points + 'Z"/>'
  }
  const circle = (x, y, r, c) => {
    svg += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'
  }
  const g = (t, alpha = 1) => {
    svg += '<g transform="' + t + '" opacity="' + alpha + '">'
  }
  const end = () => {
    svg += '</g>'
  }
  const local = (x, y, s = 1, a = 1) => g('translate(' + x + ' ' + y + ') scale(' + s + ')', a)
  const glow = (x, y, r, c) => {
    for (const ratio of [1, 0.72, 0.48]) {
      local(x, y, 1, 0.085)
      circle(0, 0, Math.round(ratio * r), c)
      end()
    }
  }
  rect(0, 0, 800, 360, 'url(#sky)')
  local(566, 193, 1, 0.66)
  circle(0, 0, 240, 'url(#horizon)')
  end()

  for (let n = 0; n < 178; n++) {
    const x = Math.floor(random() * 800),
      y = Math.floor(random() * 169)
    const size = pick([1, 1, 1, 1, 2, 2, 3])
    local(x, y, 1, 0.32 + 0.15 * (n % 5))
    if (size === 3) p('0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1', '#fef7cd')
    else rect(0, 0, size, size, '#dcfffe')
    end()
  }
  glow(586, 132, 89, '#ffea98')
  circle(586, 132, 51, 'url(#sun)')
  for (const [x, y, s] of [
    [172, 126, 1],
    [202, 156, 0.6],
    [515, 105, 0.48],
    [609, 125, 1],
    [630, 147, 0.6],
    [292, 144, 0.55],
    [342, 63, 0.34],
    [110, 92, 0.55],
  ]) {
    local(x, y, s, 0.65)
    p('0 0h24v-4h20v-5h41v6h26v3h41v2h-20v2h-95v-1h-37', '#ffdfaa')
    rect(24, 5, 58, 2, '#efb582')
    end()
  }
  // Ridges recede from deep spruce to pale blue.
  function ridge(x, y, w, h, c1, c2, ice) {
    local(x, y)
    const b = Math.round(w / 7),
      a = Math.round(h / 6)
    g('scale(' + b + ' ' + a + ')')
    p('0 0L2.1 2.4L3 2.3L7 6H-8L-5 4L-4 4L-2 1.7L-1.6 1.8', c1)
    p('0 0L-1 2L-1.7 2.9L-1.5 2.8L-2.8 5L-3 4.5L-5 6H-8L-5 4L-4 4L-2 1.7L-1.6 1.8', c2)
    if (ice) p('0 0L1.6 1.9L.55 1.2L.3 1.6L0 1L-.6 1.8L-.5 1.2L-2.5 2.5L-2 1.7L-1.6 1.8', ice)
    end()
    end()
  }
  for (const [x, y, w] of [
    [90, 149, 145],
    [204, 119, 120],
    [260, 136, 144],
    [322, 96, 125],
    [448, 120, 190],
    [629, 153, 120],
    [710, 78, 172],
    [788, 126, 100],
  ])
    ridge(x, y, w, 275 - y, '#54828c', '#356280', '#91b7b5')
  for (const [x, y, w] of [
    [190, 166, 166],
    [275, 143, 136],
    [390, 146, 117],
    [524, 155, 141],
    [653, 142, 127],
    [764, 111, 160],
  ])
    ridge(x, y, w, 290 - y, '#37566e', '#274966')
  for (const y of [222, 252, 293]) {
    const color = y === 222 ? '#21465b' : y === 252 ? '#16344a' : '#102438'
    for (let x = 0; x < 845; x += 6) {
      const h = Math.round(y + Math.sin(x * 0.03) * 12 + Math.cos(x * 0.062) * 6 - 11 * random())
      rect(x, h, 7, 365 - h, color)
      p(x + ' ' + h + 'l3 -' + Math.round(16 * random()) + 'L' + (x + 7) + ' ' + h, color)
    }
  }
  function pine(x, y, s, shade = false) {
    local(x, y, s)
    rect(-3, -47, 6, 47, '#18232e')
    for (let n = 0; n < 4; n++) {
      const a = 1 - 0.15 * n
      local(0, -n * 13, a)
      p('0 -47L-9 -30h3l-12 13h4l-8 8h12v-3h5v3h17v-2h9l-9 -10h4L6 -32h3', shade ? '#122736' : '#0c3543')
      p('0 -47L-9 -30h3l-12 13h4l-8 8h9v-3h4l7 -6h-6l8 -9h-4l4 -5', shade ? '#1b4051' : '#207166')
      p('0 -47L-9 -30l7 -5L-6 -25l-4 2L-18 -17l7 -2l8 -9h-3', shade ? '#29586a' : '#54a97a')
      end()
    }
    end()
  }
  for (let i = 0; i < 27; i++)
    pine(Math.round(102 + random() * 685), 258, Math.round(2 + random() * 5) * 0.1, true)
  // Iron railway viaduct with lamps and sleepers.
  for (let x = 145; x < 785; x += 58) {
    local(x, 242)
    p('0 0h58v13h-11l-8 9v98H21V22l-9 -9H0', '#101c30')
    p('18 8h20v7H18zM21 16h6v85h-6', '#345064')
    p('0 1l14 9l8 -9zM58 1L46 10L36 1z', '#5b8284')
    rect(0, -6, 58, 5, '#95573b')
    rect(0, -7, 58, 2, '#e4a35e')
    rect(0, -17, 58, 2, '#162d3f')
    for (let j = 0; j < 4; j++) rect(j * 15, -17, 2, 12, '#192a3a')
    rect(2, -21, 3, 15, '#111d2c')
    rect(1, -24, 5, 5, '#ffcc72')
    glow(3, -22, 12, '#ffb545')
    end()
  }
  function island(x, y, w, h) {
    local(x, y)
    rect(0, 0, w, h, 'url(#ground)')
    for (let j = 0; j < w - 12;) {
      const d = pick([13, 17, 21]),
        dy = Math.round(random() * 15)
      rect(j, -dy, d, dy + 17, pick(['#533e39', '#403332', '#594239']))
      rect(j, 17, d, Math.round(random() * 55), pick(['#1d3040', '#132535', '#192d42', '#101e32']))
      rect(j, -dy - 6, d, 10, '#17554d')
      rect(j, -dy - 9, d, 5, pick(['#54ba81', '#2d9674', '#318776']))
      rect(j + 1, -dy - 11, d - 4, 3, '#a2c967')
      if (random() > 0.45) rect(j + 3, dy + 18, 3, Math.round(random() * 45), '#266053')
      if (random() > 0.55) rect(j + 9, dy + 26, 4, 4, '#558c75')
      j += d
    }
    end()
  }
  island(228, 266, 90, 99)
  pine(279, 251, 0.85)
  pine(251, 252, 0.47)
  island(667, 221, 153, 155)
  pine(733, 201, 1.34)
  pine(756, 207, 0.97, true)
  pine(686, 209, 0.76)
  island(355, 271, 242, 105)
  island(322, 285, 73, 79)
  for (let j = 0; j < 2; j++) {
    const x = 381 + 165 * j,
      y = j ? 256 : 270
    rect(x, y, 25, 100, 'url(#fall)')
    for (let k = 0; k < 10; k++) rect(x + random() * 23, y + random() * 35, 1, 14 + random() * 38, '#56c9da')
    rect(x, y, 25, 4, '#88fcdb')
  }
  pine(359, 265, 0.87)
  pine(337, 275, 0.55)
  // The mill, a stone foundation and an attached boiler house.
  const iron = '#192436',
    shadow = '#2e3140',
    gold = '#f5b759',
    brick = '#a44b2a'
  function window(x, y, w, h) {
    local(x, y)
    rect(-3, -3, w + 6, h + 6, iron)
    rect(-4, h + 2, w + 8, 3, '#805441')
    rect(0, 0, w, h, '#ff973d')
    rect(1, 0, w - 3, h * 0.68, '#ffe095')
    rect(w / 2 - 1, -1, 2, h + 2, '#a24b24')
    rect(0, h * 0.48, w, 2, '#a24b24')
    glow(w / 2, h / 2, w * 1.6, '#ff9c2d')
    end()
  }
  function stack(x, y, s) {
    local(x, y, s)
    for (let j = 0; j < 7; j++) {
      local(8 + j * j, -11 - j * 10, 1, 0.36 - j * 0.045)
      rect(0, -5, 11 + j * 3, 9 + j, '#a0c1c9')
      rect(5, -10, 9, 7, '#a0c1c9')
      end()
    }
    rect(0, 2, 23, 103, iron)
    rect(3, 2, 16, 103, '#425369')
    rect(16, 2, 4, 103, '#885747')
    for (let j = 0; j < 5; j++) {
      rect(-2, j * 21, 27, 7, '#553631')
      rect(-2, j * 21, 27, 3, '#d37a3d')
      rect(14, j * 21, 9, 3, '#ffce7c')
    }
    end()
  }
  stack(564, 132, 0.7)
  stack(526, 86, 1.04)
  rect(476, 173, 91, 84, iron)
  rect(499, 176, 65, 77, '#394156')
  for (let j = 0; j < 5; j++) rect(495, 181 + 14 * j, 69, 2, '#1c2d43')
  for (let j = 0; j < 3; j++) window(512 + j * 17, 188, 9, 17)
  p('469 180l31 -30h57l20 30', iron)
  p('501 150h53l17 24h-79', brick)
  for (let j = 0; j < 4; j++) rect(500 - j * 2, 150 + j * 7, 54 + j * 6, 3, '#dd723d')
  rect(491, 174, 84, 3, '#feb854')
  rect(532, 215, 50, 43, iron)
  rect(536, 219, 44, 39, '#425064')
  for (let i = 0; i < 3; i++) window(542 + i * 12, 226, 6, 12)
  for (let i = 0; i < 2; i++) {
    local(565 + i * 10, 203 - i * 8)
    p('0 0h17l8 8v38l-8 8h-16v-9h12l3 -3V12l-3 -3H0', iron)
    p('0 2h16l7 7v35l-7 7H0v-5h14l4 -4V11l-4 -4H0', '#c16a39')
    rect(0, 2, 16, 2, '#ffcc79')
    rect(21, 10, 2, 34, '#ffc171')
    end()
  }
  rect(416, 122, 85, 140, iron)
  rect(421, 125, 52, 130, '#374966')
  rect(473, 122, 24, 131, '#72433b')
  for (let i = 0; i < 8; i++) rect(419, 127 + i * 16, 78, 3, '#202737')
  for (let i = 0; i < 3; i++) rect(423 + i * 24, 157, 6, 97, '#202738')
  p('401 128l35 -61h29l45 61', iron)
  p('410 122l30 -54h23l39 54', brick)
  p('460 70l4 53h38l-39 -55', '#d3723e')
  for (let i = 0; i < 6; i++) rect(437 - 5 * i, 72 + i * 9, 30 + 11 * i, 3, '#e68946')
  rect(404, 123, 102, 5, gold)
  rect(447, 43, 5, 30, iron)
  p('450 44l31 7l-31 7', '#4fdbc3')
  window(478, 160, 11, 22)
  window(478, 208, 11, 19)
  rect(400, 190, 110, 10, iron)
  rect(400, 191, 110, 3, '#c07b42')
  for (let x = 404; x < 510; x += 13) rect(x, 174, 3, 17, iron)
  rect(400, 174, 110, 3, iron)
  // Front gable and a lit door.
  rect(393, 215, 76, 49, iron)
  rect(397, 215, 66, 42, '#495163')
  p('381 217l33 -34h34l31 34', iron)
  p('391 212l27 -25h28l23 25', '#a75236')
  for (let i = 0; i < 4; i++) rect(415 - i * 6, 188 + i * 7, 32 + i * 12, 3, '#f49645')
  rect(386, 215, 88, 3, gold)
  window(403, 228, 10, 16)
  window(446, 228, 10, 16)
  rect(419, 225, 22, 38, iron)
  rect(423, 228, 14, 32, '#ff9f41')
  rect(424, 229, 12, 17, '#ffe58d')
  rect(429, 226, 2, 34, brick)
  for (let n = 0; n < 4; n++) {
    rect(414 - n * 3, 258 + n * 5, 32 + n * 6, 6, '#243044')
    rect(414 - n * 3, 258 + n * 5, 32 + n * 6, 2, '#986247')
  }
  // Four linen sails with timber braces.
  local(444, 133)
  circle(0, 0, 22, iron)
  circle(0, 0, 17, '#976543')
  for (let n = 0; n < 4; n++) {
    g('rotate(' + (31 + n * 90) + ')')
    p('-7 -104H20L17 -29H-7', iron)
    p('-4 -101H17L14 -32H-4', '#ffdb88')
    p('5 -101H17L14 -32H6', '#ffecca')
    rect(-6, -104, 5, 100, '#793d28')
    rect(-6, -104, 2, 100, '#ffa651')
    for (let j = 0; j < 6; j++) rect(-5, -102 + 14 * j, 25 - j, 2, '#a26038')
    rect(8, -99, 1, 66, '#ca8f54')
    end()
  }
  circle(0, 0, 14, iron)
  circle(0, 0, 11, gold)
  circle(0, 0, 8, brick)
  circle(0, 0, 4, '#ffe582')
  end()
  // Overshot wheel beside the mill.
  local(504, 241)
  circle(0, 0, 40, iron)
  for (let n = 0; n < 12; n++) {
    g('rotate(' + n * 30 + ')')
    rect(-3, -37, 6, 37, '#ab5a36')
    rect(-9, -43, 18, 9, '#873f27')
    rect(-9, -43, 18, 3, '#e7964c')
    end()
  }
  svg +=
    '<circle r="31" fill="none" stroke="#d57833" stroke-width="5"/><circle r="28" fill="none" stroke="#ffb454" stroke-width="2"/>'
  circle(0, 0, 13, iron)
  circle(0, 0, 9, '#cf7045')
  circle(0, 0, 6, '#52eedc')
  end()
  pine(611, 297, 0.74, true)
  pine(628, 299, 0.55)
  pine(304, 322, 0.74, true)
  for (let x = 1; x < 860; x += 47) {
    const y = Math.round(336 + Math.cos(x * 0.045) * 16)
    island(x, y, 55, 70)
    if (x > 646 || x < 286) pine(x, y - 9, 0.5 + random(), true)
  }
  return svg + '</svg>'
}
