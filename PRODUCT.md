# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Prospective photography clients—couples planning traditional and white weddings, families celebrating naming ceremonies and milestones, graduating students and universities, corporate and brand teams, and concert or event organizers—primarily in Lagos and Ogun State, Nigeria, as well as international destination clients. They arrive to evaluate Kim Dave's photographic eye, emotional storytelling, and consistency, then check date availability quickly.

## Product Purpose

Kim Dave Photography's official portfolio and booking hub by Ayinde David Oluwatimileyin. Its purpose is to present curated photographic stories with museum-calibre restraint and convert impressed visitors into direct enquiries via the 30-second Shoot Brief Builder, WhatsApp, Instagram DM, or email.

## Positioning

Authentic editorial and documentary photography rooted in Lagos and Ogun State that balances quiet emotional observation, sculptural lighting, and rich cultural storytelling across weddings, convocations, portraits, corporate commissions, naming ceremonies, and live worship concerts.

## Operating Context

- Clients browse heavily on both mobile phones (often via Instagram/WhatsApp links) and desktop screens.
- Booking happens conversationally via WhatsApp, Instagram DM (`@kim.dave_photography`), or email (`hello@kimdave.photography`), with no backend database or online checkout.
- Dates are confirmed manually after scope alignment and a 50% retainer.

## Capabilities and Constraints

- Existing React 19 + TypeScript + Vite 8 + React Router 7 SPA deployed on Vercel (`https://kimdave.vercel.app/`), with static SEO/GEO generation (`scripts/generate_seo_dist.mjs`) producing per-route HTML, `sitemap.xml`, `robots.txt`, and `llms.txt`.
- Preserve all existing URLs: `/`, `/work`, `/work/:slug`, `/about`, `/enquire`, `/privacy`.
- Zero new npm dependencies; use pure CSS and lightweight custom React hooks for motion.
- Contact placeholders (`whatsappNumber: '2348000000000'`, `email: 'hello@kimdave.photography'`) remain in `src/data/siteSettings.ts` so they can be swapped cleanly later.

## Brand Commitments

- **Brand Name**: Kim Dave Photography (`Kim Dave`)
- **Founder / Photographer**: Ayinde David Oluwatimileyin
- **Tagline**: `Portraits with presence. Stories worth keeping.`
- **Personal Quote**: `Taking a picture is like breathing to me.`
- **Location**: Lagos, Nigeria — covering Lagos, Ogun State, Nigeria & international assignments.
- **Visual Rhythm**: Single art-directed alternating editorial rhythm (deep warm charcoal/near-black gallery surfaces paired with warm museum ivory spreads and restrained champagne/bronze accents; no dark/light theme toggle, no splash screen, no floating WhatsApp pill).

## Evidence on Hand

- 7 authentic published photography series in `Kimdave/src/assets/projects/` (`sacred-union-august-wedding`, `oou-35th-convocation`, `timeless-celebrations-wedding-stories`, `first-light-naming-ceremony`, `sacred-sound-live-worship-concert`, `grace-and-remembrance-celebration-of-life`, `art-of-the-details-bridal-styling`).
- Authentic hero studio portrait (`Kimdave/src/assets/hero/hero-portrait-0173-*`) and editorial group portrait (`Kimdave/src/assets/gallery/group-editorial-2988-1200.*`).
- 3 authentic portraits of Ayinde David Oluwatimileyin (`about-main`, `about-studio-bts`, `about-gallery-bw`).
- 6 verified booking FAQs in `Kimdave/src/data/faqs.ts` and verified social links in `Kimdave/src/data/siteSettings.ts`.
- **Absences not to fabricate**: No client testimonials are currently approved (`testimonials.ts` is empty); no awards, years-in-business counts, client logos, or statistics may be invented.

## Product Principles

1. **Photography leads every viewport** — interface chrome recedes so images command attention.
2. **Editorial restraint over template decoration** — asymmetric monograph composition, fine hairline rules, and purposeful whitespace instead of repetitive cards or icons.
3. **Zero-friction enquiry** — every story and discipline connects cleanly to a pre-filled 30-second brief or direct WhatsApp enquiry.
4. **Uncompromising mobile craft** — deliberate portrait framing, generous touch targets, and zero horizontal overflow at every breakpoint.

## Accessibility & Inclusion

- WCAG AA contrast (>= 4.5:1 for body and secondary text; >= 3:1 for large display text and UI controls) across both dark and warm ivory surfaces.
- Full keyboard navigation, visible focus rings, skip-to-content link, semantic landmarks, meaningful alt text, and `prefers-reduced-motion: reduce` compliance.
