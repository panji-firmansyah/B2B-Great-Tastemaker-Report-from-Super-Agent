"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import {
  Gift,
  Zap,
  Rocket,
  ChevronRight,
  CheckCircle2,
  Clock,
  FileText,
  Target,
  BarChart3,
  Star,
  ArrowRight,
  Users,
  TrendingUp,
  Sparkles,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface TierData {
  id: string
  tier: string
  name: string
  price: string
  priceNote: string
  icon: React.ElementType
  color: string        // bg for the header band
  colorLight: string   // light bg for the expanded area
  borderColor: string  // left border accent
  tagBg: string
  tagText: string
  timeline: string
  headline: string
  description: string
  deliverables: { label: string; icon: React.ElementType }[]
  highlights: { label: string; value: string }[]
}

const tiers: TierData[] = [
  {
    id: "foundation",
    tier: "Tier 1",
    name: "GTM Foundation",
    price: "Free",
    priceNote: "Lead magnet",
    icon: Gift,
    color: "bg-[#0052AD]",
    colorLight: "bg-[#0052AD]/[0.04]",
    borderColor: "border-l-[#0052AD]",
    tagBg: "bg-[#0052AD]/10",
    tagText: "text-[#0052AD]",
    timeline: "1-2 days",
    headline: "Qualify & Impress",
    description:
      "A sophisticated loss leader that showcases GT's analytical capabilities while qualifying leads through AI-assisted onboarding.",
    deliverables: [
      { label: "Market Research", icon: BarChart3 },
      { label: "Competitive Benchmarking", icon: Target },
      { label: "ICP Analysis", icon: Users },
      { label: "Positioning Framework", icon: FileText },
      { label: "Opportunity Score", icon: Star },
    ],
    highlights: [
      { label: "Delivery", value: "1-2 days" },
      { label: "Purpose", value: "Trust builder" },
      { label: "Conversion", value: "Sprint upsell" },
    ],
  },
  {
    id: "sprint",
    tier: "Tier 2",
    name: "GTM Sprint",
    price: "Rp 15M",
    priceNote: "~$960 one-time",
    icon: Zap,
    color: "bg-[var(--royal-blue)]",
    colorLight: "bg-[var(--royal-blue)]/[0.04]",
    borderColor: "border-l-[var(--royal-blue)]",
    tagBg: "bg-[var(--royal-blue)]/10",
    tagText: "text-[var(--royal-blue)]",
    timeline: "4 days",
    headline: "Full GTM Cycle",
    description:
      "A complete go-to-market cycle producing 16 base assets across 2 content pillars plus 14 bonus credits for customization.",
    deliverables: [
      { label: "16 Base Assets", icon: FileText },
      { label: "2 Content Pillars", icon: Target },
      { label: "14 Bonus Credits", icon: Sparkles },
      { label: "TOFU/MOFU/BOFU/SALES", icon: TrendingUp },
      { label: "WhatsApp-Ready PDFs", icon: Users },
      { label: "LinkedIn Carousels", icon: BarChart3 },
    ],
    highlights: [
      { label: "Delivery", value: "4 days" },
      { label: "Assets", value: "16 + 14 bonus" },
      { label: "Pillars", value: "2 content" },
    ],
  },
  {
    id: "engine",
    tier: "Tier 3",
    name: "GTM Engine",
    price: "Rp 25M",
    priceNote: "~$1,600/month",
    icon: Rocket,
    color: "bg-[var(--royal-blue-dark)]",
    colorLight: "bg-[var(--royal-blue-dark)]/[0.04]",
    borderColor: "border-l-[var(--royal-blue-dark)]",
    tagBg: "bg-[var(--royal-blue-dark)]/10",
    tagText: "text-[var(--royal-blue-dark)]",
    timeline: "Ongoing monthly",
    headline: "Continuous Growth Engine",
    description:
      "A retainer providing 32 base assets monthly (2 Sprint cycles) plus 28 bonus credits, strategic reviews, performance dashboards, and credit rollover.",
    deliverables: [
      { label: "32 Base Assets/Month", icon: FileText },
      { label: "28 Bonus Credits", icon: Sparkles },
      { label: "Strategic Reviews", icon: Target },
      { label: "Performance Dashboard", icon: BarChart3 },
      { label: "Credit Rollover", icon: TrendingUp },
      { label: "Priority Scheduling", icon: Clock },
    ],
    highlights: [
      { label: "Savings", value: "17% vs 2 Sprints" },
      { label: "Assets", value: "32 + 28 bonus" },
      { label: "Extras", value: "Reviews + dashboards" },
    ],
  },
]

