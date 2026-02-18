import { cn } from "@/lib/utils"

interface ContentRowProps {
  children: React.ReactNode
  sidebar?: React.ReactNode
  className?: string
}

export function ContentRow({ children, sidebar, className }: ContentRowProps) {
  if (!sidebar) {
    return (
      <div className={cn("max-w-3xl", className)}>
        {children}
      </div>
    )
  }

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 lg:gap-12", className)}>
      <div className="max-w-3xl">{children}</div>
      <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        {sidebar}
      </aside>
    </div>
  )
}
