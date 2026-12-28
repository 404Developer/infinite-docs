import { icon } from './ui.js'

const baseRange = 64
const baseY = 96
const format = new Intl.NumberFormat('en', { maximumFractionDigits: 2 })

export function radioRange(y) {
  return baseRange + 320 * Math.min(1, Math.max(0, (y - baseY) / 223))
}

export function radioDistance(x, z, senderY, receiverY) {
  if (x < 0 || z < 0) return NaN
  return Math.sqrt(x ** 2 + (senderY - receiverY) ** 2 + z ** 2)
}

export const radioNotes = {
  Glyph_Radio: 'By default, two ordinary Radios reach 64 blocks in the same world when both antennas are at Y 96 or lower. The higher antenna sets the range, up to 384 blocks at Y 319. Rain and storms keep this range unless the server changes its storm settings.',
  Glyph_Gilded_Pocket_Terminal: 'With the back free, the built-in radio works like an ordinary Radio. A powered Pocket keeps listening in your hotbar or inventory storage with the screen closed. Removing it stops the session. Returning it to the same player starts a fresh boot unless it was switched off or edited in a Dock.',
  Glyph_Rift_Radio: 'One Rift Radio at either end removes the range limit. It can reach another loaded world on the same server while both computers are active.',
}

export function radioLink(from, to, location, distance, active, higherY = baseY, readings) {
  if (location === 'servers') return 'Radios can’t connect different servers.'
  if (!active) return 'Keep both computers active and both worlds loaded. A Rift Radio can’t wake a computer.'
  const rift = from === 'rift' || to === 'rift'
  if (location === 'worlds') {
    return rift
      ? 'Within range across worlds. One Rift Radio is enough. The distance in modem_message is nil because the event has no sixth value.'
      : 'To reach another world on this server, use a Rift Radio at either end.'
  }
  if (rift) return 'Within range. A Rift Radio at either end reaches any distance in this world.'
  if (!Number.isSafeInteger(higherY)) return 'Enter a whole block Y for each antenna.'
  if (!Number.isFinite(distance) || distance < 0) return 'Enter a distance of zero or more blocks for each axis.'
  if (readings && (readings.length !== 2 || readings.some(n => !Number.isFinite(n) || n < 0)))
    return 'Enter both radio readings in blocks. Each range must be zero or more.'
  const limit = readings ? Math.max(...readings) : radioRange(higherY)
  const result = distance <= limit ? 'Within range.' : 'Out of range.'
  if (distance !== limit && format.format(distance) === format.format(limit)) {
    const side = distance < limit ? 'under' : 'over'
    return result + ' The gap is just ' + side + ' the limit of about ' + format.format(limit) + ' blocks' +
      (readings ? ' for these readings.' : ' at Y ' + higherY + '.')
  }
  const gap = distance === 1 ? '1 block' : format.format(distance) + ' blocks'
  const source = readings ? 'Using the larger reading' : 'At Y ' + higherY
  return result + ' The radios are ' + gap + ' apart. ' + source + ', the link reaches ' + format.format(limit) + ' blocks.'
}

export function radioChoices() {
  return `<div class="glyphChoices">
    <section class="panel padded">
      <img src="./glyph/workshop/Radio.png" width="110" height="110" alt="">
      <h2>Radio</h2><strong>Nearby · One world</strong>
      <p>Two Radios reach 64 blocks at low altitude. Raise one antenna to extend the link up to 384 blocks at Y 319.</p>
      <small>1 Logic Core · 3 Copper Bars · 1 Cyan Crystal</small>
    </section>
    <section class="panel padded">
      <img src="./glyph/workshop/Rift_Radio.png" width="110" height="110" alt="">
      <h2>Rift Radio</h2><strong>Any distance · One server</strong>
      <p>One end is enough. Pair it with an ordinary Radio or another Rift Radio in any loaded world on that server.</p>
      <small>1 Logic Core · 2 Gold Bars · 2 Purple Crystals</small>
    </section>
  </div>`
}

