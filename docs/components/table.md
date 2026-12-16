# Table + Table Row (@brax/table)

Use for rows of structured data with a header. TableCell has a mono option for IDs, SHAs and numbers; rows support data-state="selected".

## Install

```bash
npx shadcn@latest add @brax/table
```

Needs the @brax namespace once per project: `npx shadcn@latest registry add @brax=https://raw.githubusercontent.com/braxhughes/hughes-agentic-components/v1.4.1/r/{name}.json`. Tokens and helpers install automatically.

## Import

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
```

## Usage

Table Row:

```tsx
<TableRow data-state="selected"><TableCell>...</TableCell></TableRow>
```

Table:

```tsx
<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>
```

## Figma property to prop

| Figma component | Figma property | Code |
|---|---|---|
| Table Row | Type | `header\|default\|hover(runtime)\|selected` |

## Design notes

Figma: Table + Table Row. Header row is muted mono labels; a selected row gets an accent bar.

## Rules

- Use mono cells for hashes, counts and IDs.

## Dependencies

- npm: none
- registry: `@brax/tokens`, `@brax/utils`

Source: [registry/brax/ui/table.tsx](https://github.com/braxhughes/hughes-agentic-components/blob/v1.4.1/registry/brax/ui/table.tsx)
