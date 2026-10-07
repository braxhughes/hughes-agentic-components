#!/usr/bin/env bash
# Installs every registry item into a fresh Vite + React project the way a real project would
# (shadcn add @brax/<name>), adds the packed token package, then typechecks and builds the gallery there.
set -euo pipefail

REPO="$(cd "$(dirname "$0")/../.." && pwd)"
WORK="${1:-$(mktemp -d)}"
PORT=8765
mkdir -p "$WORK"
# In GitHub Actions, surface the failing command as an annotation.
trap 'rc=$?; [ -n "${GITHUB_ACTIONS:-}" ] && echo "::error::consumer-test failed (exit $rc) at line $LINENO: $BASH_COMMAND"' ERR

cd "$REPO"
npm pack --pack-destination "$WORK" >/dev/null
TGZ="$(ls "$WORK"/brax-design-system-*.tgz)"

python3 -m http.server "$PORT" --directory "$REPO/r" >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT

APP="$WORK/app"
mkdir -p "$APP/src"
cd "$APP"
cat > package.json <<'EOF'
{ "name": "brax-consumer-test", "private": true, "type": "module" }
EOF
cat > tsconfig.json <<'EOF'
{ "compilerOptions": { "target": "ES2022", "lib": ["DOM", "DOM.Iterable", "ES2022"], "jsx": "react-jsx", "module": "ESNext",
  "moduleResolution": "bundler", "strict": true, "noEmit": true, "skipLibCheck": true, "types": [], "paths": { "@/*": ["./src/*"] } },
  "include": ["src"] }
EOF
cat > components.json <<EOF
{
  "\$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-maia",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/index.css", "baseColor": "neutral", "cssVariables": true, "prefix": "" },
  "iconLibrary": "lucide",
  "aliases": { "components": "@/components", "utils": "@/lib/utils", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" },
  "registries": { "@brax": "http://localhost:$PORT/{name}.json" }
}
EOF
cat > src/index.css <<'EOF'
@import "tailwindcss";
@import "@brax/design-system/css/brax.css";
@import "@brax/design-system/css/tailwind.css";
EOF
printf 'declare module "*.css"\n' > src/env.d.ts
cat > vite.config.ts <<'EOF'
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
export default defineConfig({ plugins: [react(), tailwindcss()], resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } } })
EOF
printf '<!doctype html><html><head><meta charset="utf-8"></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n' > index.html

npm i --no-audit --no-fund react@19 react-dom@19 @types/react@19 @types/react-dom@19 typescript vite@8 @vitejs/plugin-react@6 tailwindcss@4 @tailwindcss/vite@4 "$TGZ" >/dev/null

NAMES=$(node -e 'console.log(require(process.argv[1]).items.map(i => "@brax/" + i.name).join(" "))' "$REPO/registry.json")
# shellcheck disable=SC2086
npx -y "shadcn@$(node -p 'require(process.argv[1]).devDependencies.shadcn' "$REPO/package.json")" add $NAMES -y --overwrite

# Installed files must match the registry sources byte for byte.
for f in $(cd "$REPO/registry/brax" && find ui components lib -type f); do
  case "$f" in
    ui/*) dest="src/components/$f" ;;
    components/*) dest="src/$f" ;;
    lib/*) dest="src/$f" ;;
  esac
  cmp -s "$REPO/registry/brax/$f" "$dest" || { echo "Installed $dest differs from registry/brax/$f"; exit 1; }
done

sed 's#import "./app.css"#import "./index.css"#' "$REPO/site/main.tsx" > src/main.tsx
npx tsc -p .
npx vite build
for cls in type-label-mono shadow-brax-overlay inset-shadow-brax-press rounded-control-lg; do
  grep -q "$cls" dist/assets/*.css || { echo "Missing $cls in built CSS"; exit 1; }
done
echo "consumer test passed: $(echo $NAMES | wc -w) items installed, typechecked and built"
