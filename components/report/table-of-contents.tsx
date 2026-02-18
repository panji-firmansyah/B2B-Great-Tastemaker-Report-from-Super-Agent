"use client"

import {
  Layers,
  Globe,
  Swords,
  Users,
  Target,
  Rocket,
  ChevronRight,
} from "lucide-react"

const tocItems = [
  {
    id: "service-architecture",
    number: "01",
    title: "Service Architecture & Offering",
    description: "GT's three-tier service model, pricing, and operational structure",
    icon: Layers,
  },
  {
    id: "market-landscape",
    number: "02",
    title: "Indonesian Market Landscape",
    description: "Economic indicators, digital economy trends, and demographic insights",
    icon: Globe,
  },
  {
    id: "competitive-dynamics",
    number: "03",
    title: "Competitive Dynamics",
    description: "Major players, positioning strategies, and market gaps",
    icon: Swords,
  },
  {
    id: "customer-insights",
    number: "04",
    title: "Customer Insights & Preferences",
    description: "Indonesian B2B buyer behavior, trust culture, and decision criteria",
    icon: Users,
  },
  {
    id: "strategic-recommendations",
    number: "05",
    title: "Strategic Recommendations",
    description: "Messaging, differentiation, and product enhancement priorities",
    icon: Target,
  },
  {
    id: "implementation",
    number: "06",
    title: "Implementation Roadmap",
    description: "90-day action plan with success metrics and milestones",
    icon: Rocket,
  },
]

export function TableOfContents() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tocItems.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="group flex flex-col p-5 rounded-xl border border-[var(--border)] bg-white text-left transition-all hover:shadow-md hover:border-[var(--royal-blue)]/30 cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--royal-blue)]/8 flex items-center justify-center group-hover:bg-[var(--royal-blue)]/15 transition-colors">
                <Icon className="w-4.5 h-4.5 text-[var(--royal-blue)]" />
              </div>
              <span className="text-xs font-mono text-[var(--muted-foreground)] tracking-wider">
                {item.number}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] mb-1.5 group-hover:text-[var(--royal-blue)] transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-[var(--muted-foreground)] leading-relaxed flex-1">
              {item.description}
            </p>
            <div className="mt-3 flex items-center gap-1 text-xs font-medium text-[var(--royal-blue)] opacity-0 group-hover:opacity-100 transition-opacity">
              Read section <ChevronRight className="w-3 h-3" />
            </div>
          </button>
        )
      })}
    </div>
  )
}
