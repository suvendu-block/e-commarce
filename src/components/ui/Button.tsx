"use client"

import { forwardRef, useRef } from "react"
import { gsap } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  href?: string
  as?: "button" | "a"
  magnetic?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", magnetic = true, children, ...props }, ref) => {
    const btnRef = useRef<HTMLDivElement>(null)

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!magnetic) return
      const btn = btnRef.current
      if (!btn) return
      const rect = btn.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * 0.3
      const y = (e.clientY - rect.top - rect.height / 2) * 0.3
      gsap.to(btn, { x, y, duration: 0.4, ease: "power2.out" })
    }

    const handleMouseLeave = () => {
      const btn = btnRef.current
      if (!btn) return
      gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: "power2.out" })
    }

    const variants = {
      primary:
        "bg-old-gold text-rich-black hover:bg-old-gold/90",
      outline:
        "border border-warm-white/20 text-warm-white hover:border-old-gold hover:text-old-gold",
      ghost:
        "text-warm-white/70 hover:text-old-gold",
    }

    const sizes = {
      sm: "px-6 py-2 text-xs tracking-[0.2em]",
      md: "px-8 py-3 text-sm tracking-[0.2em]",
      lg: "px-10 py-4 text-sm tracking-[0.25em]",
    }

    return (
      <div
        ref={btnRef}
        className="inline-block"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <button
          ref={ref}
          className={cn(
            "inline-flex cursor-pointer items-center justify-center gap-2 uppercase transition-colors duration-500",
            variants[variant],
            sizes[size],
            className
          )}
          data-cursor-hover
          {...props}
        >
          {children}
        </button>
      </div>
    )
  }
)

Button.displayName = "Button"
