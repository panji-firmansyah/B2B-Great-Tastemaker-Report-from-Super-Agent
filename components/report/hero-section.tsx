"use client"

import { ChevronDown } from "lucide-react"
import { MetricCard } from "./metric-card"

const heroMetrics = [
  { metric: "92%", description: "AI workplace adoption in Indonesia" },
  { metric: "$130B", description: "Digital economy by 2025" },
  { metric: "9M", description: "Digital talent gap by 2030" },
  { metric: "5.11%", description: "GDP growth in 2025" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-gradient-to-b from-[var(--royal-blue)] via-[var(--royal-blue-dark)] to-[var(--royal-blue-deeper)] overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 hero-grid-pattern" aria-hidden="true" />

      {/* Subtle radial glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(ellipse, rgba(0,82,173,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8 py-24 md:py-32">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-medium text-white/80 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold-accent)] animate-pulse" />
            Super Report
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-white tracking-tight leading-[1.1] text-balance max-w-4xl">
          Great Tastemaker: Capturing Indonesia{"'"}s B2B GTM Revolution
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl">
          Comprehensive interactive analysis of business offering, market dynamics, competitive landscape, and strategic recommendations.
        </p>

        {/* Gold accent line */}
        <div className="mt-8 w-20 h-1 rounded-full bg-[var(--gold-accent)]" />

        {/* Metrics row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl">
          {heroMetrics.map((m) => (
            <MetricCard
              key={m.metric}
              metric={m.metric}
              description={m.description}
              variant="hero"
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs text-white/40 tracking-wider uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 text-white/40" />
      </div>
    </section>
  )
}