export function radioCheckin() {
  return `<section class="panel padded glyph glyphCheckin" aria-labelledby="checkin-title">
    <div class="checkinHead">
      <div>
        <h2 id="checkin-title">Send a radio check-in</h2>
        <small>Saved shell program · Checked on a Hytale server</small>
      </div>
      <a class="button primary" href="./glyph/examples/checkin.lua" download="checkin.lua">${icon('Download')}Download checkin.lua</a>
    </div>
    <p>Put a Radio on top of each of two nearby Terminals. A Rift Radio works at either end. Keep both computers powered and loaded.</p>
    <ol>
      <li><strong>Save on both computers.</strong> Open the download as text. Enter <kbd>edit checkin.lua</kbd> at each <a href="#guide/glyph-console">prompt</a>. Paste the whole file into the editor and click <strong>Save</strong>. Return to the shell to run it. The editor’s Run button can’t pass the desk ID.</li>
      <li><strong>At the desk</strong>, send <kbd>checkin</kbd>. The desk shows its ID and waits 90 seconds for one report.</li>
      <li><strong>On the sender</strong>, enter the command shown at the desk. For desk #12, send <kbd>checkin 12</kbd>. Look for <samp>Online</samp> at the desk and a receipt on the sender.</li>
    </ol>
    <p><strong>Try a Quarry Rover as sender.</strong> Put a Radio in Cargo slot 1, choose Terminal and send <kbd>equip left 1</kbd> with the <a href="#guide/glyph-equipment">left side free</a>. Save the same file on the Rover. Start the desk again and follow the sender step.</p>
    <p>With two occupied Cargo slots and no fuel, the test Rover reported <samp>Cargo 2/16  Fuel 0</samp> to a desk with a Rift Radio. The desk sent a receipt. The Rover kept its position, ID, fuel and Cargo.</p>
    <p>Use a quiet link. Anyone in range can send a report. Start <kbd>checkin</kbd> at the desk again for each report.</p>
    <details>
      <summary>No receipt after eight seconds?${icon('ChevronDown')}</summary>
      <p>Use the desk’s ID, even if it’s 0. The sender rejects its own ID. Check power, range and the Radio on each computer. If you see <samp>Attach a Radio or Rift Radio first</samp>, send <kbd>peripherals</kbd> and check for a wireless modem.</p>
      <p>Send <kbd>checkin</kbd> at the desk and wait for its ready message before retrying. The program closes the rednet connection it opens. An existing connection stays open.</p>
    </details>
  </section>`
}

