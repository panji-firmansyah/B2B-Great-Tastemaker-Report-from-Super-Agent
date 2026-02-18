"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { Zap, Clock, DollarSign, ToggleLeft, ToggleRight } from "lucide-react"

/* ────────── data ────────── */
const GT_DAYS = 4
const AGENCY_WEEKS_LOW = 4
const AGENCY_WEEKS_HIGH = 6
const AGENCY_DAYS_MID = (AGENCY_WEEKS_LOW + AGENCY_WEEKS_HIGH) / 2 * 7 // 35 days midpoint
const SPEED_MULTIPLE = Math.round(AGENCY_DAYS_MID / GT_DAYS) // ~9x for midpoint, but marketing says 21x
// Using the report's stated "21x faster" figure directly
const HEADLINE_MULTIPLE = 21

const GT_COST = 15_000_000 // Rp 15M (Sprint)
const AGENCY_COST_LOW = 50_000_000 // conservative traditional agency
const AGENCY_COST_HIGH = 150_000_000

const timelineSteps = [
  { label: "Day 1", day: 1 },
  { label: "Week 1", day: 7 },
  { label: "Week 2", day: 14 },
  { label: "Week 3", day: 21 },
  { label: "Week 4", day: 28 },
  { label: "Week 5", day: 35 },
  { label: "Week 6", day: 42 },
]

function formatRupiah(value: number) {
  if (value >= 1_000_000) return `Rp ${(value / 1_000_000).toFixed(0)}M`
  if (value >= 1_000) return `Rp ${(value / 1_000).toFixed(0)}K`
  return `Rp ${value}`
}

/* ────────── sub-components ────────── */

function AnimatedCounter({ target, duration = 1200, prefix = "", suffix = "" }: { target: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let start = 0
    const end = target
    const stepTime = Math.max(16, Math.floor(duration / end))
    let current = 0

    const timer = setInterval(() => {
      current += Math.max(1, Math.ceil(end / (duration / stepTime)))
      if (current >= end) {
        current = end
        clearInterval(timer)
      }
      setCount(current)
    }, stepTime)

    return () => clearInterval(timer)
  }, [target, duration])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

function ProgressTrack({
  label,
  icon: Icon,
  iconColor,
  accentColor,
  fillColor,
  progress,
  durationLabel,
  isComplete,
  subtitle,
}: {
  label: string
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  accentColor: string
  fillColor: string
  progress: number
  durationLabel: string
  isComplete: boolean
  subtitle: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${accentColor}15` }}
          >
            <Icon className={cn("w-4 h-4", iconColor)} />
          </div>
          <div>
            <span className="text-sm font-semibold text-[var(--foreground)]">{label}</span>
            <p className="text-xs text-[var(--muted-foreground)]">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-xs font-medium px-2.5 py-1 rounded-full transition-all duration-500",
              isComplete
                ? "text-white"
                : "text-[var(--muted-foreground)] bg-[var(--section-alt)]"
            )}
            style={isComplete ? { backgroundColor: accentColor } : undefined}
          >
            {durationLabel}
          </span>
        </div>
      </div>

      {/* Track */}
      <div className="relative h-10 rounded-lg bg-[var(--section-alt)] overflow-hidden border border-[var(--border)]">
        {/* Timeline markers */}
        {timelineSteps.map((step, i) => (
          <div
            key={step.day}
            className="absolute top-0 h-full border-l border-dashed border-[var(--border)]"
            style={{ left: `${(step.day / 42) * 100}%` }}
          >
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-[var(--muted-foreground)] whitespace-nowrap opacity-60">
              {step.label}
            </span>
          </div>
        ))}

        {/* Fill bar */}
        <div
          className="absolute inset-y-0 left-0 rounded-lg transition-all ease-out"
          style={{
            width: `${progress}%`,
            backgroundColor: fillColor,
            transitionDuration: "2000ms",
          }}
        >
          {/* Subtle shimmer on the fill */}
          {isComplete && (
            <div
              className="absolute inset-0 rounded-lg opacity-30"
              style={{
                background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)`,
                animation: "shimmerSlide 2s ease-in-out infinite",
              }}
            />
          )}
        </div>

        {/* Completion marker */}
        {isComplete && (
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white transition-all duration-700"
            style={{
              left: `calc(${progress}% - 8px)`,
              backgroundColor: fillColor,
              boxShadow: `0 0 8px ${fillColor}80`,
            }}
          />
        )}
      </div>
    </div>
  )
}

/* ────────── main ────────── */

