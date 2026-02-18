"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { ArrowRight, Shield, ShieldCheck, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const BEFORE_MESSAGE = "AI Engine with a Great Human Taste"
const AFTER_MESSAGE = "Expert-Led GTM Strategy, Delivered at AI Speed"

const BEFORE_WORDS = BEFORE_MESSAGE.split(" ")
const AFTER_WORDS = AFTER_MESSAGE.split(" ")

type Phase = "idle" | "before-visible" | "transitioning" | "after-visible"

export function MessagingTransformationAnimator() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>("idle")
  const [trustLevel, setTrustLevel] = useState(0)
  const [hasTriggered, setHasTriggered] = useState(false)
  const [beforeWordIndex, setBeforeWordIndex] = useState(-1)
  const [afterWordIndex, setAfterWordIndex] = useState(-1)
  const [isHoveringBefore, setIsHoveringBefore] = useState(false)
  const [isHoveringAfter, setIsHoveringAfter] = useState(false)

  // Intersection observer to trigger animation when in view
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggered) {
            setHasTriggered(true)
            startAnimation()
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasTriggered])

  const startAnimation = useCallback(() => {
    // Phase 1: Show "Before" words one by one
    setPhase("before-visible")
    setTrustLevel(32)

    let wordIdx = 0
    const beforeInterval = setInterval(() => {
      setBeforeWordIndex(wordIdx)
      wordIdx++
      if (wordIdx >= BEFORE_WORDS.length) {
        clearInterval(beforeInterval)
        // Phase 2: Pause, then transition
        setTimeout(() => {
          setPhase("transitioning")
          setTrustLevel(50)

          // Phase 3: After brief transition, show "After" words
          setTimeout(() => {
            setPhase("after-visible")
            let afterIdx = 0
            const afterInterval = setInterval(() => {
              setAfterWordIndex(afterIdx)
              // Animate trust meter up progressively
              const progress = (afterIdx + 1) / AFTER_WORDS.length
              setTrustLevel(50 + Math.round(progress * 42))
              afterIdx++
              if (afterIdx >= AFTER_WORDS.length) {
                clearInterval(afterInterval)
                // Final trust level
                setTimeout(() => setTrustLevel(92), 300)
              }
            }, 120)
          }, 600)
        }, 1400)
      }
    }, 140)
  }, [])

  const handleReplay = () => {
    setPhase("idle")
    setTrustLevel(0)
    setBeforeWordIndex(-1)
    setAfterWordIndex(-1)
    setHasTriggered(false)
    // Small delay then retrigger
    setTimeout(() => {
      setHasTriggered(true)
      startAnimation()
    }, 300)
  }

  return (
    <div
      ref={containerRef}
      className="my-8 rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-sm"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border)] bg-[var(--section-alt)]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--gold-accent)]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
            Messaging Transformation
          </span>
        </div>
        <button
          onClick={handleReplay}
          className="text-xs font-medium text-[var(--royal-blue)] hover:text-[var(--royal-blue-light)] transition-colors cursor-pointer flex items-center gap-1"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Replay
        </button>
      </div>

      {/* Main split-screen area */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-0">
        {/* BEFORE panel */}
        <div
          className={cn(
            "relative p-6 md:p-8 flex flex-col justify-center min-h-[200px] transition-all duration-700",
            phase === "idle" && "bg-[var(--card)]",
            phase === "before-visible" && "bg-[var(--card)]",
            (phase === "transitioning" || phase === "after-visible") && "bg-slate-50"
          )}
          onMouseEnter={() => setIsHoveringBefore(true)}
          onMouseLeave={() => setIsHoveringBefore(false)}
        >
          {/* Label */}
          <div className="flex items-center gap-2 mb-4">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-500",
                phase === "after-visible" || phase === "transitioning"
                  ? "bg-slate-100 text-slate-400"
                  : "bg-[var(--royal-blue)]/10 text-[var(--royal-blue)]"
              )}
            >
              <Shield className="w-3 h-3" />
              Before
            </span>
          </div>

          {/* Kinetic typography - Before */}
          <div className="min-h-[80px] flex items-start">
            <p className="text-lg md:text-xl font-bold leading-snug tracking-tight">
              {BEFORE_WORDS.map((word, i) => (
                <span
                  key={`before-${i}`}
                  className={cn(
                    "inline-block mr-[0.3em] transition-all",
                    // Idle: hidden
                    phase === "idle" && "opacity-0 translate-y-3",
                    // Before visible: stagger in
                    phase === "before-visible" && i <= beforeWordIndex
                      ? "opacity-100 translate-y-0 text-[var(--foreground)]"
                      : "",
                    phase === "before-visible" && i > beforeWordIndex
                      ? "opacity-0 translate-y-3"
                      : "",
                    // Transitioning / After: fade and strike
                    (phase === "transitioning" || phase === "after-visible") &&
                      "opacity-40 text-slate-400 line-through decoration-slate-300"
                  )}
                  style={{
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Hover tooltip */}
          <div
            className={cn(
              "mt-3 text-xs text-slate-400 leading-relaxed transition-all duration-300",
              isHoveringBefore && (phase === "before-visible" || phase === "transitioning" || phase === "after-visible")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-1"
            )}
          >
            AI-first messaging risks appearing impersonal in Indonesia{"'"}s trust-first B2B market.
          </div>
        </div>

        {/* Center arrow divider */}
        <div className="hidden md:flex flex-col items-center justify-center px-3 relative">
          <div className="w-px h-full bg-[var(--border)] absolute top-0 left-1/2 -translate-x-1/2" />
          <div
            className={cn(
              "relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-700 shadow-sm",
              phase === "idle" && "bg-[var(--section-alt)] border border-[var(--border)]",
              phase === "before-visible" && "bg-[var(--section-alt)] border border-[var(--border)]",
              phase === "transitioning" && "bg-[var(--royal-blue)] border-[var(--royal-blue)] scale-110",
              phase === "after-visible" && "bg-[var(--royal-blue)] border-[var(--royal-blue)]"
            )}
          >
            <ArrowRight
              className={cn(
                "w-4 h-4 transition-all duration-700",
                phase === "transitioning" || phase === "after-visible"
                  ? "text-white"
                  : "text-[var(--muted-foreground)]"
              )}
            />
          </div>
        </div>

        {/* Mobile divider */}
        <div className="flex md:hidden items-center justify-center py-3 px-6">
          <div className="flex-1 h-px bg-[var(--border)]" />
          <div
            className={cn(
              "mx-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-700 shadow-sm",
              phase === "transitioning" || phase === "after-visible"
                ? "bg-[var(--royal-blue)]"
                : "bg-[var(--section-alt)] border border-[var(--border)]"
            )}
          >
            <ArrowRight
              className={cn(
                "w-3.5 h-3.5 transition-all duration-500 rotate-90 md:rotate-0",
                phase === "transitioning" || phase === "after-visible"
                  ? "text-white"
                  : "text-[var(--muted-foreground)]"
              )}
            />
          </div>
          <div className="flex-1 h-px bg-[var(--border)]" />
        </div>

        {/* AFTER panel */}
        <div
          className={cn(
            "relative p-6 md:p-8 flex flex-col justify-center min-h-[200px] transition-all duration-700",
            phase === "after-visible" ? "bg-[var(--royal-blue-deeper)]/[0.03]" : "bg-[var(--card)]"
          )}
          onMouseEnter={() => setIsHoveringAfter(true)}
          onMouseLeave={() => setIsHoveringAfter(false)}
        >
          {/* Label */}
          <div className="flex items-center gap-2 mb-4">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-500",
                phase === "after-visible"
                  ? "bg-[var(--royal-blue)]/10 text-[var(--royal-blue)]"
                  : "bg-slate-100 text-slate-400"
              )}
            >
              <ShieldCheck className="w-3 h-3" />
              After
            </span>
          </div>

          {/* Kinetic typography - After */}
          <div className="min-h-[80px] flex items-start">
            <p className="text-lg md:text-xl font-bold leading-snug tracking-tight">
              {AFTER_WORDS.map((word, i) => (
                <span
                  key={`after-${i}`}
                  className={cn(
                    "inline-block mr-[0.3em] transition-all",
                    phase === "after-visible" && i <= afterWordIndex
                      ? "opacity-100 translate-y-0 text-[var(--royal-blue)]"
                      : "opacity-0 translate-y-4"
                  )}
                  style={{
                    transitionDuration: "450ms",
                    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Hover tooltip */}
          <div
            className={cn(
              "mt-3 text-xs text-[var(--muted-foreground)] leading-relaxed transition-all duration-300",
              isHoveringAfter && phase === "after-visible"
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-1"
            )}
          >
            Human-first positioning builds trust in Indonesia{"'"}s relationship-driven B2B culture.
          </div>
        </div>
      </div>

      {/* Trust Meter */}
      <div className="border-t border-[var(--border)] px-5 md:px-8 py-5 bg-[var(--section-alt)]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className={cn(
                "w-4 h-4 transition-colors duration-700",
                trustLevel > 70
                  ? "text-[var(--sentiment-good)]"
                  : trustLevel > 40
                  ? "text-[var(--gold-accent)]"
                  : "text-[var(--muted-foreground)]"
              )}
            />
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
              Market Trust Index
            </span>
          </div>
          <span
            className={cn(
              "text-sm font-bold tabular-nums transition-colors duration-500",
              trustLevel > 70
                ? "text-[var(--sentiment-good)]"
                : trustLevel > 40
                ? "text-[var(--gold-accent)]"
                : "text-[var(--muted-foreground)]"
            )}
          >
            {trustLevel}%
          </span>
        </div>

        {/* Gauge track */}
        <div className="relative h-3 rounded-full bg-slate-100 overflow-hidden">
          {/* Threshold markers */}
          <div className="absolute top-0 left-[33%] w-px h-full bg-slate-200 z-10" />
          <div className="absolute top-0 left-[66%] w-px h-full bg-slate-200 z-10" />

          {/* Fill bar */}
          <div
            className={cn(
              "absolute top-0 left-0 h-full rounded-full transition-all duration-[1200ms] ease-out",
              trustLevel > 70
                ? "bg-[var(--sentiment-good)]"
                : trustLevel > 40
                ? "bg-[var(--gold-accent)]"
                : "bg-slate-300"
            )}
            style={{ width: `${trustLevel}%` }}
          />

          {/* Glow effect at the bar's tip */}
          {trustLevel > 0 && (
            <div
              className={cn(
                "absolute top-0 h-full w-6 rounded-full blur-sm transition-all duration-[1200ms] ease-out",
                trustLevel > 70
                  ? "bg-[var(--sentiment-good)]/40"
                  : trustLevel > 40
                  ? "bg-[var(--gold-accent)]/40"
                  : "bg-slate-300/40"
              )}
              style={{ left: `calc(${trustLevel}% - 12px)` }}
            />
          )}
        </div>

        {/* Labels below gauge */}
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-slate-400 font-medium">Low</span>
          <span className="text-[10px] text-slate-400 font-medium">Moderate</span>
          <span className="text-[10px] text-slate-400 font-medium">High</span>
        </div>

        {/* Phase context label */}
        <div className="mt-3 text-center">
          <span
            className={cn(
              "text-xs transition-all duration-500",
              phase === "idle" && "text-slate-300",
              phase === "before-visible" && "text-[var(--muted-foreground)]",
              phase === "transitioning" && "text-[var(--gold-accent)]",
              phase === "after-visible" && "text-[var(--sentiment-good)]"
            )}
          >
            {phase === "idle" && "Awaiting analysis..."}
            {phase === "before-visible" && "Current messaging: AI-centric framing"}
            {phase === "transitioning" && "Repositioning to expert-led narrative..."}
            {phase === "after-visible" &&
              (trustLevel >= 92
                ? "New messaging aligns with Indonesia\u2019s trust-first B2B culture"
                : "Building trust through expert-led positioning...")}
          </span>
        </div>
      </div>
    </div>
  )
}