export function glyphRadioPlanner() {
  const options = '<option value="radio">Radio</option><option value="pocket">Gilded Pocket Terminal</option><option value="rift">Rift Radio</option>'
  return `<section class="panel padded glyph benchPlanner glyphRadio" data-glyph-radio>
    <h2>Check a radio link</h2>
    <p>New to wireless? <a href="#guide/glyph-wireless">Compare the two Radios and send your first message</a>.</p>
    <p>Choose Gilded Pocket Terminal for its built-in radio. Use the carrier’s position for a <a href="#guide/glyph-pocket">Pocket in inventory storage</a>. For <a href="#guide/glyph-equipment">attachments</a>, select the radio you fitted. A Chime on the back takes the built-in radio’s place until you remove it.</p>
    <div class="benchInputs">
      <label>Sender<select name="sender">${options}</select></label>
      <label>Receiver<select name="receiver">${options}</select></label>
    </div>
    <div class="benchInputs">
      <label>Location<select name="location">
        <option value="local">Same world</option>
        <option value="worlds">Two worlds on this server</option>
        <option value="servers">Different servers</option>
      </select></label>
      <label class="glyphActive"><input type="checkbox" name="active" checked> Both computers active in loaded worlds</label>
    </div>
    <div data-radio-geometry>
      <p>Enter the X and Z gaps and each antenna’s block Y. The straight-line distance includes the height difference. With default settings the higher antenna sets the range, even in a storm.</p>
      <div class="benchInputs">
        <label>X distance in blocks<input type="number" name="x" min="0" step="any" value="${baseRange}"></label>
        <label>Z distance in blocks<input type="number" name="z" min="0" step="any" value="0"></label>
      </div>
      <div class="benchInputs">
        <label>Sender antenna Y<input type="number" name="senderY" step="1" value="${baseY}"></label>
        <label>Receiver antenna Y<input type="number" name="receiverY" step="1" value="${baseY}"></label>
        <label class="glyphRangeSource">Range source<select name="rangeSource">
          <option value="default">Default settings</option>
          <option value="readings">Radio readings</option>
        </select></label>
      </div>
      <div data-radio-readings hidden>
        <p>Run <code>print(radio.getRange())</code> with the Radio wrapped as <code>radio</code> at each end. Enter both readings in blocks. Use fresh readings if the weather changes.</p>
        <p>Try <strong>Storm and rain</strong> for a server with a custom storm range. Swap 16 and 64 to see which reading sets the limit.</p>
        <div class="benchInputs">
          <label>Sender range<input type="number" name="senderRange" min="0" step="any"></label>
          <label>Receiver range<input type="number" name="receiverRange" min="0" step="any"></label>
        </div>
      </div>
      <div class="glyphRadioExamples">
        <button class="button" type="button" data-radio-gap="${baseRange}" data-y="${baseY}">Lowland · 64 blocks</button>
        <button class="button" type="button" data-radio-gap="144" data-y="220">Ridge hop · 144 blocks</button>
        <button class="button" type="button" data-radio-gap="288" data-y="220">End to end · 288 blocks</button>
        <button class="button" type="button" data-radio-gap="480" data-y="217">Three hops · 480 blocks</button>
        <button class="button" type="button" data-radio-gap="1" data-y="${baseY}" data-sender-range="16" data-receiver-range="64">Storm and rain · 16 and 64</button>
      </div>
    </div>
    <p role="status">${radioLink('radio', 'radio', 'local', baseRange, true)}</p>
    <p data-ridge-tip hidden>At Y 220 a powered Terminal halfway along this line can reach both ends. Put a Radio on top and send <kbd>repeat</kbd> there. <a href="#guide/glyph-repeat">Find the weather host over two 144-block hops</a>.</p>
    <p data-hops-tip hidden>The two ends are out of direct range. Put powered Terminals 160 and 320 blocks from the first one, each with a Radio at Y 217. Send <kbd>repeat</kbd> on both and keep all four stations loaded. Rednet can now travel in three hops of 160 blocks. <a href="#guide/glyph-repeat">Add a backup repeater at each stop</a>.</p>
  </section>`
}

export function updateGlyphRadio(panel, example) {
  const field = name => panel.querySelector('[name="' + name + '"]')
  if (example) {
    const custom = example.senderRange !== undefined
    field('rangeSource').value = custom ? 'readings' : 'default'
    if (custom) {
      field('senderRange').value = example.senderRange
      field('receiverRange').value = example.receiverRange
    }
    field('x').value = example.radioGap
    field('z').value = 0
    field('senderY').value = field('receiverY').value = example.y
  }
  const location = field('location').value
  const sender = field('sender').value, receiver = field('receiver').value
  panel.querySelector('[data-radio-geometry]').hidden = location !== 'local' || sender === 'rift' || receiver === 'rift'
  const a = field('senderY').valueAsNumber, b = field('receiverY').valueAsNumber
  const higherY = Number.isSafeInteger(a) && Number.isSafeInteger(b) ? Math.max(a, b) : NaN
  const distance = radioDistance(field('x').valueAsNumber, field('z').valueAsNumber, a, b)
  const readings = field('rangeSource').value === 'readings'
    ? [field('senderRange').valueAsNumber, field('receiverRange').valueAsNumber] : null
  panel.querySelector('[data-radio-readings]').hidden = !readings
  const matchesRoute = (gap, height) => !readings && location === 'local' && sender === 'radio' && receiver === 'radio' &&
    field('active').checked && a === height && b === height && field('x').valueAsNumber === gap && field('z').valueAsNumber === 0
  panel.querySelector('[data-ridge-tip]').hidden = !matchesRoute(288, 220)
  panel.querySelector('[data-hops-tip]').hidden = !matchesRoute(480, 217)
  panel.querySelector('[role=status]').textContent = radioLink(
    sender, receiver, location, distance, field('active').checked, higherY, readings,
  )
}
