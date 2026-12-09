// Sub-service pages: one entry per `${service}/${slug}`.
// img: photo from site/assets/img/opt (manifest name). alt: second photo for the "what's included" panel.
// video (optional): '/assets/video/<file>.mp4' plays muted behind the card and page hero once the client supplies footage.
export const SUB = {
  /* ---------- Landscaping ---------- */
  'landscaping/hardscapes': {
    img: 'land-backyard', alt: 'land-curb',
    intro: 'Patios, paver paths, retaining walls and edging, built on a compacted base with drainage planned in, so they stay level through wet Oregon winters.',
    includes: ['Site layout, excavation and compacted gravel base', 'Paver and stone patios, walkways and steps', 'Retaining walls and raised planter walls', 'Concrete and stone edging for beds and lawns', 'Drainage planned in so water moves away from the house'],
    faq: [['How long does a patio take to build?', 'Most residential patios and paths take two to five days once materials arrive, depending on size, access and how much excavation is needed.'], ['Do you build retaining walls?', 'Yes. We build block and stone retaining walls for terraces, raised beds and slopes, with drainage behind the wall so it holds up over time.']],
  },
  'landscaping/maintenance': {
    img: 'land-gardener', alt: 'land-mow',
    intro: 'Seasonal mowing, pruning, bed care and cleanups on a schedule that suits your property, so the yard looks cared for all year without you lifting a finger.',
    includes: ['Mowing, edging and blowing', 'Shrub pruning and hedge shaping', 'Weeding, mulching and bed refresh', 'Spring and fall cleanups, leaf removal', 'Irrigation checks at start-up and shut-down'],
    faq: [['Can I book maintenance as a one-off?', 'Yes. Many customers start with a single cleanup and then move to a regular schedule once they see the results.'], ['Do you maintain commercial properties?', 'Yes. We maintain homes, rentals and commercial properties across Salem, Keizer and Albany.']],
  },
  'landscaping/irrigation': {
    img: 'land-irrigation', alt: 'land-lawn-house',
    intro: 'New sprinkler and drip systems, repairs and smart controllers that water what needs it and nothing more, cutting waste through the dry Willamette Valley summer.',
    includes: ['New sprinkler and drip system design and install', 'Leak, head and valve repairs', 'Smart controller upgrades', 'Spring start-up and fall winterization', 'Coverage checks so no corner is missed'],
    faq: [['Can you fix my existing system?', 'Yes. We diagnose broken heads, leaking valves, wiring faults and pressure problems on most residential systems.'], ['Do you winterize sprinklers?', 'Yes. We blow out lines before the first hard freeze and start the system back up in spring.']],
  },
  'landscaping/fencing': {
    img: 'land-fence', alt: 'land-backyard',
    intro: 'Wood, vinyl and metal fencing for privacy, pets and property lines, with posts set solid and square so gates still close years from now.',
    includes: ['Privacy, picket and decorative fencing', 'Gates sized and hung to swing true', 'Posts set in concrete below the frost line', 'Removal and haul-away of old fencing', 'Repairs to leaning sections and broken boards'],
    faq: [['Do you remove the old fence?', 'Yes. Tear-out and haul-away of the old fence is included in your quote when it is part of the job.'], ['Can you repair just part of a fence?', 'Yes. We replace broken boards, reset leaning posts and rehang sagging gates.']],
  },
  'landscaping/planting': {
    img: 'land-planting', alt: 'land-bed-tall',
    intro: 'Trees, shrubs, perennials and new beds chosen for Willamette Valley soil, sun and rain, planted properly so they establish fast and stay healthy.',
    includes: ['Plant selection for your light, soil and style', 'Bed preparation and soil amendment', 'Tree and shrub planting', 'Mulch and finishing', 'Watering guidance for the first season'],
    faq: [['When is the best time to plant?', 'Fall and early spring are ideal in the Willamette Valley, but container plants can go in most of the year with the right watering.'], ['Can you help choose plants?', 'Yes. We recommend plants that suit your light, soil and how much care you want to give them.']],
  },
  'landscaping/installations': {
    img: 'land-lawn-house', alt: 'land-curb',
    intro: 'Full yard builds from grading and sod to beds, paths and lighting, delivered by one crew from the first plan to the final walkthrough.',
    includes: ['Site grading and drainage', 'Sod or seeded lawns', 'Beds, planting and mulch', 'Paths, patios and edging', 'Irrigation and landscape lighting'],
    faq: [['How fast can you transform a yard?', 'Many backyard regrade-and-sod projects take two to three days once the plan is agreed and materials are on site.'], ['Do you work with new-build homes?', 'Yes. We install landscapes for homeowners and builders, including bare-dirt lots on new construction.']],
  },

  /* ---------- Tree service ---------- */
  'tree-service/tree-removal': {
    img: 'tree-fallen', alt: 'tree-logs',
    intro: 'Controlled takedowns near homes, fences and lines. We plan the drop zone and rigging before the first cut, then haul away every branch.',
    includes: ['On-site risk assessment and drop-zone plan', 'Sectional removal with rigging in tight spaces', 'Limb chipping and debris haul-away', 'Firewood rounds left on request', 'Optional stump grinding'],
    faq: [['Can you remove a tree close to my house?', 'Yes. Trees near structures are taken down in sections and lowered with ropes so nothing drops onto the roof or fence.'], ['Do I need a permit to remove a tree in Salem?', 'Some trees within the City of Salem need a permit. We will tell you during the estimate and help you through it if one is required.']],
  },
  'tree-service/tree-pruning': {
    img: 'tree-pruning', alt: 'tree-arborist',
    intro: 'Structural pruning that strengthens a tree, lifts its canopy and removes dead or crossing wood, keeping it healthy and safe for decades.',
    includes: ['Crown cleaning: dead, diseased and crossing limbs', 'Crown raising for clearance over roofs and drives', 'Structural pruning on young trees', 'Fruit tree and ornamental pruning', 'All cuttings chipped and hauled away'],
    faq: [['When should trees be pruned?', 'Most trees are best pruned in late winter while dormant, but dead or hazardous limbs can be removed any time of year.'], ['Will pruning hurt my tree?', 'Not when it is done right. We make clean cuts at the branch collar and never top trees.']],
  },
  'tree-service/tree-trimming': {
    img: 'tree-arborist', alt: 'tree-pruning',
    intro: 'Clearance trimming away from roofs, gutters, siding and driveways, with every branch cleaned up so the yard looks better than before.',
    includes: ['Roof and gutter clearance', 'Driveway and sidewalk clearance', 'Hedge and shrub trimming', 'View and light trimming', 'Full cleanup and haul-away'],
    faq: [['What is the difference between trimming and pruning?', 'Trimming is mostly about clearance and shape. Pruning focuses on the long-term structure and health of the tree. We do both.'], ['Can you trim near power lines?', 'Lines serving your home can often be cleared safely. Utility lines are handled by the power company, and we will tell you which is which.']],
  },
  'tree-service/stump-grinding': {
    img: 'tree-stump', alt: 'tree-logs',
    intro: 'Stumps ground below grade and the area left level and replant-ready, so you get your lawn or bed back without a tripping hazard.',
    includes: ['Grinding below grade', 'Surface root grinding on request', 'Chips raked out or hauled away', 'Backfill with soil ready for seed or sod', 'Multi-stump discounts'],
    faq: [['How deep do you grind stumps?', 'Typically several inches below grade, deeper where you plan to plant or lay sod.'], ['Can you grind a stump left by another company?', 'Yes. We grind old and new stumps whether or not we removed the tree.']],
  },
  'tree-service/land-clearing': {
    img: 'tree-clearing', alt: 'tree-fallen',
    intro: 'Overgrown lots and acreage cleared for building, pasture or a fresh landscape, from brush and blackberry to full tree removal.',
    includes: ['Brush, blackberry and undergrowth removal', 'Selective or full tree removal', 'Stump grinding and root removal', 'Rough grading for the next phase', 'Debris chipped or hauled off site'],
    faq: [['Do you clear lots for builders?', 'Yes. We clear residential and commercial lots and can hand over directly to our construction crew.'], ['Can you keep some trees?', 'Yes. We walk the site with you first and mark the trees you want to keep.']],
  },
  'tree-service/storm-response': {
    img: 'tree-logs', alt: 'tree-fallen',
    intro: 'A tree on the house, a limb through the fence, or a driveway blocked after a storm? Our crew responds 24/7 to make it safe and clear it away.',
    includes: ['24/7 emergency call-out', 'Hazard made safe first', 'Fallen tree and limb removal', 'Debris haul-away', 'Photos and notes for your insurance claim'],
    faq: [['Do you really answer at night?', 'Yes. Call (503) 990-8783 any time and we will tell you how fast we can be there.'], ['Will insurance cover storm tree removal?', 'Often, when a tree damages a structure. We document the damage to help with your claim.']],
  },

  /* ---------- Plumbing ---------- */
  'plumbing/residential': {
    img: 'plumb-trap', alt: 'plumb-white',
    intro: 'Leaks, clogs, running toilets and failing fixtures, traced to the source and repaired right the first time by our own licensed plumbers.',
    includes: ['Leak detection and repair', 'Drain cleaning and clogs', 'Toilets, faucets and fixtures', 'Garbage disposals and dishwashers', 'Shut-off valves and supply lines'],
    faq: [['Do you charge by the hour?', 'For most jobs we quote a fixed price before work starts, so you know the cost up front.'], ['Do you handle emergencies?', 'Yes. Burst pipes and major leaks are prioritized. Call and we will tell you how fast we can be there.']],
  },
  'plumbing/commercial': {
    img: 'plumb-basement', alt: 'plumb-engineer',
    intro: 'Dependable plumbing for shops, offices, restaurants and rentals, scheduled around your business hours so you stay open.',
    includes: ['Restroom and fixture repairs', 'Water heater service and replacement', 'Drain and sewer line service', 'Tenant improvement plumbing', 'Preventive maintenance visits'],
    faq: [['Can you work after hours?', 'Yes. We schedule around your business to keep disruption to a minimum.'], ['Do you work on rental properties?', 'Yes. We work with landlords and property managers across Salem.']],
  },
  'plumbing/new-construction': {
    img: 'plumb-engineer', alt: 'build-framing',
    intro: 'Rough-in to final for new homes, additions and ADUs, coordinated with our own construction crew so inspections stay on schedule.',
    includes: ['Underground and rough-in', 'Water supply and drain-waste-vent', 'Water heater installation', 'Fixture set and final', 'Inspection coordination'],
    faq: [['Do you work with outside builders?', 'Yes. We plumb for homeowners, builders and general contractors.'], ['Can you plumb an ADU?', 'Yes. We plumb accessory dwelling units, including the new service lines they need.']],
  },
  'plumbing/remodeling': {
    img: 'plumb-white', alt: 'build-bath',
    intro: 'Moving a sink, rebuilding a bathroom or opening up a kitchen: re-routing, venting and fixtures done to code, alongside our construction crew.',
    includes: ['Kitchen and bath re-routing', 'Shower, tub and vanity plumbing', 'Venting and drain changes', 'New fixture installation', 'Permits and inspections'],
    faq: [['Can you do the plumbing for my contractor?', 'Yes, or our construction crew can handle the whole remodel so you have one point of contact.'], ['Do you pull permits?', 'Yes. We pull plumbing permits and schedule inspections.']],
  },
  'plumbing/repiping': {
    img: 'plumb-pipes', alt: 'plumb-basement',
    intro: 'Whole-home repipes that replace ageing galvanized or polybutylene lines with modern PEX or copper, with careful access and minimal wall damage.',
    includes: ['Assessment of existing pipe', 'PEX or copper supply lines', 'New shut-off valves throughout', 'Wall access patched afterwards', 'Pressure test before close-up'],
    faq: [['How do I know if I need a repipe?', 'Low pressure, rusty water, frequent leaks or galvanized and polybutylene pipe are common signs. We will check and tell you honestly.'], ['How long does a repipe take?', 'Most homes take a few days, and water is usually restored each evening.']],
  },

  /* ---------- Construction ---------- */
  'construction/remodeling': {
    img: 'build-bath', alt: 'build-bath-2',
    intro: 'Kitchens and bathrooms rebuilt with tile, cabinets, plumbing and finishes handled by one team, from demolition to the final wipe-down.',
    includes: ['Kitchen and bath design help', 'Demolition and prep', 'Tile, cabinets and countertops', 'Plumbing and fixtures in-house', 'Paint and finish carpentry'],
    faq: [['How long does a bathroom remodel take?', 'A typical full bathroom takes two to four weeks depending on scope and material lead times.'], ['Do you handle the plumbing too?', 'Yes. Our licensed plumbers work alongside the construction crew.']],
  },
  'construction/additions': {
    img: 'build-framing', alt: 'build-room',
    intro: 'More room without moving: bedrooms, family rooms and ADUs framed, roofed and finished to match the rest of your home.',
    includes: ['Design and permit coordination', 'Foundation and framing', 'Roofing, siding and windows', 'Plumbing in-house', 'Interior finishes to match'],
    faq: [['Do you handle permits?', 'Yes. We coordinate permits and inspections with the City of Salem and surrounding jurisdictions.'], ['Can you build an ADU?', 'Yes. We build detached and attached ADUs.']],
  },
  'construction/demolition': {
    img: 'plumb-wall', alt: 'build-framing',
    intro: 'Interior and exterior tear-outs done cleanly and safely, with the site protected and debris hauled away the same day.',
    includes: ['Interior strip-outs for remodels', 'Wall, floor and ceiling removal', 'Deck, shed and outbuilding removal', 'Dust and floor protection', 'Same-day debris haul-away'],
    faq: [['Can you demo just one room?', 'Yes. We handle single-room strip-outs as well as larger tear-outs.'], ['Do you check for load-bearing walls?', 'Yes. Structure is assessed before any wall comes out.']],
  },
  'construction/painting': {
    img: 'build-paint', alt: 'build-room',
    intro: 'Interior and exterior painting with proper prep, primer and quality paint, so the finish lasts through the wet season.',
    includes: ['Pressure washing and scraping', 'Caulking, patching and priming', 'Interior walls, ceilings and trim', 'Exterior siding and trim', 'Furniture and floor protection'],
    faq: [['When can exterior painting be done in Oregon?', 'Usually late spring through early fall, when it is dry and warm enough for paint to cure.'], ['Do you help choose colours?', 'Yes. We can bring samples and help you test colours on site.']],
  },
  'construction/tenant-improvements': {
    img: 'build-room', alt: 'build-framing',
    intro: 'Commercial build-outs for offices, retail and restaurants, delivered on schedule so your space opens on time.',
    includes: ['Space planning support', 'Framing, drywall and ceilings', 'Plumbing in-house', 'Flooring, paint and finishes', 'Permits and inspections'],
    faq: [['Do you work with landlords and tenants?', 'Yes. We work with both and keep everyone updated on schedule and cost.'], ['Can you work while the business is open?', 'Often, yes. We phase work and schedule noisy tasks outside business hours.']],
  },
  'construction/repairs': {
    img: 'build-deck', alt: 'build-door',
    intro: 'Rot, siding, decks, doors and drywall: the repairs that protect the rest of your investment, done properly instead of patched over.',
    includes: ['Dry rot and water damage repair', 'Siding and trim replacement', 'Deck boards, rails and stairs', 'Door and window trim', 'Drywall patching and texture'],
    faq: [['Do you take on small repairs?', 'Yes. Small repairs often stop bigger problems, and we are happy to take them on.'], ['Can you fix rot under paint?', 'Yes. We cut out rotten wood back to sound material and replace it before painting.']],
  },
};
