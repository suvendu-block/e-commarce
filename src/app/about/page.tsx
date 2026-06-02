"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { SectionReveal } from "@/components/shared/SectionReveal"
import { ImageReveal } from "@/components/shared/ImageReveal"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const timeline = [
  { year: "2015", event: "Laurent Dubois arrives in New York, searching for the perfect space." },
  { year: "2016", event: "A forgotten townhouse in SoHo is discovered. Renovation begins." },
  { year: "2017", event: "Maison Lumière opens its doors. Critics call it the debut of the year." },
  { year: "2019", event: "First Michelin star awarded. The world takes notice." },
  { year: "2022", event: "A second location opens in Paris. A homecoming." },
  { year: "2024", event: "Second Michelin star. A testament to unwavering dedication." },
]

export default function AboutPage() {
  const prefersReduced = useReducedMotion()
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced) return

    const items = timelineRef.current?.querySelectorAll(".timeline-item")
    if (!items) return

    const line = lineRef.current
    if (line) {
      gsap.set(line, { scaleY: 0, transformOrigin: "top center" })

      gsap.to(line, {
        scaleY: 1,
        duration: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 60%",
          end: "bottom 20%",
          scrub: 1,
        },
      })
    }

    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            once: true,
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [prefersReduced])

  return (
    <div className="pt-20">
      <section className="relative px-6 pb-8 pt-24 lg:px-12 lg:pt-32">
        <SectionReveal>
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            Our Story
          </p>
          <h1 className="font-display text-5xl leading-[0.9] text-warm-white md:text-7xl lg:text-8xl">
            A House of
            <br />
            <span className="text-old-gold">Light &amp; Flavor</span>
          </h1>
        </SectionReveal>
      </section>

      <section className="px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[4/5] overflow-hidden">
              <ImageReveal
                src="/images/pexels-celine-3776818-28704265.jpg"
                alt="Maison Lumière interior"
                direction="left"
                className="h-full w-full"
              />
            </div>
            <div className="lg:pl-12">
              <SectionReveal direction="right">
                <h2 className="font-display text-3xl leading-[1.1] text-warm-white md:text-4xl lg:text-5xl">
                  Born from a
                  <br />
                  <span className="text-old-gold">Simple Belief</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted-cream/70">
                  That the best meals are not just eaten — they are felt. That
                  dining is not a transaction but a transformation. That
                  every guest who walks through our doors deserves to feel
                  like they are stepping into a story.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-cream/70">
                  Maison Lumière was born from this belief. A collaboration
                  between Chef Laurent Dubois and a team of artisans who
                  share his obsessive attention to detail. From the
                  hand-laid marble in the entrance to the custom porcelain
                  on every table, no element has been overlooked.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-deep-charcoal px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionReveal>
            <h2 className="mb-16 font-display text-3xl text-warm-white md:text-4xl lg:text-5xl">
              Our Journey
            </h2>
          </SectionReveal>

          <div ref={timelineRef} className="relative">
            <div className="absolute left-4 top-0 h-full w-px bg-old-gold/10 lg:left-1/2 lg:-translate-x-px" />
            <div
              ref={lineRef}
              className="absolute left-4 top-0 h-full w-px origin-top bg-old-gold lg:left-1/2 lg:-translate-x-px"
            />

            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0
              return (
                <div
                  key={item.year}
                  className={`timeline-item relative mb-16 pl-12 last:mb-0 lg:w-1/2 lg:pl-12 lg:pr-12 ${
                    isLeft ? "lg:mr-auto lg:text-right" : "lg:ml-auto"
                  }`}
                >
                  <div
                    className={`absolute top-1 h-3 w-3 rounded-full border-2 border-old-gold bg-rich-black ${
                      isLeft
                        ? "left-4 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-1/2"
                        : "left-4 -translate-x-1/2 lg:left-0 lg:-translate-x-1/2"
                    }`}
                  />
                  <span className="font-display text-4xl text-old-gold md:text-5xl">
                    {item.year}
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-muted-cream/70">
                    {item.event}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1">
              <SectionReveal direction="left">
                <h2 className="font-display text-3xl leading-[1.1] text-warm-white md:text-4xl lg:text-5xl">
                  The <span className="text-old-gold">Philosophy</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted-cream/70">
                  We believe in ingredients that speak for themselves. In
                  techniques refined over decades, not invented overnight.
                  In a dining room that feels like a living room, and
                  service that anticipates before you ask.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-cream/70">
                  Every plate that leaves our kitchen carries the same
                  question: will this be remembered? Our answer, every time,
                  must be yes.
                </p>
              </SectionReveal>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden order-1 lg:order-2">
              <ImageReveal
                src="/images/pexels-introspectivedsgn-12534783.jpg"
                alt="Wine cellar"
                direction="right"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
