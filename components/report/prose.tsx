import { cn } from "@/lib/utils"

interface ProseProps {
  children: React.ReactNode
  className?: string
}

export function Prose({ children, className }: ProseProps) {
  return (
    <div
      className={cn(
        "[&_p]:text-base [&_p]:leading-relaxed [&_p]:text-[var(--muted-foreground)] [&_p]:mb-5",
        "[&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:font-bold [&_h3]:text-[var(--foreground)] [&_h3]:mt-10 [&_h3]:mb-4 [&_h3]:tracking-tight",
        "[&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-[var(--foreground)] [&_h4]:mt-8 [&_h4]:mb-3",
        "[&_strong]:font-semibold [&_strong]:text-[var(--foreground)]",
        "[&_em]:italic",
        "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-5 [&_ul]:space-y-2",
        "[&_li]:text-sm [&_li]:text-[var(--muted-foreground)] [&_li]:leading-relaxed",
        className
      )}
    >
      {children}
    </div>
  )
}
