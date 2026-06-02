"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { Button } from "@/components/ui/Button"
import { useReducedMotion } from "@/hooks/useReducedMotion"

export function CtaSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return
    const section = sectionRef.current
    const textEl = textRef.current
    if (!section || !textEl) return

    const ctaLabel = textEl.querySelector(".cta-label")
    const ctaHeading = textEl.querySelector(".cta-heading")
    const ctaButton = textEl.querySelector(".cta-button")

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        once: true,
      },
    })

    if (ctaLabel) {
      tl.fromTo(
        ctaLabel,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      )
    }

    if (ctaHeading) {
      tl.fromTo(
        ctaHeading,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=0.4"
      )
    }

    if (ctaButton) {
      tl.fromTo(
        ctaButton,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [prefersReduced])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/pexels-arlindphotography-37845047.jpg"
          alt="Restaurant atmosphere"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-rich-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/30 to-transparent" />
      </div>

      <div
        ref={textRef}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <p className="cta-label font-body text-xs tracking-[0.3em] uppercase text-old-gold">
          Your Table Is Waiting
        </p>
        <h2 className="cta-heading mt-6 font-display text-5xl leading-[0.9] text-warm-white md:text-7xl lg:text-8xl">
          Experience
          <br />
          <span className="text-old-gold">Maison Lumière</span>
        </h2>
        <div className="cta-button mt-12">
          <Link href="/book" className="inline-block">
            <Button variant="outline" size="lg">
              Make a Reservation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
