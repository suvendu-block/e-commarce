import { HeroSection } from "@/components/sections/HeroSection"
import { InvitationSection } from "@/components/sections/InvitationSection"
import { CraftSection } from "@/components/sections/CraftSection"
import { DishesSection } from "@/components/sections/DishesSection"
import { ChefStorySection } from "@/components/sections/ChefStorySection"
import { GallerySection } from "@/components/sections/GallerySection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { CtaSection } from "@/components/sections/CtaSection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <InvitationSection />
      <CraftSection />
      <DishesSection />
      <ChefStorySection />
      <GallerySection />
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}
