import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { pathToFileURL } from 'node:url'

const types = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.mp4': 'video/mp4',
  '.md': 'text/plain; charset=utf-8',
}

export function site() {
  return createServer(async (req, res) => {
    const path = req.url.split('?')[0]
    const name = path === '/' ? 'index.html' : path.slice(1)
    const checkin = name === 'glyph/examples/checkin.lua'
    const type = checkin ? 'application/octet-stream' : types[extname(name)]
    if (type && (checkin || /^(?:[\w.-]+|glyph\/Glyph_\w+\.png|glyph\/workshop\/\w+\.(?:png|mp4)|(?:icons|stowage)\/\w+\.png|rootstock\/(?:Plant_(?:Seeds|Crop)_)?Rootstock_\w+\.png)$/.test(name))) {
      try {
        const body = await readFile('dist/' + name)
        res.writeHead(200, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' })
        return res.end(body)
      } catch {}
    }
    res.writeHead(404).end()
  })
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 4173)
  site().listen(port, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + port))
}
