// Compares two built galleries pixel by pixel in several modes. Usage: node site/scripts/compare.mjs <refDist> <testDist>
// Fails if any mode differs on more than 0.5% of pixels (font anti-aliasing alone stays far below that).
import { chromium } from "playwright-core"
import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { extname, join, resolve } from "node:path"
import { PNG } from "pngjs"
import pixelmatch from "pixelmatch"

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" }
const serve = (dir) =>
  new Promise((ok) => {
    const s = createServer(async (req, res) => {
      const p = join(dir, decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/\/$/, "/index.html"))
      try {
        const body = await readFile(p)
        res.writeHead(200, { "content-type": types[extname(p)] ?? "application/octet-stream" })
        res.end(body)
      } catch {
        res.writeHead(404)
        res.end()
      }
    }).listen(0, () => ok(s))
  })

const [ref, test] = process.argv.slice(2).map((d) => resolve(d))
const servers = [await serve(ref), await serve(test)]
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const modes = [
  ["theme=light", "light"],
  ["theme=dark", "light"],
  ["accent=baby-blue", "dark"],
  ["theme=light&accent=racing-green&density=compact&expression=expressive", "light"],
  ["theme=dark&accent=canary&motion=fluid", "light"],
]
let failed = false
for (const [q, scheme] of modes) {
  const shots = []
  for (const s of servers) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1 })
    await page.goto(`http://localhost:${s.address().port}/index.html?chrome=0&${q}`)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(400)
    shots.push(PNG.sync.read(await page.screenshot({ fullPage: true })))
    await page.close()
  }
  const [a, b] = shots
  if (a.width !== b.width || a.height !== b.height) {
    console.error(`${q}: page size differs (${a.width}x${a.height} vs ${b.width}x${b.height})`)
    failed = true
    continue
  }
  const n = pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: 0.05 })
  const pct = (100 * n) / (a.width * a.height)
  console.log(`${q}: ${pct.toFixed(3)}% of pixels differ`)
  if (pct > 0.5) failed = true
}
await browser.close()
servers.forEach((s) => s.close())
if (failed) {
  console.error("The installed gallery does not match the reference.")
  process.exit(1)
}
