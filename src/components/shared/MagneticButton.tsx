"use client"

import { useRef } from "react"
import { gsap } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  as?: "button" | "a"
  href?: string
  onClick?: () => void
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className,
  as: Component = "button",
  href,
  onClick,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.4
    const y = (e.clientY - rect.top - rect.height / 2) * 0.4
    gsap.to(el, { x, y, duration: 0.4, ease: "power2.out" })
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" })
  }

  const Tag = Component === "a" ? "a" : "button"

  return (
    <div
      ref={ref}
      className="inline-block"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Tag
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor-hover
        className={cn("block cursor-pointer", className)}
      >
        {children}
      </Tag>
    </div>
  )
}
