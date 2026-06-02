import Link from "next/link"
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-rich-black px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-3">
          <div>
            <Link
              href="/"
              className="font-display text-2xl tracking-[0.15em] text-warm-white"
            >
              <span className="text-old-gold">M</span>aison{" "}
              <span className="text-old-gold">L</span>umière
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-cream/60">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-xs tracking-[0.3em] uppercase text-muted-cream/40">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start text-sm text-muted-cream/60 transition-colors hover:text-old-gold"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start text-sm text-muted-cream/60 transition-colors hover:text-old-gold"
              >
                Facebook
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-xs tracking-[0.3em] uppercase text-muted-cream/40">
              Visit
            </h4>
            <div className="flex flex-col gap-3 text-sm text-muted-cream/60">
              <p>123 Rue des Lumières</p>
              <p>New York, NY 10012</p>
              <a
                href="tel:+12125551234"
                className="transition-colors hover:text-old-gold"
              >
                +1 (212) 555-1234
              </a>
              <a
                href="mailto:reservations@maisonlumiere.com"
                className="transition-colors hover:text-old-gold"
              >
                reservations@maisonlumiere.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/5 pt-8 text-center text-xs text-muted-cream/40">
          &copy; {year} {SITE_CONFIG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
