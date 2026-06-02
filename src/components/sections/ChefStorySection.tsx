"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const storyBeats = [
  {
    year: "2004",
    title: "The Beginning",
    text: "Chef Laurent Dubois graduates from Le Cordon Bleu at the top of his class, earning the prestigious Meilleur Apprenti de France.",
  },
  {
    year: "2008",
    title: "Paris",
    text: "Three years at Le Bernardin under Éric Ripert. A masterclass in precision, restraint, and the poetry of seafood.",
  },
  {
    year: "2012",
    title: "Michelin Star",
    text: "Awarded his first Michelin star at age 28. The youngest chef in a decade to earn the honor in France.",
  },
  {
    year: "2018",
    title: "Maison Lumière",
    text: "Laurent returns to his roots, opening Maison Lumière in New York. A restaurant that honors tradition while embracing the new world.",
  },
  {
    year: "2024",
    title: "Two Stars",
    text: "Maison Lumière earns its second Michelin star, cementing its place among the world's finest dining experiences.",
  },
]

export function ChefStorySection() {
  const prefersReduced = useReducedMotion()
  const imageRef = useRef<HTMLDivElement>(null)
  const textContainerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced) return

    const imageEl = imageRef.current
    const textContainer = textContainerRef.current
    const progress = progressRef.current
    const track = trackRef.current
    if (!imageEl || !textContainer || !progress || !track) return

    const isDesktop = window.innerWidth >= 1024

    gsap.set(imageEl, { scale: 1.1 })
    gsap.set(progress, { scaleY: 0, transformOrigin: "top center" })

    if (isDesktop) {
      gsap.to(imageEl, {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      })

      gsap.to(progress, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: textContainer,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      })
    } else {
      gsap.to(imageEl, {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imageEl,
          start: "top 80%",
          once: true,
        },
      })
    }

    const lines = textContainer.querySelectorAll(".story-line")
    lines.forEach((line, i) => {
      gsap.fromTo(
        line,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: line,
            start: "top 80%",
            once: true,
          },
        }
      )
    })

    ScrollTrigger.refresh()

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [prefersReduced])

  return (
    <section className="relative bg-rich-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12 pt-24 lg:mb-16">
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            The Chef
          </p>
          <h2 className="font-display text-4xl leading-[1.1] text-warm-white md:text-5xl lg:text-6xl">
            A Story of
            <br />
            <span className="text-old-gold">Craft &amp; Devotion</span>
          </h2>
        </div>
      </div>

      <div ref={trackRef} className="relative lg:flex">
        <div className="relative w-full lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-1/2 lg:items-center lg:overflow-hidden">
          <div className="relative aspect-[4/5] w-full lg:h-[110%] lg:w-full lg:max-w-none">
            <div ref={imageRef} className="relative h-full w-full">
              <Image
                src="/images/pexels-andrew-_sebastin-2149118332-30440927.jpg"
                alt="Chef Laurent Dubois"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-rich-black/60 to-transparent" />
          </div>
        </div>

        <div ref={textContainerRef} className="relative w-full px-6 py-16 lg:w-1/2 lg:px-16 lg:py-32">
          <div
            ref={progressRef}
            className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-old-gold max-lg:hidden"
          />

          {storyBeats.map((beat, i) => (
            <div key={beat.year} className="story-line relative mb-16 pl-8 last:mb-0 lg:pl-12">
              <div className="absolute left-0 top-2 h-3 w-3 -translate-x-[19px] rounded-full border border-old-gold bg-rich-black max-lg:hidden" />
              <span className="font-display text-4xl text-old-gold/30 md:text-5xl">
                {beat.year}
              </span>
              <h3 className="mt-2 font-display text-xl text-warm-white md:text-2xl">
                {beat.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-cream/70">
                {beat.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
