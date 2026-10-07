import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Gallery for the component registry. Same import aliases a shadcn project uses.
export default defineConfig({
  root: r("."),
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@\/lib\//, replacement: r("../registry/brax/lib/") },
      { find: /^@\/components\/ui\//, replacement: r("../registry/brax/ui/") },
      { find: /^@\/components\//, replacement: r("../registry/brax/components/") },
    ],
  },
  build: { outDir: r("dist"), emptyOutDir: true },
})
