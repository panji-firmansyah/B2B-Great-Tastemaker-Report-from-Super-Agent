"use client"

import { useEffect, useRef } from "react"

export function useScrollFade() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )

    const children = el.querySelectorAll(".scroll-fade-in")
    children.forEach((child) => observer.observe(child))
    // Also observe the element itself
    if (el.classList.contains("scroll-fade-in")) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return ref
}
