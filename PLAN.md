# Premium NW — Redesign Prototype Plan

## What the reference video gives us
A light, airy hero with a big soft 3D **ring**, dark icon "pucks" orbiting it with motion blur, stats stacked at the side, a floating product card,
then a cinematic full-bleed image section with large counters, and a dark slate CTA/footer with a logo marquee.

## How we tailor it to Premium NW
| Reference idea | Premium NW version |
|---|---|
| Integration icons orbiting a ring | The **5 services** (Landscaping, Tree, Plumbing, Water Heater Pros, Construction) orbit the ring. Hover pauses it, click opens that service's page. "One property, one crew" made visual. |
| Floating "Salesbot" card | Live **"Same-day water heater install"** card with a countdown to the noon (Pacific) booking cutoff. |
| Stats at the side | 4 licensed trades · 10+ years · 100+ projects · 24/7 storm response |
| Full-bleed ship image + counters | Full-bleed Willamette Valley project image + counters that roll up |
| Dark CTA footer + marquee | Dark evergreen CTA with license marquee (CCB/PLB/LCB) and a multi-step estimate form |

## Site map (prototype)
- `/` Home
- `/water-heaters/` **Flagship landing page**: animated tank cutaway, live price configurator (fuel × size → price from the published price list), same-day cutoff timer, tank vs tankless toggle, 6 warning signs, FAQ, multi-step quote form, sticky mobile call bar
- `/plumbing/` `/landscaping/` `/tree-service/` `/construction/`: shared template, each with its own accent colour, sub-services orbit, sub-service grid, process, FAQ, CTA

## Fundamentals we keep
- One H1 per page, semantic sections, breadcrumbs, unique titles and meta descriptions, canonical URLs
- JSON-LD: `HomeAndConstructionBusiness` / `Plumber` + `Service` + `FAQPage` + `BreadcrumbList`
- Static HTML (no JS needed to read content), lazy images, no framework, CSS/JS under ~40 KB
- `prefers-reduced-motion` turns animations off; keyboard focus states; AA contrast; tap-to-call everywhere
- Existing URL slugs from staging are kept, so it can drop into the Astro build

## Imagery: Hexfield (Higgsfield) budget
The prototype uses the client's **existing photos** (hotlinked from premiumnw.com / staging), so it costs **zero** generation credits as built.
Generate only where it clearly adds something:

| # | Asset | Use | Qty |
|---|---|---|---|
| 1 | Hero still: misty Willamette Valley home at dusk, warm windows, tidy yard | Home hero / full-bleed band | 1 (+3 variations) |
| 2 | Service banners, same light and grade: lawn, arborist, plumber under sink, tank install, framing crew | Service heroes | 5 (+1 retry each) |
| 3 | Clean studio cutaway of a tank water heater | Water heater page detail | 1 (+2) |
| 4 | Short loop (4–5 s): steam rising, cinemagraph style | Water heater hero background | 1 |
| 5 | Short loop: slow push-in over the valley | Home full-bleed band | 1 |

**Approach to save credits:** draft at low resolution, pick one look, upscale only the winners, and reuse one seed/style prompt for consistency.
Roughly **~20 image generations + 2 short videos**. Check the current per-generation pricing in the Hexfield dashboard before running.
Ideally, use real crew photos for anything showing staff. AI imagery should stay atmospheric (landscapes, textures, product).

## Claude token estimate (this build)
| Phase | Est. tokens |
|---|---|
| Research (sites, video frames) | ~60k |
| Build (CSS, JS, page generator) | ~120k |
| Browser QA and fixes | ~60k |
| **Total** | **~250k** |
| Each later round of revisions | ~30–60k |

## Next rounds (not in this prototype)
Sub-service pages, blog, about/contact pages, HubSpot form wiring, real before/after photos, Lighthouse pass, port into the Astro staging repo.
