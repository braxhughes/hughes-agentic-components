import * as React from "react"
import { Check, Copy, File } from "lucide-react"

import { cn, focusRing } from "@/lib/utils"

// Figma: Code Block. File header in mono caps, numbered lines, copy button. No syntax colors:
// the system keeps code calm; highlight in the app if a screen truly needs it.
function useCopy(text: string) {
  const [copied, setCopied] = React.useState(false)
  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }, [text])
  return { copied, copy }
}

function BlockHeader({ file, extra, text }: { file?: React.ReactNode; extra?: React.ReactNode; text: string }) {
  const { copied, copy } = useCopy(text)
  return (
    <div className="flex items-center gap-brax-2 border-b-(length:--border-hairline) border-border bg-muted px-brax-3 py-brax-2 text-muted-foreground">
      <File aria-hidden className="size-(--icon-sm) shrink-0" />
      <span className="min-w-0 flex-1 truncate type-label-mono">
        {file}
        {extra}
      </span>
      <button
        type="button"
        aria-label={copied ? "Copied" : "Copy"}
        onClick={copy}
        className={cn("flex rounded-control hover:text-foreground [&_svg]:size-(--icon-sm)", focusRing)}
      >
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      </button>
    </div>
  )
}

type CodeBlockProps = React.ComponentProps<"div"> & { code: string; file?: React.ReactNode; lineNumbers?: boolean }

function CodeBlock({ code, file, lineNumbers = true, className, ...props }: CodeBlockProps) {
  const lines = code.replace(/\n$/, "").split("\n")
  const width = String(lines.length).length
  return (
    <div
      data-slot="code-block"
      className={cn("overflow-hidden rounded-container border-(length:--border-hairline) border-border bg-card", className)}
      {...props}
    >
      <BlockHeader file={file} text={code} />
      <pre tabIndex={0} aria-label={typeof file === "string" ? `Code from ${file}` : "Code"} className={cn("overflow-x-auto p-brax-3", focusRing)}>
        <code className="flex flex-col gap-brax-half type-code-base">
          {lines.map((l, i) => (
            <span key={i} className="flex gap-brax-4 whitespace-pre">
              {lineNumbers && (
                <span aria-hidden className="shrink-0 text-right text-muted-foreground select-none" style={{ minWidth: `${width}ch` }}>
                  {i + 1}
                </span>
              )}
              <span className="text-foreground">{l || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

export { CodeBlock, BlockHeader, type CodeBlockProps }
