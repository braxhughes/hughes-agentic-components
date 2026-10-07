import * as React from "react"

import { cn } from "@/lib/utils"

// Figma: Skeleton. Shape -> shape. Size it with className (h-3 w-60, size-10...).
const shapes = {
  line: "h-3 w-60 rounded-full",
  block: "h-24 w-60 rounded-container",
  circle: "size-10 rounded-full",
} as const

type SkeletonProps = React.ComponentProps<"div"> & { shape?: keyof typeof shapes }

function Skeleton({ shape = "line", className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("animate-pulse bg-muted motion-reduce:animate-none", shapes[shape], className)}
      {...props}
    />
  )
}

export { Skeleton, type SkeletonProps }
