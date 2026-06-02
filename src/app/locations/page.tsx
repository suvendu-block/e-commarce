"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { SectionReveal } from "@/components/shared/SectionReveal"
import { ImageReveal } from "@/components/shared/ImageReveal"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const locations = [
  {
    name: "New York",
    address: "123 Rue des Lumières, New York, NY 10012",
    phone: "+1 (212) 555-1234",
    hours: "Mon–Sat: 5:30 PM – 11:00 PM",
    image: "/images/pexels-arlindphotography-37845044.jpg",
    mapQuery: "SoHo+New+York+NY",
  },
  {
    name: "Paris",
    address: "45 Avenue des Lumières, 75001 Paris",
    phone: "+33 1 23 45 67 89",
    hours: "Tue–Sun: 7:00 PM – 11:30 PM",
    image: "/images/pexels-arlindphotography-37845047.jpg",
    mapQuery: "75001+Paris+France",
  },
]

export default function LocationsPage() {
  const prefersReduced = useReducedMotion()
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced) return

    const cards = cardsRef.current?.querySelectorAll(".location-card")
    if (!cards) return

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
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
            Locations
          </p>
          <h1 className="font-display text-5xl leading-[0.9] text-warm-white md:text-7xl lg:text-8xl">
            Find Your
            <br />
            <span className="text-old-gold">Table</span>
          </h1>
        </SectionReveal>
      </section>

      <section ref={cardsRef} className="px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {locations.map((loc) => (
              <div key={loc.name} className="location-card">
                <div className="relative mb-8 aspect-[16/10] overflow-hidden">
                  <ImageReveal
                    src={loc.image}
                    alt={`${loc.name} restaurant`}
                    direction="left"
                    className="h-full w-full"
                  />
                </div>
                <h2 className="font-display text-3xl text-warm-white md:text-4xl">
                  {loc.name}
                </h2>
                <div className="mt-6 space-y-3 text-base text-muted-cream/70">
                  <p>{loc.address}</p>
                  <p>{loc.phone}</p>
                  <p>{loc.hours}</p>
                </div>
                <div className="mt-8 flex gap-4">
                  <a
                    href={`https://www.google.com/maps/search/${encodeURIComponent(loc.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.2em] uppercase text-old-gold transition-colors hover:text-warm-white"
                  >
                    Get Directions
                  </a>
                  <a
                    href={`tel:${loc.phone.replace(/[^+\d]/g, "")}`}
                    className="text-xs tracking-[0.2em] uppercase text-old-gold transition-colors hover:text-warm-white"
                  >
                    Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h-[400px] overflow-hidden lg:h-[500px]">
        <iframe
          title="Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.91477034946!2d-74.11976317304646!3d40.69740344230992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew+York%2C+NY!5e0!3m2!1sen!2sus!4v1"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(1) invert(0.9)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  )
}
