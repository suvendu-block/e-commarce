"use client"

import { useEffect, useRef } from "react"
import { gsap, SplitText } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { cn } from "@/lib/utils"

interface AnimatedTextProps {
  children: string
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span"
  className?: string
  type?: "chars" | "words" | "lines"
  delay?: number
  duration?: number
  stagger?: number
  once?: boolean
}

export function AnimatedText({
  children,
  as: Component = "p",
  className,
  type = "chars",
  delay = 0,
  duration = 1.2,
  stagger = 0.02,
  once = true,
}: AnimatedTextProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced) return

    const split = new SplitText(el, {
      type: type === "lines" ? "lines" : "chars",
      linesClass: "overflow-hidden",
    })

    const targets = type === "lines" ? split.lines : split.chars

    gsap.set(targets, { opacity: 0, y: 80, rotateX: -30 })

    gsap.to(targets, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration,
      delay,
      stagger,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once,
      },
    })

    return () => {
      split.revert()
    }
  }, [children, type, delay, duration, stagger, once, prefersReduced])

  return (
    <Component
      ref={ref}
      className={cn("inline-block", className)}
      aria-label={children}
    >
      {children}
    </Component>
  )
}
