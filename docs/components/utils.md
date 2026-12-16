# Brax cn + shared class helpers (@brax/utils)

cn() helper that merges Brax theme classes correctly, plus shared class helpers (focusRing, pressable, disabledLook, popupMotion, scrim). Installed automatically with every component.

## Install

```bash
npx shadcn@latest add @brax/utils
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import {  } from "@/lib/utils"
```

## Design notes

tailwind-merge needs to know the Brax theme keys, or it can't dedupe classes like p-brax-4 / p-brax-3 when a className overrides a default.

## Dependencies

- npm: `clsx`, `tailwind-merge`
- registry: `@brax/tokens`

Source: [registry/brax/lib/utils.ts](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/lib/utils.ts)
