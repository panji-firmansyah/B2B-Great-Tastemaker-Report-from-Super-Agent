"use client"

import { useState, useRef, useEffect } from "react"
import { CheckCircle2, FileText, Users, TrendingUp, Award, Target, Rocket } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface Milestone {
  id: string
  day: number
  phase: "immediate" | "short-term" | "medium-term"
  title: string
  description: string
  metric: string
  icon: React.ReactNode
}

const milestones: Milestone[] = [
  {
    id: "m1",
    day: 7,
    phase: "immediate",
    title: "Update Messaging",
    description: "Update all client-facing materials with new expert-led positioning and Indonesian market context.",
    metric: "3 updated pitch decks",
    icon: <FileText className="w-5 h-5" />
  },
  {
    id: "m2",
    day: 15,
    phase: "immediate",
    title: "Case Study Pipeline",
    description: "Develop Indonesian case study pipeline to build credibility in trust-first market.",
    metric: "5 case study leads identified",
    icon: <Users className="w-5 h-5" />
  },
  {
    id: "m3",
    day: 25,
    phase: "immediate",
    title: "Formalize Vertical Packs",
    description: "Transform internal Jasa/Enterprise Pack concepts into client-facing offerings.",
    metric: "2 packaged offerings launched",
    icon: <Target className="w-5 h-5" />
  },
  {
    id: "m4",
    day: 35,
    phase: "short-term",
    title: "Launch Foundation Tier",
    description: "Deploy repositioned Foundation tier with Opportunity Score as lead magnet.",
    metric: "10 Foundation completions",
    icon: <Rocket className="w-5 h-5" />
  },
  {
    id: "m5",
    day: 45,
    phase: "short-term",
    title: "Positioning Training",
    description: "Train on new messaging framework emphasizing expertise over AI technology.",
    metric: "30% Sprint conversion rate",
    icon: <TrendingUp className="w-5 h-5" />
  },
  {
    id: "m6",
    day: 55,
    phase: "short-term",
    title: "Pricing Validation",
    description: "Establish pricing validation research with Indonesian B2B segment feedback.",
    metric: "20 pricing interviews completed",
    icon: <CheckCircle2 className="w-5 h-5" />
  },
  {
    id: "m7",
    day: 70,
    phase: "medium-term",
    title: "Jakarta Pilot Clients",
    description: "Secure 2-3 Jakarta-based pilot clients to validate market positioning.",
    metric: "2 Engine clients secured",
    icon: <Users className="w-5 h-5" />
  },
  {
    id: "m8",
    day: 80,
    phase: "medium-term",
    title: "Gather Testimonials",
    description: "Collect testimonials emphasizing trust, expertise, and Indonesian market understanding.",
    metric: "NPS score >50 achieved",
    icon: <Award className="w-5 h-5" />
  },
  {
    id: "m9",
    day: 90,
    phase: "medium-term",
    title: "Refine Workshop",
    description: "Refine Activation Workshop based on pilot client feedback and deployment success.",
    metric: "80% asset deployment rate",
    icon: <CheckCircle2 className="w-5 h-5" />
  }
]

const phaseConfig = {
  immediate: {
    label: "Immediate",
    days: "0-30 days",
    color: "#003B7D",
    lightColor: "rgba(0, 59, 125, 0.1)"
  },
  "short-term": {
    label: "Short-term",
    days: "30-60 days",
    color: "#0052AD",
    lightColor: "rgba(0, 82, 173, 0.1)"
  },
  "medium-term": {
    label: "Medium-term",
    days: "60-90 days",
    color: "#D4AF37",
    lightColor: "rgba(212, 175, 55, 0.1)"
  }
}

