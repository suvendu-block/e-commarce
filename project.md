# Maison Lumière — Luxury Restaurant Website

## Brand Overview

| Attribute | Value |
|-----------|-------|
| Restaurant Name | **Maison Lumière** (French, "House of Light") |
| Cuisine | Modern European — French-Italian fusion, seasonal ingredients |
| Color Palette | Deep Jewel Tones — Emerald, Burgundy, Navy, Old Gold |
| Hero Visual | Restaurant Interior — atmosphere, lighting, space |
| Vibe | Cinematic, emotional, immersive, unforgettable |

### What We Are Selling

We are **not** selling food. We are selling:

- Atmosphere
- Celebration
- Craftsmanship
- Culture
- Memory-making experiences

### Narrative Arc

```
Curiosity → Atmosphere → Craftsmanship → Trust → Desire → Reservation
```

---

## Technical Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 16 | Framework (App Router) |
| TypeScript | Language |
| Tailwind CSS v4 | Styling |
| GSAP + ScrollTrigger | Advanced scroll-driven animation |
| Framer Motion | React component animation, page transitions |
| Lenis | Smooth scrolling |

### Requirements

- Mobile-first responsive design
- SEO optimized (JSON-LD, OpenGraph, semantic HTML)
- WCAG accessible (keyboard nav, reduced motion, ARIA)
- Optimized images (Next/Image, WebP/AVIF)
- Reusable component architecture

---

## Design System

### Color Palette

```
Rich Black       #0A0A0A   — Primary background
Deep Charcoal    #1A1A1A   — Secondary background
Emerald          #2D6A4F   — Primary accent
Burgundy         #7A1E3D   — Secondary accent
Navy             #1B3A5C   — Tertiary accent
Old Gold         #C9A84C   — Gold accent
Warm White       #F5F0E8   — Primary text
Muted Cream      #B8B0A0   — Secondary text
```

### Typography

| Role | Font | Style |
|------|------|-------|
| Display Headlines | Playfair Display | Serif, editorial, 4rem–8rem |
| Body Text | Inter | Sans-serif, clean, modern |
| Pull Quotes / Accents | Cormorant Garamond | Elegant serif, italic |

---

## Page Structure

### HOME (8 Sections)

1. **Cinematic Hero** — Fullscreen video, staggered letter reveal, magnetic CTA
2. **The Invitation** — Letter-like narrative, line-by-line scroll reveal
3. **Craft & Ingredients** — Horizontal scroll, massive photography, parallax
4. **Signature Dishes** — Image reveals, hover animations, editorial cards
5. **The Chef Story** — Pinned timeline, magazine layout
6. **Restaurant Experience** — Masonry gallery, directional reveals
7. **Testimonials** — Large typography, dramatic transitions
8. **Reservation CTA** — Full-screen emotional ending, animated booking

### MENU

Pinned category nav, scroll spy, dish images on hover, elegant typography.

### ABOUT

History timeline, founding story, editorial layouts, philosophy.

### CHEF

Personal journey, awards showcase, pinned storytelling, philosophy.

### GALLERY

GSAP-powered grid, category filters, lightbox with keyboard nav.

### LOCATIONS

Location cards, Google Maps embed, direction CTAs.

### CONTACT & RESERVATIONS

Animated form, date/time picker, success animation, validation.

---

## Animation Language

### Techniques

| Technique | Where Used |
|-----------|-----------|
| Scroll-triggered reveals | Every section entry |
| Mask animations (clip-path) | Image reveals |
| Parallax | Ingredients, gallery |
| Image scaling | Hover on dishes, hero zoom |
| Text staggering (SplitText) | Headlines |
| Section pinning | Chef story, menu categories |
| Horizontal scroll | Craft & Ingredients |
| Page transitions | Route changes (Framer AnimatePresence) |
| Magnetic buttons | All CTAs |
| Custom cursor | Desktop |

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                  # Home — all 8 sections
│   ├── menu/page.tsx
│   ├── about/page.tsx
│   ├── chef/page.tsx
│   ├── gallery/page.tsx
│   ├── locations/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── ui/                       # Button, Typography, Container, VisuallyHidden
│   ├── layout/                   # Header, Footer, Navigation, MobileNav, PageTransition
│   ├── sections/                 # 8 Home sections
│   ├── shared/                   # AnimatedText, ParallaxImage, ImageReveal, etc.
│   └── effects/                  # CustomCursor, SmoothScroll, ScrollAnimator
├── hooks/                        # useLenis, useReducedMotion, useMousePosition, useScrollSpy
├── lib/                          # gsap config, utils (cn), constants
├── types/                        # common.ts
└── styles/                       # globals.css
```

---

## Commands

```bash
npm run dev      # Development
npm run build    # Production build
npm start        # Start production server
```

---

## Accessibility

- `prefers-reduced-motion` disables GSAP/scroll animations
- All interactive elements keyboard-navigable with focus-visible rings
- ARIA labels on nav, buttons, form fields, lightbox
- Semantic HTML hierarchy
- Images via `next/image` with WebP
- Fonts via `next/font` with `display: swap`
