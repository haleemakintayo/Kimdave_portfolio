# Design System — Kim Dave Photography

## Overview

Kim Dave Photography uses an **Editorial Monograph** visual system built around a single art-directed alternating surface rhythm: deep warm obsidian/charcoal darkroom plates paired with warm museum ivory editorial spreads, accented sparingly with muted champagne and antique bronze. Photography leads every viewport while interface chrome recedes.

## Color Tokens (`Kimdave/src/styles/variables.css`)

All foreground/background pairings are verified to meet or exceed WCAG 2.1 AA contrast (`>= 4.5:1`).

### Darkroom Surface (`.surface-dark`, default)
| Token | Value | Role & Contrast |
|-------|-------|-----------------|
| `--bg` | `#0D0C0B` | Primary dark gallery canvas |
| `--bg-elevated` | `#161412` | Elevated dark panels |
| `--bg-plate` | `#1E1B18` | Photograph placeholder surface |
| `--ink` | `#F4F0E8` | Display headlines & primary text (17.19:1) |
| `--ink-secondary` | `#B5AEA2` | Supporting copy (8.88:1) |
| `--ink-muted` | `#8A8275` | Captions, dates, metadata (5.15:1) |
| `--accent` | `#C2A67D` | Muted champagne indices, focus rings, hairline highlights (8.42:1) |
| `--rule` / `--rule-strong` | `rgba(244, 240, 232, 0.12 / 0.28)` | Editorial dividers |

### Warm Museum Ivory Surface (`.surface-ivory`, `.surface-ivory-elevated`)
| Token | Value | Role & Contrast |
|-------|-------|-----------------|
| `--bg` | `#F5F1E9` | Primary ivory monograph spread |
| `--bg-elevated` | `#EBE5DA` | Experience band, FAQ band, brief preview |
| `--bg-plate` | `#E3DCD0` | Photograph placeholder surface |
| `--ink` | `#151311` | Display headlines & primary text (16.45:1) |
| `--ink-secondary` | `#524B42` | Supporting copy (7.63:1) |
| `--ink-muted` | `#6B6257` | Captions, locations, metadata (5.31:1) |
| `--accent` | `#7D623B` | Antique bronze numerals, active tabs, accents (5.06:1) |
| `--rule` / `--rule-strong` | `rgba(21, 19, 17, 0.12 / 0.28)` | Editorial dividers |

## Typography

- **Display / Editorial Serif**: `'Instrument Serif', Georgia, serif` (weight `400`, regular + italic). Used for oversized headlines, story titles, pull-quotes, and the `Kim Dave` wordmark. Line-height `0.96–1.12`, tracking `-0.025em` to `-0.02em`, `text-wrap: balance`.
- **Body / Interface Sans**: `'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif` (weights `300`, `400`, `500`, `600`). Base size `1.0625rem` (`17px`), line-height `1.65`, body measure constrained to `46ch–68ch`.
- **Tabular Numerals**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) applied to story indices (`01`–`07`), discipline counters (`01 / 06`), lightbox counters, and dates.

## Alternating Surface Cadence (Homepage)

1. **Section A — Hero (`.surface-dark`)**: Full-viewport (`100svh` desktop) / vertical portrait stage (`< 768px` mobile) with 3-plate slow editorial switcher (`aug24-02`, `hero-portrait-0173`, `group-editorial-2988`).
2. **Section B — Selected Work (`.surface-ivory`)**: Asymmetric 7-story editorial monograph (lead 7/5 spread + three staggered asymmetric pairs).
3. **Section C — Photography Disciplines (`.surface-dark`)**: Sticky 5-column photographic exhibition plate paired with a 7-column interactive hairline index (`01`–`06`) on desktop; photographic spreads on mobile/tablet.
4. **Section D — The Photographer (`.surface-ivory`)**: Asymmetric portrait + archival inset diptych with gentle desktop parallax and authentic biography.
5. **Section E — The Experience (`.surface-ivory-elevated`)**: 4-column hairline-ruled process sequence (`01`–`04`).
6. **Section F — Final Conversion (`.surface-dark`)**: Full-bleed atmospheric monochrome stage with high-contrast ivory/champagne CTAs.
7. **Section G — Footer (`.surface-dark`)**: Minimal 4-column editorial index linking all routes, categories, social profiles, and direct channels.

## Motion & Accessibility Grammar

- **Zero extra animation dependencies**: Pure CSS transitions (`cubic-bezier(0.22, 1, 0.36, 1)`) + lightweight `useInViewReveal` (`IntersectionObserver`) and `useParallax` (passive `requestAnimationFrame`, desktop-only `>= 1024px`).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables all transitions, animations, parallax offsets, and hero auto-advance.
- **Browser Surfaces**: Custom champagne `::selection`, darkroom scrollbar styling, `:focus-visible` accent rings (`2px solid var(--accent)` with `3px` offset), and a `.skip-link` landmark bypass.
