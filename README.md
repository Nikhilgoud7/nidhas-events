# NIDHAS Events — Editorial 3D Marketing Website

A 3D-animated, luxury-editorial marketing website for **NIDHAS Events** (*"Your Moments, Our Magic."* — Hyderabad, Telangana), crafted to match `NIDHAS_Profile.pdf`.

## Run & Build

```bash
cd nidhas-events
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview the production build locally
```

## Replacing PDF Assets (Optional)

Because `NIDHAS_Profile.pdf` was provided as page images rather than editable source vectors on disk, the circular gold lotus emblem, dashed inner ring, wordmark, and OpenGraph card were faithfully recreated as clean geometric SVGs and procedural 3D Three.js geometry:

- **`public/nidhas-emblem.svg`** — Primary circular gold lotus mark (replace with exported official vector SVG if available).
- **`src/components/NidhasEmblem.tsx`** — Supports passing `src="/nidhas-emblem-official.svg"` (or `.png`) to swap the emblem across the navbar, hero fallback, and contact section instantly.
- **`public/favicon.svg`** — Browser tab emblem icon.
- **`public/og-image.svg`** — Social preview card (for maximum WhatsApp / LinkedIn / X crawler compatibility, export a 1200×630 raster PNG as `public/og-image.png` and update the `og:image` and `twitter:image` tags in `index.html`).

## Architecture & Highlights

- **Brand System**: Warm ivory/cream canvas (`#F7F5EF` / `#F4F1EA`), antique/burnished gold accents (`#B59449` / `#C2A359`, WCAG AA `#7A5F21` for small eyebrow text), signature deep burgundy/plum (`#5B1533`) from `NIDHAS_Profile.pdf`, champagne tint (`#EFE9DA`), and espresso ink (`#1F1D1A`).
- **Typography**: `Playfair Display` + `Cormorant Garamond` serif display headings paired with `Plus Jakarta Sans`.
- **3D Centerpiece**: Sculptural antique gold lotus medallion built in React Three Fiber + Three.js (`src/components/LotusScene.tsx`) with procedural studio `<Environment>` lightformers (zero external HDR downloads), pointer parallax, scroll-linked depth/rotation, adaptive mobile DPR, `webglcontextlost` handling, and graceful fallback under `prefers-reduced-motion` or unavailable WebGL.
- **Scroll Choreography**: Lenis smooth scroll synced to GSAP ScrollTrigger (`src/components/SmoothScroll.tsx`), pinned **Plan of Action (01–06)** editorial process rail (`src/components/PlanOfAction.tsx`), and subtle 3D pointer-tilt architectural cards (`src/components/TiltCard.tsx`).
- **Interactive Brief Composer**: Composes a pre-filled WhatsApp enquiry to `+91 91829 66271` (secondary: `+91 90325 36030`) and `mailto:nidhasevents@gmail.com` with one-click copy buttons and `aria-live` accessibility feedback.
