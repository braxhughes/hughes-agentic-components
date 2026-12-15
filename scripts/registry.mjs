#!/usr/bin/env node
// Builds everything agents read, from three sources:
//   registry/items.json   hand-edited: names, files, dependencies, descriptions, notes
//   figma/figma-map.json  Figma component -> code usage and props
//   css/brax.css, css/tailwind.css   generated tokens (scripts/build.py)
// Writes: registry.json (with the tokens, all and agent-skill items), registry/brax/agent/SKILL.md,
// docs/components/<name>.md and llms.txt. Run: node scripts/registry.mjs. CI fails if the outputs drift.
import fs from "node:fs"
import path from "node:path"
import postcss from "postcss"

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8")
const write = (p, s) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true })
  fs.writeFileSync(path.join(ROOT, p), s)
}

export const REPO = "braxhughes/hughes-agentic-components"
const pkg = JSON.parse(read("package.json"))
const TAG = `v${pkg.version}`
const RAW = `https://raw.githubusercontent.com/${REPO}/${TAG}`
const NS_URL = `${RAW}/r/{name}.json`
const GALLERY = "https://claude.ai/code/artifact/8aa8a2e1-d4dc-4f95-8a87-6b85355c50fa"
const FONTS = ["@fontsource-variable/inter", "@fontsource-variable/geist", "@fontsource-variable/geist-mono"]

const src = JSON.parse(read("registry/items.json"))
const figma = JSON.parse(read("figma/figma-map.json"))

// ---------- tokens item: the whole token layer as one shadcn registry:theme item ----------
// shadcn merges `css` into the project's Tailwind CSS file: a rule whose selector already exists
// (":root", ".dark") has its declarations replaced in place, everything else is appended at the end,
// so Brax mode selectors land after the project's default theme and win. `cssVars.theme` goes into
// `@theme inline`, and a registry:theme item makes shadcn overwrite the project's existing values.
function decls(node) {
  const o = {}
  node.each((n) => {
    if (n.type === "decl") o[n.prop] = n.value
  })
  return o
}

function tokensItem() {
  const tw = postcss.parse(read("css/tailwind.css"))
  const brax = postcss.parse(read("css/brax.css"))
  const theme = {}
  const css = {}
  for (const f of FONTS) css[`@import "${f}"`] = {}

  let variant = null
  tw.each((n) => {
    if (n.type !== "atrule") return
    if (n.name === "custom-variant") variant = n.params
    if (n.name === "theme" && n.params === "inline") Object.assign(theme, decls(n))
    // Plain @theme: Tailwind namespaces (radius, text, font, ease) whose values brax.css sets per
    // mode on :root. Self-references keep the utilities reading the live variable.
    if (n.name === "theme" && n.params === "") for (const k of Object.keys(decls(n))) theme[k] = `var(${k})`
  })
  // Tailwind's own defaults are fine for breakpoints; skip them so we do not churn the project's theme.
  for (const k of Object.keys(theme)) if (k.startsWith("--breakpoint-")) delete theme[k]

  const seenAt = new Set()
  brax.each((n) => {
    if (n.type === "rule") {
      css[n.selector] = { ...(css[n.selector] ?? {}), ...decls(n) }
      // Projects that toggle a .dark class (next-themes, shadcn default) get the same dark tokens.
      if (n.selector === '[data-theme="dark"]') css[".dark"] = decls(n)
    } else if (n.type === "atrule") {
      // shadcn merges at-rules with identical params, which would reorder rules. Keep each block
      // separate with an equivalent media query ("all and ...").
      let key = `@${n.name} ${n.params}`
      while (seenAt.has(key)) key = key.replace(`@${n.name} `, `@${n.name} all and `)
      seenAt.add(key)
      const inner = {}
      n.each((r) => {
        if (r.type === "rule") inner[r.selector] = decls(r)
      })
      css[key] = inner
    }
  })
  tw.each((n) => {
    if (n.type === "atrule" && n.name === "utility") css[`@utility ${n.params}`] = decls(n)
  })
  if (variant) {
    // One dark variant for both the data-theme attribute and a .dark class.
    css[`@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *))`] = {}
  }

  return {
    name: "tokens",
    type: "registry:theme",
    title: "Brax tokens",
    description:
      "The Brax token layer: colors, spacing, radius, type, motion and shadows for every mode (theme, accent, density, motion, expression), the type-* utilities and the Geist and Inter fonts. Every @brax component depends on it, so it installs automatically. Replaces the project's default shadcn colors.",
    categories: ["tokens"],
    dependencies: FONTS,
    cssVars: { theme: Object.fromEntries(Object.entries(theme).map(([k, v]) => [k.replace(/^--/, ""), v])) },
    css,
    docs: `Brax tokens were added to your CSS file. Switch modes with attributes on <html> (or any element): data-theme="light|dark", data-accent="orange|canary|racing-green|baby-blue", data-density="comfortable|compact", data-motion="precise|fluid", data-expression="tactile|expressive". Docs for agents: ${RAW}/llms.txt`,
  }
}

