# Nexora

Premium bilingual ecommerce marketplace (Arabic RTL + English LTR) for Egyptian and Arab markets.

## Tech Stack

- **Next.js 14** (App Router) + TypeScript (strict)
- **TailwindCSS** with custom Nexora design tokens
- **Framer Motion** — UI transitions and micro-interactions
- **GSAP ScrollTrigger** — scroll-driven reveal animations
- **React Three Fiber** — hero particle field (lazy-loaded)
- **next-intl** — bilingual i18n (AR/EN)
- **Zustand** — cart, wishlist, UI state

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/en`.

## Phase 1 (Complete)

- Design system (colors, typography, glass utilities)
- Loading screen with skip for repeat visitors
- Hero section (Three.js desktop / CSS gradient mobile)
- Announcement bar with locale switcher
- Sticky glass navigation with mobile drawer
- Featured categories strip
- Flash sale with live countdown
- ProductCard component (hover, wishlist, add-to-cart animation)
- Trending grid with GSAP scroll reveal
- Recommendations horizontal scroll
- Testimonials carousel
- Newsletter with API stub
- Footer

## Project Structure

```
app/[locale]/     # Localized pages
components/       # UI, layout, hero, product, home
lib/              # i18n, utils, mock data
messages/         # ar.json, en.json
store/            # Zustand stores
```

## Next Phases

- **Phase 2**: Product, category & search pages
- **Phase 3**: Cart & checkout flow
- **Phase 4**: User dashboard & admin panel
- **Phase 5**: Taager integration
- **Phase 6**: SEO, performance & PWA
