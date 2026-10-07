import * as React from "react"
import { LoaderCircle } from "lucide-react"

import { cn } from "@/lib/utils"

// Figma: Spinner. Size -> size. Use only where there is no real progress to show.
const sizes = { sm: "size-(--icon-sm)", md: "size-(--icon-md)", lg: "size-(--icon-xl)" } as const

type SpinnerProps = React.ComponentProps<"svg"> & { size?: keyof typeof sizes; label?: string }

function Spinner({ size = "md", label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <LoaderCircle
      data-slot="spinner"
      role="status"
      aria-label={label}
      className={cn("shrink-0 animate-spin text-muted-foreground motion-reduce:animate-none", sizes[size], className)}
      {...props}
    />
  )
}

export { Spinner, type SpinnerProps }
