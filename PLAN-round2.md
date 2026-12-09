# Round 2 plan: real brand assets, image orbit, mascot, Higgsfield

## What I pulled from premiumnw.com (done, 0 credits)
- **63 images** downloaded to `site/assets/img/current/` (53 MB raw). Browse them at `/assets/img/gallery.html`.
- **Logo:** `2026-07-imgi_1_PNW_logo-bw.png` (geometric mark + "PremiumNW" wordmark, grey) and `2026-07-cropped-Favicon.png` (blue diamond mark).
- **Fonts:** **Hanken Grotesk** (primary) and **Fraunces** (serif accent). Both are free Google Fonts.
- **Brand colours:** primary green `#256a4d`, dark green `#153629`, accent `#3e9e74`, soft green `#86c4a2`, cream `#fcfbf7`, text `#172019`.
- **Mascot (Water Heater Pros):** a platypus plumber in a blue cap, in 4 transparent PNG poses:
  `water-heater-new-blocks-1` thinking (?), `-2` peeking over a ledge, `-3` thumbs up, `-4` fourth pose.
- Also present: 5 round headshots used as review avatars (look like stock photos; worth confirming before reuse), real job photos (excavator, stump grinding, fencing, irrigation, bath remodel), and 7 `compressedN.webp` project shots.

## Free changes (no Higgsfield)
1. **Fonts:** swap Bricolage for **Hanken Grotesk** (headings and body) plus **Fraunces italic** for the accent words (e.g. *"One local crew."*). This puts us on their own type, which looks more editorial than Bricolage.
2. **Colours:** move from orange to **their greens**. Each service keeps a tint. Water Heater Pros gets its own sub-brand: the mascot's **blue** plus a warm flame orange used only on that page.
3. **Real logo** in the header and footer (a white version is made in CSS for dark backgrounds). *Ask the client for an SVG logo:* the PNG is grey and low-contrast.
4. **Photo orbit instead of icons:**
   - Each puck becomes a **circular photo from a real job**, with a service-colour ring and a small icon badge.
   - Hover (desktop) or tap (mobile) pauses the orbit and expands the centre card into a **photo preview** with the service name, starting price/tagline and a "View service" button.
   - Pucks fade and shrink when they pass behind the ring, for depth.
5. **Orbit on mobile:**
   - The ring scales to the screen width, with 4 to 5 photo pucks at 56px.
   - Tapping a puck previews it in the centre, and a second tap opens the page, so there are no accidental navigations.
   - The animation stops when offscreen. Devices set to reduced motion get a static arranged ring.
   - A swipeable service row sits under the ring as a thumb-friendly fallback.
6. **Mascot on Water Heater Pros (CSS animation only):**
   - *Peeking* pose pops up over the edge of the price builder when it scrolls into view.
   - *Thumbs-up* pose swaps in when the price updates, with a speech bubble: "That's your price. No surprises!"
   - *Thinking* pose sits beside "Tank or tankless?" with the quiz.
   - A small mascot on the same-day countdown card: "Book before noon, hot water by lunch."
   - A mascot "No hot water?" sticker on the home page's water-heater band.
7. **Image optimisation:** convert to responsive WebP at 3 sizes with `srcset`, which takes the ~53 MB down to roughly 3 to 5 MB served. Lazy-load everything below the fold.

## Higgsfield proposals (nothing runs without your OK)
I don't have a Higgsfield connection in this session. Either you run the prompts I write, or you connect it and approve each run.
Every item starts with **one low-res test** so we see quality before spending more.

| # | Idea | Where | Gens (test → full) | Risk |
|---|---|---|---|---|
| H1 | **Animated mascot**: image-to-video from the thumbs-up pose, a 4 s loop (wave, nod, thumbs up) | Water Heater hero, next to the tank | 1 → 2 | Character may drift from the original; plain background needed to cut out |
| H2 | **"Living property" loop inside the ring**: a miniature home where lawn, tree, pipes and heater light up in turn, seamless 5 s loop | Centre of the home orbit (circle-masked video, still image on mobile) | 1 → 2 | Loop seams; must stay subtle |
| H3 | **Hot-water moment**: close-up of a tap going from a cold drip to a steaming stream, slow motion | Water Heater "No hot water?" band | 1 → 1 | Low |
| H4 | **Valley push-in**: slow drone shot over a misty Willamette Valley home at dusk | Home "About" band, replacing the still | 1 → 1 | Heavier page weight (we'd keep it under 2 MB) |
| H5 | **Fix mismatched photos** (stills): arborist in a harness for Tree Service, finished kitchen for Construction | Service heroes | 2 → 4 | Prefer real crew photos if the client has them |

**Recommended first spend: H1 test + H2 test = 2 generations.** We review them together, then decide on the rest.
Full set if everything is approved: about **8–11 generations** (5 video, 4–6 stills), including one retry each.

## Claude tokens
Free changes 1–7: ~80–120k tokens. Higgsfield prompt writing and integrating the results: ~20–40k.
