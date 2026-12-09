// Premium NW prototype — static page generator. Run: node build.mjs  → writes ./site/**/index.html
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { SUB } from './content/subs.mjs';
import { dirname, join } from 'node:path';

const SITE = 'https://premiumnw.com';
const PHONE = '(503) 990-8783', TEL = '+15039908783', EMAIL = 'office@premiumnw.com';
const MAN = JSON.parse(readFileSync('site/assets/img/opt/manifest.json', 'utf8'));
const imgSrc = (name, w) => `/assets/img/opt/${name}-${w}.webp`;
const midW = name => { const ws = MAN[name].widths; return ws.find(w => w >= 960) || ws[ws.length - 1]; };
// Responsive <img> from the optimised set: srcset at every width, lazy unless eager.
const pic = (name, alt, { sizes = '100vw', cls = '', eager = false, extra = '' } = {}) => {
  const m = MAN[name]; if (!m) throw new Error('missing image ' + name);
  return `<img src="${imgSrc(name, midW(name))}" srcset="${m.widths.map(w => `${imgSrc(name, w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}${extra}>`;
};
const mascot = (pose, cls, alt = '') => pic('mascot-' + pose, alt, { sizes: '240px', cls: 'mascot-img ' + (cls || '') , extra: alt ? '' : ' role="presentation"' });

/* ---------- PNW mark (vector redraw of the logo so each stroke can animate) ---------- */
// Upright square drawn in 0..100, turned 45° into the diamond. Strokes use pathLength=1 so CSS can draw them.
const MARK_PATHS = [['m-l', 'M19 83V19H84'], ['m-n', 'M29 80V33L46 78V33'], ['m-p', 'M57 19V36Q57 44 65 44H75Q83 44 83 36V19'], ['m-w', 'M84 52L56 58L77 66.5L56 75L84 81']];
const mark = (cls = '') => `<svg class="pnw-mark ${cls}" viewBox="-22 -22 144 144" aria-hidden="true" focusable="false"><g transform="rotate(-45 50 50)"><rect class="m-plate" width="100" height="100"/><rect class="m-line" x="9" y="9" width="82" height="82" pathLength="1"/><g class="m-letters">${MARK_PATHS.map(([c, d]) => `<path class="${c}" d="${d}" pathLength="1"/>`).join('')}</g></g></svg>`;
const wordmark = () => `<span class="wm" aria-hidden="true">${[...'Premium'].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('')}<b>${[...'NW'].map((c, i) => `<i style="--i:${i + 7}">${c}</i>`).join('')}</b></span>`;
const logo = (cls = '') => `<a class="logo ${cls}" href="/" aria-label="Premium NW home">${mark()}${wordmark()}</a>`;

/* ---------- icons ---------- */
const P = {
  leaf: '<path d="M5 20c0-9.5 6-15 15-15 0 9.5-5.5 15-15 15Z"/><path d="M5 20 14 11"/>',
  tree: '<path d="M12 2.5 6 10.5h3l-4 6.5h14l-4-6.5h3Z"/><path d="M12 17v4.5"/>',
  drop: '<path d="M12 3s6 6.6 6 11.2a6 6 0 0 1-12 0C6 9.6 12 3 12 3Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  flame: '<path d="M12 2.5c1 4.2 5.5 5.8 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.8 1.6-4.4 2.7-5.4.3 2.2 1.3 3.3 2.6 3.3-1-3.2 0-6.4.2-8.5Z"/>',
  hammer: '<path d="m14.5 5.5 4 4"/><path d="m12 8 3.5-3.5 4 4L16 12"/><path d="M14 10 4 20"/>',
  pipe: '<path d="M4 7h7a3 3 0 0 1 3 3v10"/><path d="M4 4v6M11 17h6"/>',
  phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1 1 0 0 1-1 1C10.7 20 4 13.3 4 5a1 1 0 0 1 1-1Z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  storm: '<path d="M7 16a4.5 4.5 0 1 1 1.2-8.8A5.5 5.5 0 0 1 18.5 9 3.5 3.5 0 0 1 18 16"/><path d="m12.5 13-2 4h3l-2 4"/>',
  tag: '<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5Z"/><circle cx="8" cy="8.5" r="1.4"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  noise: '<path d="M3 12h2l2-5 3 10 3-12 3 10 2-3h3"/>',
  rust: '<path d="M8 3.5s3.5 4 3.5 6.6a3.5 3.5 0 0 1-7 0C4.5 7.5 8 3.5 8 3.5ZM16.5 11s3 3.4 3 5.6a3 3 0 0 1-6 0c0-2.2 3-5.6 3-5.6Z"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  therm: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0Z"/><path d="M12 10v6"/>',
  leak: '<path d="M4 6h16M7 6v4a5 5 0 0 0 10 0V6"/><path d="M12 17v1M10 20.5v.5M14 20.5v.5"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6Z"/>',
};
const ic = (n, cls = '') => `<svg ${cls ? `class="${cls}" ` : ''}viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* ---------- services data ---------- */
const S = {
  'water-heaters': {
    name: 'Water Heater Pros', short: 'Water heaters', icon: 'flame', c: 'var(--whp)', lic: 'PLB # 2436', img: 'wh-tankless-install', orb: 'wh-plumber-b', hero: 'wh-flange',
    kicker: 'Same-day installs', line: 'From $2,100 installed',
    blurb: 'Water heater replacement and repair with upfront pricing, same-day installs and old-unit removal.',
    subs: [['Water heater replacement', '#price'], ['Tankless upgrades', '#compare'], ['Repairs & diagnostics', '#signs'], ['Upfront pricing', '#price']],
  },
  plumbing: {
    name: 'Plumbing', short: 'Plumbing', icon: 'drop', c: 'var(--water)', lic: 'PLB # 2436', img: 'plumb-hero', orb: 'plumb-basement', hero: 'plumb-trap',
    kicker: 'Licensed plumbers', line: 'Repairs to full repipes',
    blurb: 'From repairs to installations, reliable plumbing for your home or business, done to code by our own licensed plumbers.',
    h1: 'Plumbing services in Salem, Oregon',
    title: 'Plumbing Services in Salem, Oregon | Premium NW Plumbing',
    desc: 'Licensed Salem plumbers for repairs, repiping, remodels, new construction and commercial plumbing. Fixed quotes, one local team. PLB # 2436.',
    subs: [
      ['Residential plumbing', 'residential', 'Leaks, clogs, fixtures and fixes for the home, traced to the source and repaired right the first time.'],
      ['Commercial plumbing', 'commercial', 'Dependable service for shops, offices and rentals, scheduled around your business hours.'],
      ['New construction', 'new-construction', 'Rough-in to final for new builds, coordinated with our own construction crew.'],
      ['Remodeling plumbing', 'remodeling', 'Moving a sink or rebuilding a bathroom: re-routing, venting and fixtures done to code.'],
      ['Repiping services', 'repiping', 'Whole-home repipes that replace ageing galvanized or poly lines with minimal wall damage.'],
      ['Water heaters', '/water-heaters/', 'Tank and tankless installs with upfront pricing and same-day replacement.'],
    ],
    faq: [
      ['Do you handle emergency plumbing?', 'Yes. Burst pipes, major leaks and no-hot-water calls are prioritized. Call (503) 990-8783 and we will tell you how fast we can be there.'],
      ['Are your plumbers licensed?', 'Yes. Premium NW Plumbing holds Oregon license PLB # 2436 and every job is done by our own insured plumbers, not subcontractors.'],
      ['Can you do plumbing as part of a remodel?', 'Yes. Because construction and plumbing are under one roof, you get one schedule and one point of contact for the whole project.'],
    ],
  },
  landscaping: {
    name: 'Landscaping', short: 'Landscaping', icon: 'leaf', c: 'var(--moss)', lic: 'LCB # 9119', img: 'land-curb', orb: 'land-planting', hero: 'land-bed-tall',
    kicker: 'Yards & land care', line: 'Design, install, maintain',
    blurb: 'Full-service landscaping and land management for homes, properties and builders across the Willamette Valley.',
    h1: 'Landscaping in Salem, Oregon',
    title: 'Landscaping in Salem, Oregon | Premium NW Landscape',
    desc: 'Landscape installation, hardscapes, irrigation, fencing, planting and maintenance in Salem and the Willamette Valley. Fixed quotes. LCB # 9119.',
    subs: [
      ['Hardscapes', 'hardscapes', 'Patios, paths and retaining walls built on proper base so they stay level through Oregon winters.'],
      ['Maintenance', 'maintenance', 'Seasonal mowing, pruning, cleanups and bed care on a schedule that suits your property.'],
      ['Irrigation', 'irrigation', 'New systems, repairs and smart controllers that water what needs it and nothing more.'],
      ['Fencing', 'fencing', 'Wood and metal fencing for privacy, pets and property lines, set solid and square.'],
      ['Planting', 'planting', 'Trees, shrubs and beds chosen for Willamette Valley soil, sun and rain.'],
      ['Landscape installations', 'installations', 'Full yard builds from grading and sod to lighting, start to finish in days, not weeks.'],
    ],
    faq: [
      ['How quickly can you transform a yard?', 'Many backyard projects, like regrading and new sod, take two to three days once the plan is agreed.'],
      ['Do you offer ongoing maintenance?', 'Yes. We set a seasonal schedule for mowing, pruning, cleanups and irrigation checks.'],
      ['Are you licensed for landscaping?', 'Yes. Premium NW Landscape holds Oregon Landscape Contractors Board license LCB # 9119.'],
    ],
  },
  'tree-service': {
    name: 'Tree Service', short: 'Tree service', icon: 'tree', c: 'var(--pine)', lic: 'CCB # 241642', img: 'tree-stump', orb: 'tree-pruning', hero: 'tree-arborist',
    kicker: '24/7 storm response', line: 'Removal, pruning, stumps',
    blurb: 'From the largest trees to the smallest saplings: safe removal, de-stumping and preventative cuts around your property.',
    h1: 'Tree service in Salem, Oregon',
    title: 'Tree Service in Salem, Oregon | Removal, Pruning & Stumps | Premium NW',
    desc: 'Tree removal, pruning, trimming, stump grinding and land clearing in Salem and the Willamette Valley. 24/7 storm response. Insured. CCB # 241642.',
    subs: [
      ['Tree removal', 'tree-removal', 'Controlled takedowns near homes, fences and lines, with drop zones planned before the first cut.'],
      ['Tree pruning', 'tree-pruning', 'Structural cuts that strengthen a tree, lift its canopy and keep it healthy for decades.'],
      ['Tree trimming', 'tree-trimming', 'Clearance from roofs, gutters and power lines, with every branch hauled away.'],
      ['Stump grinding', 'stump-grinding', 'Stumps ground below grade and the area left replant-ready.'],
      ['Land clearing', 'land-clearing', 'Lots and overgrown acreage cleared for building, pasture or a fresh landscape.'],
      ['Storm response', 'storm-response', 'Limbs on the house or fence? We respond 24/7 when a storm comes through.'],
    ],
    faq: [
      ['Do you offer emergency tree removal?', 'Yes. We run 24/7 storm response for fallen trees and limbs on homes, fences and driveways.'],
      ['Do you haul away the wood?', 'Yes. Every job ends with debris hauled off and the ground left clean. Ask if you would like to keep firewood rounds.'],
      ['Are you insured for tree work?', 'Yes. We are licensed (CCB # 241642) and fully insured, and we plan controlled drop zones on every removal.'],
    ],
  },
  construction: {
    name: 'Construction', short: 'Construction', icon: 'hammer', c: 'var(--ochre)', lic: 'CCB # 209718', img: 'build-framing', orb: 'build-bath', hero: 'build-bath-2',
    kicker: 'Remodels & builds', line: 'Kitchens, baths, additions',
    blurb: 'High-quality construction and remodels for property owners, businesses and builders, with plumbing handled in-house.',
    h1: 'Construction and remodeling in Salem, Oregon',
    title: 'Construction & Home Remodeling in Salem, Oregon | Premium NW',
    desc: 'Remodels, additions, demolition, painting, tenant improvements and repairs in Salem and the Willamette Valley. One crew, fixed quotes. CCB # 209718.',
    subs: [
      ['Remodeling', 'remodeling', 'Kitchens and baths rebuilt with tile, plumbing and finishes handled by one team.'],
      ['Additions', 'additions', 'More room without moving: framed, roofed and finished to match your home.'],
      ['Demolition', 'demolition', 'Interior and exterior tear-outs done cleanly, with debris hauled the same day.'],
      ['Painting', 'painting', 'Interior and exterior painting with proper prep, so it lasts through the wet season.'],
      ['Tenant improvements', 'tenant-improvements', 'Commercial build-outs delivered on schedule so your space opens on time.'],
      ['Repair services', 'repairs', 'Rot, siding, decks and drywall: the repairs that protect the rest of your investment.'],
    ],
    faq: [
      ['Can you handle the plumbing in my remodel too?', 'Yes. Our licensed plumbers work alongside the construction crew, so one contact runs the whole job.'],
      ['Do you give fixed quotes?', 'Yes. After an on-site visit you receive a written scope and a fixed price before work begins.'],
      ['Are you licensed for construction?', 'Yes. Premium NW Construction holds Oregon CCB # 209718 and is fully insured.'],
    ],
  },
};
const ORDER = ['landscaping', 'tree-service', 'plumbing', 'water-heaters', 'construction'];
const subHref = (slug, h) => h.startsWith('/') || h.startsWith('#') ? (h.startsWith('#') ? `/${slug}/${h}` : h) : `/${slug}/${h}/`;
const SUBIMG = { 'plumbing//water-heaters/': 'wh-tankless-install', 'water-heaters/#price': 'wh-plumber-a', 'water-heaters/#compare': 'wh-tankless', 'water-heaters/#signs': 'wh-repair' };
const subImg = (k, x) => (SUB[`${k}/${x[1]}`] || {}).img || SUBIMG[`${k}/${x[1]}`] || S[k].orb;
// Photo tile: image (or muted looping video when supplied) behind a gradient, copy on top.
const tile = ({ href, img, video, n, title, desc, more = 'Learn more', c, d = 0, sizes = '(max-width:700px) 100vw, (max-width:1100px) 50vw, 420px' }) => `<a class="tile" href="${href}" data-reveal style="--d:${d}${c ? `;--c:${c}` : ''}">
  <span class="tile-media" aria-hidden="true">${pic(img, '', { sizes })}${video ? `<video src="${video}" muted loop playsinline autoplay preload="none" poster="${imgSrc(img, 960)}"></video>` : ''}</span>
  <span class="tile-body">${n ? `<span class="tile-n">${n}</span>` : ''}<h3>${title}</h3>${desc ? `<p>${desc}</p>` : ''}<span class="tile-more">${more} <span class="arr">→</span></span></span>
</a>`;

const REVIEWS = [
  ['They regraded our whole backyard and laid fresh sod in just two days. The crew showed up on time every morning, kept the site spotless, and the final bill didn\'t move an inch from the quote.', 'Dana M.', 'Landscaping · Keizer', 'var(--moss)'],
  ['A winter storm dropped a huge limb across our fence. Premium NW came out the same day, took the tree down safely without touching the house, and hauled away every last branch.', 'Robert P.', 'Tree service · Salem', 'var(--pine)'],
  ['We hired them for a full remodel and the plumbing that came with it. Having one point of contact for both made the whole project so much easier.', 'Sarah L.', 'Remodel & plumbing · Albany', 'var(--water)'],
  ['Our master bathroom went from dated to something out of a magazine. Meticulous tile work, finished on schedule, and they cleaned up like they\'d never been there.', 'Megan R.', 'Remodeling · Keizer', 'var(--ochre)'],
];
const STEPS = [
  ['Quick assessment', 'Reach out. We respond fast and book a look.'],
  ['Property evaluation', 'On-site review of access, risk and method.'],
  ['Project planning', 'You receive a written scope and a fixed quote.'],
  ['Execution', 'Insured crew, protected property, daily updates.'],
  ['Cleanup', 'Debris hauled, site left better than we found it.'],
];

/* ---------- partials ---------- */
const head = ({ title, desc, path, accent, ld }) => `<!doctype html>
<html lang="en-US" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website"><meta property="og:site_name" content="PremiumNW">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#10201B">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="icon" href="/assets/img/mark.svg" type="image/svg+xml"><link rel="icon" href="/assets/img/opt/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/img/opt/mark-192.png">
<link rel="stylesheet" href="/assets/styles.css?v=${Date.now()}">
${accent ? `<style>:root{--accent:${accent}}</style>` : ''}
${(ld || []).map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
<script>(function(r){r.classList.replace('no-js','js');try{if(!sessionStorage.getItem('pnwIntro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('show-intro');sessionStorage.setItem('pnwIntro','1')}}catch(e){}})(document.documentElement)</script>
</head>
<body>
<div class="intro" aria-hidden="true"><div class="intro-in">${mark('play')}${wordmark()}</div></div>
<a class="skip" href="#main">Skip to content</a>`;

const header = () => `
<div class="topbar"><div class="wrap">
  <span><i class="dot"></i>On-site estimates this week <span class="hide-sm">· Salem, Keizer, Albany &amp; the Willamette Valley</span></span>
  <span class="hide-sm">24/7 storm response · <a href="tel:${TEL}">${PHONE}</a></span>
</div></div>
<header class="header"><div class="wrap">
  ${logo('logo-header play')}
  <nav class="nav" aria-label="Main">
    <div class="has-menu">
      <button aria-expanded="false" aria-controls="mega">Services${ic('chev')}</button>
      <div class="mega" id="mega">
        <div class="mega-cols">${ORDER.map(k => { const s = S[k]; return `<div class="svc" style="--c:${s.c}"><a class="svc-head" href="/${k}/"><span class="svc-ph">${pic(s.orb, '', { sizes: '200px' })}<span class="ic">${ic(s.icon)}</span></span><strong>${s.name}</strong></a><ul>${s.subs.filter(x => x[1] !== '/water-heaters/').map(x => `<li><a href="${subHref(k, x[1])}">${x[0]}</a></li>`).join('')}</ul></div>`; }).join('')}</div>
        <div class="mega-foot"><span>${ic('shield')}Licensed &amp; insured · one local team for all five trades</span><a href="#contact">Get a free estimate <span class="arr">→</span></a></div>
      </div>
    </div>
    <a href="/#work">Our work</a>
    <a href="/#reviews">Reviews</a>
    <a href="#contact">Contact</a>
  </nav>
  <div class="header-cta">
    <a class="phone-link" href="tel:${TEL}">${ic('phone')}${PHONE}</a>
    <a class="btn btn-accent btn-sm" href="#contact">Get estimate</a>
    <button class="burger" data-drawer aria-label="Open menu">${ic('menu')}</button>
  </div>
</div></header>
<div class="drawer" aria-label="Mobile menu">
  <button class="close" data-drawer aria-label="Close menu">×</button>
  ${ORDER.map(k => `<a href="/${k}/" style="--c:${S[k].c}"><i></i>${S[k].name}</a>`).join('')}
  <a href="/#work"><i style="--c:#fff"></i>Our work</a>
  <a href="#contact"><i style="--c:#fff"></i>Contact</a>
  <a class="btn btn-accent" href="tel:${TEL}" style="margin-top:20px;font-family:var(--body);font-size:1rem;border:0;justify-content:center">${ic('phone')} Call ${PHONE}</a>
</div>`;

const marquee = items => `<div class="marquee" aria-hidden="true"><div class="marquee-track">${[...items, ...items].map(t => `<span>${t}</span>`).join('')}</div></div>`;

const form = (preset, firstStep) => `
<form class="qform" novalidate aria-label="Get an estimate">
  <div class="prog" aria-hidden="true"><i></i><i></i><i></i></div>
  <fieldset class="qstep">
    <h3>${firstStep ? firstStep.q : 'What can we help with?'}</h3><p>Step 1 of 3 · takes about 30 seconds</p>
    <div class="opts">
      ${(firstStep ? firstStep.opts : ORDER.map(k => [S[k].short, S[k].icon, S[k].c])).map(([l, i, c], n) => `<label class="opt" style="--c:${c}"><input type="radio" name="need" value="${esc(l)}" ${preset === n ? 'checked' : ''} required><span><i>${ic(i)}</i>${l}</span></label>`).join('')}
      <label class="opt" style="--c:var(--ink-2)"><input type="radio" name="need" value="Other"><span><i>${ic('check')}</i>Something else</span></label>
    </div>
  </fieldset>
  <fieldset class="qstep">
    <h3>How soon do you need us?</h3><p>Step 2 of 3</p>
    <div class="opts">
      ${[['Emergency, today', 'storm', 'var(--ember)'], ['This week', 'clock', 'var(--ink)'], ['This month', 'cal', 'var(--ink)'], ['Just planning', 'leaf', 'var(--moss)']].map(([l, i, c]) => `<label class="opt" style="--c:${c}"><input type="radio" name="when" value="${l}" required><span><i>${ic(i)}</i>${l}</span></label>`).join('')}
    </div>
    <div class="qnav"><button type="button" class="back" data-back>← Back</button></div>
  </fieldset>
  <fieldset class="qstep">
    <h3>Where should we send your quote?</h3><p>Step 3 of 3 · a local team member will call you back</p>
    <div class="field"><label for="n-${preset}">Name</label><input id="n-${preset}" name="name" autocomplete="name" required></div>
    <div class="field"><label for="p-${preset}">Phone</label><input id="p-${preset}" name="phone" type="tel" autocomplete="tel" required></div>
    <div class="field"><label for="z-${preset}">ZIP code</label><input id="z-${preset}" name="zip" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" required></div>
    <div class="qnav"><button type="button" class="back" data-back>← Back</button><button class="btn btn-accent" type="submit">Get my estimate <span class="arr">→</span></button></div>
    <p class="form-note">Prototype form: nothing is sent. In production this posts to HubSpot.</p>
  </fieldset>
  <div class="qstep qdone" role="status"><div class="check">${ic('check')}</div><h3>Thanks, we're on it.</h3><p class="muted">Expect a call from a local Premium NW team member shortly. Need us now? <a href="tel:${TEL}"><b>${PHONE}</b></a></p></div>
</form>`;

const cta = ({ title = 'Ready to start your project?', text = 'Tell us what you\'re dealing with. We\'ll assess it on-site and give you a clear, fixed quote with no obligation.', preset = -1, firstStep, lic } = {}) => `
<section id="contact" class="sec" style="padding-bottom:0">
  <div class="cta dark">
    <div>
      <span class="eyebrow">Let's talk</span>
      <h2 class="split" style="margin-top:16px">${title}</h2>
      <p class="lead" style="margin-top:20px">${text}</p>
      <div class="contact-lines">
        <a href="tel:${TEL}">${ic('phone')}<b>${PHONE}</b></a>
        <a href="mailto:${EMAIL}">${ic('mail')}${EMAIL}</a>
        <span>${ic('pin')}Salem, Keizer, Albany &amp; the Willamette Valley</span>
        <span>${ic('shield')}${lic ? 'License ' + lic : 'LCB # 9119 · CCB # 241642 · PLB # 2436 · CCB # 209718'}</span>
      </div>
    </div>
    ${form(preset, firstStep)}
  </div>
</section>`;

const footer = () => `
<footer class="footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        ${logo('logo-footer')}
        <p style="margin:18px 0;max-width:32ch">Construction, plumbing, landscaping and tree service in Salem, Oregon and the Willamette Valley. One local team for your whole property.</p>
        <p><a href="tel:${TEL}" style="color:#fff;font-weight:600">${PHONE}</a><br><a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </div>
      ${ORDER.map(k => { const s = S[k]; return `<div><h4><a href="/${k}/">${s.name}</a></h4><p class="lic">${s.lic}</p><ul>${s.subs.map(x => `<li><a href="${subHref(k, x[1])}">${x[0]}</a></li>`).join('')}</ul></div>`; }).join('')}
    </div>
    <div class="footer-big" aria-hidden="true">${mark('footer-mark')}<span>PREMIUM NW</span></div>
    <div class="footer-base"><span>© <span data-year></span> Premium NW · Licensed &amp; insured in Oregon</span><span>Redesign prototype</span></div>
  </div>
</footer>
<a class="to-top" href="#main" aria-label="Back to top"><svg viewBox="-22 -22 144 144" aria-hidden="true"><g transform="rotate(-45 50 50)"><rect class="tt-track" x="6" y="6" width="88" height="88" pathLength="1"/><rect class="tt-prog" x="6" y="6" width="88" height="88" pathLength="1"/></g><path class="tt-arrow" d="M50 68V34M37 47L50 34L63 47"/></svg></a>
<div class="callbar"><a class="btn btn-light btn-sm" href="tel:${TEL}">${ic('phone')} Call now</a><a class="btn btn-accent btn-sm" href="#contact">Get estimate</a></div>
<script src="/assets/main.js?v=${Date.now()}" defer></script>
</body></html>`;

const reviews = (list = REVIEWS) => `
<section id="reviews" class="sec">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">What our clients say</span><h2 class="split" style="margin-top:16px">Over a hundred projects. Over a hundred happy homeowners.</h2></div>
      <div class="rating-big" data-reveal><b>5.0</b><div><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><span class="muted">Homeowner reviews across our four trades</span></div></div>
    </div>
    <div class="reviews">
      ${list.map(([q, n, m, c, v], i) => `<article class="review${v ? ' has-video' : ''}" data-reveal style="--d:${i};--c:${c}">${v ? `<video class="review-video" src="${v.video}" poster="${v.poster}" controls preload="none" playsinline></video>` : ''}<div class="stars" aria-hidden="true">★★★★★</div><blockquote>“${q}”</blockquote><footer><span class="avatar">${n[0]}</span><span><b>${n}</b><br><span class="muted">${m}</span></span></footer></article>`).join('')}
    </div>
  </div>
</section>`;

const process = (title = 'Five steps, no surprises.') => `
<section class="sec alt">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">How it works</span><h2 class="split" style="margin-top:16px">${title}</h2></div><p data-reveal>Every job, from a stump to a full remodel, runs the same way: a clear scope, a fixed quote, and a crew that cleans up after itself.</p></div>
    <ol class="process" style="list-style:none">
      ${STEPS.map(([h, p], i) => `<li class="step"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}
    </ol>
  </div>
</section>`;

const faq = (items, title = 'All your questions, answered.') => `
<section class="sec">
  <div class="wrap" style="display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:40px" id="faq">
    <div><span class="eyebrow">FAQ</span><h2 class="split" style="margin-top:16px">${title}</h2><p class="muted" style="margin-top:18px">Still unsure? Call <a href="tel:${TEL}"><b>${PHONE}</b></a> and talk to the crew directly.</p></div>
    <div class="faq">${items.map(([q, a]) => `<details data-reveal><summary>${q}<i aria-hidden="true"></i></summary><div class="ans">${a}</div></details>`).join('')}</div>
  </div>
</section>`;
const faqLd = items => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbLd = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const BIZ = { '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', '@id': SITE + '/#business', name: 'Premium NW', url: SITE + '/', telephone: TEL, email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Salem', addressRegion: 'OR', addressCountry: 'US' },
  areaServed: ['Salem, OR', 'Keizer, OR', 'Albany, OR', 'Willamette Valley, OR'],
  makesOffer: ORDER.map(k => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: S[k].name, url: `${SITE}/${k}/` } })) };

/* ---------- animated tank (SVG) ---------- */
const tank = (id, opts = {}) => `
<svg class="tank-svg" viewBox="0 0 200 420" role="img" aria-label="Cutaway of a water heater heating water">
  <defs>
    <linearGradient id="shell-${id}" x1="0" x2="1"><stop offset="0" stop-color="#cfd5d2"/><stop offset=".35" stop-color="#fbfcfb"/><stop offset=".7" stop-color="#dfe4e1"/><stop offset="1" stop-color="#a9b2ae"/></linearGradient>
    <linearGradient id="cold-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB6E0"/><stop offset="1" stop-color="#2D6FA6"/></linearGradient>
    <linearGradient id="hot-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A35C"/><stop offset="1" stop-color="#D2461E"/></linearGradient>
    <clipPath id="win-${id}"><rect x="52" y="92" width="96" height="248" rx="16"/></clipPath>
  </defs>
  <g opacity=".75" fill="none" stroke="${opts.dark ? '#fff' : '#9aa49f'}" stroke-width="3" stroke-linecap="round">
    <path class="steam" d="M78 40c-8-10 8-16 0-28" style="animation-delay:0s"/>
    <path class="steam" d="M100 44c-8-10 8-16 0-30" style="animation-delay:1.2s"/>
    <path class="steam" d="M122 40c-8-10 8-16 0-28" style="animation-delay:2.4s"/>
  </g>
  <path d="M74 72V52h-12M126 72V52h12" fill="none" stroke="#B87333" stroke-width="7" stroke-linecap="round"/>
  <rect x="30" y="64" width="140" height="310" rx="34" fill="url(#shell-${id})" stroke="#8d9893" stroke-width="1.5"/>
  <rect x="44" y="84" width="112" height="264" rx="22" fill="#18282300" stroke="#8d9893" stroke-opacity=".5"/>
  <g clip-path="url(#win-${id})">
    <rect x="52" y="92" width="96" height="248" fill="#0F1E1A"/>
    <g class="water-fill">
      <rect x="40" y="120" width="130" height="230" fill="url(#cold-${id})"/>
      <rect class="water-hot" x="40" y="120" width="130" height="230" fill="url(#hot-${id})"/>
      <path class="wave" d="M40 122q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V130H40Z" fill="#fff" opacity=".35"/>
    </g>
    ${[70, 92, 110, 128, 84, 118].map((x, i) => `<circle class="bubble" cx="${x}" cy="${330 - (i % 3) * 8}" r="${2 + (i % 3)}" fill="#fff" style="animation-delay:${i * .5}s"/>`).join('')}
    <rect x="96" y="96" width="8" height="230" rx="4" fill="#C9D1CD" opacity=".7"/>
  </g>
  <rect x="52" y="92" width="96" height="248" rx="16" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <g class="only-elec"${opts.gas ? ' style="display:none"' : ''}><rect x="148" y="150" width="26" height="40" rx="6" fill="#10201B"/><path d="M162 156l-6 10h5l-2 9 7-11h-5z" fill="#F2C14E"/><rect x="148" y="270" width="26" height="40" rx="6" fill="#10201B"/><path d="M162 276l-6 10h5l-2 9 7-11h-5z" fill="#F2C14E"/></g>
  <g class="only-gas"${opts.gas ? '' : ' style="display:none"'}><rect x="70" y="372" width="60" height="26" rx="6" fill="#10201B"/><path class="flame" d="M100 397c-9 0-12-6-9-12 2-4 5-5 5-10 4 3 5 6 4 9 2-1 3-3 3-5 4 4 6 7 4 11-1 4-4 7-7 7z" fill="#5AA9F2"/></g>
  <rect x="64" y="350" width="72" height="16" rx="5" fill="#10201B"/><text x="100" y="361.5" font-family="Inter,sans-serif" font-size="8" font-weight="700" fill="#fff" text-anchor="middle" letter-spacing="1.5">PREMIUM NW</text>
  <rect x="40" y="374" width="120" height="10" rx="5" fill="#8d9893"/>
</svg>`;

/* ---------- pages ---------- */
const home = () => {
  const ld = [BIZ];
  return head({ title: 'Home Services in Salem, Oregon | Premium NW', desc: 'Construction, plumbing, water heaters, landscaping and tree service in Salem, Oregon from one licensed local team. Fixed quotes, 24/7 storm response.', path: '/', ld }) + header() + `
<main id="main">
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="pill-tag" data-reveal><b>Salem</b>Locally owned home &amp; land care</span>
      <h1 class="split" style="margin-top:22px">Your whole property. <em>One local crew.</em></h1>
      <p class="lead" data-reveal style="--d:3">Landscaping, tree care, plumbing, water heaters and construction in Salem and the Willamette Valley. Four licensed trades, one point of contact, and fixed quotes with no surprises.</p>
      <div class="hero-ctas" data-reveal style="--d:4">
        <a class="btn btn-accent" href="#contact">Get a free estimate <span class="arr">→</span></a>
        <a class="btn btn-ghost" href="#services">Explore services</a>
      </div>
      <div class="trust-row" data-reveal style="--d:5">
        <span>${ic('shield')}Licensed &amp; insured</span><span>${ic('pin')}Locally owned in Salem</span><span>${ic('storm')}24/7 storm response</span><span>${ic('tag')}Fixed quotes</span>
      </div>
    </div>
    <div class="orbit" data-reveal style="--d:2">
      <div class="orbit-shadow" aria-hidden="true"></div><div class="orbit-ring" aria-hidden="true">${Array.from({length:8},(_, z) => `<span class="ring-layer" style="--z:${8 - z}"></span>`).join('')}</div>
      ${ORDER.map(k => { const s = S[k]; return `<a class="puck" href="/${k}/" style="--c:${s.c}" data-name="${s.name}" data-kicker="${s.kicker}" data-line="${s.line}" data-preview="${imgSrc(s.orb, midW(s.orb))}" aria-label="${s.name}"><span class="ghost"></span><span class="ph">${pic(s.orb, '', { sizes: '96px', extra: ' draggable="false"' })}</span><span class="pb">${ic(s.icon)}</span><span class="lbl">${s.name}</span></a>`; }).join('')}
      <div class="orbit-core"><a class="lens" href="#services" aria-label="Our services"><span class="lens-ph" aria-hidden="true"></span><span class="lens-tx"><small>One team for</small><strong>5 home services</strong><span>Tap a photo →</span></span></a></div>
      <div class="orbit-stats" aria-hidden="true"><div>4<small>Licensed trades</small></div><div>10+<small>Years in Salem</small></div><div>100+<small>Projects done</small></div></div>
      <a class="float-card" href="#contact">
        <div class="row"><span class="ic">${ic('cal')}</span><div><small class="muted" style="font-size:.7rem;letter-spacing:.1em;text-transform:uppercase">Booking this week</small><b>Free on-site estimates</b></div></div>
        <p style="margin-top:8px;font-size:.88rem" class="muted">Written scope and a fixed quote before any work starts.</p>
        <div class="chips">${ORDER.filter(k => k !== 'water-heaters').map(k => `<span class="chip" style="--c:${S[k].c}">${S[k].short}</span>`).join('')}</div>
      </a>
    </div>
    <nav class="svc-row" aria-label="Services">${ORDER.map(k => { const s = S[k]; return `<a href="/${k}/" style="--c:${s.c}">${pic(s.orb, '', { sizes: '64px' })}<span>${s.name}</span></a>`; }).join('')}</nav>
  </div>
</section>
${marquee(['Licensed &amp; insured', 'LCB # 9119', 'CCB # 241642', 'PLB # 2436', 'CCB # 209718', 'Fixed quotes', '24/7 storm response', 'Salem · Keizer · Albany'])}

<section id="services" class="sec">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow">What we do</span><h2 class="split" style="margin-top:16px">Five services. <em>One number</em> to call.</h2></div>
      <p data-reveal>From the yard to the rooftop and the pipes in between. Each trade has its own licensed crew, and you get one Salem-based team that knows your property.</p>
    </div>
    <div class="stack">
      ${ORDER.map((k, i) => { const s = S[k]; return `
      <article class="stack-card" style="--i:${i};--c:${s.c}">
        <div class="stack-inner">
          <div class="stack-copy" data-n="0${i + 1}">
            <span class="num">0${i + 1} / 05 · ${s.lic}</span>
            <span class="ic">${ic(s.icon)}</span>
            <h3>${s.name}</h3>
            <p>${s.blurb}</p>
            <div><a class="btn ${k === 'water-heaters' ? 'btn-accent' : 'btn-ghost'} btn-sm" href="/${k}/" ${k === 'water-heaters' ? '' : 'style="--fg:inherit"'}>Explore ${s.short.toLowerCase()} <span class="arr">→</span></a></div>
            <ul>${s.subs.slice(0, 5).map(x => `<li><a href="${subHref(k, x[1])}">${x[0]}</a></li>`).join('')}</ul>
          </div>
          <div class="stack-media">${pic(s.img, `${s.name} work by Premium NW in the Salem area`, { sizes: '(max-width:860px) 100vw, 640px' })}<span class="badge">${s.kicker}</span></div>
        </div>
      </article>`; }).join('')}
    </div>
  </div>
</section>

<section class="band" aria-labelledby="band-h">
  ${pic('land-backyard', 'A Salem-area backyard landscaped by Premium NW')}
  <div class="wrap">
    <span class="eyebrow" style="color:#fff">About Premium NW</span>
    <h2 id="band-h" class="split" style="margin-top:16px">Built in the Willamette Valley. <em>Rooted in Salem.</em></h2>
    <p class="lead" style="color:rgba(255,255,255,.85);margin-top:18px" data-reveal>Honest workmanship, reliable service, and a team that gives back to the community it works in.</p>
    <div class="band-stats">
      <div><b data-count="4">0</b><small>Licensed trades under one roof</small></div>
      <div><b data-count="10" data-suffix="+">0</b><small>Years serving Salem</small></div>
      <div><b data-count="100" data-suffix="+">0</b><small>Projects completed</small></div>
      <div><b>24/7</b><small>Storm response</small></div>
    </div>
  </div>
</section>

<section id="work" class="sec" style="padding-bottom:40px">
  <div class="wrap sec-head" style="margin-bottom:30px">
    <div><span class="eyebrow">Recent work</span><h2 class="split" style="margin-top:16px">Careful hands. Honest work. <em>Proud homeowners.</em></h2></div>
    <div class="scroll-ctrl" style="justify-self:end"><button data-scroll="work" data-dir="prev" aria-label="Previous projects">${ic('left')}</button><button data-scroll="work" data-dir="next" aria-label="Next projects">${ic('arrow')}</button></div>
  </div>
  <div class="work-scroller" data-scroller="work" tabindex="0" aria-label="Recent projects">
    ${[['land-curb', 'Landscaping', 'The two-day backyard transformation', 'Keizer, OR'], ['build-framing', 'Construction', 'A new build, framed from the ground up', 'Albany, OR'], ['wh-tankless-install', 'Water heaters', 'Tankless upgrade, start to finish', 'West Salem, OR'], ['tree-stump', 'Tree service', 'Stump ground and replant-ready', 'Salem, OR'], ['plumb-basement', 'Plumbing', 'A home repiped, start to finish', 'Salem, OR'], ['land-fence', 'Fencing', 'A classic picket fence, set square', 'Keizer, OR'], ['build-bath-2', 'Remodeling', 'A full master bath remodel', 'Keizer, OR'], ['tree-clearing', 'Land clearing', 'An overgrown lot, cleared for building', 'Albany, OR']]
      .map(([src, t, h, l]) => `<article class="work-card">${pic(src, h, { sizes: '(max-width:700px) 80vw, 420px', extra: ' draggable="false"' })}<div class="cap"><span class="chip">${t}</span><h3>${h}</h3><p>${l}</p></div></article>`).join('')}
  </div>
</section>
${process()}
${reviews()}
${cta()}
</main>` + footer();
};

const servicePage = k => {
  const s = S[k];
  const crumbs = [['Home', '/'], [s.name, `/${k}/`]];
  const ld = [crumbLd(crumbs), faqLd(s.faq), { '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, provider: { '@id': SITE + '/#business' }, areaServed: BIZ.areaServed, url: `${SITE}/${k}/` }];
  const others = ORDER.filter(o => o !== k);
  return head({ title: s.title, desc: s.desc, path: `/${k}/`, accent: s.c, ld }) + header() + `
<main id="main">
<section class="svc-hero">
  <div class="wrap">
    <ol class="crumbs" aria-label="Breadcrumb"><li><a href="/">Home</a></li><li aria-current="page">${s.name}</li></ol>
    <div class="svc-hero-grid">
      <div>
        <span class="pill-tag" data-reveal><b>${s.lic}</b>${s.kicker}</span>
        <h1 class="split" style="margin-top:22px">${s.h1}</h1>
        <p class="lead" data-reveal style="--d:3;margin:24px 0 34px">${s.blurb} One local crew, a written scope and a fixed quote before any work starts.</p>
        <div class="hero-ctas" data-reveal style="--d:4"><a class="btn btn-accent" href="#contact">Get a free estimate <span class="arr">→</span></a><a class="btn btn-ghost" href="tel:${TEL}">${ic('phone')} ${PHONE}</a></div>
        <div class="trust-row" data-reveal style="--d:5"><span>${ic('shield')}Licensed &amp; insured</span><span>${ic('tag')}Fixed quotes</span><span>${ic('clock')}Fast response</span></div>
      </div>
      <div class="media-wrap" data-reveal style="--d:2"><span class="hero-puck" aria-hidden="true">${ic(s.icon)}</span><div class="media">
        ${pic(s.hero, `${s.name} by Premium NW in Salem, Oregon`, { sizes: '(max-width:960px) 100vw, 600px', eager: true })}
        <span class="badge-lic">${ic('shield').replace('<svg', '<svg style="width:16px;vertical-align:-3px;margin-right:6px"')}Licensed ${s.lic}</span>
        <div class="sub-orbit">${s.subs.map((x, i) => `<a href="${subHref(k, x[1])}" style="--i:${i}">${x[0]}</a>`).join('')}</div>
      </div></div>
    </div>
  </div>
</section>
${marquee([s.name, 'Salem', 'Keizer', 'Albany', 'Fixed quotes', s.lic, 'Licensed &amp; insured', 'One local crew'])}
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">${s.name} services</span><h2 class="split" style="margin-top:16px">Everything ${s.short.toLowerCase()}, handled by one crew.</h2></div><p data-reveal>Pick the job you need. Each one gets the same on-site visit, written scope and fixed price.</p></div>
    <div class="tiles">
      ${s.subs.map((x, i) => tile({ href: subHref(k, x[1]), img: subImg(k, x), video: (SUB[`${k}/${x[1]}`] || {}).video, n: `0${i + 1}`, title: x[0], desc: x[2], d: i })).join('')}
    </div>
  </div>
</section>
${process()}
${reviews(REVIEWS.slice(0, 3))}
${faq(s.faq)}
${related(others)}
${cta({ title: `Get your ${s.short.toLowerCase()} estimate`, preset: ORDER.indexOf(k), lic: s.lic })}
</main>` + footer();
};

const related = (others, title = 'While we\'re there…') => `
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">One team, more trades</span><h2 class="split" style="margin-top:16px">${title}</h2></div><p data-reveal>Same crew, same fixed-quote promise. Bundle jobs into one visit and one point of contact.</p></div>
    <div class="tiles tiles-4">${others.map((o, i) => tile({ href: `/${o}/`, img: S[o].orb, title: S[o].name, desc: S[o].line, more: 'Explore', c: S[o].c, d: i, sizes: '(max-width:700px) 100vw, 320px' })).join('')}</div>
  </div>
</section>`;

const subPage = (k, x) => {
  const s = S[k], c = SUB[`${k}/${x[1]}`], name = x[0], path = `/${k}/${x[1]}/`;
  const crumbs = [['Home', '/'], [s.name, `/${k}/`], [name, path]];
  const faqs = [...c.faq, ...s.faq.slice(0, 2)];
  const ld = [crumbLd(crumbs), faqLd(faqs), { '@context': 'https://schema.org', '@type': 'Service', name: `${name} in Salem, Oregon`, serviceType: name, description: c.intro, provider: { '@id': SITE + '/#business' }, areaServed: BIZ.areaServed, url: SITE + path }];
  const siblings = s.subs.filter(y => y[1] !== x[1]);
  return head({ title: `${name} in Salem, OR | Premium NW ${s.short === 'Tree service' ? 'Tree Service' : s.name}`, desc: `${c.intro.split('.')[0]}. Serving Salem, Keizer, Albany and the Willamette Valley. Licensed ${s.lic}. Free on-site estimates.`.slice(0, 158), path, accent: s.c, ld }) + header() + `
<main id="main">
<section class="svc-hero sub-hero">
  <div class="wrap">
    <ol class="crumbs" aria-label="Breadcrumb"><li><a href="/">Home</a></li><li><a href="/${k}/">${s.name}</a></li><li aria-current="page">${name}</li></ol>
    <div class="svc-hero-grid">
      <div>
        <span class="pill-tag" data-reveal><b>${s.lic}</b>${s.name}</span>
        <h1 class="split" style="margin-top:22px">${name} in <em>Salem, Oregon</em></h1>
        <p class="lead" data-reveal style="--d:3;margin:24px 0 34px">${c.intro}</p>
        <div class="hero-ctas" data-reveal style="--d:4"><a class="btn btn-accent" href="#contact">Get a free estimate <span class="arr">→</span></a><a class="btn btn-ghost" href="tel:${TEL}">${ic('phone')} ${PHONE}</a></div>
        <div class="trust-row" data-reveal style="--d:5"><span>${ic('shield')}Licensed &amp; insured</span><span>${ic('tag')}Fixed quotes</span><span>${ic('pin')}Salem-based crew</span></div>
      </div>
      <div class="media-wrap" data-reveal style="--d:2"><span class="hero-puck" aria-hidden="true">${ic(s.icon)}</span><div class="media">
        ${pic(c.img, `${name} by Premium NW in Salem, Oregon`, { sizes: '(max-width:960px) 100vw, 600px', eager: true })}
        ${c.video ? `<video src="${c.video}" muted loop playsinline autoplay preload="none" aria-hidden="true"></video>` : ''}
        <span class="badge-lic">${ic('shield').replace('<svg', '<svg style="width:16px;vertical-align:-3px;margin-right:6px"')}Licensed ${s.lic}</span>
      </div></div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap incl">
    <div class="incl-media" data-reveal>${pic(c.alt, `${s.name} work by Premium NW`, { sizes: '(max-width:960px) 100vw, 560px' })}<div class="incl-badge"><b>Fixed</b><span>quote before<br>work starts</span></div></div>
    <div>
      <span class="eyebrow">What's included</span>
      <h2 class="split" style="margin-top:16px">${name}, <em>done properly.</em></h2>
      <ul class="checks">${c.includes.map((it, i) => `<li data-reveal style="--d:${i}">${ic('check')}<span>${it}</span></li>`).join('')}</ul>
      <div class="hero-ctas" data-reveal style="margin-top:30px"><a class="btn btn-accent" href="#contact">Book an on-site visit <span class="arr">→</span></a></div>
    </div>
  </div>
</section>
${process()}
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">More ${s.short.toLowerCase()}</span><h2 class="split" style="margin-top:16px">Other ${s.short.toLowerCase()} <em>services.</em></h2></div><p data-reveal><a class="link-arrow" href="/${k}/">All ${s.name.toLowerCase()} services <span class="arr">→</span></a></p></div>
    <div class="tiles${siblings.length === 5 ? ' tiles-5' : ''}">${siblings.map((y, i) => tile({ href: subHref(k, y[1]), img: subImg(k, y), title: y[0], desc: y[2], d: i })).join('')}</div>
  </div>
</section>
${reviews(REVIEWS.slice(0, 3))}
${faq(faqs, `${name}: your questions, answered.`)}
${cta({ title: `Get your ${name.toLowerCase()} estimate`, preset: ORDER.indexOf(k), lic: s.lic })}
</main>` + footer();
};

const waterHeaters = () => {
  const k = 'water-heaters', s = S[k];
  const FAQ = [
    ['How much does a water heater replacement cost?', 'Electric tank replacements start at $2,100 installed, and natural gas starts at $2,250. That includes removing and disposing of your old unit. You get a fixed price before any work begins.'],
    ['Can you really install it the same day?', 'Yes. Book before 12pm and, in most cases, your new water heater is installed and running the same day. Common 40, 50 and 80 gallon units are kept in stock.'],
    ['Should I choose tank or tankless?', 'It depends on household size, hot water use and budget. Tanks cost less upfront and can usually be replaced the same day. Tankless costs more but gives endless hot water and uses less energy. Send us a photo of your current unit and we will recommend the best fit.'],
    ['Do you take the old water heater away?', 'Yes. Removal and disposal of your old unit are included in the price.'],
    ['How long does installation take?', 'A tank replacement typically takes two to three hours. A tankless install can take longer depending on venting and gas line needs.'],
    ['Are you licensed and insured?', 'Yes. Premium NW is a licensed plumbing contractor (PLB # 2436) and fully insured. Every installation is done to code by our own plumbers.'],
  ];
  const crumbs = [['Home', '/'], ['Plumbing', '/plumbing/'], ['Water heaters', '/water-heaters/']];
  const offer = (n, p) => ({ '@type': 'Offer', name: n, price: p, priceCurrency: 'USD' });
  const ld = [crumbLd(crumbs), faqLd(FAQ), { '@context': 'https://schema.org', '@type': 'Service', name: 'Water heater replacement and installation', serviceType: 'Water heater installation', provider: { '@id': SITE + '/#business' }, areaServed: BIZ.areaServed, url: `${SITE}/water-heaters/`,
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Water heater pricing', itemListElement: [offer('Electric 40 gal regular, installed', 2100), offer('Electric 50 gal regular, installed', 2100), offer('Electric 80 gal tall, installed', 3500), offer('Natural gas 40 gal regular, installed', 2250), offer('Natural gas 50 gal regular, installed', 2250), offer('Natural gas 80 gal tall, installed', 3650)] } }];
  const sizeIc = h => `<svg viewBox="0 0 20 44" aria-hidden="true"><rect x="3" y="${44 - h}" width="14" height="${h}" rx="4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
  return head({ title: 'Water Heater Replacement in Salem, Oregon | Water Heater Pros', desc: 'Water heater replacement in Salem, Oregon by licensed, insured local plumbers. Upfront pricing from $2,100, old-unit removal and same-day installs.', path: '/water-heaters/', accent: 'var(--whp)', ld }) + header() + `
<main id="main">
<section class="svc-hero dark whp" style="padding-top:clamp(30px,4vw,50px)">
  <div class="wrap">
    <ol class="crumbs" aria-label="Breadcrumb" style="color:rgba(255,255,255,.6)"><li><a href="/">Home</a></li><li><a href="/plumbing/">Plumbing</a></li><li aria-current="page">Water heaters</li></ol>
    <div class="wh-grid">
      <div>
        <span class="pill-tag" data-reveal style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16);color:#fff"><b>Water Heater Pros</b>Salem's same-day crew</span>
        <h1 class="split" style="margin-top:22px">Water heater replacement in <em>Salem, Oregon</em></h1>
        <p class="lead" data-reveal style="--d:3;margin:24px 0 30px">Get your hot water back today. Licensed local plumbers, clear upfront pricing, professional installation and old-unit removal, all included.</p>
        <div class="hero-ctas" data-reveal style="--d:4"><a class="btn btn-accent" href="#price">See my price <span class="arr">→</span></a><a class="btn btn-light" href="tel:${TEL}">${ic('phone')} ${PHONE}</a></div>
        <div class="kpis" data-reveal style="--d:5"><div><b>Same day</b><small>Book before 12pm</small></div><div><b>40–80</b><small>Gallons in stock</small></div><div><b>PLB 2436</b><small>Licensed plumbers</small></div></div>
      </div>
      <div class="tank-stage" data-reveal style="--d:2">
        ${tank('hero', { dark: true, gas: true })}
        <div class="temp-read"><small>Water temp</small><b data-temp>52°F</b></div>
        <div class="cutoff" data-cutoff><small>Today, Pacific time</small><b data-ct>Same-day install available</b><span data-cl>Checking slots…</span></div>
        <div class="mascot m-hero" data-reveal style="--d:6">${mascot('present', '', 'Water Heater Pros mascot, a platypus plumber')}<p class="bubble">Book before noon, <b>hot water by lunch!</b></p></div>
      </div>
    </div>
  </div>
</section>

<section id="price" class="sec">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Upfront pricing</span><h2 class="split" style="margin-top:16px">Build your price in <em>two taps.</em></h2></div><p data-reveal>Installed price, including new supply lines, code-compliant fittings, haul-away of your old unit and a test run before we leave. No call needed to find out what it costs.</p></div>
    <div class="config" data-config data-reveal>
      <div class="mascot m-peek" aria-hidden="true">${mascot('peek')}</div>
      <div>
        <p style="font-weight:600;margin-bottom:10px">1 · Fuel type</p>
        <div class="seg" role="group" aria-label="Fuel type"><span class="thumb"></span><button type="button" data-fuel="electric" aria-pressed="true">${ic('bolt').replace('<svg', '<svg style="width:16px;vertical-align:-3px;margin-right:4px"')}Electric</button><button type="button" data-fuel="gas" aria-pressed="false">${ic('flame').replace('<svg', '<svg style="width:16px;vertical-align:-3px;margin-right:4px"')}Natural gas</button></div>
        <p style="font-weight:600;margin:24px 0 0">2 · Tank size</p>
        <div class="sizes" role="group" aria-label="Tank size">
          ${[['lowboy40', '40', 'Low boy', 22], ['reg40', '40', 'Regular', 30], ['reg50', '50', 'Regular', 34], ['tall80', '80', 'Tall', 42]].map(([id, g, l, h]) => `<button type="button" data-size="${id}" aria-pressed="${id === 'reg50'}">${sizeIc(h)}<b>${g} gal</b><small>${l}</small></button>`).join('')}
        </div>
        <div class="price-out">
          <div><small>Your installed price</small><div class="amt" data-amt aria-live="polite">$2,100</div></div>
          <a class="btn btn-accent" href="#contact">Book this install <span class="arr">→</span></a>
        </div>
        <ul class="included">${['New supply lines &amp; fittings', 'Install by licensed plumbers', 'Warranty on parts and labour', 'Old unit removed &amp; hauled', 'Test run and clean-up', 'Done to Oregon code'].map(t => `<li>${ic('check')}${t}</li>`).join('')}</ul>
        <div class="parts"><span>Element swap <b>$450</b></span><span>Thermocouple <b>$295</b></span><span>Supply lines <b>$225</b></span></div>
      </div>
      <div class="cfg-visual"><span class="tag" data-tag>Electric · 50 gal · Regular</span>${tank('cfg')}<div class="mascot m-price" aria-hidden="true">${mascot('thumbs')}<p class="bubble" data-say>$2,100 installed. <b>No surprises!</b></p></div></div>
    </div>
  </div>
</section>

<section id="signs" class="sec dark whp">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Repair or replace?</span><h2 class="split" style="margin-top:16px">Six signs your water heater is on its way out.</h2></div><p data-reveal>Most tanks give a warning before they fail. Spot two or more of these and it's time for a look before it floods the garage.</p></div>
    <div class="signs">
      ${[['cal', 'It\'s 10+ years old', 'Most tank heaters last 8–12 years. Check the date on the label.'], ['rust', 'Rusty or discolored water', 'Corrosion inside the tank shows up at the tap first.'], ['noise', 'Rumbling or popping', 'Sediment build-up makes the tank work harder and wear out faster.'], ['leak', 'Moisture around the base', 'Even a slow drip can mean the tank itself is failing.'], ['therm', 'Hot water runs out fast', 'A tank that can\'t keep up may be undersized or failing.'], ['tag', 'Rising energy bills', 'An inefficient heater costs more every month it runs.']]
        .map(([i, h, p], n) => `<article class="sign" data-reveal style="--d:${n}"><span class="ic">${ic(i)}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section id="compare" class="sec">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Tank or tankless</span><h2 class="split" style="margin-top:16px">Not sure which one fits your home?</h2></div><p data-reveal>Answer one question and we'll highlight the usual best fit. We confirm it on-site before you commit.</p></div>
    <div class="quiz-wrap"><div class="mascot m-think" aria-hidden="true">${mascot('think')}<p class="bubble" data-quiz-say>Hmm… <b>what matters most to you?</b></p></div>
    <div class="quiz" data-quiz data-reveal><span>What matters most?</span>
      <button class="btn btn-ghost btn-sm" data-pick="tank" aria-pressed="false">Lowest upfront cost</button>
      <button class="btn btn-ghost btn-sm" data-pick="tank" aria-pressed="false">Hot water back today</button>
      <button class="btn btn-ghost btn-sm" data-pick="tankless" aria-pressed="false">Endless hot water</button>
      <button class="btn btn-ghost btn-sm" data-pick="tankless" aria-pressed="false">Lower energy bills</button>
    </div></div>
    <div class="compare">
      <div class="col" data-col="tank" data-reveal><span class="eyebrow">Tank</span><h3 style="font-size:2rem;margin-top:10px">From $2,100</h3><p class="muted">Installed, electric 40/50 gal</p><ul><li>Lower upfront cost</li><li>Usually replaced the same day</li><li>40, 50 and 80 gallon units in stock</li><li>Simple swap for most existing setups</li></ul></div>
      <div class="col" data-col="tankless" data-reveal style="--d:1"><span class="eyebrow">Tankless</span><h3 style="font-size:2rem;margin-top:10px">Quoted on-site</h3><p class="muted">Depends on venting and gas line</p><ul><li>Endless on-demand hot water</li><li>Lower running costs over time</li><li>Frees up floor space</li><li>Longer lifespan than a tank</li></ul></div>
    </div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="wrap">
    <div class="work-scroller" data-scroller="wh" style="padding-inline:0">
      ${['wh-tankless-install', 'wh-plumber-a', 'wh-flange', 'wh-tankless', 'wh-install', 'wh-repair'].map((src, i) => `<figure class="work-card" style="aspect-ratio:4/3">${pic(src, `Water Heater Pros plumber at work in Salem, photo ${i + 1}`, { sizes: '(max-width:700px) 80vw, 420px', extra: ' draggable="false"' })}</figure>`).join('')}
    </div>
  </div>
</section>
${reviews([
  ['Our water heater died on a Sunday night. They came out Monday morning, gave us a price up front and we had hot water by lunch.', 'Sarah', 'Same-day tank replacement · Salem', 'var(--whp)'],
  ['On time, tidy, and they took the old tank away with them. The final bill was exactly the price we were quoted.', 'John', '50-gal replacement · West Salem', 'var(--water)'],
  REVIEWS[2],
])}
${faq(FAQ)}
${cta({ title: 'Get your water heater price', text: 'Tell us what\'s going on and a local plumber will call you back with a clear, fixed quote. Same-day slots when you book before noon.', preset: -1, lic: 'PLB # 2436',
  firstStep: { q: 'What\'s happening with your water heater?', opts: [['No hot water', 'therm', 'var(--ember)'], ['It\'s leaking', 'leak', 'var(--water)'], ['Time to replace', 'cal', 'var(--ink)'], ['Go tankless', 'flame', 'var(--moss)']] } })}
</main>` + footer();
};

/* ---------- write ---------- */
// BASE (e.g. /premiumnw-redesign) prefixes root-relative links for hosting in a subfolder such as GitHub Pages.
const BASE = (globalThis.process.env.BASE || '').replace(/\/$/, '');
const rebase = html => !BASE ? html : html
  .replace(/(\s(?:href|src|poster|data-preview)=")\/(?!\/)/g, `$1${BASE}/`)
  .replace(/srcset="[^"]*"/g, m => m.replace(/(srcset="|,\s*)\/(?!\/)/g, `$1${BASE}/`))
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">');
const out = (p, html) => { html = rebase(html); const f = join('site', p, 'index.html'); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); console.log('wrote', f, (html.length / 1024).toFixed(1) + 'KB'); };
out('', home());
out('water-heaters', waterHeaters());
['plumbing', 'landscaping', 'tree-service', 'construction'].forEach(k => {
  out(k, servicePage(k));
  S[k].subs.filter(x => SUB[`${k}/${x[1]}`]).forEach(x => out(`${k}/${x[1]}`, subPage(k, x)));
});
