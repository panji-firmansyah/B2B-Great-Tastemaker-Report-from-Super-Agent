"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, AlertTriangle, Minus } from "lucide-react"

interface MetricCardProps {
  metric: string
  description: string
  sentiment?: "good" | "warning" | "neutral"
  variant?: "default" | "compact" | "hero"
}

const sentimentConfig = {
  good: {
    icon: TrendingUp,
    color: "text-[var(--sentiment-good)]",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-[var(--sentiment-warning)]",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  neutral: {
    icon: Minus,
    color: "text-[var(--sentiment-neutral)]",
    bg: "bg-slate-50",
    border: "border-slate-200",
  },
}

export function MetricCard({
  metric,
  description,
  sentiment = "neutral",
  variant = "default",
}: MetricCardProps) {
  const config = sentimentConfig[sentiment]
  const Icon = config.icon

  if (variant === "hero") {
    return (
      <div className="flex flex-col items-center text-center p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
        <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          {metric}
        </span>
        <span className="mt-1.5 text-sm text-white/70 leading-snug">
          {description}
        </span>
      </div>
    )
  }

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex items-start gap-3 p-3.5 rounded-lg border",
          config.bg,
          config.border
        )}
      >
        <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", config.color)} />
        <div>
          <span className="text-xl font-bold text-[var(--foreground)] tracking-tight">
            {metric}
          </span>
          <p className="text-xs text-[var(--muted-foreground)] leading-snug mt-0.5">
            {description}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "p-5 rounded-xl border transition-shadow hover:shadow-md",
        config.bg,
        config.border
      )}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon className={cn("w-4 h-4", config.color)} />
        <span
          className={cn(
            "text-xs font-medium uppercase tracking-wider",
            config.color
          )}
        >
          {sentiment}
        </span>
      </div>
      <span className="block text-3xl font-bold text-[var(--foreground)] tracking-tight">
        {metric}
      </span>
      <p className="mt-1.5 text-sm text-[var(--muted-foreground)] leading-relaxed">
        {description}
      </p>
    </div>
  )
}
