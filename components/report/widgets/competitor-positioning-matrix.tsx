"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"
import { Info, X } from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Competitor {
  name: string
  x: number // 0 = Traditional, 100 = AI-Powered
  y: number // 0 = Project-Based, 100 = Retainer-Focused
  size: number // bubble radius scale 1-5
  services: string[]
  model: string
  isGT?: boolean
}

const competitors: Competitor[] = [
  {
    name: "Great Tastemaker",
    x: 82,
    y: 58,
    size: 3.2,
    services: [
      "AI-powered GTM strategy",
      "Content production (16-32 assets/cycle)",
      "Opportunity Score analysis",
      "Custom-coded landing pages",
    ],
    model: "Sprint (4-day) + Engine retainer hybrid",
    isGT: true,
  },
  {
    name: "Hashmeta",
    x: 42,
    y: 80,
    size: 4.5,
    services: [
      "HubSpot implementation",
      "Inbound marketing",
      "SEO & content",
      "Marketing automation",
    ],
    model: "Long-term retainer (HubSpot Platinum Partner, 1,000+ brands)",
  },
  {
    name: "Callbox",
    x: 35,
    y: 72,
    size: 4,
    services: [
      "Multi-touch lead generation",
      "Account-based marketing",
      "Data-driven outreach",
      "Appointment setting",
    ],
    model: "Retainer-based lead gen across SEA",
  },
  {
    name: "YCP Group",
    x: 28,
    y: 55,
    size: 3.8,
    services: [
      "Strategic GTM consulting",
      "Market entry advisory",
      "Corporate strategy",
      "M&A advisory",
    ],
    model: "Project-based & retainer consulting",
  },
  {
    name: "KG Media",
    x: 22,
    y: 85,
    size: 4.2,
    services: [
      "Display advertising",
      "Content publishing (Kompas network)",
      "Native advertising",
      "Brand campaigns",
    ],
    model: "Annual media retainers & campaign packages",
  },
  {
    name: "Dentsu Indonesia",
    x: 48,
    y: 88,
    size: 4.8,
    services: [
      "Full-service advertising",
      "Media planning & buying",
      "Digital transformation",
      "Data & analytics",
    ],
    model: "Enterprise retainers (global network)",
  },
  {
    name: "Mekari",
    x: 72,
    y: 65,
    size: 3.5,
    services: [
      "SaaS HR & finance",
      "Digital business tools",
      "Workflow automation",
      "B2B platform solutions",
    ],
    model: "SaaS subscription + enterprise deals ($71M raised)",
  },
  {
    name: "Freelance/Upwork",
    x: 55,
    y: 12,
    size: 3,
    services: [
      "Ad-hoc content writing",
      "Graphic design",
      "Social media management",
      "SEO audits",
    ],
    model: "Project-based / gig economy",
  },
  {
    name: "Local Boutiques",
    x: 18,
    y: 42,
    size: 2.5,
    services: [
      "Branding & creative",
      "Social media management",
      "Event marketing",
      "PR & communications",
    ],
    model: "Mixed project + small retainers",
  },
  {
    name: "Accenture Song",
    x: 60,
    y: 92,
    size: 4.6,
    services: [
      "Digital transformation",
      "Experience design",
      "Marketing operations",
      "AI-powered personalization",
    ],
    model: "Enterprise retainers (premium pricing)",
  },
]

