"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "@/lib/gsap"
import { Button } from "@/components/ui/Button"

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.4, delay: 0.8 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.6"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        "-=0.2"
      )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/pexels-reneterp-12919483.jpg"
          className="h-full w-full object-cover"
          style={{ transform: "scale(1)", animation: "slowZoom 20s ease-out forwards" }}
        >
        </video>
        <div className="absolute inset-0 bg-rich-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-rich-black" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p
          ref={subtitleRef}
          className="mb-6 font-body text-xs tracking-[0.3em] uppercase text-old-gold"
        >
          Maison Lumière
        </p>
        <h1
          ref={textRef}
          className="font-display text-4xl leading-[1.0] tracking-tight text-warm-white md:text-6xl lg:text-7xl xl:text-8xl"
        >
          Where Every
          <br />
          Evening Becomes
          <br />
          <span className="text-old-gold">A Story</span>
        </h1>
        <div ref={ctaRef} className="mt-12">
          <Link href="/book" className="inline-block">
            <Button variant="primary" size="lg">
              Reserve a Table
            </Button>
          </Link>
        </div>
      </div>



      <style jsx>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}</style>
    </section>
  )
}
