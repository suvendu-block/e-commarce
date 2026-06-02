"use client"

import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"

export function InvitationSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const lines = textRef.current?.querySelectorAll(".invitation-line")
    if (!lines?.length || prefersReduced) return

    gsap.set(lines, { opacity: 0, y: 60 })

    lines.forEach((line, i) => {
      gsap.to(line, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: i * 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: line,
          start: "top 80%",
          once: true,
        },
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [prefersReduced])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh items-center justify-center bg-gradient-to-b from-rich-black via-deep-charcoal to-rich-black px-6 py-32"
    >
      <div className="mx-auto max-w-4xl">
        <div ref={textRef} className="space-y-12 text-center">
          <p className="invitation-line font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            The Invitation
          </p>
          <p className="invitation-line font-accent text-3xl italic leading-[1.4] text-warm-white md:text-4xl lg:text-5xl">
            &ldquo;You don&apos;t come here for dinner.
          </p>
          <p className="invitation-line font-accent text-3xl italic leading-[1.4] text-old-gold md:text-4xl lg:text-5xl">
            You come here for moments worth remembering.&rdquo;
          </p>
          <p className="invitation-line mx-auto max-w-2xl text-base leading-relaxed text-muted-cream/70 md:text-lg">
            In a world that moves too fast, we believe in slowing down.
            Candlelight. Quiet conversations. Food that tells a story of
            where it came from and who crafted it.
          </p>
        </div>
      </div>
    </section>
  )
}
