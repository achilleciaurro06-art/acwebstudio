# AC Web Studio — madebyac.art

Next.js 16 (App Router, TypeScript), GSAP + ScrollTrigger, Three.js. Bilingual: `/it` (default) and `/en`.

## Run

```powershell
npm install
npm run dev
```

## Structure

- `src/content/site.ts` — every piece of copy, in Italian and English.
- `src/content/projects.ts` — the four case studies (text, media, theme, demo links).
- `src/app/[lang]/page.tsx` — homepage. `src/app/[lang]/work/[slug]/page.tsx` — reusable case study.
- `src/components/void/createVoid.ts` — the floating geometric void (Three.js). Objects keep fixed world
  positions; scroll only moves the camera along a short path. Two tiers: `high` (glass transmission)
  and `lite` (phones, low-power devices: fewer objects, no transmission, ~30 fps). No WebGL or data saver:
  CSS fallback. Reduced motion: still frame that follows scroll.
- `src/components/motion/` — entrance and scroll animation via `data-*` attributes, page curtain transition.
- `src/app/api/contact/route.ts` — contact form → Resend.
- `scripts/prepare-media.ps1` — rebuilds `public/media` from the Blender renders and source files (needs ffmpeg).

## Contact form

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. On Vercel, add the same variables under
Settings → Environment Variables. Without a key the form shows a clear error with the email address,
never a fake success. To send from `studio@madebyac.art`, verify the domain in Resend and set `CONTACT_FROM`.

## Assets to replace

- **VYRO**: no product renders yet. The card and cover show a marked placeholder
  (`kind: "placeholder"` in `projects.ts`). Add images/video to `public/media/vyro/` and switch the media entries.
- Architecture and Industrial have no live demo link yet; add `demo` in `projects.ts` when they are online.
