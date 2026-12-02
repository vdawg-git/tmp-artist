import { cn } from "cn"

function Skeleton({ className, ...properties }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("animate-pulse rounded-2xl bg-muted", className)}
      data-slot="skeleton"
      {...properties}
    />
  )
}

export { Skeleton }