export function ImplementationTimeline() {
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>("m1")
  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
        const maxScroll = scrollWidth - clientWidth
        const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0
        setScrollProgress(progress)
      }
    }

    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", handleScroll)
      return () => container.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const selectedMilestoneData = milestones.find(m => m.id === selectedMilestone)

  const showLeftFade = scrollProgress > 5
  const showRightFade = scrollProgress < 95

  return (
    <div className="relative w-full">
      {/* Phase indicators */}
      <div className="flex justify-between mb-6 px-4">
        {Object.entries(phaseConfig).map(([key, config]) => (
          <div key={key} className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: config.color }}
            />
            <div>
              <div className="font-semibold text-sm" style={{ color: config.color }}>
                {config.label}
              </div>
              <div className="text-xs text-[var(--muted-foreground)]">{config.days}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Scrollable timeline container */}
      <div className="relative">
        {/* Left fade indicator */}
        {showLeftFade && (
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none rounded-l-lg" />
        )}
        
        {/* Right fade indicator */}
        {showRightFade && (
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none rounded-r-lg" />
        )}
        
        <div
          ref={scrollContainerRef}
          className="relative overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-[var(--royal-blue)] scrollbar-track-[var(--border)] border-2 border-[var(--border)] rounded-lg bg-white shadow-sm"
          style={{ scrollbarWidth: "thin" }}
        >
          <div className="relative min-w-[1200px] px-8 py-8">
          {/* Background phases */}
          <div className="absolute top-0 left-8 right-8 h-full flex">
            <div
              className="flex-1 rounded-l-lg"
              style={{ backgroundColor: phaseConfig.immediate.lightColor }}
            />
            <div
              className="flex-1"
              style={{ backgroundColor: phaseConfig["short-term"].lightColor }}
            />
            <div
              className="flex-1 rounded-r-lg"
              style={{ backgroundColor: phaseConfig["medium-term"].lightColor }}
            />
          </div>

          {/* Timeline line */}
          <div className="absolute top-1/2 left-8 right-8 h-1 bg-[var(--border)] -translate-y-1/2">
            {/* Animated progress bar */}
            <div
              className="h-full transition-all duration-300 ease-out rounded-full"
              style={{
                width: `${scrollProgress}%`,
                background: `linear-gradient(90deg, ${phaseConfig.immediate.color} 0%, ${phaseConfig["short-term"].color} 50%, ${phaseConfig["medium-term"].color} 100%)`
              }}
            />
          </div>

          {/* Day markers */}
          <div className="absolute top-1/2 left-8 right-8 flex justify-between -translate-y-1/2">
            {[0, 30, 60, 90].map(day => (
              <div key={day} className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-[var(--border)] border-2 border-white" />
                <div className="text-xs font-medium text-[var(--muted-foreground)] mt-2">
                  Day {day}
                </div>
              </div>
            ))}
          </div>

          {/* Milestones */}
          <div className="relative h-48 flex items-center">
            {milestones.map((milestone, index) => {
              const isSelected = selectedMilestone === milestone.id
              const position = (milestone.day / 90) * 100
              const phase = phaseConfig[milestone.phase]
              const isEven = index % 2 === 0

              return (
                <button
                  key={milestone.id}
                  onClick={() => setSelectedMilestone(isSelected ? null : milestone.id)}
                  className="absolute group cursor-pointer transition-transform hover:scale-110"
                  style={{
                    left: `${position}%`,
                    top: isEven ? "25%" : "75%",
                    transform: "translate(-50%, -50%)"
                  }}
                >
                  {/* Connecting line */}
                  <div
                    className="absolute left-1/2 w-0.5 bg-[var(--border)] -translate-x-1/2"
                    style={{
                      height: isEven ? "32px" : "32px",
                      [isEven ? "bottom" : "top"]: "100%"
                    }}
                  />

                  {/* Milestone node */}
                  <div
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                      isSelected ? "ring-4 ring-offset-2" : ""
                    }`}
                    style={{
                      backgroundColor: phase.color,
                      "--tw-ring-color": phase.color
                    } as React.CSSProperties}
                  >
                    {milestone.icon}
                  </div>

                  {/* Tooltip on hover */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-[var(--foreground)] text-white text-xs px-3 py-1.5 rounded shadow-lg"
                    style={{
                      [isEven ? "top" : "bottom"]: "100%",
                      marginTop: isEven ? "-8px" : undefined,
                      marginBottom: !isEven ? "-8px" : undefined
                    }}
                  >
                    {milestone.title}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="text-center text-sm text-[var(--muted-foreground)] mt-2 mb-4">
        ← Scroll horizontally to explore the timeline →
      </div>

      {/* Selected milestone details */}
      {selectedMilestoneData && (
        <Card className="mt-6 border-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white flex-shrink-0"
                style={{ backgroundColor: phaseConfig[selectedMilestoneData.phase].color }}
              >
                {selectedMilestoneData.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-xl font-semibold">{selectedMilestoneData.title}</h4>
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: phaseConfig[selectedMilestoneData.phase].lightColor,
                      color: phaseConfig[selectedMilestoneData.phase].color
                    }}
                  >
                    Day {selectedMilestoneData.day}
                  </span>
                </div>
                <p className="text-[var(--muted-foreground)] mb-3">
                  {selectedMilestoneData.description}
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--sentiment-good)]" />
                  <span className="text-sm font-medium">Success Metric:</span>
                  <span className="text-sm text-[var(--muted-foreground)]">
                    {selectedMilestoneData.metric}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!selectedMilestoneData && (
        <div className="text-center text-sm text-[var(--muted-foreground)] mt-6 py-8 border-2 border-dashed border-[var(--border)] rounded-lg">
          Click any milestone node to view details
        </div>
      )}

      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          height: 8px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: var(--border);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: var(--royal-blue);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: var(--royal-blue-light);
        }
      `}</style>
    </div>
    </div>
  )
}
