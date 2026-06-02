import { cn } from "@/lib/utils"

interface ContainerProps {
  className?: string
  children: React.ReactNode
  as?: "div" | "section" | "article"
  id?: string
}

export function Container({
  className,
  children,
  as: Component = "section",
  id,
}: ContainerProps) {
  return (
    <Component
      id={id}
      className={cn("mx-auto w-full max-w-7xl px-6 lg:px-12", className)}
    >
      {children}
    </Component>
  )
}
