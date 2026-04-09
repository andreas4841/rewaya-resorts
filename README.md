# Rewaya Resorts

A premium Next.js rebuild of [rewaya-resorts.com](https://www.rewaya-resorts.com) — rebuilt from scratch with modern frontend architecture, refined motion design, and a conversion-focused layout across all pages.

## Tech Stack

- **Next.js 16** — App Router, React Server Components, file-based routing
- **Tailwind CSS v4** — Utility-first, custom design tokens (ocean, sand, ink palette)
- **Framer Motion v12** — Spring-physics animations, parallax, lightbox, stagger
- **@phosphor-icons/react** — Consistent icon system throughout
- **Outfit** — Custom display/body font (replaces browser defaults)

## Project Structure

```
app/
  page.tsx                    # Hotel selector homepage
  layout.tsx                  # Root layout with Navbar + Footer
  globals.css                 # Tailwind v4 theme tokens + base styles
  majestic/
    page.tsx                  # Majestic resort landing page
    rooms/page.tsx            # Rooms & suites listing
    restaurants/page.tsx      # All 7 restaurants
    gallery/page.tsx          # Filterable photo gallery with lightbox
    amenities/page.tsx        # Full amenities breakdown
    book/page.tsx             # Reservation booking form

components/sections/
  Navbar.tsx                  # Scroll-aware glass navbar + mobile drawer
  Footer.tsx                  # Dark footer with CTA strip + contact
  HotelSelector.tsx           # Homepage hotel picker (3 properties)
  MajesticHero.tsx            # Parallax hero with stats
  MajesticAbout.tsx           # About section with image stack
  MajesticRoomPreview.tsx     # Zig-zag asymmetric room grid
  MajesticDining.tsx          # Horizontal-scroll restaurant cards
  MajesticAmenities.tsx       # 12-amenity dark bento grid
  MajesticGalleryStrip.tsx    # Masonry gallery preview
  MajesticBookCTA.tsx         # Full-bleed CTA section
  RoomsPageContent.tsx        # Full rooms page with zig-zag layout
  RestaurantsPageContent.tsx  # Full dining page
  GalleryPageContent.tsx      # Filterable gallery + lightbox
  AmenitiesPageContent.tsx    # Amenities with alternating layout
  BookPageContent.tsx         # Full booking form with success/error states
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Railway / Vercel

Push to GitHub and connect the repo. No environment variables required for the base build.

---

## Design Decisions (Changelog)

### Typography
- Replaced browser-default fonts with **Outfit** — clean, modern, warm
- Headlines use tight tracking (`tracking-tight`) and `text-wrap: balance`
- Body text capped at `65ch` max-width per line

### Color System
- **Ocean** (`#1e7a94`) — primary accent, CTAs, icons, links
- **Sand** (`#faf8f4` to `#b8a07a`) — warm neutral backgrounds and borders
- **Ink** (`#0f1a1f` to `#3a5a68`) — off-black type, never pure `#000000`
- **Gold** (`#c9a84c`) — secondary accent for "Coming Soon" badges
- No purple, no blue AI gradient, no random dark sections in light pages

### Layout
- Homepage replaced 3 plain text links with a full-screen hero image and animated property cards
- Majestic landing rebuilt with 7 distinct sections (hero, about, rooms, dining, amenities, gallery, CTA)
- Rooms use alternating zig-zag grid instead of equal 3-column cards
- Dining uses horizontal scroll on mobile, 4-col grid on desktop
- Gallery uses masonry columns with a filterable category system
- All asymmetric layouts collapse to single-column below 768px

### Motion
- Parallax scroll on hero background image
- `useInView` scroll-triggered reveals on all sections
- Staggered children on card grids
- Spring physics on all interactive elements (`stiffness: 80, damping: 20`)
- Lightbox with `AnimatePresence` for gallery
- Mobile nav drawer with spring slide

### Images
- All original photo URLs from `www.rewaya-resorts.com/images/` preserved
- `next/image` with `unoptimized` for cross-origin src compatibility
- Remote pattern configured in `next.config.ts`

### Components
- Every interactive component is a `'use client'` leaf node
- Server components handle all layout and metadata
- Booking form has loading, success, and error states
- Gallery has filter tabs, masonry layout, and full lightbox with prev/next navigation

### Icons
- All icons from `@phosphor-icons/react` with `weight="fill"` for consistency
- No Lucide, no Feather, no emoji used as icons

### Accessibility
- Focus rings on all interactive elements (`focus-visible`)
- Semantic HTML throughout (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`)
- Alt text on every image
- `aria-label` on icon-only buttons
