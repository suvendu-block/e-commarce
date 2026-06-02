"use client"

import { useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { NAV_ITEMS } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface NavigationProps {
  className?: string
  onItemClick?: () => void
}

export function Navigation({ className, onItemClick }: NavigationProps) {
  const pathname = usePathname()

  return (
    <nav className={cn("flex items-center gap-8", className)}>
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onItemClick}
          className={cn(
            "relative text-sm tracking-[0.2em] uppercase transition-colors duration-500 hover:text-old-gold",
            pathname === item.href
              ? "text-old-gold"
              : "text-warm-white/70"
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
