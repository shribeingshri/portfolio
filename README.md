# Shriram VS — Portfolio

Apple-smooth, liquid-animated engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lenis**, **GSAP + ScrollTrigger**, **Framer Motion**, and a custom **WebGL domain-warped liquid shader**.

## Highlights

- **Single WebGL Liquid Canvas** (`src/components/liquid/LiquidCanvas.tsx`) with multi-octave domain warping, inertial pointer swirl, project-specific 3-colour identity tinting, hardware quality tiers, visibility auto-pause, and reduced-motion static mesh fallback.
- **Synchronized Motion System** (`src/components/motion/SmoothScrollProvider.tsx`) pairing Lenis (`0.09` lerp) directly to GSAP's ticker alongside Apple ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Signature Liquid Interactions**:
  - SVG gooey metaball cursor (`LiquidCursor.tsx`) with velocity squash/stretch and project-accent `"View"` state.
  - Water-surface displacement project cards (`LiquidProjectCard.tsx`) with 3D tilt, specular sheen, and View Transitions morphing.
  - Liquid wave route curtain (`LiquidTransitionOverlay.tsx`) and directional pouring magnetic buttons (`GooeyButton.tsx`).
- **100% Verified Source Data**: All 7 project case studies, hackathon awards, metrics, contribution heatmap, and credentials are cross-referenced in [`SOURCE_NOTES.md`](./SOURCE_NOTES.md).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```
