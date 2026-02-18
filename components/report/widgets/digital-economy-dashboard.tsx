"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Globe, Wifi, Users, Clock } from "lucide-react"

interface MetricConfig {
  label: string
  value: number
  prefix?: string
  suffix?: string
  description: string
  icon: React.ElementType
}

const metrics: MetricConfig[] = [
  {
    label: "Digital Economy Size",
    value: 130,
    prefix: "$",
    suffix: "B",
    description: "Projected value of Indonesia's digital economy by 2025",
    icon: Globe,
  },
  {
    label: "Internet Penetration",
    value: 79,
    suffix: "%",
    description: "Share of Indonesia's population connected to the internet",
    icon: Wifi,
  },
  {
    label: "Internet Users",
    value: 205,
    suffix: "M",
    description: "Active internet users predominantly on mobile devices",
    icon: Users,
  },
  {
    label: "Avg. Daily Internet Use",
    value: 8,
    suffix: "hrs",
    description: "Average time Indonesians spend online each day",
    icon: Clock,
  },
]

function useCountUp(
  target: number,
  isVisible: boolean,
  duration: number = 1400
) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isVisible) return

    let startTime: number | null = null

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Ease-out cubic for a satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      }
    }

    rafRef.current = requestAnimationFrame(step)

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [isVisible, target, duration])

  return count
}

function DashboardCard({
  metric,
  isVisible,
  index,
}: {
  metric: MetricConfig
  isVisible: boolean
  index: number
}) {
  const count = useCountUp(metric.value, isVisible, 1400 + index * 150)
  const Icon = metric.icon

  return (
    <div
      className="group relative rounded-xl overflow-hidden transition-all duration-300 ease-out cursor-default"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transitionDelay: `${index * 120}ms`,
      }}
    >
      {/* Card body */}
      <div
        className="relative flex flex-col items-center text-center p-6 md:p-7 rounded-xl border border-white/10 transition-all duration-300 ease-out group-hover:border-white/20 group-hover:shadow-lg group-hover:shadow-[var(--royal-blue-dark)]/30 group-hover:-translate-y-1"
        style={{ backgroundColor: "var(--royal-blue)" }}
      >
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none rounded-xl"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Icon */}
        <div className="relative mb-4 flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 transition-colors duration-300 group-hover:bg-white/15">
          <Icon className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.8} />
        </div>

        {/* Animated number */}
        <span className="relative text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-none">
          {metric.prefix ?? ""}
          {count}
          {metric.suffix ?? ""}
        </span>

        {/* Label */}
        <span className="relative mt-2 text-sm font-medium text-white/70 leading-snug">
          {metric.label}
        </span>

        {/* Description (visible on hover) */}
        <p className="relative mt-2 text-xs text-white/0 transition-colors duration-300 group-hover:text-white/55 leading-relaxed max-w-[200px]">
          {metric.description}
        </p>

        {/* Gold accent border at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300 group-hover:h-[4px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #D4AF37, transparent)",
          }}
        />
      </div>
    </div>
  )
}

export function DigitalEconomyDashboard() {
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
      threshold: 0.15,
      rootMargin: "0px 0px -30px 0px",
    })

    observer.observe(el)

    return () => observer.disconnect()
  }, [handleIntersect])

  return (
    <div ref={containerRef} className="my-8">
      {/* Section heading */}
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--royal-blue)] mb-5">
        Indonesia{"'"}s Digital Economy at a Glance
      </p>

      {/* Cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {metrics.map((metric, i) => (
          <DashboardCard
            key={metric.label}
            metric={metric}
            isVisible={isVisible}
            index={i}
          />
        ))}
      </div>
    </div>
  )
}
