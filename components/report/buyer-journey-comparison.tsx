"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import {
  Mail,
  FileText,
  User,
  Clock,
  Building2,
  ShieldCheck,
  MessageCircle,
  Handshake,
  Users,
  Heart,
  Coffee,
  Star,
} from "lucide-react"

interface JourneyStep {
  icon: React.ElementType
  label: string
  detail: string
}

const westernSteps: JourneyStep[] = [
  {
    icon: Mail,
    label: "Email-First Outreach",
    detail: "Initial contact via formal email campaigns and cold outreach sequences.",
  },
  {
    icon: FileText,
    label: "Contract-Led Process",
    detail: "NDAs, SOWs, and formal proposals drive the evaluation process forward.",
  },
  {
    icon: User,
    label: "Individual Decision-Maker",
    detail: "A single budget holder or VP typically owns the purchasing decision.",
  },
  {
    icon: Clock,
    label: "Timeline-Driven",
    detail: "Structured procurement cycles with fixed deadlines and quarterly planning.",
  },
  {
    icon: Building2,
    label: "Platform-Based Evaluation",
    detail: "G2, Gartner, and RFP portals guide vendor comparison and selection.",
  },
  {
    icon: ShieldCheck,
    label: "Compliance-First Close",
    detail: "Legal review and procurement policy adherence finalize the deal.",
  },
]

const indonesianSteps: JourneyStep[] = [
  {
    icon: MessageCircle,
    label: "WhatsApp-First Contact",
    detail: "Deals start in WhatsApp chats, voice notes, and informal group discussions.",
  },
  {
    icon: Handshake,
    label: "Relationship-Led Trust",
    detail: "Personal rapport and mutual connections must be established before any proposal.",
  },
  {
    icon: Users,
    label: "Consensus Decision",
    detail: "Multiple stakeholders across departments must align before approval is granted.",
  },
  {
    icon: Coffee,
    label: "Face-to-Face Validation",
    detail: "In-person meetings and meals build the trust required to move forward.",
  },
  {
    icon: Heart,
    label: "Referral & Community-Driven",
    detail: "Peer recommendations and community endorsements outweigh formal marketing.",
  },
  {
    icon: Star,
    label: "Gengsi-Influenced Close",
    detail: "Prestige perception and status signaling influence the final purchase decision.",
  },
]

function StepCard({
  step,
  index,
  side,
  isVisible,
}: {
  step: JourneyStep
  index: number
  side: "western" | "indonesian"
  isVisible: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = step.icon

  const isWestern = side === "western"

  return (
    <div
      className={cn(
        "group relative flex items-start gap-3.5 rounded-xl border p-4 transition-all duration-500 cursor-default",
        isWestern
          ? "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
          : "border-[var(--royal-blue-light)]/25 bg-[var(--royal-blue)]/[0.04] hover:border-[var(--royal-blue-light)]/50 hover:shadow-md hover:shadow-[var(--royal-blue)]/5",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-5"
      )}
      style={{
        transitionDelay: isVisible ? `${index * 120 + 80}ms` : "0ms",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Step number badge */}
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center w-10 h-10 rounded-lg transition-colors duration-300",
          isWestern
            ? "bg-slate-100 group-hover:bg-slate-200"
            : "bg-[var(--royal-blue)]/10 group-hover:bg-[var(--royal-blue)]/20"
        )}
      >
        <Icon
          className={cn(
            "w-5 h-5 transition-colors duration-300",
            isWestern
              ? "text-slate-500 group-hover:text-slate-700"
              : "text-[var(--royal-blue)] group-hover:text-[var(--royal-blue-light)]"
          )}
        />
        <span
          className={cn(
            "absolute -top-1.5 -right-1.5 flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold leading-none",
            isWestern
              ? "bg-slate-200 text-slate-600"
              : "bg-[var(--royal-blue)] text-white"
          )}
        >
          {index + 1}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <h4
          className={cn(
            "text-sm font-semibold leading-snug transition-colors duration-300",
            isWestern
              ? "text-slate-800 group-hover:text-slate-950"
              : "text-[var(--royal-blue-dark)] group-hover:text-[var(--royal-blue)]"
          )}
        >
          {step.label}
        </h4>

        {/* Detail text - revealed on hover */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-400 ease-out",
            isHovered ? "max-h-20 opacity-100 mt-1.5" : "max-h-0 opacity-0 mt-0"
          )}
        >
          <p
            className={cn(
              "text-xs leading-relaxed",
              isWestern
                ? "text-slate-500"
                : "text-[var(--muted-foreground)]"
            )}
          >
            {step.detail}
          </p>
        </div>
      </div>
    </div>
  )
}

