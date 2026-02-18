"use client"

import { cn } from "@/lib/utils"
import { BarChart3 } from "lucide-react"

interface WidgetPlaceholderProps {
  id: string
  title: string
  description: string
  height?: string
  className?: string
  children?: React.ReactNode
}

/**
 * Placeholder for heavy interactive components.
 * Replace `children` with actual implementation.
 * If no children are provided, shows a skeleton placeholder.
 */
export function WidgetPlaceholder({
  id,
  title,
  description,
  height = "h-80",
  className,
  children,
}: WidgetPlaceholderProps) {
  if (children) {
    return (
      <div id={id} className={cn("my-8 scroll-fade-in", className)}>
        {children}
      </div>
    )
  }

  return (
    <div
      id={id}
      className={cn(
        "my-8 scroll-fade-in rounded-xl border border-[var(--border)] bg-[var(--section-alt)] overflow-hidden",
        height,
        className
      )}
    >
      <div className="flex flex-col items-center justify-center h-full gap-3 p-6 text-center">
        <div className="w-12 h-12 rounded-xl bg-[var(--royal-blue)]/10 flex items-center justify-center">
          <BarChart3 className="w-6 h-6 text-[var(--royal-blue)]" />
        </div>
        <h4 className="text-sm font-semibold text-[var(--foreground)]">
          {title}
        </h4>
        <p className="text-xs text-[var(--muted-foreground)] max-w-xs leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}
