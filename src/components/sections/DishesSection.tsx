"use client"

import { useRef } from "react"
import Image from "next/image"
import { ImageReveal } from "@/components/shared/ImageReveal"
import { SectionReveal } from "@/components/shared/SectionReveal"

const dishes = [
  {
    name: "Tartufo Bianco",
    description: "Hand-rolled pasta, white truffle, Parmigiano-Reggiano",
    price: "$68",
    image: "/images/pexels-ccshot-36738568.jpg",
  },
  {
    name: "Branzino al Sale",
    description: "Mediterranean sea bass, salt crust, fennel pollen",
    price: "$52",
    image: "/images/pexels-anastasia-nagibina-1116204043-31071253.jpg",
  },
  {
    name: "Risotto alla Milanese",
    description: "Saffron-infused carnaroli, bone marrow, aged gouda",
    price: "$44",
    image: "/images/pexels-saad-khan-45406-6152537.jpg",
  },
  {
    name: "Filet Mignon",
    description: "Dry-aged prime beef, foie gras butter, truffle jus",
    price: "$76",
    image: "/images/pexels-subhash-suryawanshi-3409602-29704328.jpg",
  },
]

export function DishesSection() {
  return (
    <section className="relative bg-deep-charcoal px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            Signature Dishes
          </p>
          <h2 className="mb-16 font-display text-4xl leading-[1.1] text-warm-white md:text-5xl lg:text-6xl">
            Craft on
            <br />
            <span className="text-old-gold">Every Plate</span>
          </h2>
        </SectionReveal>

        <div className="grid gap-8 md:grid-cols-2 md:gap-6 lg:gap-8">
          {dishes.map((dish, i) => (
            <SectionReveal key={dish.name} delay={i * 0.1}>
              <div className="group relative cursor-pointer">
                <div className="relative aspect-[16/9] overflow-hidden lg:aspect-[4/3]">
                  <ImageReveal
                    src={dish.image}
                    alt={dish.name}
                    direction={i % 2 === 0 ? "left" : "right"}
                    delay={0.2}
                    className="h-full w-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rich-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div className="mt-6 flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-xl text-warm-white transition-colors duration-300 group-hover:text-old-gold md:text-2xl">
                      {dish.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-cream/60">
                      {dish.description}
                    </p>
                  </div>
                  <span className="font-display text-lg text-old-gold">
                    {dish.price}
                  </span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
