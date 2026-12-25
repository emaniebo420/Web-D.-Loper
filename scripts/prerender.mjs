// Writes the rendered page into dist/index.html, so search engines and link readers
// that do not run JavaScript can read the content. Runs as the last step of `npm run build`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const page = new URL('../dist/index.html', import.meta.url)
const slot = '<div id="root"></div>'

const template = await readFile(page, 'utf8')
if (!template.includes(slot)) {
  throw new Error(`prerender: ${slot} not found in dist/index.html`)
}

const html = render()
// A replacer function keeps "$" sequences in the content from being treated as patterns.
await writeFile(page, template.replace(slot, () => `<div id="root">${html}</div>`))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })

console.log(`prerender: wrote ${html.length} characters of HTML into dist/index.html`)
