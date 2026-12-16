# Sheet (@brax/sheet)

Use for a side panel that slides over the page for inspecting or editing without leaving the view. Not for confirmations; use AlertDialog.

## Install

```bash
npx shadcn@latest add @brax/sheet
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.2/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Sheet, SheetTrigger, SheetClose, SheetContent } from "@/components/ui/sheet"
```

## Usage

Sheet:

```tsx
<Sheet side="right"><SheetContent title="Inspect">...</SheetContent></Sheet>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Sheet | Title | `title` |

## Props (from source)

```ts
type SheetProps = Omit<DialogPrimitive.Root.Props, "children"> & { side?: SheetSide; trigger?: React.ReactElement; children?: React.ReactNode }
type SheetContentProps = DialogPrimitive.Popup.Props & { title?: React.ReactNode; description?: React.ReactNode }
```

## Design notes

Figma: Sheet. Side panel for inspection (terminals, worktrees, logs). <Sheet trigger={<Button>Inspect</Button>}><SheetContent title="Inspect">...</SheetContent></Sheet>

## Dependencies

- npm: `@base-ui/react`, `lucide-react`
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/sheet.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.2/registry/brax/ui/sheet.tsx)