// ---------- component items ----------
const figmaFor = (name) => figma.filter((f) => f.registry === `@brax/${name}`)

function componentItem(i) {
  const { notes, ...item } = i
  const deps = new Set(item.registryDependencies ?? [])
  deps.add("@brax/tokens")
  if (item.name !== "utils") deps.add("@brax/utils")
  item.registryDependencies = [...deps].sort((a, b) => (a === "@brax/tokens" ? -1 : b === "@brax/tokens" ? 1 : a.localeCompare(b)))
  const figmaNames = figmaFor(item.name).map((f) => f.name)
  item.meta = { docs: `${RAW}/docs/components/${item.name}.md`, ...(figmaNames.length ? { figma: figmaNames } : {}) }
  return item
}

const components = src.items.map(componentItem)
const tokens = tokensItem()
const uiItems = components.filter((c) => c.type !== "registry:lib")

const skillItem = {
  name: "agent-skill",
  type: "registry:item",
  title: "Brax UI agent skill",
  description:
    "A skill file for Claude Code (.claude/skills) and Codex (.agents/skills) that teaches coding agents how to pick, install and style @brax components. Install it once per project.",
  categories: ["agents"],
  files: [
    { path: "registry/brax/agent/SKILL.md", type: "registry:file", target: "~/.claude/skills/brax-ui/SKILL.md" },
    { path: "registry/brax/agent/SKILL.md", type: "registry:file", target: "~/.agents/skills/brax-ui/SKILL.md" },
  ],
}

const allItem = {
  name: "all",
  type: "registry:item",
  title: "Every Brax component",
  description: "Installs the tokens and every @brax component in one command. Use when starting a new app on the Brax look.",
  categories: ["bundle"],
  registryDependencies: ["@brax/tokens", ...uiItems.map((c) => `@brax/${c.name}`)],
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "brax",
  homepage: `https://github.com/${REPO}`,
  items: [tokens, ...components, allItem, skillItem],
}
write("registry.json", JSON.stringify(registry, null, 2) + "\n")

// ---------- docs for agents ----------
const SETUP = [
  `npx shadcn@latest registry add @brax=${NS_URL}`,
  "npx shadcn@latest add @brax/button      # pulls @brax/tokens and @brax/utils automatically",
  "npx shadcn@latest add @brax/agent-skill # optional: teaches your coding agent these rules",
]

function propsBlocks(file) {
  const text = read(file)
  const lines = text.split("\n")
  const out = []
  for (let i = 0; i < lines.length; i++) {
    if (!/^(export )?type \w+Props\b/.test(lines[i])) continue
    let depth = 0
    const block = []
    for (let j = i; j < lines.length; j++) {
      block.push(lines[j])
      depth += (lines[j].match(/[{(<]/g) ?? []).length - (lines[j].match(/[})>]/g) ?? []).length
      if (depth <= 0 && !/[&|=,]\s*$/.test(lines[j])) {
        i = j
        break
      }
    }
    out.push(block.join("\n"))
  }
  return out
}

