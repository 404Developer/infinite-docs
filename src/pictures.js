// Original, schematic ingredient pictures. Colors and silhouettes come only from
// the names present in Infinite recipes. They are not in-game inventory icons.
const hues = {
  Copper: '#ed9262',
  Iron: '#bccbd7',
  Silver: '#e1eef6',
  Gold: '#ffca4f',
  Thorium: '#81d77d',
  Adamantite: '#f66570',
  Prisma: '#56ffed',
  Cobalt: '#5280ee',
  Mithril: '#83cafa',
  Onyxium: '#a16fe2',
  Bronze: '#e5a359',
  Blue: '#438bec',
  Green: '#75b947',
  Red: '#f85b5a',
  Orange: '#ff9d45',
  White: '#e6e5db',
  Black: '#45506a',
  Pink: '#ff81a3',
  Purple: '#b581ee',
  Yellow: '#ffdb4b',
  Cyan: '#45cfdf',
  Lava: '#ff753b',
  Water: '#44b5fb',
  Biofuel: '#8acd44',
  CrudeOil: '#515273',
  HeavyOil: '#8c6991',
  Diesel: '#f6b041',
  Steam: '#cde0ea',
  Naphtha: '#e8dc77',
  Marble: '#dddde3',
  Clay: '#d29783',
  Ice: '#7cc7f2',
  Sand: '#f2ce86',
  Cotton: '#f8efd9',
  Quartzite: '#d9c6b8',
  Wood: '#bd8250',
  Sandstone: '#dfa96d',
  Mud: '#93684f',
  Dirt: '#ae7444',
  Magma: '#9e5e54',
  Slate: '#728295',
  Grass: '#83b94c',
  Chalk: '#e2dfcf',
  Basalt: '#565871',
  Snow: '#f3fbff',
  Charcoal: '#454054',
  Salt: '#eaf3fb',
  Flour: '#fff2c8',
  Wheat: '#ffcc50',
  Corn: '#ffd653',
  Carrot: '#ff892b',
  Chilli: '#ed4531',
  Potato: '#e9ba6d',
  Apple: '#f04841',
  Tomato: '#ed493d',
  Rice: '#ffeec3',
  Pumpkin: '#ff913b',
  Lettuce: '#8dd04b',
}
function material(id) {
  const parts = id.split('_')
  const tint =
    parts.map((k) => hues[k]).find(Boolean) ||
    (/Flower|Crop|Petals/.test(id)
      ? '#c576c1'
      : /Rock|Soil|Rubble|Any_Rock|Furnace/.test(id)
        ? '#8f9bb2'
        : '#c98555')
  const color = tint
  const path = (d, c = color) => '<path fill="' + c + '" d="' + d + '"/>'
  const shade = (d) => path(d, '#10152655')
  const glint = (d) => path(d, '#ffffff6b')
  const block = (c) =>
    path('M3 8 16 2 29 8V24L16 30 3 24Z', c) + glint('M3 8 16 2 29 8 16 14Z') + shade('M16 14 29 8V24L16 30Z')
  let art
  if (id.startsWith('Fluid_'))
    art =
      path('M16 1Q23 11 26 17V24L21 29H11L6 24V17Z') +
      shade('M23 13V22L16 29H22L26 24V17Z') +
      glint('M10 17 15 10V15L11 22H10Z')
  else if (/_Bar_/.test(id))
    art =
      path('M2 18 18 7 27 9 30 16 13 27 2 24Z') +
      shade('M13 27 11 21 27 9 30 16Z') +
      glint('M2 18 18 7 27 9 11 21Z')
  else if (id.startsWith('Ore_'))
    art =
      (parts.length > 2 ? block('#677485') : '') +
      path('M2 21L5 12 12 10 15 6 23 7 29 16 26 23 19 27 8 26Z') +
      shade('M8 26 14 22 18 16 23 7 29 16 26 23 19 27Z') +
      glint('M5 12 12 10 15 6 23 7 14 13 10 17Z')
  else if (/_Crystal_/.test(id))
    art =
      path('M6 10 18 2 26 9 24 22 12 30 6 22Z') +
      shade('M15 14 26 9 24 22 12 30Z') +
      glint('M6 10 18 2 26 9 15 14 12 30Z')
  else if (/_Seeds_|Petals|Spices|Salt|Flour|Dough|Pebbles/.test(id))
    art = [0, 9, 17]
      .map(
        (x, n) =>
          '<g transform="translate(' +
          x +
          ' ' +
          [3, -6, 1][n] +
          ')">' +
          path('M2 24 2 18 8 14 13 19 10 25Z') +
          glint('M2 18 8 14 13 19 6 19Z') +
          '</g>',
      )
      .join('')
  else if (/Flower/.test(id))
    art =
      path('M15 29V12H18V22L25 17V22L18 25V29Z', '#6baf52') +
      path('M8 7H12V3H21V7H25V14H20V18H12V14H8Z') +
      path('M14 8H19V13H14Z', '#ffdf65')
  else if (/Trunk|Planks|Beam|Stick/.test(id))
    art =
      path('M2 18 21 4 29 8 29 14 10 29 2 25Z') +
      glint('M2 18 21 4 29 8 10 22Z') +
      shade('M10 22 29 8V14L10 29Z') +
      path('M4 21 8 23 8 26 4 24Z', '#682d17')
  else if (/_Wheat_|_Corn_|_Rice_/.test(id))
    art =
      path('M6 28 13 14 15 21 26 16 19 24Z', '#5fb252') +
      path('M13 20 10 12 14 13V8L19 9V5L27 3 26 12 20 13 21 17Z') +
      glint('M14 14 25 5 19 14Z')
  else if (/Crop|Fruit/.test(id))
    art =
      path('M14 13 10 3 15 6 17 10 21 3 26 4 23 9Z', '#87c654') +
      path('M6 12 11 9 16 11 23 9 27 14 25 24 19 28 12 28 5 22Z') +
      shade('M24 11 27 14 25 24 19 28 12 28 21 22Z') +
      glint('M10 13H15L11 18H9Z')
  else if (/Bucket|Tankard/.test(id))
    art =
      path('M4 8H28L24 27H8Z', '#99afc3') +
      shade('M16 10 28 8 24 27H16Z') +
      path('M6 10 16 6 26 10 16 14Z', id.includes('Water') ? '#48baf4' : '#414454')
  else if (/Leather|Hide|Bolt|Scrap/.test(id))
    art =
      path('M4 8 10 4 15 8 23 3 29 10 25 16 28 23 17 29 10 25 3 27 7 17Z') +
      shade('M10 25 17 24 25 16 28 23 17 29Z')
  else if (/Food/.test(id))
    art =
      path('M3 15 9 9 18 6 27 9 30 14 27 23 18 26 8 25 3 20Z') +
      glint('M3 15 9 9 18 6 27 9 30 14 18 18 10 18Z') +
      shade('M3 20 17 23 27 18 30 14 27 23 18 26 8 25Z')
  else
    art =
      block() +
      shade(
        /Brick/.test(id)
          ? 'M3 14 16 20 29 14V16L16 22 3 16ZM8 10h2v7H8Zm13 8h2v9h-2Z'
          : 'M4 16h4v3H4Zm5 4h4v4H9Zm12-5h6v3h-6Z',
      )
  return '<svg aria-hidden="true" viewBox="0 0 32 32">' + art + '</svg>'
}
export function picture(item) {
  return (
    '<span class="picture">' +
    (item.reference
      ? material(item.id)
      : '<img alt="" width="64" height="64" loading="lazy" src="./' + (item.mod === 'glyph' ? 'glyph/' : item.mod === 'rootstock' ? 'rootstock/' : 'icons/') + item.id + '.png">') +
    '</span>'
  )
}
