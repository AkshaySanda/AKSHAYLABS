# AKSHAYLABS

> **Distilled in Light.** An interactive 3D flagship showcase for **AKSHAY** — featuring a scroll-choreographed procedural Three.js bottle stage, real-time theme morphing across four botanical editions, and precision cocktail blueprints.

---
![Project Screenshot](public/ref/1.png)
![Project Screenshot](public/ref/2.png)
---


## Highlights

- **Procedural 3D Vessel Stage (`Three.js` + `@react-three/fiber`)**
  - Custom `LatheGeometry` bottle shell, inner liquid core, instanced chilled condensation droplets, floating effervescence, and companion rocks glass.
  - Dynamically generated high-DPI bottle label textures (`CanvasTexture`) that update per edition.
  - Reactive studio rim spotlights and `<Environment>` `<Lightformer>` reflections that smoothly interpolate colors on edition switches, paired with a `WebGLErrorBoundary` fallback.
- **360° Momentum Orbit Controls**
  - Smooth mouse & touch drag inspection with rotational inertia, pose reset, and touch-axis hysteresis so vertical page scrolling isn't hijacked.
- **Scroll-Driven 4-Chapter Storytelling (`GSAP ScrollTrigger` + `Lenis`)**
  1. **01 · Vessel** — Kinetic hero showcase with oversized reactive typography and live 3D bottle inspection.
  2. **02 · Alchemy** — Scroll-scrubbed exploded view deconstructing the closure, borosilicate vessel, botanical core, and sub-zero filtration layers.
  3. **03 · Explorer** — Interruptible flavor switcher updating CSS theme tokens, 3D lighting, tasting notes, flavor metrics, and botanical origins in real time.
  4. **04 · Serves** — Curated signature cocktail blueprints (*Zero-G Highball*, *Midnight Boulevard*, *Solar Eclipse*) that sync directly with the 3D bottle stage.
- **Private Drop Allocation Drawer**
  - Responsive reservation modal (desktop) / bottom sheet (mobile) with `Escape`-key handling and edition pre-selection.
- **Accessibility & Motion Discipline**
  - Respects `prefers-reduced-motion` via a dedicated `useReducedMotion` hook (disabling smooth-scroll hijacking and scroll-explode motion) and uses imperative refs in `useFrame` for 60fps transforms without React re-renders.

---


## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI & Styling:** React 19, TypeScript 5, Tailwind CSS 4 (`@tailwindcss/turbopack`), Lucide React
- **3D & Shaders:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Motion & Scroll:** GSAP (`ScrollTrigger`), Lenis
- **Typography:** `Syne`, `Inter`, and `JetBrains Mono` via `next/font/google`

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Global theme tokens, glass panels & reveal utilities
│   ├── layout.tsx               # Font loading (Syne, Inter, JetBrains Mono) & metadata
│   └── page.tsx                 # Root entry rendering ShowcaseApp
├── components/
│   ├── three/
│   │   ├── BottleAssembly.tsx   # Procedural LatheGeometry bottle, droplets & scroll poses
│   │   ├── DrinkStageCanvas.tsx # R3F Canvas, reactive studio Lightformers & WebGL fallback
│   │   ├── OrbitDragZone.tsx    # Pointer-captured 360° drag & touch-scroll hysteresis
│   │   └── labelTexture.ts      # Procedural high-DPI bottle label & radial glow textures
│   ├── AlchemySection.tsx       # Chapter 02: Scroll-exploded layer breakdown
│   ├── FlavorExplorer.tsx       # Chapter 03: Edition switcher & tasting specification deck
│   ├── Footer.tsx               # Flagship tasting rooms CTA & footer
│   ├── HeroSection.tsx          # Chapter 01: Editorial hero & primary orbit stage
│   ├── Navbar.tsx               # Floating glassmorphic chapter navigation
│   ├── ReservationDrawer.tsx    # Private batch allocation modal / mobile sheet
│   ├── ShowcaseApp.tsx          # Root client shell & reactive ambient aura
│   ├── SignatureServes.tsx      # Chapter 04: Cocktail blueprints synced to 3D stage
│   └── SmoothScrollProvider.tsx # Lenis + GSAP ScrollTrigger chapter choreography
├── context/
│   └── DrinkThemeContext.tsx    # Active drink state, CSS token sync & scroll progress refs
├── data/
│   └── drinks.ts                # Edition specs, flavor profiles, botanicals & serves
└── hooks/
    └── useReducedMotion.ts      # Media query hook for reduced-motion preferences
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm**, **pnpm**, or **yarn**

### Installation

```bash
git clone <your-repo-url>
cd akshay-drinks
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the showcase.

### Production Build & Lint

```bash
npm run build
npm run start
npm run lint
```

---

## License

Private showcase project (`private: true`). Add your preferred license here before publishing publicly.