function exportsOf(file) {
  const m = read(file).match(/export \{([^}]*)\}/)
  return m ? m[1].split(",").map((s) => s.trim()).filter(Boolean) : []
}

function headerComment(file) {
  return read(file)
    .split("\n")
    .filter((l) => l.startsWith("// "))
    .map((l) => l.slice(3))
    .slice(0, 4)
    .join(" ")
}

const importPath = (file) =>
  file.replace("registry/brax/ui/", "@/components/ui/").replace("registry/brax/components/", "@/components/").replace("registry/brax/lib/", "@/lib/").replace(/\.tsx?$/, "")

for (const c of components) {
  const s = src.items.find((i) => i.name === c.name)
  const file = c.files[0].path
  const f = figmaFor(c.name)
  const md = [
    `# ${c.title} (@brax/${c.name})`,
    "",
    c.description,
    "",
    "## Install",
    "",
    "```bash",
    `npx shadcn@latest add @brax/${c.name}`,
    "```",
    "",
    `Needs the @brax namespace once per project: \`npx shadcn@latest registry add @brax=${NS_URL}\`. Tokens and helpers install automatically.`,
    "",
    "## Import",
    "",
    "```tsx",
    `import { ${exportsOf(file).filter((e) => !e.startsWith("type ")).join(", ")} } from "${importPath(file)}"`,
    "```",
    "",
  ]
  if (f.length) {
    md.push("## Usage", "")
    for (const x of f) md.push(`${x.name}:`, "", "```tsx", x.web, "```", "")
    const rows = f.flatMap((x) => Object.entries(x.props ?? {}).map(([k, v]) => `| ${x.name} | ${k} | \`${v.replace(/\|/g, "\\|")}\` |`))
    if (rows.length) md.push("## Figma property to prop", "", "| Figma component | Figma property | Code |", "|---|---|---|", ...rows, "")
  }
  const pb = propsBlocks(file)
  if (pb.length) md.push("## Props (from source)", "", "```ts", ...pb, "```", "")
  const hc = headerComment(file)
  if (hc) md.push("## Design notes", "", hc, "")
  if (s.notes?.length) md.push("## Rules", "", ...s.notes.map((n) => `- ${n}`), "")
  md.push(
    "## Dependencies",
    "",
    `- npm: ${(c.dependencies ?? []).map((d) => `\`${d}\``).join(", ") || "none"}`,
    `- registry: ${c.registryDependencies.map((d) => `\`${d}\``).join(", ")}`,
    "",
    `Source: [${file}](https://github.com/${REPO}/blob/${TAG}/${file})`,
    "",
  )
  write(`docs/components/${c.name}.md`, md.join("\n"))
}

const byCat = {}
for (const c of uiItems) (byCat[c.categories[0]] ??= []).push(c)
const CAT_TITLES = {
  actions: "Actions",
  forms: "Forms",
  overlays: "Overlays",
  feedback: "Feedback",
  navigation: "Navigation",
  layout: "Layout",
  "data-display": "Data display",
  "agent-ui": "Agent UI",
}

const RULES = [
  "Install components with the shadcn CLI. Do not copy code from the gallery or rewrite a component that exists here.",
  "Style only with Brax token classes: bg-accent, text-muted-foreground, p-brax-4, gap-brax-3, rounded-control-lg, rounded-container, type-body-small, type-label-mono, shadow-brax-overlay, duration-(--duration-fast), ease-standard. No raw hex, px spacing or ms durations.",
  "Pick a variant or tone instead of overriding colors. Button: primary, accent, secondary, outline, ghost, destructive. Badge and Alert: tone.",
  "One primary or accent action per view.",
  "Wrap Input, Textarea and Select in Field for the label and error.",
  "Switch modes with data-theme, data-accent, data-density, data-motion and data-expression on <html> or any element. Do not hand-write dark styles; the tokens already change.",
  "Mount <Toaster /> and <TooltipProvider> once near the app root.",
  "Icons: lucide-react at the default stroke width.",
  "If no component fits, compose existing ones and tokens, or ask. Do not invent new variants.",
]

