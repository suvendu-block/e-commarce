"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"
import { useMousePosition } from "@/hooks/useMousePosition"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const { x, y } = useMousePosition()

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    gsap.set(cursor, { x, y })
    gsap.set(follower, { x, y })

    const mouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0,
      })
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power2.out",
      })
    }

    const onHover = () => {
      gsap.to(cursor, { scale: 1.5, duration: 0.3 })
      gsap.to(follower, { scale: 1.5, duration: 0.3 })
    }

    const onHoverEnd = () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 })
      gsap.to(follower, { scale: 1, duration: 0.3 })
    }

    window.addEventListener("mousemove", mouseMove)

    const hoverTargets = document.querySelectorAll("[data-cursor-hover]")
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", onHover)
      el.addEventListener("mouseleave", onHoverEnd)
    })

    return () => {
      window.removeEventListener("mousemove", mouseMove)
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", onHover)
        el.removeEventListener("mouseleave", onHoverEnd)
      })
    }
  }, [x, y])

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-old-gold mix-blend-difference lg:block"
      />
      <div
        ref={followerRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-old-gold/50 mix-blend-difference lg:block"
      />
    </>
  )
}
