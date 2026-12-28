// Small illustrated emblems for the mod chapters.
const gear = (x, y, r, light, face, edge) => {
  const points = []
  for (let j = 0; j < 8; j++) {
    for (const [angle, length] of [
      [-22.5, 0.72],
      [-14, 0.72],
      [-10, 1],
      [10, 1],
      [14, 0.72],
    ]) {
      const a = ((j * 45 + angle) * Math.PI) / 180
      points.push([Math.round(Math.sin(a) * length * 26), Math.round(Math.cos(a) * length * 26)])
    }
  }
  const shape =
    '<path fill-rule="evenodd" d="M' + points.join('L') + 'Z M-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0"/>'
  return (
    '<g transform="translate(' +
    x +
    ' ' +
    y +
    ') scale(' +
    r +
    ') skewY(-9) scale(.92 1)">' +
    ['#112029', edge, edge, edge, edge, light, face]
      .map(
        (c, j) =>
          '<g fill="' +
          c +
          '" transform="translate(' +
          (5 - j) +
          ' ' +
          (6 - j) +
          ')" stroke="' +
          (j === 0 ? '#0b141f' : c) +
          '" stroke-width="' +
          (j === 0 ? 4 : j === 5 ? 3 : 0.6) +
          '">' +
          shape +
          '</g>',
      )
      .join('') +
    '<circle r="12" stroke="' +
    light +
    '" stroke-width="2" fill="none"/><circle r="16" stroke="' +
    edge +
    '" stroke-width="1" opacity=".65" fill="none"/></g>'
  )
}
const icon = {
  kinetic:
    gear(42, 38, 1.21, '#ffe299', '#efa143', '#a75328') + gear(17, 61, 0.52, '#fff2bb', '#ffc469', '#ad572c'),
  circuitry: `
    <path fill="#0c2332" stroke="#0b1820" stroke-width="5" stroke-linejoin="round" d="m10 22 30-15 30 15v38L40 76 10 60Z"/>
    <path fill="#58ddbd" d="m10 22 30-15 30 15-30 16Z"/>
    <path fill="#127982" d="M10 22 40 38v38L10 60Z"/><path fill="#105360" d="M70 22 40 38v38L70 60Z"/>
    <path fill="#183b4c" d="m14 30 22 11v27L14 56Zm52 0L44 41v27l22-12Z"/>
    <path fill="#8affde" d="M10 22 40 36v4L10 25Zm60 0L40 36v4l30-15Z"/>
    <path fill="#255562" d="M20 21 40 11l20 10-20 11Z"/>
    <path fill="#38e4ba" d="M25 21 40 14l15 7-15 7Z"/>
    <path fill="#99ffdd" d="m28 21 12-5 12 5-12 5Z"/>
    <path fill="#fff3aa" d="m29 40-12 8 8 4-3 8 11-10-7-3Z"/>
    <path stroke="#43ebca" stroke-width="3" d="m49 60 12-6m-12 0 12-6m-12 0 12-6"/>
    <path stroke="#1a8892" stroke-width="3" d="m49 42 12-6"/> `,
  signals: `
    <path fill="#682939" stroke="#131520" stroke-width="5" d="M8 48 39 32 72 48v10L41 75 8 58Z"/>
    <path fill="#ce5853" d="M8 48 39 32 72 48 41 65Z"/>
    <path fill="#ffa27d" d="m8 48 33 14v4L8 51Z"/>
    <path fill="#983e44" d="M14 54 41 67v6L14 60Z"/>
    <path fill="#391f31" d="m17 45 24-9 23 10-23 12Z"/>
    <path fill="#251a2a" d="m24 20 17-10 17 10v26L41 56 24 46Z"/>
    <path fill="#fb6357" d="M27 21 41 14l14 7v21l-14 8-14-8Z"/>
    <path fill="#b93648" d="M41 28 55 21v21l-14 8Z"/>
    <path fill="#ffb17d" d="m27 21 14-7 14 7-14 8Z"/>
    <path fill="#ffefd1" d="m30 21 11-5 7 3-11 5Zm0 5 5 3v11l-5-3Z"/>
    <path stroke="#ff8875" stroke-width="3" d="m11 17 7 6m44 1 7-6M25 5l4 7m25 0 4-7"/> `,
  glyph: `
    <g stroke="#181326" stroke-width="4" stroke-linejoin="round">
      <path fill="#643665" d="M6 18 25 6 74 14V60L55 74 6 65Z"/>
      <path fill="#ffbedf" d="M6 18 25 6 74 14 55 27Z"/>
      <path fill="#c367a0" d="M6 18 55 27V74L6 65Z"/>
      <path fill="#122239" d="M13 27 48 33V60L13 54Z"/>
    </g>
    <path fill="#f093bf" d="M20 17 29 11 60 16 51 22Z"/>
    <path stroke="#e488bd" stroke-width="3" d="m61 35 9-6m-9 13 9-6m-9 13 9-6"/>
    <path fill="none" stroke="#95ffe2" stroke-width="5" d="m20 35 8 8-8 5m11 1 11 2"/>
    <path fill="#ffe2ec" d="m12 58 15 3v4l-15-3Z"/>
    <circle cx="45" cy="65" r="3" fill="#fff4a8"/>`,
  rootstock: `
    <g stroke="#101e20" stroke-width="4" stroke-linejoin="round">
      <path fill="#a95227" d="M11 49 39 37 69 49 59 68 39 78 20 68Z"/>
      <path fill="#ffd36c" d="M11 49 39 37 69 49 39 63Z"/>
      <path fill="none" stroke-width="10" d="M40 50V30"/>
      <path fill="#45965e" d="M40 40 25 39 11 30 6 15 24 16 36 24Z"/>
      <path fill="#69b857" d="M40 34 43 18 55 8 74 5 70 21 57 32Z"/>
    </g>
    <path fill="#e48d35" d="m15 53 22 11v10l-15-8Z"/>
    <path fill="#fff1ac" d="m17 49 13-5 7 4-12 5Zm27 10 11-10 8 1Z"/>
    <path fill="#aadd63" d="m8 17 16 1 11 8 3 11Z"/>
    <path fill="#ceef7b" d="m42 31 3-12 11-9 16-3Z"/>
    <path fill="none" stroke="#bce978" stroke-width="5" stroke-linecap="round" d="M40 49V34l17-14M40 41 25 29"/>
    <path fill="#fff8c7" d="m16 49 8-3 6 3-8 3ZM48 64l8-4-3 6-5 3Z"/>`,
  api: `
    <path d="M37 8 66 22 58 48 37 72 13 44 17 22Z" fill="#492880" stroke="#15192a" stroke-width="5"/>
    <path fill="#9c71fb" d="M37 8 66 22 58 48 37 72 13 44 17 22Z"/>
    <path fill="#7650cf" d="M37 72 31 31 47 27 58 48Z"/>
    <path fill="#b08aff" d="M37 72 13 44 31 31Z"/>
    <path fill="#ead4ff" d="M37 8 17 22 31 31 47 27Z"/>
    <path fill="#c49aff" d="M37 8 66 22 47 27Z"/>
    <path fill="#5a36a0" d="M47 27 66 22 58 48Z"/>
    <path fill="#f7eeff" d="M37 8 31 31 17 22Zm-6 23 16-4-13 7 3 38Z"/>
    <path fill="#e9cfff" d="m62 45 2 7 8 2-8 2-2 8-2-8-8-2 8-2ZM14 6l1 5 5 1-5 2-1 4-2-4-4-2 4-1Z"/>`,
}
export function emblem(mod) {
  return '<svg class="emblem" viewBox="0 0 80 82" aria-hidden="true">' + (icon[mod] || icon.api) + '</svg>'
}
