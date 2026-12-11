# NawmNawm Foods — Official Brand Website

> *"From a Mom's Heart to Your Child's Bowl."*

An interactive, scroll-driven storytelling website for **NawmNawm Foods**, introducing its first product range, **MiniPoshan**.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 with custom Warm Ivory (`#F7F1E6`), Sage (`#D9DFC5`), Olive (`#A7B58A`), Sand (`#C69B72`), Earth (`#704F3B`), and Dark Brown (`#49372B`) design tokens
- **Typography:** `Playfair Display` (headings), `DM Sans` (body), `Caveat` (handwritten accents)
- **Animations:** GSAP + ScrollTrigger, Lenis smooth scrolling, Framer Motion, custom hand-drawn SVG botanicals

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Asset Replacement Checklist

Official brand logos and product packaging are intentionally represented with clearly labelled placeholders until supplied by the company:

- [ ] **Official NawmNawm Foods Logo:** Replace `src/components/brand/NawmNawmLogo.tsx` with the official SVG/PNG asset in `public/images/brand/`.
- [ ] **Official MiniPoshan Packaging:** Replace `src/components/brand/MiniPoshanPackPlaceholder.tsx` with approved product photography in `public/images/miniposhan/`.
- [ ] **Founder Photography (optional swap):** Update `public/images/mother-baby/founder-kitchen.jpg` and `hero-mother-baby.jpg` if official founder portraits are supplied.
- [ ] **Approved Product Data:** Once laboratory testing, regulatory classification, and label review are finalised, populate approved ingredient ratios, nutritional panels, age suitability, and preparation steps in `src/data/products.ts`, `src/data/ingredients.ts`, and `src/app/preparation-guide/page.tsx`.

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Configure the environment variables from `.env.example` in the Vercel project settings.
4. Deploy — Next.js App Router, `sitemap.xml`, `robots.txt`, and `/api/contact` work out of the box.