/* ------------------------------------------------------------------ */
/*  Animated Arrow (between tiers on desktop)                          */
/* ------------------------------------------------------------------ */

function FunnelArrow({ isActive }: { isActive: boolean }) {
  return (
    <div className="hidden lg:flex flex-col items-center justify-center gap-1 w-12 shrink-0 self-stretch">
      <div className="flex flex-col items-center gap-0.5">
        {[0, 1, 2].map((i) => (
          <ChevronRight
            key={i}
            className={cn(
              "w-4 h-4 transition-all duration-500",
              isActive
                ? "text-[var(--gold-accent)] opacity-100"
                : "text-[var(--border)] opacity-60",
            )}
            style={{
              transitionDelay: `${i * 80}ms`,
              transform: isActive ? "translateX(2px)" : "translateX(0px)",
            }}
          />
        ))}
      </div>
      <span
        className={cn(
          "text-[9px] font-semibold uppercase tracking-widest transition-colors duration-300 whitespace-nowrap",
          isActive ? "text-[var(--gold-accent)]" : "text-[var(--muted-foreground)]/40",
        )}
      >
        Next
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Mobile progression arrow                                           */
/* ------------------------------------------------------------------ */

function MobileArrow() {
  return (
    <div className="flex lg:hidden items-center justify-center py-2">
      <div className="flex flex-col items-center gap-0">
        {[0, 1, 2].map((i) => (
          <ChevronRight
            key={i}
            className="w-4 h-4 text-[var(--gold-accent)] rotate-90"
            style={{ marginTop: i > 0 ? "-6px" : "0" }}
          />
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Single Tier Card                                                   */
/* ------------------------------------------------------------------ */

function TierCard({
  data,
  isExpanded,
  onToggle,
}: {
  data: TierData
  isExpanded: boolean
  onToggle: () => void
}) {
  const Icon = data.icon
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState(0)

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight)
    }
  }, [isExpanded])

  return (
    <div
      className={cn(
        "group flex-1 min-w-0 rounded-xl border transition-all duration-500 overflow-hidden cursor-pointer",
        "hover:shadow-lg",
        isExpanded
          ? "border-[var(--gold-accent)] shadow-lg shadow-[var(--gold-accent)]/5 ring-1 ring-[var(--gold-accent)]/20"
          : "border-[var(--border)] shadow-sm",
      )}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onToggle()
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      aria-label={`${data.name} tier details`}
    >
      {/* Header band */}
      <div
        className={cn(
          "px-4 py-3.5 md:px-5 md:py-4 transition-all duration-500",
          data.color,
        )}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-white/60">
              {data.tier}
            </span>
            <h4 className="text-sm md:text-base font-bold text-white truncate leading-tight">
              {data.name}
            </h4>
          </div>
          <ArrowRight
            className={cn(
              "w-4 h-4 text-white/50 shrink-0 transition-transform duration-300",
              isExpanded && "rotate-90",
            )}
          />
        </div>
      </div>

      {/* Pricing row */}
      <div className="px-4 py-3 md:px-5 border-b border-[var(--border)] bg-[var(--card)]">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
            {data.price}
          </span>
          <span className="text-xs text-[var(--muted-foreground)]">
            {data.priceNote}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <Clock className="w-3 h-3 text-[var(--muted-foreground)]" />
          <span className="text-xs text-[var(--muted-foreground)]">
            {data.timeline}
          </span>
        </div>
      </div>

      {/* Expandable content */}
      <div
        className="transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden"
        style={{
          maxHeight: isExpanded ? `${contentHeight}px` : "0px",
          opacity: isExpanded ? 1 : 0,
        }}
      >
        <div ref={contentRef} className={cn("px-4 py-4 md:px-5 md:py-5", data.colorLight)}>
          {/* Headline + description */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={cn(
                  "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide",
                  data.tagBg,
                  data.tagText,
                )}
              >
                {data.headline}
              </span>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              {data.description}
            </p>
          </div>

          {/* Key highlights */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {data.highlights.map((h) => (
              <div
                key={h.label}
                className="text-center p-2 rounded-lg bg-[var(--card)] border border-[var(--border)]"
              >
                <span className="block text-xs text-[var(--muted-foreground)]">
                  {h.label}
                </span>
                <span className="block text-sm font-bold text-[var(--foreground)] mt-0.5">
                  {h.value}
                </span>
              </div>
            ))}
          </div>

          {/* Deliverables */}
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-2 block">
              Key Deliverables
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {data.deliverables.map((d) => {
                const DIcon = d.icon
                return (
                  <div
                    key={d.label}
                    className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-[var(--card)] transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--sentiment-good)] shrink-0" />
                    <DIcon className="w-3 h-3 text-[var(--muted-foreground)] shrink-0" />
                    <span className="text-xs text-[var(--foreground)]">
                      {d.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsed summary - show when NOT expanded */}
      <div
        className={cn(
          "px-4 py-3 md:px-5 transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden",
          data.colorLight,
        )}
        style={{
          maxHeight: isExpanded ? "0px" : "120px",
          opacity: isExpanded ? 0 : 1,
          padding: isExpanded ? "0 1rem" : undefined,
        }}
      >
        <p className="text-xs text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
          {data.description}
        </p>
        <span
          className={cn(
            "inline-flex items-center gap-1 mt-2 text-[11px] font-semibold",
            data.tagText,
          )}
        >
          View details
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Progression bar (top visual)                                       */
/* ------------------------------------------------------------------ */

function ProgressionBar({ activeIndex }: { activeIndex: number | null }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-0">
        {tiers.map((tier, i) => {
          const isActive = activeIndex !== null && i <= activeIndex
          const isCurrent = activeIndex === i
          return (
            <div key={tier.id} className="flex items-center flex-1 min-w-0">
              {/* Dot */}
              <div
                className={cn(
                  "w-3 h-3 rounded-full border-2 transition-all duration-500 shrink-0",
                  isCurrent
                    ? "border-[var(--gold-accent)] bg-[var(--gold-accent)] scale-125"
                    : isActive
                      ? "border-[var(--royal-blue)] bg-[var(--royal-blue)]"
                      : "border-[var(--border)] bg-[var(--card)]",
                )}
              />
              {/* Connector line */}
              {i < tiers.length - 1 && (
                <div className="flex-1 h-0.5 mx-1">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-700",
                      isActive
                        ? "bg-[var(--royal-blue)]"
                        : "bg-[var(--border)]",
                    )}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
      {/* Labels */}
      <div className="flex mt-1.5">
        {tiers.map((tier, i) => (
          <div key={tier.id} className="flex-1 min-w-0">
            <span
              className={cn(
                "text-[10px] font-medium transition-colors duration-300 block truncate",
                activeIndex === i
                  ? "text-[var(--gold-accent)] font-semibold"
                  : "text-[var(--muted-foreground)]",
              )}
            >
              {tier.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export function ServiceTierFunnel() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="my-8">
      {/* Top label */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-lg bg-[var(--royal-blue)]/10 flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-[var(--royal-blue)]" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[var(--foreground)]">
            Progressive Service Model
          </h4>
          <p className="text-xs text-[var(--muted-foreground)]">
            Click any tier to explore deliverables and pricing details
          </p>
        </div>
      </div>

      {/* Progression bar */}
      <ProgressionBar activeIndex={expandedIndex} />

      {/* Funnel cards - horizontal on desktop, stacked on mobile */}
      <div className="flex flex-col lg:flex-row lg:items-stretch gap-0 lg:gap-0">
        {tiers.map((tier, i) => (
          <div key={tier.id} className="flex flex-col lg:flex-row lg:items-stretch lg:flex-1 min-w-0">
            <TierCard
              data={tier}
              isExpanded={expandedIndex === i}
              onToggle={() => handleToggle(i)}
            />
            {i < tiers.length - 1 && (
              <>
                <FunnelArrow isActive={expandedIndex !== null && expandedIndex >= i} />
                <MobileArrow />
              </>
            )}
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div className="mt-5 flex items-start gap-2 px-3 py-3 rounded-lg bg-[var(--gold-accent-muted)] border border-[var(--gold-accent)]/20">
        <Sparkles className="w-4 h-4 text-[var(--gold-accent)] shrink-0 mt-0.5" />
        <p className="text-xs text-[var(--foreground)] leading-relaxed">
          <strong className="font-semibold">Natural progression path:</strong>{" "}
          Foundation builds trust with a free Opportunity Score, Sprint proves full-cycle GTM value in 4 days, and Engine locks in continuous growth with 17% savings over repeat Sprints.
        </p>
      </div>
    </div>
  )
}
