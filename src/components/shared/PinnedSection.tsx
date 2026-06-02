"use client"

import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { cn } from "@/lib/utils"

interface PinnedSectionProps {
  children: React.ReactNode
  className?: string
  endDistance?: number
}

export function PinnedSection({
  children,
  className,
  endDistance,
}: PinnedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced) return

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: () => `+=${endDistance || el.offsetHeight * 2}`,
      pin: true,
      anticipatePin: 1,
      pinSpacing: true,
    })

    ScrollTrigger.refresh()

    return () => {
      st.kill()
    }
  }, [endDistance, prefersReduced])

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
    >
      {children}
    </div>
  )
}
