"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { Users } from "lucide-react"

interface AgeGroup {
  label: string
  percentage: number
  color: string
  highlight?: boolean
}

const ageGroups: AgeGroup[] = [
  { label: "18-25", percentage: 22, color: "#0052AD" },
  { label: "26-35", percentage: 46, color: "#003B7D", highlight: true },
  { label: "36-45", percentage: 20, color: "#2563EB" },
  { label: "46+", percentage: 12, color: "#64748B" },
]

function AnimatedBar({
  group,
  isVisible,
  index,
}: {
  group: AgeGroup
  isVisible: boolean
  index: number
}) {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setWidth(group.percentage)
      }, 200 + index * 150)
      return () => clearTimeout(timer)
    }
  }, [isVisible, group.percentage, index])

  return (
    <div
      className={cn(
        "flex items-center gap-4 transition-all duration-500",
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Label */}
      <div className="w-14 text-right shrink-0">
        <span
          className={cn(
            "text-sm font-semibold",
            group.highlight
              ? "text-[var(--royal-blue)]"
              : "text-[var(--muted-foreground)]"
          )}
        >
          {group.label}
        </span>
      </div>

      {/* Bar container */}
      <div className="flex-1 relative h-10 rounded-lg bg-[var(--section-alt)] overflow-hidden border border-[var(--border)]">
        {/* Fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-lg transition-all duration-1000 ease-out flex items-center justify-end pr-3"
          style={{
            width: `${width}%`,
            backgroundColor: group.color,
            transitionDelay: `${200 + index * 150}ms`,
          }}
        >
          {width > 15 && (
            <span className="text-xs font-bold text-white tabular-nums">
              {group.percentage}%
            </span>
          )}
        </div>

        {/* Percentage outside bar for small values */}
        {width > 0 && width <= 15 && (
          <span
            className="absolute top-1/2 -translate-y-1/2 text-xs font-bold text-[var(--foreground)] tabular-nums"
            style={{ left: `calc(${width}% + 8px)` }}
          >
            {group.percentage}%
          </span>
        )}

        {/* Highlight badge */}
        {group.highlight && isVisible && (
          <div
            className={cn(
              "absolute -top-1 -right-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all duration-500",
              "bg-[var(--gold-accent)] text-[#1A1F2E]"
            )}
            style={{
              opacity: width > 0 ? 1 : 0,
              transitionDelay: "800ms",
            }}
          >
            Largest Cohort
          </div>
        )}
      </div>
    </div>
  )
}

export function DemographicDistributionChart() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      })
    },
    []
  )

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(handleIntersect, {
      threshold: 0.2,
      rootMargin: "0px 0px -30px 0px",
    })

    observer.observe(el)
    return () => observer.disconnect()
  }, [handleIntersect])

  return (
    <div
      ref={containerRef}
      className="my-8 rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--section-alt)]">
        <div className="w-7 h-7 rounded-lg bg-[var(--royal-blue)]/10 flex items-center justify-center">
          <Users className="w-3.5 h-3.5 text-[var(--royal-blue)]" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[var(--foreground)]">
            E-Commerce Users by Age
          </h4>
          <p className="text-xs text-[var(--muted-foreground)]">
            Indonesia{"'"}s digital-first demographic advantage
          </p>
        </div>
      </div>

      {/* Chart body */}
      <div className="p-5 md:p-6 flex flex-col gap-4">
        {ageGroups.map((group, i) => (
          <AnimatedBar
            key={group.label}
            group={group}
            isVisible={isVisible}
            index={i}
          />
        ))}
      </div>

      {/* Footer insight */}
      <div className="px-5 py-3.5 border-t border-[var(--border)] bg-[var(--section-alt)]">
        <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
          <strong className="text-[var(--foreground)]">46% aged 26-35</strong>{" "}
          &mdash; the primary adopter cohort comfortable with AI tools and
          mobile-first workflows, representing GT{"'"}s ideal buyer profile.
        </p>
      </div>
    </div>
  )
}
