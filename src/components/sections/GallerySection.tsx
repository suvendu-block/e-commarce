"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { SectionReveal } from "@/components/shared/SectionReveal"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const images = [
  {
    src: "/images/pexels-arlindphotography-37845044.jpg",
    alt: "Warm candlelit interior",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/pexels-celine-3776818-28345131.jpg",
    alt: "Plated dish",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/pexels-chris-r-315697997-13629366.jpg",
    alt: "Fresh ingredients",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/pexels-introspectivedsgn-12534783.jpg",
    alt: "Bar and ambient lighting",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/pexels-vitaliy-haiduk-326720599-17308479.jpg",
    alt: "Dining room",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/pexels-vitaliy-haiduk-326720599-17308494.jpg",
    alt: "Wine selection",
    span: "col-span-1 row-span-1",
  },
]

export function GallerySection() {
  const prefersReduced = useReducedMotion()
  const gridRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (prefersReduced) return

    itemsRef.current.forEach((item, i) => {
      if (!item) return
      const direction = i % 3 === 0 ? -200 : i % 3 === 1 ? 200 : 0
      const fromY = i % 2 === 0 ? 100 : -100

      gsap.fromTo(
        item,
        { opacity: 0, x: direction, y: fromY },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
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
    <section className="relative bg-deep-charcoal px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            The Experience
          </p>
          <h2 className="mb-16 font-display text-4xl leading-[1.1] text-warm-white md:text-5xl lg:text-6xl">
            Step Into
            <br />
            <span className="text-old-gold">The Atmosphere</span>
          </h2>
        </SectionReveal>

        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-6"
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              ref={(el) => { itemsRef.current[i] = el }}
              className={`group relative cursor-pointer overflow-hidden ${img.span}`}
            >
              <div className="relative h-full min-h-[200px] md:min-h-[280px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-rich-black/0 transition-colors duration-500 group-hover:bg-rich-black/40" />
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <p className="text-sm text-warm-white">{img.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
