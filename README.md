# AC Web Studio — madebyac.art

Next.js 16 (App Router, TypeScript), GSAP + ScrollTrigger, Three.js. Bilingual: `/it` (default) and `/en`.

## Run

```powershell
npm install
npm run dev
```

## Structure

- `src/content/site.ts` — every piece of copy, in Italian and English.
- `src/content/projects.ts` — the four case studies, shown publicly as `demo 1`–`demo 4` (sources: Ponente, VYRO, Vetta, NOVA) (text, media, theme, real site frames, credits, demo links). Facts come from each project's own repository and live site.
- `src/app/[lang]/page.tsx` — homepage. `src/app/[lang]/work/[slug]/page.tsx` — reusable case study.
- `src/components/void/createVoid.ts` — the hero's optical crystal (Three.js): chamfered blocks, prisms and
  frames in colourless high-transmission glass (`MeshPhysicalMaterial`: transmission, IOR 1.6, dispersion,
  clearcoat). Violet and blue come only from the studio environment (thin strip lights baked into a PMREM map)
  and from faint light columns behind, which the glass refracts. Those columns are opaque on purpose: the
  transmission pass only sees opaque objects. Two tiers: `high`, and `lite` (phones, low-power devices: fewer
  objects, half-resolution refraction, no dispersion, ~30 fps). No WebGL or data saver: CSS fallback.
  Reduced motion: still frame that follows scroll. Rendering pauses while the projects section covers it.
- `public/brand/` — logo (AC monogram) in light and dark versions, generated from `assets-src/brand/logo-source.png` by `scripts/make-logo.cjs`, which also writes `src/app/icon.png`.
- `src/components/motion/` — entrance and scroll animation via `data-*` attributes, page curtain transition.
- `src/app/api/contact/route.ts` — contact form → Resend.
- `scripts/capture-demos.mjs` — captures real frames of the four live demos with headless Edge
  (`node scripts/capture-demos.mjs assets-src/captures`).
- `scripts/prepare-media.ps1` — rebuilds `public/media` from the source files and captures (needs ffmpeg).
  Sources live in `assets-src/` (git-ignored) and in the sibling project folders.

## Contact form

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. On Vercel, add the same variables under
Settings → Environment Variables. Without a key the form shows a clear error with the email address,
never a fake success. To send from `studio@madebyac.art`, verify the domain in Resend and set `CONTACT_FROM`.

## Honesty notes

- All four projects are studio concepts with fictional brands; each case study says so in "How it was made".
- Ponente's tower video and images are AI-generated (Google Flow) and are labelled as such in alt text and notes.
- Website frames are real captures of the published demos, not mock-ups.