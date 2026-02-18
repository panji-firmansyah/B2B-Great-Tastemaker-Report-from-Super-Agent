import { Lightbulb } from "lucide-react"

interface InsightBoxProps {
  children: React.ReactNode
  title?: string
}

export function InsightBox({ children, title }: InsightBoxProps) {
  return (
    <div className="my-8 rounded-xl border-l-4 border-l-[var(--gold-accent)] bg-[var(--gold-accent-muted)] p-5 md:p-6">
      <div className="flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-[var(--gold-accent)] mt-0.5 shrink-0" />
        <div>
          {title && (
            <h4 className="font-semibold text-[var(--foreground)] mb-1.5">
              {title}
            </h4>
          )}
          <div className="text-sm md:text-base text-[var(--foreground)] leading-relaxed [&_strong]:font-semibold [&_em]:italic">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
