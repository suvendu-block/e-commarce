"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { HorizontalScroll } from "@/components/shared/HorizontalScroll"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const ingredients = [
  {
    name: "Truffle",
    origin: "Périgord, France",
    image: "/images/pexels-ccshot-32221276.jpg",
    description: "Harvested at dawn by third-generation foragers",
  },
  {
    name: "Olive Oil",
    origin: "Tuscany, Italy",
    image: "/images/pexels-jdgromov-4669285.jpg",
    description: "Cold-pressed from century-old groves",
  },
  {
    name: "Sea Bass",
    origin: "Mediterranean Coast",
    image: "/images/pexels-masoodaslami-14365411.jpg",
    description: "Line-caught, delivered within 24 hours",
  },
  {
    name: "Saffron",
    origin: "Kashmir, India",
    image: "/images/pexels-makafood-82669418-8896087.jpg",
    description: "Hand-picked at sunrise, one thread at a time",
  },
]

export function CraftSection() {
  const prefersReduced = useReducedMotion()
  const infoRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (prefersReduced) return

    infoRefs.current.forEach((ref, i) => {
      if (!ref) return
      gsap.fromTo(
        ref,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref,
            start: "top 85%",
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
    <section className="relative min-h-dvh bg-rich-black py-24">
      <div className="mb-16 px-6 lg:px-12">
        <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
          Craft &amp; Ingredients
        </p>
        <h2 className="font-display text-4xl leading-[1.1] text-warm-white md:text-5xl lg:text-6xl">
          Sourced from the
          <br />
          <span className="text-old-gold">World&apos;s Finest</span>
        </h2>
      </div>

      <HorizontalScroll>
        {ingredients.map((item, i) => (
          <div
            key={item.name}
            className="flex w-[90vw] flex-shrink-0 flex-col justify-center gap-8 px-6 lg:w-[80vw] lg:flex-row lg:items-center lg:px-12"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[3/4] lg:w-1/2">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
              <div className="absolute inset-0 bg-rich-black/20" />
            </div>

            <div
              ref={(el) => { infoRefs.current[i] = el }}
              className="lg:w-1/3"
            >
              <span className="font-display text-7xl text-old-gold/20 md:text-8xl">
                {(i + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-3xl text-warm-white md:text-4xl">
                {item.name}
              </h3>
              <p className="mt-2 text-sm tracking-[0.2em] uppercase text-old-gold">
                {item.origin}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-cream/70">
                {item.description}
              </p>
            </div>
          </div>
        ))}

        <div className="w-[10vw] flex-shrink-0" />
      </HorizontalScroll>
    </section>
  )
}
