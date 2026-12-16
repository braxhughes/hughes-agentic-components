# Brax Design System repo: agent rules

- Figma file `DrhKpTvm61wOCmS26pJDN4` is the source of truth. This repo only turns it into code.
- Never hand-edit generated files: `css/`, `js/`, `tokens/brax.tokens.json`, `swift/BraxTokens.swift`, `android/src/main/kotlin/dev/brax/design/BraxTheme.kt`. Change Figma, re-export to `tokens/figma-export.json`, run `python3 scripts/build.py`.
- To change generated output itself (naming, a new platform detail), edit `scripts/build.py` and regenerate.
- CI (`.github/workflows/ci.yml`) must stay green: generated files match the export, the packed npm package installs and compiles with Tailwind v4 and TypeScript, Swift builds for macOS and iOS, Compose compiles.
- Every change: bump `version` in `package.json`, open a PR, merge when green. `.github/workflows/release.yml` creates the `vX.Y.Z` tag and GitHub release. Projects pin tags.
- `figma/figma-map.json` and the `[code]` blocks in Figma component descriptions must agree. Update both together.
- Plain language in docs, no em dashes.
- Components live in `registry/brax/` (React, Tailwind v4, Base UI). Classes use Brax tokens only: `bg-accent`, `p-brax-4`, `rounded-control-lg`, `type-label-mono`, `shadow-brax-overlay`, `duration-(--duration-fast)`. No raw hex, px spacing or ms. After editing, run `npm run typecheck`, `npm run registry`, and check `npm run gallery`.
- Component props mirror Figma properties (`Style=Accent` is `variant="accent"`). A new component needs: the file, a `registry.json` item, an `r/` rebuild, a gallery entry, a `figma-map.json` entry and the Figma `[code]` block.
- UI work reads `PRODUCT.md` and `DESIGN.md` first. The next project is profiles: plan in `docs/profiles-brief.md`, tracked in Linear project "Brax Design System: Profiles". Not started until Brax starts a coordinator.
