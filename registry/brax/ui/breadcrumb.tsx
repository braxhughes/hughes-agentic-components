import * as React from "react"
import { ChevronRight } from "lucide-react"

// Figma: Breadcrumb. The last crumb is the current page (foreground, Label/Base).
type Crumb = string | { label: React.ReactNode; href?: string }

type BreadcrumbProps = React.ComponentProps<"nav"> & { items: Crumb[] }

function Breadcrumb({ items, className, ...props }: BreadcrumbProps) {
  return (
    <nav data-slot="breadcrumb" aria-label="Breadcrumb" className={className} {...props}>
      <ol className="flex flex-wrap items-center gap-brax-1">
        {items.map((item, i) => {
          const last = i === items.length - 1
          const { label, href } = typeof item === "string" ? { label: item, href: undefined } : item
          return (
            <li key={i} className="flex items-center gap-brax-1">
              {last ? (
                <span aria-current="page" className="text-foreground type-label-base">
                  {label}
                </span>
              ) : href ? (
                <a href={href} className="text-muted-foreground type-label-small hover:text-foreground">
                  {label}
                </a>
              ) : (
                <span className="text-muted-foreground type-label-small">{label}</span>
              )}
              {!last && <ChevronRight aria-hidden className="size-(--icon-sm) text-muted-foreground" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { Breadcrumb, type BreadcrumbProps, type Crumb }
