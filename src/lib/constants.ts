export const SITE_CONFIG = {
  name: "Maison Lumière",
  tagline: "Where Every Evening Becomes A Story",
  description:
    "An intimate Modern European dining experience in the heart of the city. Seasonal ingredients. French-Italian craftsmanship. Unforgettable evenings.",
  url: "https://maison-lumiere.com",
  locale: "en_US",
} as const

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Locations", href: "/locations" },
  { label: "Book", href: "/book" },
] as const

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/maisonlumiere",
  facebook: "https://facebook.com/maisonlumiere",
  opentable: "https://opentable.com/maisonlumiere",
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const
