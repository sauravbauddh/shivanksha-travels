# Shivanksha Travels website: guide for AI agents

The owner does not read code. Every change is made by an AI agent through a pull request,
checked automatically, and merged by the owner. Keep it that way: small PRs, plain-language
PR descriptions, and nothing that needs a manual step in the code to work.

## Golden rules
1. **Never push to `main`.** Branch, open a PR, let the `Checks` workflow pass. Vercel shows a preview link on the PR.
2. **Run `npm run check` before pushing** (route types, types, lint, build, Playwright tests on phone and desktop).
   Locally, if Playwright cannot download a browser, use an installed Chrome: `PW_CHANNEL=chrome npm test`.
3. **Never skip, delete or weaken a test to get green.** Fix the cause. Add a test when you add a page or feature.
4. **No secrets in the repo.** Keys go in Vercel environment variables, entered by the owner.
5. **Both languages, always.** Every visible string has Hindi and English. Hindi is the default.
6. **Prices stay hidden** (`SHOW_PRICE` in `src/config/site.ts`) until the owner says otherwise.
7. Write the PR description for a non-developer: what changed on the site, with page links, and what to check on the preview.

## How the site works
- Next.js 16 App Router + React 19, deployed on Vercel. Content from Sanity (project `0muuucbu`, dataset `production`).
- **English at `/`, Hindi at `/hi`** (Saurav, 25 Dec 2026: English is the default). Internally everything lives in
  `src/app/[lang]/`; `src/proxy.ts` rewrites `/x` → `/en/x` and redirects `/en/x` → `/x` (the old English address). Use `localePath(lang, '/path')` for every internal link, `tr(lang, hi, en)` for strings.
- Styling is plain CSS in `src/app/globals.css` (from the approved design). No Tailwind. Fonts: Eczar (headings), Poppins (body).
  Hindi line heights are set with `:lang(hi)` rules; keep them (lines overlapped before).
- Sanity can be unreachable (local builds): `src/lib/content.ts` returns empty data and pages still render.

## Where to change things
| Want to change | Where |
|---|---|
| Phone, WhatsApp, email, address, GSTIN, hours, maps link | `src/config/site.ts` |
| Packages (title, itinerary, inclusions, photos, Hindi text) | Sanity Studio, type "Travel Package" (Hindi fields in the "हिंदी" tab). No code change. |
| Reviews / testimonials, group photos | Sanity Studio ("Testimonial", "Gallery Image") |
| Destination guides (12 places: text, best time, how to reach) | `src/content/data.ts` → `DESTINATIONS` |
| Gallery photos and captions, photo credits | `src/content/data.ts` → `GALLERY`, `PHOTO_CREDITS`; files in `public/photos/` |
| "Why us" cards | `src/content/data.ts` → `WHY_US` |
| Home page sections (trust strip, steps) | `src/app/[lang]/page.tsx` |
| Privacy, terms, refund text | `src/content/policies.ts` (set `POLICIES_CONFIRMED = true` once the owner confirms; pages are noindex until then) |
| Menu items | `src/lib/i18n.ts` → `NAV` |
| Redirects from old URLs | `next.config.ts` → `redirects()` |
| SEO titles/descriptions | each page's `generateMetadata`; helper `pageMeta()` in `src/lib/seo.ts` |
| Structured data (JSON-LD) | `src/components/seo/JsonLd.tsx` and per page |

New page: add `src/app/[lang]/<name>/page.tsx` with `generateMetadata` using `pageMeta`, one `<h1>`, both languages,
add it to `STATIC` in `src/app/sitemap.ts`, to `NAV` if it belongs in the menu, and to `tests/routes.ts`.

## SEO rules (the tests enforce most of these)
- One `<h1>` per page; title 10–110 chars; meta description over 40 chars; canonical = the page's own URL on `https://www.shivankshatravels.in`.
- hreflang `hi-IN`, `en-IN`, `x-default` (English) on every page, via `pageMeta`.
- Every image has `alt` (empty only for decoration). Use `<Img>` (`src/components/site/Img.tsx`), never a raw `<img>`, so images are resized.
- No horizontal scroll at phone width. WhatsApp and call links on every page.
- Licensed Commons photos must stay credited on `/photo-credits` (CC BY / BY-SA licences require it).

## Google reviews (ready, switched off)
`src/lib/google-reviews.ts` uses Places API (New). It turns on by itself when the owner adds
`GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in Vercel. Show Google reviews unedited, with author, time and "Google" attribution.

## Deploys and safety nets
- PR → `Checks` workflow (`.github/workflows/ci.yml`) + Vercel preview. Merge only when green.
- Merge to `main` → Vercel deploys production → `Live site check` (`after-deploy.yml`) tests the live site and opens an issue if it fails.
  Undo: Vercel → Deployments → previous deployment → Instant Rollback.
- Dependabot opens one grouped dependency PR a week; major framework upgrades are ignored on purpose.
