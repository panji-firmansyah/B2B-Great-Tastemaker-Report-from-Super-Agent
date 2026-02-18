"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import {
  X,
  MessageSquareText,
  UserCheck,
  Lightbulb,
  Package,
  Shield,
  Zap,
  ChevronRight,
  Target,
  ArrowRight,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

interface Recommendation {
  id: string
  label: string
  shortLabel: string
  priority: "high" | "quick-win" | "strategic" | "foundational"
  impact: number        // 0-100
  ease: number          // 0-100
  icon: React.ElementType
  tagline: string
  description: string
  rationale: string
  steps: string[]
}

const recommendations: Recommendation[] = [
  {
    id: "messaging",
    label: "Messaging Transformation",
    shortLabel: "Messaging",
    priority: "high",
    impact: 95,
    ease: 75,
    icon: MessageSquareText,
    tagline: "Shift from AI-first to Expert-led positioning",
    description:
      "Transition from \"AI Engine with a Great Human Taste\" to \"Expert-Led GTM Strategy, Delivered at AI Speed.\" This repositioning addresses Indonesia's trust-first culture by foregrounding human expertise while retaining the speed differentiator.",
    rationale:
      "Indonesian B2B buyers operate within a trust-first framework where relationships precede transactions. Leading with AI technology risks triggering skepticism in a market that values human relationships, prestige (gengsi), and consensus-based approvals.",
    steps: [
      "Rewrite all pitch decks and proposals with expert-led framing",
      "Integrate local context: WhatsApp-based negotiations, trust-first culture",
      "Frame GTM outputs as status markers appealing to gengsi-driven buyers",
      "Develop Indonesian-language messaging variants for client-facing materials",
    ],
  },
  {
    id: "operator",
    label: "Elevate Operator Role",
    shortLabel: "Operator Role",
    priority: "high",
    impact: 85,
    ease: 80,
    icon: UserCheck,
    tagline: "Rebrand as Principal GTM Consultant",
    description:
      "Rebrand the \"one-person operator\" as \"Principal GTM Consultant\" or \"Fractional Head of GTM\" to position as a senior strategic resource rather than a solo freelancer.",
    rationale:
      "The \"solo operator\" framing may undermine perceived credibility in a market where business relationships signal success. Reframing as a Fractional Head of GTM aligns with the emerging fractional-executive trend and communicates premium quality.",
    steps: [
      "Update all LinkedIn, website, and proposal copy with new title",
      "Develop a personal brand narrative emphasizing strategic depth",
      "Create a \"Principal Consultant\" bio sheet for client onboarding",
      "Build thought-leadership content on GTM strategy for Indonesia",
    ],
  },
  {
    id: "foundation",
    label: "Foundation Tier as Proof Point",
    shortLabel: "Foundation Tier",
    priority: "quick-win",
    impact: 78,
    ease: 90,
    icon: Shield,
    tagline: "Leverage free tier as the ultimate trust builder",
    description:
      "Leverage the free GTM Foundation (with Opportunity Score) as the ultimate credibility builder before purchase, overcoming the \"commodity AI content\" perception that blocks conversion.",
    rationale:
      "Indonesian buyers exhibit strong risk aversion and need to evaluate quality before committing. The Foundation tier already exists and directly addresses this cultural dynamic with zero additional cost to the client.",
    steps: [
      "Position Foundation as a curated strategic audit, not a free sample",
      "Showcase Opportunity Score as a proprietary, data-driven differentiator",
      "Add social proof elements (anonymized benchmarks) to Foundation deliverables",
      "Build automated follow-up sequences from Foundation to Sprint conversion",
    ],
  },
  {
    id: "vertical",
    label: "Formalize Vertical Packs",
    shortLabel: "Vertical Packs",
    priority: "strategic",
    impact: 72,
    ease: 55,
    icon: Package,
    tagline: "Client-facing Jasa Pack & Enterprise Pack",
    description:
      "Transform internal \"Jasa Pack\" and \"Enterprise Pack\" concepts into client-facing offerings that demonstrate vertical specialization and deep market understanding for each target segment.",
    rationale:
      "Segment-specific positioning signals expertise and relevance. B2B services/consulting firms and enterprise solution providers have distinct pain points; tailored packs address each with targeted language and assets.",
    steps: [
      "Define unique asset mixes and messaging for each vertical",
      "Create segment-specific case study templates and pitch decks",
      "Develop vertical-specific Opportunity Score benchmarks",
      "Test with 2-3 pilot clients per vertical for validation",
    ],
  },
  {
    id: "workshop",
    label: "Activation Workshop Integration",
    shortLabel: "Workshop",
    priority: "quick-win",
    impact: 68,
    ease: 85,
    icon: Zap,
    tagline: "Rp 3M add-on to mitigate deployment risk",
    description:
      "Make the Rp 3M Activation Workshop a strongly recommended component of Sprint packages. This mitigates asset deployment risk and improves Engine conversion rates by ensuring clients can actually use produced assets.",
    rationale:
      "The execution gap (clients receiving assets but not deploying them) is a major churn driver. The Workshop bridges strategy-to-execution, increasing client success and downstream retention for Engine subscriptions.",
    steps: [
      "Bundle Workshop recommendation into Sprint proposals by default",
      "Create Workshop delivery playbook with deployment SOPs",
      "Track Workshop-to-Engine conversion as a key metric",
      "Develop post-Workshop check-in cadence for ongoing engagement",
    ],
  },
  {
    id: "speed",
    label: "Speed Positioning vs Agencies",
    shortLabel: "Speed Edge",
    priority: "foundational",
    impact: 60,
    ease: 70,
    icon: Lightbulb,
    tagline: "Frame traditional agencies as slow and bureaucratic",
    description:
      "Position GT's 4-day Sprint delivery against traditional agency timelines of weeks or months. Use the value comparison: \"Two Sprints cost Rp 30M; Engine delivers same output plus strategic oversight for Rp 25M.\"",
    rationale:
      "Speed is GT's most tangible differentiator. Anchoring prospects against the agency status quo creates an immediate, visceral understanding of value while avoiding direct AI-vs-AI comparisons.",
    steps: [
      "Develop a visual \"Agency vs GT\" comparison asset for proposals",
      "Quantify time-to-market savings in client-facing materials",
      "Collect speed-focused testimonials from early clients",
      "Create ROI calculator showing cost of delayed market entry",
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Priority config                                                     */
/* ------------------------------------------------------------------ */

const priorityConfig = {
  high: {
    label: "High Priority",
    fill: "#003B7D",
    stroke: "#002855",
    text: "#FFFFFF",
    badge: "bg-[#003B7D] text-white",
  },
  "quick-win": {
    label: "Quick Win",
    fill: "#D4AF37",
    stroke: "#B8941F",
    text: "#1A1F2E",
    badge: "bg-[#D4AF37] text-[#1A1F2E]",
  },
  strategic: {
    label: "Strategic",
    fill: "#0052AD",
    stroke: "#003B7D",
    text: "#FFFFFF",
    badge: "bg-[#0052AD] text-white",
  },
  foundational: {
    label: "Foundational",
    fill: "#64748B",
    stroke: "#475569",
    text: "#FFFFFF",
    badge: "bg-[#64748B] text-white",
  },
}

/* ------------------------------------------------------------------ */
/* Sub-components                                                      */
/* ------------------------------------------------------------------ */

function QuadrantLabel({
  label,
  position,
}: {
  label: string
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const posClass = {
    "top-left": "top-3 left-3",
    "top-right": "top-3 right-3",
    "bottom-left": "bottom-3 left-3",
    "bottom-right": "bottom-3 right-3",
  }
  return (
    <span
      className={cn(
        "absolute text-[10px] md:text-xs font-medium tracking-wide uppercase pointer-events-none select-none",
        posClass[position],
        position.startsWith("top")
          ? "text-[#003B7D]/30"
          : "text-[#64748B]/30"
      )}
    >
      {label}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Detail Panel                                                        */
/* ------------------------------------------------------------------ */

function DetailPanel({
  item,
  onClose,
}: {
  item: Recommendation
  onClose: () => void
}) {
  const config = priorityConfig[item.priority]
  const Icon = item.icon

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-lg overflow-hidden">
      {/* Header */}
      <div
        className="flex items-start justify-between gap-3 p-5 md:p-6"
        style={{ backgroundColor: config.fill }}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" style={{ color: config.text }} />
          </div>
          <div className="min-w-0">
            <h4
              className="text-lg font-bold leading-tight"
              style={{ color: config.text }}
            >
              {item.label}
            </h4>
            <p
              className="text-sm mt-0.5 opacity-80"
              style={{ color: config.text }}
            >
              {item.tagline}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="shrink-0 w-8 h-8 rounded-md bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          aria-label="Close detail panel"
        >
          <X className="w-4 h-4" style={{ color: config.text }} />
        </button>
      </div>

      {/* Body */}
      <div className="p-5 md:p-6 space-y-5">
        {/* Scores row */}
        <div className="flex gap-4">
          <div className="flex-1">
            <span className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
              Impact
            </span>
            <div className="mt-1.5 h-2 rounded-full bg-[var(--section-alt)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${item.impact}%`,
                  backgroundColor: "#003B7D",
                }}
              />
            </div>
            <span className="text-xs text-[var(--muted-foreground)] mt-1 block">
              {item.impact}/100
            </span>
          </div>
          <div className="flex-1">
            <span className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
              Ease
            </span>
            <div className="mt-1.5 h-2 rounded-full bg-[var(--section-alt)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${item.ease}%`,
                  backgroundColor: "#D4AF37",
                }}
              />
            </div>
            <span className="text-xs text-[var(--muted-foreground)] mt-1 block">
              {item.ease}/100
            </span>
          </div>
        </div>

        {/* Description */}
        <div>
          <h5 className="text-sm font-semibold text-[var(--foreground)] mb-1.5">
            Strategy
          </h5>
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Rationale */}
        <div className="rounded-lg bg-[var(--section-alt)] p-4 border border-[var(--border)]">
          <h5 className="text-sm font-semibold text-[var(--foreground)] mb-1.5 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-[var(--royal-blue)]" />
            Rationale
          </h5>
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
            {item.rationale}
          </p>
        </div>

        {/* Steps */}
        <div>
          <h5 className="text-sm font-semibold text-[var(--foreground)] mb-2.5">
            Key Implementation Steps
          </h5>
          <ol className="space-y-2">
            {item.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[var(--royal-blue)]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-[var(--royal-blue)]">
                    {i + 1}
                  </span>
                </span>
                <span className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Matrix Bubble                                                       */
/* ------------------------------------------------------------------ */

function Bubble({
  item,
  isSelected,
  isHovered,
  matrixWidth,
  matrixHeight,
  onSelect,
  onHover,
  onLeave,
}: {
  item: Recommendation
  isSelected: boolean
  isHovered: boolean
  matrixWidth: number
  matrixHeight: number
  onSelect: () => void
  onHover: () => void
  onLeave: () => void
}) {
  const config = priorityConfig[item.priority]

  // Padding from edges (percentage)
  const padX = 12
  const padY = 12
  const cx =
    ((item.ease - 0) / 100) * (100 - 2 * padX) + padX
  const cy =
    100 - (((item.impact - 0) / 100) * (100 - 2 * padY) + padY)

  const pxX = (cx / 100) * matrixWidth
  const pxY = (cy / 100) * matrixHeight

  const baseRadius = Math.min(matrixWidth, matrixHeight) * 0.055
  const radius = isHovered || isSelected ? baseRadius * 1.15 : baseRadius

  const Icon = item.icon
  const iconSize = radius * 0.8

  return (
    <g
      className="cursor-pointer"
      onClick={onSelect}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      tabIndex={0}
      role="button"
      aria-label={`${item.label}: Impact ${item.impact}, Ease ${item.ease}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect()
        }
      }}
    >
      {/* Glow ring */}
      {(isHovered || isSelected) && (
        <circle
          cx={pxX}
          cy={pxY}
          r={radius + 5}
          fill="none"
          stroke={config.fill}
          strokeWidth={2}
          opacity={0.3}
          className="animate-in zoom-in duration-200"
        />
      )}

      {/* Drop shadow */}
      <circle
        cx={pxX}
        cy={pxY + 2}
        r={radius}
        fill="rgba(0,0,0,0.1)"
      />

      {/* Main circle */}
      <circle
        cx={pxX}
        cy={pxY}
        r={radius}
        fill={config.fill}
        stroke={isSelected ? "#FFFFFF" : config.stroke}
        strokeWidth={isSelected ? 3 : 1.5}
        style={{
          transition: "r 0.2s ease, stroke-width 0.2s ease",
          filter:
            isHovered || isSelected
              ? "drop-shadow(0 4px 12px rgba(0,0,0,0.15))"
              : "none",
        }}
      />

      {/* Icon */}
      <foreignObject
        x={pxX - iconSize / 2}
        y={pxY - iconSize / 2}
        width={iconSize}
        height={iconSize}
        className="pointer-events-none"
      >
        <div className="w-full h-full flex items-center justify-center">
          <Icon
            style={{
              width: iconSize * 0.7,
              height: iconSize * 0.7,
              color: config.text,
            }}
          />
        </div>
      </foreignObject>

      {/* Label below bubble */}
      <text
        x={pxX}
        y={pxY + radius + 14}
        textAnchor="middle"
        className="text-[10px] md:text-[11px] font-semibold select-none pointer-events-none"
        fill="var(--foreground)"
      >
        {item.shortLabel}
      </text>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Main Component                                                      */
/* ------------------------------------------------------------------ */

export function StrategicPriorityMatrix() {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const svgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        })
      }
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const selectedItem = recommendations.find((r) => r.id === selected) ?? null
  const { width: W, height: H } = dimensions

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {(Object.keys(priorityConfig) as Array<keyof typeof priorityConfig>).map(
          (key) => (
            <div key={key} className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: priorityConfig[key].fill }}
              />
              <span className="text-xs font-medium text-[var(--muted-foreground)]">
                {priorityConfig[key].label}
              </span>
            </div>
          )
        )}
        <span className="text-xs text-[var(--muted-foreground)] italic ml-auto hidden sm:inline">
          Click a bubble to explore
        </span>
      </div>

      {/* Matrix container */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-sm">
        <div className="relative">
          {/* Y-axis label */}
          <div className="absolute -left-0 top-0 bottom-0 w-10 md:w-12 flex items-center justify-center z-10 pointer-events-none">
            <span
              className="text-[10px] md:text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              Impact
            </span>
          </div>

          {/* X-axis label */}
          <div className="absolute bottom-0 left-10 md:left-12 right-0 h-8 md:h-10 flex items-center justify-center z-10 pointer-events-none">
            <span className="text-[10px] md:text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest">
              Implementation Ease <ArrowRight className="w-3 h-3 inline ml-1" />
            </span>
          </div>

          {/* SVG matrix area */}
          <div
            ref={svgRef}
            className="ml-10 md:ml-12 mb-8 md:mb-10"
            style={{ aspectRatio: "4 / 3", maxHeight: 420 }}
          >
            {W > 0 && H > 0 && (
              <svg
                width={W}
                height={H}
                viewBox={`0 0 ${W} ${H}`}
                className="block"
              >
                {/* Background quadrants */}
                <rect
                  x={0}
                  y={0}
                  width={W / 2}
                  height={H / 2}
                  fill="rgba(0, 59, 125, 0.04)"
                />
                <rect
                  x={W / 2}
                  y={0}
                  width={W / 2}
                  height={H / 2}
                  fill="rgba(0, 59, 125, 0.08)"
                />
                <rect
                  x={0}
                  y={H / 2}
                  width={W / 2}
                  height={H / 2}
                  fill="rgba(100, 116, 139, 0.03)"
                />
                <rect
                  x={W / 2}
                  y={H / 2}
                  width={W / 2}
                  height={H / 2}
                  fill="rgba(100, 116, 139, 0.05)"
                />

                {/* Grid lines */}
                {[25, 50, 75].map((pct) => (
                  <g key={pct}>
                    <line
                      x1={(pct / 100) * W}
                      y1={0}
                      x2={(pct / 100) * W}
                      y2={H}
                      stroke="var(--border)"
                      strokeWidth={pct === 50 ? 1.5 : 0.5}
                      strokeDasharray={pct === 50 ? "none" : "4 4"}
                    />
                    <line
                      x1={0}
                      y1={(pct / 100) * H}
                      x2={W}
                      y2={(pct / 100) * H}
                      stroke="var(--border)"
                      strokeWidth={pct === 50 ? 1.5 : 0.5}
                      strokeDasharray={pct === 50 ? "none" : "4 4"}
                    />
                  </g>
                ))}

                {/* Quadrant labels */}
                <text
                  x={W * 0.25}
                  y={24}
                  textAnchor="middle"
                  className="text-[10px] md:text-[11px] font-semibold uppercase select-none"
                  fill="rgba(0, 59, 125, 0.25)"
                >
                  Strategic Bets
                </text>
                <text
                  x={W * 0.75}
                  y={24}
                  textAnchor="middle"
                  className="text-[10px] md:text-[11px] font-semibold uppercase select-none"
                  fill="rgba(0, 59, 125, 0.35)"
                >
                  Do First
                </text>
                <text
                  x={W * 0.25}
                  y={H - 10}
                  textAnchor="middle"
                  className="text-[10px] md:text-[11px] font-semibold uppercase select-none"
                  fill="rgba(100, 116, 139, 0.25)"
                >
                  Deprioritize
                </text>
                <text
                  x={W * 0.75}
                  y={H - 10}
                  textAnchor="middle"
                  className="text-[10px] md:text-[11px] font-semibold uppercase select-none"
                  fill="rgba(100, 116, 139, 0.3)"
                >
                  Quick Wins
                </text>

                {/* Bubbles */}
                {recommendations.map((item) => (
                  <Bubble
                    key={item.id}
                    item={item}
                    isSelected={selected === item.id}
                    isHovered={hovered === item.id}
                    matrixWidth={W}
                    matrixHeight={H}
                    onSelect={() =>
                      setSelected(selected === item.id ? null : item.id)
                    }
                    onHover={() => setHovered(item.id)}
                    onLeave={() => setHovered(null)}
                  />
                ))}
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Quick-select strip for mobile / accessibility */}
      <div className="flex flex-wrap gap-2">
        {recommendations.map((item) => {
          const config = priorityConfig[item.priority]
          const isActive = selected === item.id
          return (
            <button
              key={item.id}
              onClick={() =>
                setSelected(isActive ? null : item.id)
              }
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                isActive
                  ? config.badge + " border-transparent shadow-sm"
                  : "bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:border-[var(--royal-blue)]/40"
              )}
            >
              <item.icon className="w-3 h-3" />
              {item.shortLabel}
              <ChevronRight
                className={cn(
                  "w-3 h-3 transition-transform",
                  isActive && "rotate-90"
                )}
              />
            </button>
          )
        })}
      </div>

      {/* Detail panel */}
      {selectedItem && (
        <DetailPanel
          item={selectedItem}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
