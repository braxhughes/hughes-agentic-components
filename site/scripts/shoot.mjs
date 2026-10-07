// Screenshots the built gallery per section and mode. Usage: node site/scripts/shoot.mjs <outDir> [query...]
import { chromium } from "playwright-core"
import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { extname, join, resolve } from "node:path"
import { mkdirSync } from "node:fs"

const dist = resolve("site/dist")
const out = resolve(process.argv[2] ?? "site/shots")
const queries = process.argv.slice(3).length ? process.argv.slice(3) : ["theme=light", "theme=dark"]
mkdirSync(out, { recursive: true })
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" }
const server = createServer(async (req, res) => {
  const p = join(dist, decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/\/$/, "/index.html"))
  let body
  try { body = await readFile(p) } catch { res.writeHead(404); return res.end() }
  res.writeHead(200, { "content-type": types[extname(p)] ?? "application/octet-stream" }); res.end(body)
}).listen(0)
const port = server.address().port
const exe = process.env.CHROMIUM_PATH || undefined
const browser = await chromium.launch(exe ? { executablePath: exe } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 })
const errors = []
page.on("pageerror", (e) => errors.push(String(e)))
page.on("console", (m) => m.type() === "error" && !/favicon|404/.test(m.text()) && errors.push(m.text()))
for (const q of queries) {
  await page.goto(`http://localhost:${port}/index.html?chrome=0&${q}`)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)
  const tag = q.replace(/[=&]/g, "-")
  for (const s of await page.locator("section[data-section]").all()) {
    const name = (await s.getAttribute("data-section")).toLowerCase().replace(/[^a-z]+/g, "-")
    await s.screenshot({ path: join(out, `${tag}__${name}.png`) })
  }
}
if (process.env.OVERLAYS) {
  await page.goto(`http://localhost:${port}/index.html?chrome=0&theme=${process.env.OVERLAYS}`)
  await page.evaluate(() => document.fonts.ready)
  const shot = async (name) => { await page.waitForTimeout(450); await page.screenshot({ path: join(out, `overlay-${name}.png`) }) }
  const sec = page.locator('section[data-section="Overlays"]')
  await sec.scrollIntoViewIfNeeded()
  await page.getByRole("button", { name: "Open menu" }).click(); await page.keyboard.press("ArrowDown"); await shot("menu"); await page.keyboard.press("Escape")
  await page.getByRole("button", { name: "Hover for tooltip" }).hover(); await shot("tooltip"); await page.mouse.move(0, 0)
  await page.getByRole("button", { name: "Show toast" }).click(); await page.getByRole("button", { name: "Error toast" }).click(); await shot("toast")
  await page.getByRole("button", { name: /Merge/ }).click(); await shot("dialog"); await page.keyboard.press("Escape")
  await page.getByRole("button", { name: /Command palette/ }).click(); await page.keyboard.type("re"); await shot("command"); await page.keyboard.press("Escape")
  await page.getByRole("button", { name: "Open sheet" }).click(); await shot("sheet"); await page.keyboard.press("Escape")
  await page.locator('section[data-section="Form Controls"]').scrollIntoViewIfNeeded()
  await page.getByRole("combobox").first().click(); await shot("select"); await page.keyboard.press("Escape")
}
await browser.close(); server.close()
if (errors.length) { console.error("Page errors:\n" + errors.join("\n")); process.exit(1) }
console.log("ok", out)