const llms = [
  "# Hughes Agentic Components",
  "",
  "> The Brax Design System as an installable shadcn registry: tokens plus 38 React components (Tailwind v4, Base UI) for agent and operator apps. Figma is the source of truth.",
  "",
  "Setup in a React + Tailwind v4 project that has a components.json (shadcn init):",
  "",
  "```bash",
  ...SETUP,
  "```",
  "",
  "Use it for React apps on Tailwind CSS v4. Do not use it for Vue, Svelte, React Native or Tailwind v3 projects. SwiftUI and Jetpack Compose tokens live in the same repo (swift/, android/) without components.",
  "",
  "## Rules for agents",
  "",
  ...RULES.map((r) => `- ${r}`),
  "",
  "## Components",
  "",
  ...Object.entries(CAT_TITLES).flatMap(([k, t]) =>
    byCat[k] ? [`### ${t}`, "", ...byCat[k].map((c) => `- [@brax/${c.name}](${RAW}/docs/components/${c.name}.md): ${c.description}`), ""] : [],
  ),
  "## Other items",
  "",
  `- [@brax/tokens](${RAW}/r/tokens.json): ${tokens.description}`,
  `- @brax/all: ${allItem.description}`,
  `- @brax/agent-skill: ${skillItem.description}`,
  `- [@brax/utils](${RAW}/docs/components/utils.md): ${components.find((c) => c.name === "utils").description}`,
  "",
  "## More",
  "",
  `- [Registry index](${RAW}/r/registry.json)`,
  `- [Figma to code map](${RAW}/figma/figma-map.json): every Figma component with its import, usage and props`,
  `- [README](https://github.com/${REPO}/blob/${TAG}/README.md)`,
  `- [Gallery](${GALLERY}): every component in every mode`,
  "",
].join("\n")
write("llms.txt", llms)

const skill = [
  "---",
  "name: brax-ui",
  "description: Use for any UI work in a project that installs components from the @brax shadcn registry (Hughes Agentic Components / Brax Design System). Covers picking a component, installing it, styling with Brax tokens and switching modes.",
  "---",
  "",
  "# Brax UI",
  "",
  `This project uses the Brax Design System from the @brax shadcn registry (${TAG}). Components are installed into the project as source; tokens live in the project's main CSS file.`,
  "",
  "## Before you write UI",
  "",
  "1. Check what is already installed: `components/ui/` and `components/`.",
  "2. Pick from the list below. Read a component's doc before using it for the first time (URL pattern below).",
  "3. Install what is missing: `npx shadcn@latest add @brax/<name>` (add several at once). If the CLI says the namespace is unknown, run:",
  `   \`npx shadcn@latest registry add @brax=${NS_URL}\``,
  "",
  "## Rules",
  "",
  ...RULES.map((r) => `- ${r}`),
  "",
  "## Components",
  "",
  "| Name | Use for |",
  "|---|---|",
  ...uiItems.map((c) => `| @brax/${c.name} | ${c.description.replace(/\|/g, "/")} |`),
  "",
  `Docs: ${RAW}/docs/components/<name>.md. Full index: ${RAW}/llms.txt`,
  "",
  "## Done means",
  "",
  "- The project typechecks and builds.",
  "- No raw hex colors, px spacing or ms durations were added.",
  "- You looked at the result in light and dark.",
  "",
].join("\n")
write("registry/brax/agent/SKILL.md", skill)

// ---------- gallery catalog (same names, descriptions and usage the agents see) ----------
const catalog = {
  version: TAG,
  repo: REPO,
  setup: SETUP.map((l) => l.replace(/\s+#.*$/, "")),
  llms: `${RAW}/llms.txt`,
  items: uiItems.map((c) => ({
    name: c.name,
    title: c.title.replace(/\s*\(.*\)$/, ""),
    description: c.description,
    category: c.categories[0],
    usage: figmaFor(c.name).map((x) => x.web),
  })),
}
write("site/catalog.json", JSON.stringify(catalog, null, 2) + "\n")

console.log(`registry.json: ${registry.items.length} items; docs/components: ${components.length}; llms.txt; SKILL.md (${TAG})`)
