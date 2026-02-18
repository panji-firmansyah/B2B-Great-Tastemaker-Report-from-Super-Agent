"use client"

import { useScrollFade } from "@/hooks/use-scroll-fade"
import { cn } from "@/lib/utils"

interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  variant?: "white" | "alt" | "blue" | "blue-dark"
  className?: string
  noPadding?: boolean
}

export function SectionWrapper({
  id,
  children,
  variant = "white",
  className,
  noPadding = false,
}: SectionWrapperProps) {
  const ref = useScrollFade()

  const bgMap = {
    white: "bg-[var(--section-light)]",
    alt: "bg-[var(--section-alt)]",
    blue: "bg-[var(--section-blue)] text-white",
    "blue-dark": "bg-[var(--section-blue-dark)] text-white",
  }

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        bgMap[variant],
        !noPadding && "py-16 md:py-24 lg:py-28",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-6xl px-5 md:px-8",
          !noPadding && "scroll-fade-in"
        )}
      >
        {children}
      </div>
    </section>
  )
}
