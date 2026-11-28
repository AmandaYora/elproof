# ADR-0052: Public site "Surat undangan": paper surface, Lora headings, licensed photos, and one honest number

## Status
Accepted — implemented 2026-11-28 (T-20261128-1). Narrows the seal's role from ADR-0045 (the palette and logo stay) and replaces the
look of the public pages described there. ADR-0038 (scoped surface, CSS-only motion, prices from data) and ADR-0043 (prerendered pages,
sitemap, real 404) stay as they are. Visual contract: `knowledge/DESIGN-PUBLIC.md`.

## Context
After ADR-0045 the public pages were correct but cool: white and navy, a gold seal as the only warm element, and no real photography.
The owner asked for pages that look professional, trusted and warm for wedding-organizer (WO) owners and teams, who mostly arrive from a
WhatsApp or Instagram link on an Android phone, and who decide by asking: is this for a WO like mine, how is it better than WhatsApp plus
a spreadsheet, what does it cost, how do I start. Two things were missing: a feeling of the wedding world, and proof that other WOs
already use it. The second must never be invented: ElProof has no testimonials, no customer logos and no right to name clients.

## Decision
1. **Direction "Surat undangan".** Warm paper (`--paper` #FAF7F2, `--paper-deep`, `--paper-line`) is the page ground on the public surface
   only (`data-surface="marketing"`, ADR-0038); the app after login keeps its white surface. Navy stays the working colour and the dark
   bands; logo gold stays for the seal and thin lines (`--seal`, `--seal-on-primary`, `--seal-text` for text). The seal of ADR-0045 is
   now used for one thing: marking a proof as "Terverifikasi" (the `ProofSlip` and the one-time press on the Beranda hero). It no longer
   decorates sections.
2. **Lora for headings.** h1–h3 on the public surface use Lora 600 (variable, ≈ +38 KB of font files, loaded only by the public layout and
   the sign-in screens); body stays Plus Jakarta Sans. One type scale in `typography.ts`.
3. **Licensed photos, one credits file.** Six Indonesian-wedding photos from Pexels and Unsplash (free licences), exported as AVIF/WebP at
   640/960/1280 px, with source, photographer and licence in `apps/web/src/assets/photos/CREDITS.md` and nowhere else. Faces are allowed
   with neutral captions only: no names, no "klien kami", nothing that says the people use ElProof. A photo with no row in the credits
   file is not used. Only the hero photo is eager; no photo is in the entry chunk (budget unchanged in kind).
4. **One piece of social proof: the number of WO workspaces.** `GET /api/v1/public/stats` returns `{ weddingOrganizerCount: number | null }`
   (`Cache-Control: public, max-age=300`). The API counts workspaces (`tenants`) that are not suspended (`is_suspended = 0`) and not marked
   internal (`manual_activations.reason = 'internal'`), floors the count to a multiple of 10, and returns `null` when the real count is
   below 20. The web never computes: `TrustBand` prints the value it is given followed by "+", and renders nothing while loading, on an
   error, on a malformed answer or on `null`. So the page can say "20+" only when at least 20 real workspaces exist, never above reality.
   The route is registered through `registerPublicRoutes` like the plans route. The Beranda's API-call budget goes from 1 to 2 (plans,
   stats) in `perf-budget.json`.
5. **Honest persuasion, not pressure.** Allowed: a 14-day free trial with no card, open prices from the plans API, specific benefits with
   the mechanism, the real cost of WhatsApp plus a spreadsheet, authority from the company (PT Prayora Karya Pratama) and from how data is
   protected. Not allowed: scarcity or countdowns, superlatives, invented testimonials, user numbers other than the one above. The six
   "Guarantee" points are facts the product or the legal pages already state.
6. **Scope of pages.** Beranda, Tentang kami, Masuk and Daftar (and the pages sharing the sign-in layout) get the new design. FAQ, Kontak and
   the four legal pages keep their content and take the new shell, font and colours. Tentang kami states who runs ElProof, what it does,
   how data is kept and how to reach the company: no founder story, no team photo, no user number.

## Consequences
- The public surface reads warmer without a new palette; contrast of every new token pair is computed in `DESIGN-PUBLIC.md` §3.
- `.photo-frame`, the heading rule and `.seal-press` live in `marketing.css` **unlayered**, so they win over Tailwind utilities (a
  `font-bold` on an h1–h3 on the public surface has no effect; wrap a photo in a `div` to position it).
- The platform admin's "login slides" feature and `API.public.loginSlides` remain in the code, but the sign-in screens no longer show
  rotating slides, so changing them has no visible effect until the feature is removed or reused.
- The 20+ band is not in the prerendered HTML (the count is read in the browser). It also depends on production data: the definition of
  "WO workspace" above must be confirmed read-only against production before release; if the real count is below 20 the band stays hidden
  by design.
- Hero, Tentang, Masuk and Daftar show a slip with sample data, labelled "Contoh data"; it illustrates the product and is not a claim about
  anyone.
- e2e: the marketing golden screenshots were re-baselined on purpose. The e2e stack needs MinIO (`/opt/homebrew/bin/minio`) so the seed can
  attach proof files; without it the portal and WO goldens and `proof.spec.ts` differ for reasons unrelated to this change.
