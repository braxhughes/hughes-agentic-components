import * as React from "react"

import { cn } from "@/lib/utils"

// Figma: Table + Table Row. Header row is muted mono labels; a selected row gets an accent bar.
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="overflow-x-auto rounded-container border-(length:--border-hairline) border-border bg-card">
      <table data-slot="table" className={cn("w-full border-collapse text-left", className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("bg-muted", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-b-0", className)} {...props} />
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b-(length:--border-hairline) border-border transition-colors duration-(--duration-fast) ease-standard",
        "[tbody_&]:hover:bg-muted data-[state=selected]:bg-secondary data-[state=selected]:hover:bg-secondary",
        "data-[state=selected]:[&>*:first-child]:shadow-[inset_3px_0_0_var(--accent)]",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th data-slot="table-head" className={cn("px-brax-3 py-brax-2 font-normal text-muted-foreground type-label-mono", className)} {...props} />
}

function TableCell({ className, mono, ...props }: React.ComponentProps<"td"> & { mono?: boolean }) {
  return (
    <td
      data-slot="table-cell"
      className={cn("px-brax-3 py-brax-2 text-foreground", mono ? "type-code-base" : "type-body-small", className)}
      {...props}
    />
  )
}

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell }
