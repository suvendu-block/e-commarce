# Maison Lumière — Features & Testing Guide

## Features

### Pages

| Route | Page | Key Features |
|-------|------|-------------|
| `/` | Home | 8 sections: Cinematic Hero, Invitation (scroll-reveal text), Craft & Ingredients (horizontal scroll), Signature Dishes (hover cards), Chef Story (pinned timeline), Gallery (masonry grid), Testimonials (scroll-spy quotes), Reservation CTA |
| `/menu` | Menu | Sticky category nav with scroll-spy (Starters, Mains, Desserts, Wines), dish grid with ImageReveal, hover image preview |
| `/about` | About | Editorial layout, animated timeline with scroll-triggered progress line, philosophy section |
| `/chef` | Chef | Pinned image with clip-path reveal, awards grid, philosophy quote block |
| `/gallery` | Gallery | Category filters (All/Food/Interior/Events/Team), CSS columns layout, lightbox with keyboard navigation |
| `/locations` | Locations | Location cards (NYC/Paris) with ImageReveal, Google Maps embed, direction CTAs |
| `/contact` | Contact & Reservations | Animated form with validation, date/time picker, guest count, occasion select, success animation |

### Animation System

| Technique | Implementation | Used In |
|-----------|---------------|---------|
| Scroll-triggered reveals | `SectionReveal` — GSAP + ScrollTrigger | Every section entry |
| Mask/clip-path reveals | `ImageReveal` — overlay slides away | Dish images, gallery, about |
| Text staggering | `AnimatedText` — GSAP SplitText (chars/words/lines) | Headlines |
| Parallax | `ParallaxImage` — GSAP scrub | Ingredients, gallery |
| Horizontal scroll | `HorizontalScroll` — GSAP horizontal scrub | Craft & Ingredients |
| Section pinning | `PinnedSection` — ScrollTrigger pin | Chef story, menu categories |
| Magnetic buttons | `MagneticButton` / `Button` — GSAP mouse-follow | All CTAs |
| Custom cursor | `CustomCursor` — GSAP follower dot | Desktop only |
| Smooth scrolling | `useLenis` hook — Lenis + GSAP ticker integration | Global |
| Page transitions | `PageTransition` — Framer Motion AnimatePresence | Route changes |
| Keyframe animations | CSS `@keyframes` (fade-in, reveal, scale-in) | `globals.css` |

### Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-rich-black` | `#0A0A0A` | Primary background |
| `--color-deep-charcoal` | `#1A1A1A` | Secondary background |
| `--color-emerald` | `#2D6A4F` | Primary accent |
| `--color-burgundy` | `#7A1E3D` | Secondary accent |
| `--color-navy` | `#1B3A5C` | Tertiary accent |
| `--color-old-gold` | `#C9A84C` | Gold accent |
| `--color-warm-white` | `#F5F0E8` | Primary text |
| `--color-muted-cream` | `#B8B0A0` | Secondary text |
| `--font-display` | Playfair Display | Display headlines |
| `--font-body` | Inter | Body text |
| `--font-accent` | Cormorant Garamond | Pull quotes, italics |

### Component Architecture (30 components)

```
src/components/
├── ui/            Button, Container, Typography, VisuallyHidden
├── layout/        Header, Footer, Navigation, MobileNav, PageTransition
├── effects/       CustomCursor, ScrollAnimator, SmoothScroll
├── shared/        AnimatedText, HorizontalScroll, ImageReveal,
│                  MagneticButton, ParallaxImage, PinnedSection, SectionReveal
└── sections/      Hero, Invitation, Craft, Dishes, ChefStory,
                   Gallery, Testimonials, Cta (all home page sections)
```

### Custom Hooks (4)

| Hook | Purpose |
|------|---------|
| `useLenis` | Smooth scroll initialization + GSAP ticker sync |
| `useMousePosition` | Tracks `clientX`/`clientY` for custom cursor |
| `useReducedMotion` | Honors `prefers-reduced-motion: reduce` |
| `useScrollSpy` | IntersectionObserver-based section tracking |

### Data Types (`src/types/common.ts`)

- `Dish` — name, description, price, image, category, dietary tags
- `MenuCategory` — starters, mains, desserts, wines
- `MenuSection` — id, label, items
- `GalleryItem` — src, alt, category, dimensions
- `GalleryCategory` — food, interior, events, team
- `Location` — name, address, phone, hours, coordinates, image
- `Testimonial` — quote, author, occasion

### Configuration

| File | Purpose |
|------|---------|
| `next.config.ts` | Image formats (AVIF/WebP), device sizes, remote patterns |
| `tsconfig.json` | Strict TypeScript, `@/*` path alias |
| `tailwind.config` (via globals.css) | Custom colors, fonts, keyframe animations |
| `postcss.config.mjs` | Tailwind CSS v4 PostCSS setup |

---

## Testing Strategy

### 1. Unit Tests

#### Utils (`src/lib/utils.ts`)
```
cn()          → merges Tailwind classes correctly
clamp()       → clamps values within range
lerp()        → linear interpolation
mapRange()    → maps value between ranges
```

#### Hooks
```
useReducedMotion()  → returns true when prefers-reduced-motion is set
useScrollSpy()      → returns correct active ID on scroll
useMousePosition()  → tracks mouse coordinates
```

#### Data / Types
```
Menu categories match expected labels
Gallery categories filter correctly
Form validation (contact page) passes/fails expected fields
```

### 2. Component Tests

