"use client"

import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"

interface HorizontalScrollProps {
  children: React.ReactNode
}

export function HorizontalScroll({ children }: HorizontalScrollProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const spacerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current
    const spacer = spacerRef.current
    if (!section || !container || !spacer || prefersReduced) return

    const scrollWidth = container.scrollWidth
    const viewportWidth = window.innerWidth
    const distance = scrollWidth - viewportWidth

    if (distance <= 0) return

    const stickyEl = section.querySelector<HTMLElement>(".sticky")
    const headingOffset = stickyEl
      ? stickyEl.offsetTop
      : 0

    spacer.style.height = `${distance}px`

    gsap.to(container, {
      x: () => -distance,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: `top top-=${headingOffset}`,
        end: () => `+=${distance}`,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })

    ScrollTrigger.refresh()

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [prefersReduced])

  return (
    <div ref={sectionRef} className="relative">
      <div className="sticky top-0 overflow-hidden">
        <div ref={containerRef} className="flex will-change-transform">
          {children}
        </div>
      </div>
      <div ref={spacerRef} />
    </div>
  )
}
