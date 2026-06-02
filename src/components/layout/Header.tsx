"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { gsap } from "@/lib/gsap"
import { Navigation } from "./Navigation"
import { MobileNav } from "./MobileNav"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    gsap.fromTo(
      header,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    )
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 top-0 z-30 w-full transition-all duration-700 ${
          isScrolled
            ? "bg-rich-black/80 backdrop-blur-lg shadow-lg shadow-black/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.15em] text-warm-white"
          >
            <span className="text-old-gold">M</span>aison{" "}
            <span className="text-old-gold">L</span>umière
          </Link>

          <Navigation className="hidden lg:flex" />

          <div className="flex items-center gap-6 lg:hidden">
            <Link
              href="/book"
              className="text-xs tracking-[0.2em] uppercase text-old-gold"
            >
              Reserve
            </Link>
            <button
              onClick={() => setIsMobileOpen(true)}
              className="flex h-8 w-8 flex-col items-center justify-center gap-1.5"
              aria-label="Open menu"
            >
              <span className="block h-px w-6 bg-warm-white transition-transform" />
              <span className="block h-px w-6 bg-warm-white" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  )
}
