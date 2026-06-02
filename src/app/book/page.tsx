"use client"

import { useState } from "react"
import { SectionReveal } from "@/components/shared/SectionReveal"
import { Button } from "@/components/ui/Button"

const timeSlots = [
  "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
]

const occasions = [
  "Select occasion", "Birthday", "Anniversary",
  "Business Dinner", "Date Night", "Family Gathering",
  "Celebration", "Other",
]

export default function BookPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  const today = new Date().toISOString().split("T")[0]

  return (
    <div className="pt-20">
      <section className="relative px-6 pb-8 pt-24 lg:px-12 lg:pt-32">
        <SectionReveal>
          <p className="mb-4 font-body text-xs tracking-[0.3em] uppercase text-old-gold">
            Reservations
          </p>
          <h1 className="font-display text-5xl leading-[0.9] text-warm-white md:text-7xl lg:text-8xl">
            Reserve Your
            <br />
            <span className="text-old-gold">Table</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-cream/70">
            We look forward to welcoming you. Let us craft an evening
            you will not forget.
          </p>
        </SectionReveal>
      </section>

      <section className="px-6 pb-32 lg:px-12">
        <div className="mx-auto max-w-2xl">
          {isSubmitted ? (
            <div className="flex flex-col items-center py-20 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-old-gold">
                <svg className="h-8 w-8 text-old-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-display text-3xl text-warm-white md:text-4xl">
                Reservation Request Sent
              </h2>
              <p className="mt-4 max-w-md text-base text-muted-cream/70">
                We will confirm your booking within 24 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-8 text-xs tracking-[0.2em] uppercase text-old-gold transition-colors hover:text-warm-white"
              >
                Make another reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border-b border-white/10 bg-transparent py-3 text-base text-warm-white placeholder-muted-cream/30 transition-all duration-300 focus:border-old-gold focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full border-b border-white/10 bg-transparent py-3 text-base text-warm-white placeholder-muted-cream/30 transition-all duration-300 focus:border-old-gold focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    className="w-full border-b border-white/10 bg-transparent py-3 text-base text-warm-white transition-all duration-300 focus:border-old-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    Time *
                  </label>
                  <select
                    required
                    className="w-full border-b border-white/10 bg-transparent py-3 text-base text-warm-white transition-all duration-300 focus:border-old-gold focus:outline-none"
                  >
                    <option value="" className="bg-rich-black">Select time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t} className="bg-rich-black">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    Guests
                  </label>
                  <select className="w-full border-b border-white/10 bg-transparent py-3 text-base text-warm-white transition-all duration-300 focus:border-old-gold focus:outline-none">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} className="bg-rich-black">
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                    Occasion
                  </label>
                  <select className="w-full border-b border-white/10 bg-transparent py-3 text-base text-warm-white transition-all duration-300 focus:border-old-gold focus:outline-none">
                    {occasions.map((o) => (
                      <option key={o} value={o === "Select occasion" ? "" : o} className="bg-rich-black">{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-[0.15em] uppercase text-muted-cream/50">
                  Special Notes
                </label>
                <textarea
                  className="min-h-[100px] w-full resize-none border-b border-white/10 bg-transparent py-3 text-base text-warm-white placeholder-muted-cream/30 transition-all duration-300 focus:border-old-gold focus:outline-none"
                  placeholder="Dietary restrictions, allergies, seating preferences..."
                />
              </div>

              <div className="pt-4">
                <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto">
                  Confirm Reservation
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
