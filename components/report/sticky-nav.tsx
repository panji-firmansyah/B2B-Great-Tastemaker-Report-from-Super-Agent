"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const sections = [
  { id: "executive-summary", label: "Executive Summary", short: "Summary" },
  { id: "service-architecture", label: "Service Architecture", short: "Services" },
  { id: "market-landscape", label: "Market Landscape", short: "Market" },
  { id: "competitive-dynamics", label: "Competitive Dynamics", short: "Competition" },
  { id: "customer-insights", label: "Customer Insights", short: "Customers" },
  { id: "strategic-recommendations", label: "Strategic Recommendations", short: "Strategy" },
  { id: "implementation", label: "Implementation Roadmap", short: "Roadmap" },
]

export function StickyNav() {
  const [activeSection, setActiveSection] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.8)

      const sectionEls = sections
        .map((s) => ({
          id: s.id,
          el: document.getElementById(s.id),
        }))
        .filter((s) => s.el)

      const current = sectionEls.find((s) => {
        const rect = s.el!.getBoundingClientRect()
        return rect.top <= 120 && rect.bottom > 120
      })

      if (current) {
        setActiveSection(current.id)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
      setMobileOpen(false)
    }
  }

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--border)]"
          : "bg-transparent pointer-events-none"
      )}
      aria-label="Report sections"
    >
      <div className={cn(
        "mx-auto max-w-6xl px-5 md:px-8 flex items-center justify-between h-14 transition-opacity",
        isScrolled ? "opacity-100 pointer-events-auto" : "opacity-0"
      )}>
        {/* Logo/title */}
        <span className="text-sm font-semibold text-[var(--royal-blue)] tracking-tight whitespace-nowrap">
          GT Report
        </span>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer",
                activeSection === s.id
                  ? "bg-[var(--royal-blue)] text-white"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--section-alt)]"
              )}
            >
              {s.short}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-[var(--section-alt)] cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <X className="w-5 h-5 text-[var(--foreground)]" />
          ) : (
            <Menu className="w-5 h-5 text-[var(--foreground)]" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && isScrolled && (
        <div className="lg:hidden bg-white border-b border-[var(--border)] shadow-lg">
          <div className="mx-auto max-w-6xl px-5 py-3 flex flex-col gap-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={cn(
                  "px-4 py-2.5 rounded-md text-sm font-medium text-left transition-colors cursor-pointer",
                  activeSection === s.id
                    ? "bg-[var(--royal-blue)] text-white"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--section-alt)]"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
