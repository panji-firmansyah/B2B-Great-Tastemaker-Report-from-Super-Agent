import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  sectionNumber: string
  title: string
  subtitle?: string
  variant?: "dark" | "light"
}

export function SectionHeader({
  sectionNumber,
  title,
  subtitle,
  variant = "dark",
}: SectionHeaderProps) {
  const isDark = variant === "dark"

  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span
          className={cn(
            "inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold tracking-wide",
            isDark
              ? "bg-[var(--royal-blue)] text-white"
              : "bg-white/15 text-white"
          )}
        >
          {sectionNumber}
        </span>
        <div
          className={cn(
            "h-px flex-1",
            isDark ? "bg-[var(--border)]" : "bg-white/20"
          )}
        />
      </div>
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight text-balance",
          isDark ? "text-[var(--foreground)]" : "text-white"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-lg md:text-xl leading-relaxed max-w-3xl",
            isDark ? "text-[var(--muted-foreground)]" : "text-white/75"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
