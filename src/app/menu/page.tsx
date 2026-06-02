"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { SectionReveal } from "@/components/shared/SectionReveal"
import { ImageReveal } from "@/components/shared/ImageReveal"
import { useScrollSpy } from "@/hooks/useScrollSpy"
import { useReducedMotion } from "@/hooks/useReducedMotion"

const menuSections = [
  {
    id: "starters",
    label: "Starters",
    items: [
      {
        name: "Foie Gras Terrine",
        description: "Sauternes gelée, brioche, fig compote",
        price: "$38",
        image: "/images/pexels-ccshot-36738568.jpg",
      },
      {
        name: "Burrata & Heirloom Tomatoes",
        description: "Basil pesto, aged balsamic, micro greens",
        price: "$26",
        image: "/images/pexels-ccshot-32221276.jpg",
      },
      {
        name: "Tuna Tartare",
        description: "Avocado mousse, sesame tuile, yuzu dressing",
        price: "$34",
        image: "/images/pexels-masoodaslami-14365411.jpg",
      },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    items: [
      {
        name: "Lobster Thermidor",
        description: "Brandy cream sauce, gratinéed cheese, asparagus",
        price: "$68",
        image: "/images/pexels-jdgromov-4669285.jpg",
      },
      {
        name: "Duck Confit",
        description: "Cassoulet-style beans, duck crackling, thyme jus",
        price: "$52",
        image: "/images/pexels-makafood-82669418-8896087.jpg",
      },
      {
        name: "Wagyu Strip Loin",
        description: "Truffled potato purée, broccolini, red wine jus",
        price: "$82",
        image: "/images/pexels-anastasia-nagibina-1116204043-31071253.jpg",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        name: "Soufflé au Chocolat",
        description: "Valrhona dark chocolate, vanilla crème anglaise",
        price: "$24",
        image: "/images/pexels-saad-khan-45406-6152537.jpg",
      },
      {
        name: "Crème Brûlée",
        description: "Madagascar vanilla, caramelized sugar, berries",
        price: "$18",
        image: "/images/pexels-subhash-suryawanshi-3409602-29704328.jpg",
      },
      {
        name: "Cheese Trolley",
        description: "Selection of artisanal French & Italian cheeses",
        price: "$32",
        image: "/images/pexels-shameel-mukkath-3421394-10296398.jpg",
      },
    ],
  },
  {
    id: "wines",
    label: "Wines",
    items: [
      {
        name: "Château Margaux 2010",
        description: "Bordeaux, France — Cabernet Sauvignon blend",
        price: "$240",
        image: "/images/pexels-waqar-mujahid-472755876-33948377.jpg",
      },
      {
        name: "Gaja Barbaresco 2018",
        description: "Piedmont, Italy — Nebbiolo",
        price: "$180",
        image: "/images/pexels-vitaliy-haiduk-326720599-17308489.jpg",
      },
      {
        name: "Dom Pérignon Rosé 2008",
        description: "Champagne, France — Vintage Rosé",
        price: "$320",
        image: "/images/photo1.jpg",
      },
    ],
  },
]

const categoryIds = menuSections.map((s) => s.id)

export default function MenuPage() {
  const activeId = useScrollSpy(categoryIds, 120)
  const prefersReduced = useReducedMotion()
  const hoveredItem = useRef<string | null>(null)
  const [hoveredImage, setHoveredImage] = useState<string | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="pt-20">
      <section className="relative px-6 pb-8 pt-24 lg:px-12 lg:pt-32">
        <SectionReveal>
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
                Our Menu
          </p>
          <h1 className="font-display text-5xl leading-[0.9] text-warm-white md:text-7xl lg:text-8xl">
            A Journey
            <br />
            <span className="text-old-gold">Through Flavor</span>
          </h1>
        </SectionReveal>
      </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <nav className="border-b border-white/5 pb-4">
          <div className="flex gap-8 overflow-x-auto">
            {menuSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToCategory(section.id)}
                className={`cursor-pointer whitespace-nowrap text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  activeId === section.id
                    ? "text-old-gold"
                    : "text-muted-cream/50 hover:text-old-gold"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-32 lg:px-12">
        {menuSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="py-20 first:pt-12 last:pb-0"
          >
            <SectionReveal>
              <h2 className="mb-16 font-display text-3xl text-warm-white md:text-4xl lg:text-5xl">
                {section.label}
              </h2>
            </SectionReveal>

            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
              {section.items.map((item, i) => (
                <SectionReveal key={item.name} delay={i * 0.05}>
                  <div
                    className="group cursor-pointer"
                    onMouseEnter={() => {
                      hoveredItem.current = item.name
                      setHoveredImage(item.image)
                    }}
                    onMouseLeave={() => {
                      hoveredItem.current = null
                      setHoveredImage(null)
                    }}
                  >
                    <div className="relative mb-4 aspect-[4/3] overflow-hidden">
                      <ImageReveal
                        src={item.image}
                        alt={item.name}
                        direction={i % 2 === 0 ? "left" : "right"}
                        delay={0.1}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-display text-xl text-warm-white transition-colors group-hover:text-old-gold">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-cream/60">
                          {item.description}
                        </p>
                      </div>
                      <span className="font-display text-lg text-old-gold">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      {hoveredImage && (
        <div
          className="pointer-events-none fixed z-50 hidden aspect-[4/3] w-72 overflow-hidden rounded-sm shadow-2xl lg:block"
          style={{
            left: mousePos.x + 30,
            top: mousePos.y - 120,
          }}
        >
          <Image
            src={hoveredImage}
            alt="Dish preview"
            fill
            className="object-cover"
            sizes="18rem"
          />
        </div>
      )}
    </div>
  )
}