function ColumnHeader({
  side,
  isVisible,
}: {
  side: "western" | "indonesian"
  isVisible: boolean
}) {
  const isWestern = side === "western"

  return (
    <div
      className={cn(
        "mb-5 transition-all duration-600",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider mb-3",
          isWestern
            ? "bg-slate-100 text-slate-600"
            : "bg-[var(--royal-blue)]/10 text-[var(--royal-blue)]"
        )}
      >
        <span
          className={cn(
            "w-2 h-2 rounded-full",
            isWestern ? "bg-slate-400" : "bg-[var(--royal-blue)]"
          )}
        />
        {isWestern ? "Western B2B" : "Indonesian B2B"}
      </div>
      <h3
        className={cn(
          "text-lg md:text-xl font-bold tracking-tight",
          isWestern ? "text-slate-700" : "text-[var(--royal-blue-dark)]"
        )}
      >
        {isWestern ? "Structured & Transactional" : "Relational & Trust-First"}
      </h3>
      <p
        className={cn(
          "mt-1 text-sm leading-relaxed",
          isWestern ? "text-slate-500" : "text-[var(--muted-foreground)]"
        )}
      >
        {isWestern
          ? "Process-driven with formal procurement and individual authority."
          : "Relationship-driven with consensus building and cultural nuance."}
      </p>
    </div>
  )
}

function CenterDivider({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className={cn(
        "hidden lg:flex flex-col items-center justify-center gap-0 transition-all duration-700 delay-300",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      {/* Top decorative line */}
      <div className="w-px h-8 bg-gradient-to-b from-transparent to-[var(--border)]" />

      {/* "VS" badge */}
      <div className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--border)] bg-[var(--section-alt)]">
        <span className="text-xs font-bold text-[var(--muted-foreground)] tracking-wider">
          VS
        </span>
      </div>

      {/* Bottom decorative line */}
      <div className="w-px flex-1 bg-gradient-to-b from-[var(--border)] to-transparent" />
    </div>
  )
}

export function BuyerJourneyComparison() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const handleIntersection = useCallback(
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

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px",
    })

    observer.observe(el)
    return () => observer.disconnect()
  }, [handleIntersection])

  return (
    <div ref={containerRef} className="my-10 md:my-12">
      {/* Component header */}
      <div
        className={cn(
          "text-center mb-8 transition-all duration-600",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
      >
        <h3 className="text-xl md:text-2xl font-bold text-[var(--foreground)] tracking-tight text-balance">
          The Buyer Journey: Two Different Worlds
        </h3>
        <p className="mt-2 text-sm text-[var(--muted-foreground)] max-w-lg mx-auto leading-relaxed">
          Hover over each step to uncover how cultural context shapes every stage of the B2B purchasing process.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-4">
        {/* Western Column */}
        <div>
          <ColumnHeader side="western" isVisible={isVisible} />
          <div className="flex flex-col gap-3">
            {westernSteps.map((step, i) => (
              <StepCard
                key={step.label}
                step={step}
                index={i}
                side="western"
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>

        {/* Center Divider */}
        <CenterDivider isVisible={isVisible} />

        {/* Mobile divider */}
        <div
          className={cn(
            "flex lg:hidden items-center gap-4 py-2 transition-all duration-500 delay-200",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="h-px flex-1 bg-[var(--border)]" />
          <span className="text-xs font-bold text-[var(--muted-foreground)] tracking-wider">
            VS
          </span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>

        {/* Indonesian Column */}
        <div>
          <ColumnHeader side="indonesian" isVisible={isVisible} />
          <div className="flex flex-col gap-3">
            {indonesianSteps.map((step, i) => (
              <StepCard
                key={step.label}
                step={step}
                index={i}
                side="indonesian"
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom insight callout */}
      <div
        className={cn(
          "mt-8 rounded-xl border border-[var(--gold-accent)]/30 bg-[var(--gold-accent-muted)] p-4 md:p-5 transition-all duration-600 delay-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        )}
      >
        <p className="text-sm text-[var(--foreground)] leading-relaxed text-center max-w-2xl mx-auto">
          <strong>Key Takeaway:</strong> GT{"'"}s free Foundation tier and WhatsApp-ready deliverables are purpose-built for Indonesia{"'"}s trust-first, relationship-driven buyer journey&mdash;a critical advantage over Western-centric competitors.
        </p>
      </div>
    </div>
  )
}