/* Opportunity zones — translucent gold rectangles */
const opportunityZones = [
  {
    label: "AI-Speed\nRetainer Gap",
    x1: 68,
    y1: 62,
    x2: 96,
    y2: 96,
  },
  {
    label: "Fast Sprint\nOpportunity",
    x1: 70,
    y1: 18,
    x2: 96,
    y2: 48,
  },
]

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function dataToCanvas(
  dataX: number,
  dataY: number,
  bounds: { left: number; right: number; top: number; bottom: number }
) {
  const x = bounds.left + (dataX / 100) * (bounds.right - bounds.left)
  const y = bounds.bottom - (dataY / 100) * (bounds.bottom - bounds.top)
  return { x, y }
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function CompetitorPositioningMatrix() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [hovered, setHovered] = useState<Competitor | null>(null)
  const [selected, setSelected] = useState<Competitor | null>(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  // Measure container
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect
        // Maintain 4:3 aspect-ish but cap height
        const height = Math.min(width * 0.72, 520)
        setDimensions({ width, height })
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Entrance animation
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const { width, height } = dimensions
  const padding = { top: 32, right: 24, bottom: 52, left: 52 }
  const isMobile = width < 520

  if (isMobile) {
    padding.left = 36
    padding.bottom = 44
    padding.right = 16
    padding.top = 24
  }

  const bounds = {
    left: padding.left,
    right: width - padding.right,
    top: padding.top,
    bottom: height - padding.bottom,
  }

  const plotW = bounds.right - bounds.left
  const plotH = bounds.bottom - bounds.top

  const handleBubbleInteraction = useCallback(
    (comp: Competitor, cx: number, cy: number) => {
      setSelected(comp)
      setTooltipPos({ x: cx, y: cy })
    },
    []
  )

  const handlePointerMove = useCallback(
    (comp: Competitor, cx: number, cy: number) => {
      setHovered(comp)
      setTooltipPos({ x: cx, y: cy })
    },
    []
  )

  const activeCompetitor = selected || hovered

  return (
    <div className="my-8">
      {/* Title bar */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-5 rounded-full bg-[var(--royal-blue)]" />
        <h4 className="text-sm font-semibold text-[var(--foreground)] tracking-tight">
          Competitor Positioning Matrix
        </h4>
        <div className="group relative ml-auto cursor-pointer">
          <Info className="w-4 h-4 text-[var(--muted-foreground)] hover:text-[var(--royal-blue)] transition-colors" />
          <div className="absolute right-0 top-6 z-30 w-56 rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 text-xs text-[var(--muted-foreground)] leading-relaxed shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity">
            Bubble size reflects relative market presence. Click any bubble
            for details. Gold zones highlight strategic opportunity areas
            for Great Tastemaker.
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mb-4 text-xs text-[var(--muted-foreground)]">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-[#003B7D]" />
          Great Tastemaker
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-full bg-[#64748B]" />
          Competitors
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="inline-block w-3 h-3 rounded"
            style={{ backgroundColor: "rgba(212,175,55,0.18)" }}
          />
          Opportunity Zone
        </span>
        <span className="flex items-center gap-1.5 ml-auto opacity-70">
          Bubble size = market presence
        </span>
      </div>

      {/* Chart area */}
      <div
        ref={containerRef}
        className="relative w-full select-none rounded-xl border border-[var(--border)] bg-[var(--section-alt)] overflow-hidden"
        style={{ minHeight: 320 }}
      >
        {width > 0 && height > 0 && (
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className={cn(
              "transition-opacity duration-700",
              isVisible ? "opacity-100" : "opacity-0"
            )}
            onPointerLeave={() => {
              setHovered(null)
            }}
          >
            {/* ---- Grid lines ---- */}
            {[0, 25, 50, 75, 100].map((v) => {
              const { x } = dataToCanvas(v, 0, bounds)
              const { y } = dataToCanvas(0, v, bounds)
              return (
                <g key={v}>
                  <line
                    x1={x}
                    y1={bounds.top}
                    x2={x}
                    y2={bounds.bottom}
                    stroke="#E2E8F0"
                    strokeWidth={1}
                    strokeDasharray={v === 50 ? "0" : "4 4"}
                    opacity={v === 50 ? 0.6 : 0.4}
                  />
                  <line
                    x1={bounds.left}
                    y1={y}
                    x2={bounds.right}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeWidth={1}
                    strokeDasharray={v === 50 ? "0" : "4 4"}
                    opacity={v === 50 ? 0.6 : 0.4}
                  />
                </g>
              )
            })}

            {/* ---- Opportunity zones ---- */}
            {opportunityZones.map((zone, i) => {
              const topLeft = dataToCanvas(zone.x1, zone.y2, bounds)
              const bottomRight = dataToCanvas(zone.x2, zone.y1, bounds)
              const zw = bottomRight.x - topLeft.x
              const zh = bottomRight.y - topLeft.y
              const lines = zone.label.split("\n")
              return (
                <g key={i}>
                  <rect
                    x={topLeft.x}
                    y={topLeft.y}
                    width={zw}
                    height={zh}
                    rx={8}
                    fill="rgba(212,175,55,0.10)"
                    stroke="rgba(212,175,55,0.30)"
                    strokeWidth={1.5}
                    strokeDasharray="6 3"
                    className={cn(
                      "transition-all duration-700",
                      isVisible
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                    style={{ transitionDelay: `${600 + i * 200}ms` }}
                  />
                  {lines.map((line, li) => (
                    <text
                      key={li}
                      x={topLeft.x + zw / 2}
                      y={topLeft.y + zh / 2 + (li - (lines.length - 1) / 2) * 14}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#B8960A"
                      fontSize={isMobile ? 9 : 11}
                      fontWeight={600}
                      fontFamily="var(--font-sans)"
                      opacity={0.7}
                    >
                      {line}
                    </text>
                  ))}
                </g>
              )
            })}

            {/* ---- Competitor bubbles ---- */}
            {competitors.map((comp, i) => {
              const { x: cx, y: cy } = dataToCanvas(comp.x, comp.y, bounds)
              const baseR = isMobile
                ? comp.size * 5.5
                : comp.size * 7.5
              const isActive = activeCompetitor?.name === comp.name
              const isGT = comp.isGT

              return (
                <g
                  key={comp.name}
                  className="cursor-pointer"
                  onPointerEnter={() => handlePointerMove(comp, cx, cy)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => handleBubbleInteraction(comp, cx, cy)}
                  style={{
                    transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  {/* Glow ring for active */}
                  {isActive && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={baseR + 6}
                      fill="none"
                      stroke={isGT ? "#003B7D" : "#64748B"}
                      strokeWidth={2}
                      opacity={0.3}
                    />
                  )}

                  {/* GT pulse ring */}
                  {isGT && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={baseR + 3}
                      fill="none"
                      stroke="#003B7D"
                      strokeWidth={1.5}
                      opacity={0.25}
                    >
                      <animate
                        attributeName="r"
                        from={baseR + 3}
                        to={baseR + 14}
                        dur="2.5s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        from="0.25"
                        to="0"
                        dur="2.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}

                  {/* Main bubble */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={baseR}
                    fill={isGT ? "#003B7D" : "#94A3B8"}
                    opacity={
                      isActive
                        ? 1
                        : activeCompetitor
                          ? 0.35
                          : isGT
                            ? 0.92
                            : 0.55
                    }
                    stroke={isGT ? "#002855" : "#64748B"}
                    strokeWidth={isActive ? 2.5 : isGT ? 2 : 1}
                    className={cn(
                      "transition-all duration-500",
                      isVisible
                        ? "scale-100"
                        : "scale-0"
                    )}
                    style={{
                      transformOrigin: `${cx}px ${cy}px`,
                      transitionDelay: `${300 + i * 60}ms`,
                    }}
                  />

                  {/* Label */}
                  <text
                    x={cx}
                    y={cy + baseR + (isMobile ? 11 : 14)}
                    textAnchor="middle"
                    fill={isGT ? "#003B7D" : "#475569"}
                    fontSize={isMobile ? 9 : 11}
                    fontWeight={isGT ? 700 : 500}
                    fontFamily="var(--font-sans)"
                    opacity={
                      isActive
                        ? 1
                        : activeCompetitor
                          ? 0.3
                          : 0.8
                    }
                    className="transition-opacity duration-300 pointer-events-none"
                  >
                    {comp.name}
                  </text>

                  {/* GT inner icon - star */}
                  {isGT && (
                    <text
                      x={cx}
                      y={cy + 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#FFFFFF"
                      fontSize={isMobile ? 12 : 16}
                      fontWeight={700}
                      fontFamily="var(--font-sans)"
                      className="pointer-events-none"
                    >
                      GT
                    </text>
                  )}
                </g>
              )
            })}

            {/* ---- Axis labels ---- */}
            {/* X-axis */}
            <text
              x={bounds.left}
              y={height - (isMobile ? 6 : 10)}
              textAnchor="start"
              fill="#94A3B8"
              fontSize={isMobile ? 9 : 11}
              fontWeight={500}
              fontFamily="var(--font-sans)"
            >
              Traditional
            </text>
            <text
              x={(bounds.left + bounds.right) / 2}
              y={height - (isMobile ? 6 : 10)}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize={isMobile ? 9 : 11}
              fontWeight={600}
              fontFamily="var(--font-sans)"
            >
              Service Approach
            </text>
            <text
              x={bounds.right}
              y={height - (isMobile ? 6 : 10)}
              textAnchor="end"
              fill="#94A3B8"
              fontSize={isMobile ? 9 : 11}
              fontWeight={500}
              fontFamily="var(--font-sans)"
            >
              AI-Powered
            </text>

            {/* Y-axis */}
            <text
              x={isMobile ? 8 : 12}
              y={bounds.bottom}
              textAnchor="start"
              fill="#94A3B8"
              fontSize={isMobile ? 9 : 11}
              fontWeight={500}
              fontFamily="var(--font-sans)"
              transform={`rotate(-90, ${isMobile ? 8 : 12}, ${bounds.bottom})`}
            >
              Project-Based
            </text>
            <text
              x={isMobile ? 8 : 12}
              y={(bounds.top + bounds.bottom) / 2}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize={isMobile ? 9 : 11}
              fontWeight={600}
              fontFamily="var(--font-sans)"
              transform={`rotate(-90, ${isMobile ? 8 : 12}, ${(bounds.top + bounds.bottom) / 2})`}
            >
              Engagement Model
            </text>
            <text
              x={isMobile ? 8 : 12}
              y={bounds.top}
              textAnchor="end"
              fill="#94A3B8"
              fontSize={isMobile ? 9 : 11}
              fontWeight={500}
              fontFamily="var(--font-sans)"
              transform={`rotate(-90, ${isMobile ? 8 : 12}, ${bounds.top})`}
            >
              Retainer-Focused
            </text>

            {/* ---- Axis arrows ---- */}
            <line
              x1={bounds.left}
              y1={bounds.bottom}
              x2={bounds.right + 4}
              y2={bounds.bottom}
              stroke="#CBD5E1"
              strokeWidth={1.5}
              markerEnd="url(#arrowRight)"
            />
            <line
              x1={bounds.left}
              y1={bounds.bottom}
              x2={bounds.left}
              y2={bounds.top - 4}
              stroke="#CBD5E1"
              strokeWidth={1.5}
              markerEnd="url(#arrowUp)"
            />

            <defs>
              <marker
                id="arrowRight"
                markerWidth="8"
                markerHeight="6"
                refX="8"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L8,3 L0,6" fill="#CBD5E1" />
              </marker>
              <marker
                id="arrowUp"
                markerWidth="6"
                markerHeight="8"
                refX="3"
                refY="0"
                orient="auto"
              >
                <path d="M0,8 L3,0 L6,8" fill="#CBD5E1" />
              </marker>
            </defs>
          </svg>
        )}

        {/* ---- Tooltip card ---- */}
        {activeCompetitor && width > 0 && (
          <div
            className="absolute z-20 pointer-events-none"
            style={{
              left: Math.min(
                Math.max(tooltipPos.x - 120, 8),
                width - 256
              ),
              top:
                tooltipPos.y > height * 0.55
                  ? tooltipPos.y - 180
                  : tooltipPos.y + 30,
            }}
          >
            <div
              className={cn(
                "w-60 rounded-xl border shadow-xl p-4 pointer-events-auto transition-all duration-200",
                activeCompetitor.isGT
                  ? "bg-[#003B7D] border-[#002855] text-white"
                  : "bg-[var(--card)] border-[var(--border)] text-[var(--foreground)]"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-sm font-bold tracking-tight">
                  {activeCompetitor.name}
                </h5>
                {selected && (
                  <button
                    className="pointer-events-auto p-0.5 rounded hover:bg-white/20 transition-colors cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(null)
                    }}
                  >
                    <X className="w-3.5 h-3.5 opacity-60" />
                  </button>
                )}
              </div>

              <p
                className={cn(
                  "text-xs leading-relaxed mb-2.5",
                  activeCompetitor.isGT
                    ? "text-white/70"
                    : "text-[var(--muted-foreground)]"
                )}
              >
                {activeCompetitor.model}
              </p>

              <div
                className={cn(
                  "text-xs font-medium mb-1.5",
                  activeCompetitor.isGT
                    ? "text-white/50"
                    : "text-[var(--muted-foreground)]"
                )}
              >
                Key Services
              </div>
              <ul className="space-y-1">
                {activeCompetitor.services.map((s) => (
                  <li
                    key={s}
                    className={cn(
                      "text-xs leading-snug flex items-start gap-1.5",
                      activeCompetitor.isGT
                        ? "text-white/85"
                        : "text-[var(--foreground)]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1.5 w-1 h-1 rounded-full shrink-0",
                        activeCompetitor.isGT
                          ? "bg-[var(--gold-accent)]"
                          : "bg-[var(--royal-blue)]"
                      )}
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Quadrant labels */}
      <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-[var(--muted-foreground)]">
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          Traditional + Project-Based
        </div>
        <div className="flex items-center gap-1.5 opacity-60 justify-end">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          AI-Powered + Project-Based
        </div>
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          Traditional + Retainer-Focused
        </div>
        <div className="flex items-center gap-1.5 opacity-60 justify-end">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "#D4AF37" }}
          />
          <span className="text-[#B8960A] font-medium">
            AI-Powered + Retainer (GT Target)
          </span>
        </div>
      </div>
    </div>
  )
}
