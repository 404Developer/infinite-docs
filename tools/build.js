import { build } from 'esbuild'
import { cpSync, copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { landscape } from './landscape.js'

mkdirSync('dist', { recursive: true })
cpSync('data/rootstock', 'dist/rootstock', { recursive: true })
cpSync('data/icons', 'dist/icons', { recursive: true })
cpSync('data/glyph', 'dist/glyph', { recursive: true })
cpSync('data/stowage', 'dist/stowage', { recursive: true })
await build({
  loader: { '.lua': 'base64' },
  entryPoints: ['src/app.js', 'src/style.css'],
  outdir: 'dist',
  bundle: true,
  minify: true,
  external: ['*.woff2', '*.svg'],
  target: 'es2022',
  logLevel: 'info',
})
for (const file of ['index.html', 'mark.svg', 'stowage.svg']) copyFileSync('src/' + file, 'dist/' + file)
for (const font of ['inter', 'space-grotesk']) {
  const dir = 'node_modules/@fontsource-variable/' + font + '/'
  copyFileSync(dir + 'files/' + font + '-latin-wght-normal.woff2', 'dist/' + font + '.woff2')
  copyFileSync(dir + 'LICENSE', 'dist/' + font + '-license.txt')
}
copyFileSync('node_modules/lucide/LICENSE', 'dist/lucide-license.txt')
copyFileSync('NOTICE.md', 'dist/NOTICE.md')
writeFileSync('dist/mill.svg', landscape())
