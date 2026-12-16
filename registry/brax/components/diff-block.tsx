import * as React from "react"

import { cn, focusRing } from "@/lib/utils"
import { BlockHeader } from "@/components/code-block"

// Figma: Diff Block. Takes a unified diff; removed lines on the destructive tint,
// added lines on the success tint, signs colored, text stays foreground.
type DiffBlockProps = React.ComponentProps<"div"> & { diff: string; file?: React.ReactNode }

function DiffBlock({ diff, file, className, ...props }: DiffBlockProps) {
  const lines = diff
    .replace(/\n$/, "")
    .split("\n")
    .filter((l) => !l.startsWith("+++") && !l.startsWith("---") && !l.startsWith("diff ") && !l.startsWith("index "))
  const added = lines.filter((l) => l.startsWith("+")).length
  const removed = lines.filter((l) => l.startsWith("-")).length
  return (
    <div
      data-slot="diff-block"
      className={cn("overflow-hidden rounded-container border-(length:--border-hairline) border-border bg-card", className)}
      {...props}
    >
      <BlockHeader file={file} extra={`  +${added} −${removed}`} text={diff} />
      <pre tabIndex={0} aria-label={typeof file === "string" ? `Diff of ${file}` : "Diff"} className={cn("overflow-x-auto py-brax-2", focusRing)}>
        <code className="flex flex-col type-code-base">
          {lines.map((l, i) => {
            const kind = l.startsWith("@@") ? "hunk" : l.startsWith("+") ? "add" : l.startsWith("-") ? "del" : "ctx"
            return (
              <span
                key={i}
                data-kind={kind}
                className={cn(
                  "flex gap-brax-3 px-brax-3 py-brax-half whitespace-pre",
                  kind === "add" && "bg-success-subtle",
                  kind === "del" && "bg-destructive-subtle",
                  kind === "hunk" && "text-muted-foreground"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "w-[1ch] shrink-0 select-none",
                    kind === "add" ? "text-success-text" : kind === "del" ? "text-destructive-text" : "text-muted-foreground"
                  )}
                >
                  {kind === "add" ? "+" : kind === "del" ? "-" : " "}
                </span>
                <span className={kind === "hunk" ? "" : "text-foreground"}>{kind === "ctx" || kind === "hunk" ? l.replace(/^ /, "") : l.slice(1)}</span>
              </span>
            )
          })}
        </code>
      </pre>
    </div>
  )
}

export { DiffBlock, type DiffBlockProps }