#### UI Components
```
Button          → renders variants (primary/outline/ghost), sizes, magnetic effect
Container       → applies correct max-width and padding
Typography      → renders correct semantic element per variant
VisuallyHidden  → renders visually hidden text for screen readers
```

#### Shared Components
```
SectionReveal    → triggers GSAP animation on scroll
ImageReveal      → animates overlay in specified direction
AnimatedText     → splits text via SplitText, animates chars/words/lines
HorizontalScroll → scrolls container horizontally on scroll
ParallaxImage    → applies vertical parallax offset
PinnedSection    → pins section on scroll via ScrollTrigger
MagneticButton   → follows cursor on hover, returns on leave
```

#### Layout Components
```
Header           → shows/hides background on scroll, opens mobile nav
Footer           → renders year dynamically, links to social
Navigation       → highlights active route via usePathname
MobileNav        → animates in/out with GSAP
PageTransition   → wraps children with AnimatePresence
```

### 3. Integration Tests

#### Page-level
```
Home page       → renders all 8 sections
Menu page       → scroll-spy highlights correct category, click scrolls to section
About page      → timeline animates on scroll
Chef page       → image clip-path reveals on scroll
Gallery page    → filter changes display images, lightbox opens/closes
Locations page  → renders cards with map embed
Contact page    → form validates, shows success state on submit
```

#### Navigation
```
Header links navigate to correct routes
Mobile nav opens/closes with GSAP animation
Active route highlighted in desktop and mobile nav
```

#### Animations
```
ScrollTrigger animations fire correctly on scroll
Lenis smooth scroll does not break fixed/sticky elements
Page transitions animate between routes
```

### 4. End-to-End (E2E) Tests

```
User flow: Home → Menu → scroll categories → Contact → fill form → submit
User flow: Home → Gallery → filter by category → open lightbox → navigate → close
User flow: Home → About → scroll timeline → Locations → view directions link
Responsive: All pages render correctly at mobile (375px), tablet (768px), desktop (1280px)
```

### 5. SEO Tests

```
Each page has unique <title> and <meta name="description">
H1 exists on every page, heading hierarchy is logical (h1 → h2 → h3)
All images have non-empty alt attributes
JSON-LD structured data present (Restaurant, Menu, BreadcrumbList, Review)
OpenGraph tags present (og:title, og:description, og:image, og:url)
Twitter Card tags present
Canonical URL set
Meta robots allows indexing
Fonts use display:swap
```

### 6. Accessibility (a11y) Tests

```
HTML lang="en" attribute present
All form inputs have associated <label> with htmlFor
All buttons have accessible names (aria-label or visible text)
Focus indicators visible on all interactive elements
Focus is trapped in modals/lightbox
Keyboard navigation: Tab order is logical, all interactive elements reachable
prefers-reduced-motion disables all GSAP/Framer animations
Color contrast meets WCAG AA (4.5:1 for normal text)
Skip-to-content link present
ARIA landmarks: nav, main, banner, contentinfo
Screen reader: heading structure is logical
```

### 7. Performance Tests

```
Lighthouse score targets: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 90
LCP (Largest Contentful Paint) ≤ 2.5s
FID (First Input Delay) ≤ 100ms
CLS (Cumulative Layout Shift) ≤ 0.1
Images use next/image with WebP/AVIF and correct sizes
Priority set on above-the-fold images
Font files preloaded or optimized via next/font
```

### 8. Responsive / Visual Regression Tests

```
Breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px
Horizontal scroll section works on desktop, gracefully degrades on mobile
Masonry gallery columns adjust: 2 cols mobile, 3 cols tablet/desktop
Navigation collapses to hamburger below lg breakpoint
All sections maintain readable text sizing across viewports
No horizontal overflow on any page
```

### 9. Security Tests

```
External links use rel="noopener noreferrer"
No inline scripts or eval usage
Form inputs validate on client side
No sensitive data exposed in client code
Next.js security headers configured (X-Frame-Options, X-Content-Type-Options, etc.)
```

### Running Tests

```bash
# Unit & Component tests
npm run test          # If using Vitest/Jest
npm run test:watch    # Watch mode

# E2E tests
npx playwright test   # If using Playwright

# Lighthouse audit
npx lighthouse http://localhost:3000 --view

# Accessibility audit
npx @axe-core/cli http://localhost:3000

# Build (type-check)
npm run build         # Compiles TypeScript, generates static pages
```

### Current Test Coverage Status

| Area | Status | Notes |
|------|--------|-------|
| TypeScript compilation | ✅ Passes | `npm run build` succeeds |
| Image optimization | ✅ Passes | next/image with WebP/AVIF |
| Reduced motion | ✅ Partial | CSS catch-all + 8 components; HeroSection missing check |
| Focus-visible | ✅ Passes | Custom old-gold outline |
| Semantic HTML | ⚠️ Partial | Invitation/Testimonials/Chef lack proper heading hierarchy |
| Form labels | ❌ Missing | No `htmlFor`/`id` on contact form fields |
| Keyboard nav | ❌ Partial | 3 interactive divs inaccessible, no focus trapping in lightbox/mobile nav |
| JSON-LD | ❌ Missing | No structured data anywhere |
| Canonical URL | ❌ Missing | Not in layout metadata |
| OG Image | ❌ Missing | No og:image or Twitter Card tags |
| Page metadata | ❌ Missing | All subpages missing unique title/description |
| Custom cursor a11y | ❌ Missing | Doesn't check reduced motion |
| Color contrast | ⚠️ Partial | muted-cream/40 and burgundy errors fail WCAG AA |
