"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { gsap } from "@/lib/gsap"
import { SectionReveal } from "@/components/shared/SectionReveal"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import type { GalleryCategory } from "@/types/common"

const allImages = [
  { id: "1", src: "/images/pexels-arlindphotography-37845044.jpg", alt: "Candlelit dining room", category: "interior" as GalleryCategory, width: 800, height: 600 },
  { id: "2", src: "/images/pexels-arlindphotography-37845047.jpg", alt: "Plated main course", category: "food" as GalleryCategory, width: 800, height: 1000 },
  { id: "3", src: "/images/pexels-celine-3776818-28345131.jpg", alt: "Fresh vegetables", category: "food" as GalleryCategory, width: 800, height: 600 },
  { id: "4", src: "/images/pexels-celine-3776818-28704265.jpg", alt: "Bar and ambient lighting", category: "interior" as GalleryCategory, width: 800, height: 1000 },
  { id: "5", src: "/images/pexels-chris-r-315697997-13629366.jpg", alt: "Dining room", category: "interior" as GalleryCategory, width: 800, height: 600 },
  { id: "6", src: "/images/pexels-introspectivedsgn-12534783.jpg", alt: "Wine selection", category: "interior" as GalleryCategory, width: 800, height: 600 },
  { id: "7", src: "/images/pexels-vitaliy-haiduk-326720599-17308479.jpg", alt: "Chef preparing foie gras", category: "team" as GalleryCategory, width: 800, height: 1000 },
  { id: "8", src: "/images/pexels-vitaliy-haiduk-326720599-17308494.jpg", alt: "Chef in action", category: "team" as GalleryCategory, width: 800, height: 600 },
  { id: "9", src: "/images/pexels-vitaliy-haiduk-326720599-17308489.jpg", alt: "Event setup", category: "events" as GalleryCategory, width: 800, height: 600 },
  { id: "10", src: "/images/pexels-reneterp-12919483.jpg", alt: "Private dining event", category: "events" as GalleryCategory, width: 800, height: 1000 },
  { id: "11", src: "/images/pexels-perqued-11595927.jpg", alt: "Table setting detail", category: "interior" as GalleryCategory, width: 800, height: 600 },
  { id: "12", src: "/images/pexels-anastasia-nagibina-1116204043-31071253 (1).jpg", alt: "Risotto dish", category: "food" as GalleryCategory, width: 800, height: 1000 },
]

const filters = [
  { id: "all" as const, label: "All" },
  { id: "food" as const, label: "Food" },
  { id: "interior" as const, label: "Interior" },
  { id: "events" as const, label: "Events" },
  { id: "team" as const, label: "Team" },
]

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const filteredImages = activeFilter === "all"
    ? allImages
    : allImages.filter((img) => img.category === activeFilter)

  useEffect(() => {
    if (prefersReduced) return

    const items = gridRef.current?.querySelectorAll<HTMLElement>(".gallery-item")
    if (!items || items.length === 0) return

    gsap.set(items, { opacity: 0, scale: 0.9 })

    gsap.to(items, {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      stagger: 0.04,
      ease: "power3.out",
    })
  }, [activeFilter, prefersReduced])

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    document.body.style.overflow = "hidden"
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    document.body.style.overflow = ""
  }, [])

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => prev !== null ? (prev + 1) % filteredImages.length : null)
  }, [filteredImages.length])

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null)
  }, [filteredImages.length])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowRight") goNext()
      if (e.key === "ArrowLeft") goPrev()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [lightboxIndex, closeLightbox, goNext, goPrev])

  return (
    <div className="pt-20">
      <section className="relative px-6 pb-8 pt-24 lg:px-12 lg:pt-32">
        <SectionReveal>
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            Gallery
          </p>
          <h1 className="font-display text-5xl leading-[0.9] text-warm-white md:text-7xl lg:text-8xl">
            Visual
            <br />
            <span className="text-old-gold">Stories</span>
          </h1>
        </SectionReveal>
      </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="border-b border-white/5 pb-4">
          <div className="flex gap-8">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`cursor-pointer text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  activeFilter === f.id
                    ? "text-old-gold"
                    : "text-muted-cream/50 hover:text-old-gold"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section ref={gridRef} className="px-6 py-12 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl columns-2 gap-4 md:columns-3 lg:gap-6">
          {filteredImages.map((img, i) => (
            <button
              key={img.id}
              onClick={() => openLightbox(i)}
              className="gallery-item group mb-4 block w-full overflow-hidden break-inside-avoid lg:mb-6"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full transition-all duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-rich-black/0 transition-colors duration-500 group-hover:bg-rich-black/50" />
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <p className="text-left text-sm text-warm-white">{img.alt}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && filteredImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-rich-black/95 backdrop-blur-xl"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute right-6 top-6 text-sm tracking-[0.2em] uppercase text-warm-white/60 hover:text-warm-white"
            aria-label="Close lightbox"
          >
            Close
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goPrev() }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-sm tracking-[0.2em] uppercase text-warm-white/60 hover:text-warm-white"
            aria-label="Previous image"
          >
            Prev
          </button>

          <div
            className="relative max-h-[80vh] max-w-[80vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              width={filteredImages[lightboxIndex].width}
              height={filteredImages[lightboxIndex].height}
              className="max-h-[80vh] w-auto object-contain"
              priority
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); goNext() }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-sm tracking-[0.2em] uppercase text-warm-white/60 hover:text-warm-white"
            aria-label="Next image"
          >
            Next
          </button>

          <p className="absolute bottom-6 text-sm text-muted-cream/50">
            {lightboxIndex + 1} / {filteredImages.length}
          </p>
        </div>
      )}
    </div>
  )
}
