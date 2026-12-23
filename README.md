# SKIPS University — B.Tech CS & IT Landing Page

Landing page clone & performance optimization for **SKIPS University (B.Tech in Computer Science & Information Technology)** built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**.

## Live Demo

- **Production:** [https://skips-university-landing-page.vercel.app](https://skips-university-landing-page.vercel.app)

## Tech Stack

- **Framework:** Next.js `16.3.1` (App Router, Turbopack)
- **UI Library:** React `19.2.8` & TypeScript `5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/postcss`)
- **Media Optimization:** `sharp` pre-optimization (WebP) + `next/image` (responsive AVIF/WebP delivery)

## Key Optimizations

- **93.4% Image Payload Reduction:** All 155 active remote images (originally **88.47 MB**) were pre-optimized locally into `public/images/skips/` (**5.88 MB** WebP with EXIF rotation fix) and served responsively as **AVIF/WebP** via `next/image` (e.g., 7.66 MB DSLR gallery photos down to **12.8 KB** thumbnails / **27.4 KB** lightbox).
- **Smooth 60fps Scroll:**
  - `Faculty` 3D rotating ring mutates transforms directly via `requestAnimationFrame` + ref (0 React re-renders per frame) and pauses off-screen via `IntersectionObserver`.
  - `Hero` renders only active/adjacent slides, preloads slide 0 (`fetchPriority="high"`), uses exact aspect ratios (`aspect-[4/5] md:aspect-[1920/770]`), and pauses autoplay off-screen.
  - `Navbar` uses a passive scroll listener with compositor-isolated `backdrop-blur`.
  - Below-the-fold sections use `content-visibility: auto`, GPU-accelerated marquees (`translate3d`), and lazy-mounted Google Maps `<iframe>`.
  - `next/font/google` (`Plus Jakarta Sans` variable font) replaces render-blocking `@import` fonts.
  - `dynamic()` code-splitting for `Faculty`, `Portfolio`, and `AdmissionModal`.
- **Interactive Features:** Hero carousel, Admission modal with form validation, interactive video modals (`SKIPS Highlights` & `Numbers That Define SKIPS`), filterable Gallery & lightbox, Times Education press clipping preview modal, 3D Faculty ring, and offcanvas contact drawer.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
