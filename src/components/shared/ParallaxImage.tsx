"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { cn } from "@/lib/utils"

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  speed?: number
  priority?: boolean
  width?: number
  height?: number
  fill?: boolean
}

export function ParallaxImage({
  src,
  alt,
  className,
  containerClassName,
  speed = 0.3,
  priority = false,
  width,
  height,
  fill = true,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    const image = imageRef.current
    if (!container || !image || prefersReduced) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    })

    tl.to(image, { y: () => container.offsetHeight * speed, ease: "none" })

    return () => {
      tl.kill()
    }
  }, [speed, prefersReduced])

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", containerClassName)}
    >
      <div ref={imageRef} className={cn("relative h-[120%] w-full", className)}>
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
    </div>
  )
}
