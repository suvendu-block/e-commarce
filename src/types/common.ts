export interface Dish {
  id: string
  name: string
  description: string
  price: string
  image: string
  category: MenuCategory
  dietary?: DietaryTag[]
}

export type MenuCategory = "starters" | "mains" | "desserts" | "wines"

export type DietaryTag = "vegetarian" | "vegan" | "gluten-free" | "contains-nuts"

export interface MenuSection {
  id: MenuCategory
  label: string
  items: Dish[]
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  category: GalleryCategory
  width: number
  height: number
}

export type GalleryCategory = "food" | "interior" | "events" | "team"

export interface Location {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  coordinates: [number, number]
  image: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  occasion: string
}
