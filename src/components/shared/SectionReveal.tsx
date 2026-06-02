"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { cn } from "@/lib/utils"

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
  direction?: "up" | "down" | "left" | "right" | "none"
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
}

export function SectionReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 1.2,
  distance = 80,
  once = true,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced) return

    const yFrom = direction === "up" ? distance : direction === "down" ? -distance : 0
    const xFrom = direction === "left" ? distance : direction === "right" ? -distance : 0

    gsap.set(el, { opacity: 0, x: xFrom, y: yFrom })

    gsap.to(el, {
      opacity: 1,
      x: 0,
      y: 0,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once,
      },
    })
  }, [direction, delay, duration, distance, once, prefersReduced])

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
    >
      {children}
    </div>
  )
}
