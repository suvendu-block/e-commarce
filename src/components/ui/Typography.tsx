import { cn } from "@/lib/utils"

interface TypographyProps {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span"
  variant?: "display" | "heading" | "subheading" | "body" | "caption" | "quote"
  className?: string
  children: React.ReactNode
}

const variants = {
  display: "font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-tight",
  heading: "font-display text-3xl md:text-4xl lg:text-5xl leading-[1.1]",
  subheading: "font-body text-sm md:text-base tracking-[0.2em] uppercase",
  body: "font-body text-base leading-relaxed text-muted-cream/80",
  caption: "font-body text-xs tracking-[0.15em] uppercase text-muted-cream/50",
  quote: "font-accent text-2xl md:text-3xl lg:text-4xl italic leading-[1.3]",
}

const elements = {
  display: "h1",
  heading: "h2",
  subheading: "h3",
  body: "p",
  caption: "span",
  quote: "p",
} as const

export function Typography({
  as,
  variant = "body",
  className,
  children,
}: TypographyProps) {
  const Component = as || elements[variant]

  return (
    <Component className={cn(variants[variant], className)}>
      {children}
    </Component>
  )
}
