"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { cn } from "@/lib/utils"

interface ImageRevealProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  direction?: "left" | "right" | "top" | "bottom"
  delay?: number
  duration?: number
  priority?: boolean
  fill?: boolean
  width?: number
  height?: number
}

export function ImageReveal({
  src,
  alt,
  className,
  containerClassName,
  direction = "left",
  delay = 0,
  duration = 1.4,
  priority = false,
  fill = true,
  width,
  height,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    const overlay = overlayRef.current
    const image = imageRef.current
    if (!container || !overlay || !image || prefersReduced) return

    gsap.set(image, { scale: 1.1 })

    const xFrom = direction === "left" ? "0%" : direction === "right" ? "100%" : "0%"
    const yFrom = direction === "top" ? "0%" : direction === "bottom" ? "100%" : "0%"

    gsap.set(overlay, {
      scaleX: direction === "left" || direction === "right" ? 1 : 0,
      scaleY: direction === "top" || direction === "bottom" ? 1 : 0,
      transformOrigin:
        direction === "left"
          ? "right center"
          : direction === "right"
            ? "left center"
            : direction === "top"
              ? "center bottom"
              : "center top",
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        once: true,
      },
      delay,
    })

    tl.to(overlay, {
      scaleX: 0,
      scaleY: 0,
      duration,
      ease: "power3.inOut",
    })
    tl.to(
      image,
      { scale: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    )

    return () => {
      tl.kill()
    }
  }, [direction, delay, duration, prefersReduced])

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", containerClassName)}
    >
      <div ref={imageRef} className={cn("relative h-full w-full", className)}>
        {fill ? (
          <Image src={src} alt={alt} fill className="object-cover" priority={priority} sizes="(max-width: 768px) 100vw, 50vw" />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width || 800}
            height={height || 600}
            className="object-cover"
            priority={priority}
          />
        )}
      </div>
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-rich-black"
      />
    </div>
  )
}
