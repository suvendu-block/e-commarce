"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"
import { Navigation } from "./Navigation"

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const overlay = overlayRef.current
    const menu = menuRef.current
    if (!overlay || !menu) return

    if (isOpen) {
      document.body.style.overflow = "hidden"
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        pointerEvents: "auto",
      })
      gsap.fromTo(
        menu,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.1 }
      )
    } else {
      document.body.style.overflow = ""
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        pointerEvents: "none",
      })
      gsap.to(menu, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        ease: "power2.in",
      })
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-40 flex items-center justify-center bg-rich-black/95 opacity-0 backdrop-blur-xl pointer-events-none lg:hidden"
    >
      <div ref={menuRef} className="flex flex-col items-center gap-12 opacity-0">
        <Navigation
          className="flex-col gap-8 text-lg"
          onItemClick={onClose}
        />
        <button
          onClick={onClose}
          className="mt-8 text-sm tracking-[0.3em] uppercase text-muted-cream/60 hover:text-old-gold transition-colors"
          aria-label="Close menu"
        >
          Close
        </button>
      </div>
    </div>
  )
}
