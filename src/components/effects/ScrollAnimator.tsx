"use client"

import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"

export function ScrollAnimator() {
  const initialized = useRef(false)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (initialized.current || prefersReduced) return
    initialized.current = true

    const reveals = document.querySelectorAll("[data-reveal]")

    reveals.forEach((el) => {
      const delay = parseFloat(el.getAttribute("data-delay") || "0")
      const duration = parseFloat(el.getAttribute("data-duration") || "1.2")

      gsap.set(el, { opacity: 0, y: 60 })

      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
          })
        },
        once: true,
      })
    })

    const masks = document.querySelectorAll("[data-mask-reveal]")

    masks.forEach((el) => {
      gsap.set(el, { clipPath: "inset(0 100% 0 0)" })

      ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        onEnter: () => {
          gsap.to(el, {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power3.inOut",
          })
        },
        once: true,
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [prefersReduced])

  return null
}