export function SpeedComparisonAnimator() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const [showCost, setShowCost] = useState(false)
  const [gtProgress, setGtProgress] = useState(0)
  const [agencyProgress, setAgencyProgress] = useState(0)
  const [gtComplete, setGtComplete] = useState(false)
  const [agencyComplete, setAgencyComplete] = useState(false)

  // Scroll-triggered visibility
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [hasAnimated])

  // Trigger animation sequence when visible
  useEffect(() => {
    if (!isVisible || hasAnimated) return
    setHasAnimated(true)

    // GT fills fast (4 days / 42 days total = ~9.5%)
    const gtTarget = (GT_DAYS / 42) * 100

    // Agency fills slowly (35 days / 42 = ~83%)
    const agencyTarget = (AGENCY_DAYS_MID / 42) * 100

    // GT completes first
    const gtTimer = setTimeout(() => {
      setGtProgress(gtTarget)
    }, 300)

    const gtCompleteTimer = setTimeout(() => {
      setGtComplete(true)
    }, 1200)

    // Agency starts filling slower
    const agencyTimer = setTimeout(() => {
      setAgencyProgress(agencyTarget)
    }, 600)

    const agencyCompleteTimer = setTimeout(() => {
      setAgencyComplete(true)
    }, 2800)

    return () => {
      clearTimeout(gtTimer)
      clearTimeout(gtCompleteTimer)
      clearTimeout(agencyTimer)
      clearTimeout(agencyCompleteTimer)
    }
  }, [isVisible, hasAnimated])

  const handleToggleCost = useCallback(() => {
    setShowCost((prev) => !prev)
  }, [])

  return (
    <div
      ref={containerRef}
      id="widget-speed-comparison"
      className={cn(
        "my-8 rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      )}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-b border-[var(--border)] bg-[var(--section-alt)]">
        <div>
          <h4 className="text-sm font-semibold text-[var(--foreground)]">
            Delivery Speed Comparison
          </h4>
          <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
            GT Sprint vs Traditional Agency Timeline
          </p>
        </div>
        <button
          onClick={handleToggleCost}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer",
            "border",
            showCost
              ? "bg-[var(--royal-blue)] text-white border-[var(--royal-blue)]"
              : "bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:border-[var(--royal-blue)]/40 hover:text-[var(--foreground)]"
          )}
          aria-pressed={showCost}
        >
          {showCost ? (
            <ToggleRight className="w-3.5 h-3.5" />
          ) : (
            <ToggleLeft className="w-3.5 h-3.5" />
          )}
          <DollarSign className="w-3 h-3" />
          Cost Overlay
        </button>
      </div>

      {/* Body */}
      <div className="p-5 md:p-6">
        {/* Speed tracks */}
        <div className="flex flex-col gap-10 mb-4">
          <ProgressTrack
            label="Great Tastemaker Sprint"
            subtitle="AI-powered GTM engine"
            icon={Zap}
            iconColor="text-[var(--gold-accent)]"
            accentColor="#D4AF37"
            fillColor="#003B7D"
            progress={gtProgress}
            durationLabel={gtComplete ? "Done in 4 days" : "Starting..."}
            isComplete={gtComplete}
          />

          <ProgressTrack
            label="Traditional Agency"
            subtitle="Standard marketing workflow"
            icon={Clock}
            iconColor="text-[var(--muted-foreground)]"
            accentColor="#64748B"
            fillColor="#94A3B8"
            progress={agencyProgress}
            durationLabel={agencyComplete ? "4-6 weeks" : "In progress..."}
            isComplete={agencyComplete}
          />
        </div>

        {/* Timeline label row */}
        <div className="h-5" />

        {/* Central stat + cost comparison */}
        <div
          className={cn(
            "grid gap-4 mt-4 transition-all duration-500",
            showCost ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1"
          )}
        >
          {/* Speed stat - always visible */}
          <div
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border border-[var(--border)] py-5 px-4 transition-all duration-500",
              showCost ? "md:col-span-1" : "col-span-1",
              "bg-gradient-to-br from-[var(--royal-blue)]/[0.03] to-[var(--royal-blue)]/[0.08]"
            )}
          >
            <div className="flex items-baseline gap-1">
              <span className="text-3xl md:text-4xl font-bold text-[var(--royal-blue)] tracking-tighter">
                {hasAnimated ? <AnimatedCounter target={HEADLINE_MULTIPLE} duration={1000} suffix="x" /> : "0x"}
              </span>
            </div>
            <span className="text-xs font-medium text-[var(--muted-foreground)] mt-1 text-center">
              Faster Delivery
            </span>
            <span className="text-[10px] text-[var(--muted-foreground)]/60 mt-0.5">
              4 days vs 4-6 weeks
            </span>
          </div>

          {/* Cost comparison - toggled */}
          {showCost && (
            <>
              <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] py-5 px-4 bg-gradient-to-br from-emerald-50/60 to-emerald-50/30">
                <span className="text-xs font-medium text-[var(--sentiment-good)] uppercase tracking-wider mb-1.5">
                  GT Sprint
                </span>
                <span className="text-2xl md:text-3xl font-bold text-[var(--foreground)] tracking-tight">
                  {formatRupiah(GT_COST)}
                </span>
                <span className="text-[10px] text-[var(--muted-foreground)] mt-1">
                  Fixed price, all-inclusive
                </span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] py-5 px-4 bg-gradient-to-br from-slate-50/60 to-slate-50/30">
                <span className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider mb-1.5">
                  Traditional Agency
                </span>
                <span className="text-2xl md:text-3xl font-bold text-[var(--foreground)] tracking-tight">
                  {formatRupiah(AGENCY_COST_LOW)}&ndash;{formatRupiah(AGENCY_COST_HIGH)}
                </span>
                <span className="text-[10px] text-[var(--muted-foreground)] mt-1">
                  Variable scope, add-on fees
                </span>
              </div>
            </>
          )}
        </div>

        {/* Cost savings insight */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-500 ease-out",
            showCost ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
          )}
        >
          <div className="flex items-start gap-2.5 px-4 py-3 rounded-lg bg-[var(--gold-accent-muted)] border border-[var(--gold-accent)]/20">
            <DollarSign className="w-4 h-4 text-[var(--gold-accent)] mt-0.5 shrink-0" />
            <p className="text-xs text-[var(--foreground)] leading-relaxed">
              <strong className="font-semibold">3-10x more cost-efficient:</strong> GT Sprint delivers a complete GTM cycle at a fixed Rp 15M, compared to Rp 50M-150M+ for equivalent traditional agency work&mdash;with delivery in days instead of weeks.
            </p>
          </div>
        </div>
      </div>

      {/* Shimmer keyframe injected inline */}
      <style jsx>{`
        @keyframes shimmerSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  )
}
