"use client"

import { useEffect, useRef, useState } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const testimonials = [
  {
    quote:
      "An evening at Maison Lumière is like watching a master painter work. Each course is a brushstroke, each flavor a color. Unforgettable.",
    author: "The New York Times",
    occasion: "Four-Star Review",
  },
  {
    quote:
      "This is not merely a restaurant. It is a sanctuary for the senses. Every detail, from the candlelight to the service, has been considered with astonishing care.",
    author: "Michelin Guide",
    occasion: "Two Stars",
  },
  {
    quote:
      "Laurent Dubois has created something rare — a place where food becomes memory. Where every bite tells a story of place, season, and devotion.",
    author: "Food & Wine",
    occasion: "Restaurant of the Year",
  },
]

export function TestimonialsSection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReduced) return

    const panels = section.querySelectorAll<HTMLElement>(".testimonial-panel")
    if (!panels.length) return

    panels.forEach((panel, i) => {
      ScrollTrigger.create({
        trigger: panel,
        start: "top 60%",
        end: "top 30%",
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      })

      gsap.fromTo(
        panel.querySelector(".testimonial-quote"),
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 75%",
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
    <section
      ref={sectionRef}
      className="relative bg-rich-black px-6 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-16 text-center font-body text-xs tracking-[0.3em] uppercase text-old-gold">
          What They Say
        </p>

        {testimonials.map((t, i) => (
          <div
            key={t.author}
            className="testimonial-panel mb-24 last:mb-0"
          >
            <blockquote className="testimonial-quote text-center">
              <p className="font-accent text-2xl italic leading-[1.3] text-warm-white md:text-3xl lg:text-4xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-8">
                <cite className="not-italic">
                  <span className="block font-body text-sm tracking-[0.2em] uppercase text-old-gold">
                    {t.author}
                  </span>
                  <span className="mt-1 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    {t.occasion}
                  </span>
                </cite>
              </footer>
            </blockquote>
          </div>
        ))}
      </div>
    </section>
  )
}
