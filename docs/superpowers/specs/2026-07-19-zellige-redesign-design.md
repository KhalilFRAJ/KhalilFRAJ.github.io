# Zellige — Portfolio UI Redesign Design Spec

> **Superseded 2026-07-19 by the Nocturne re-skin** (branch `redesign/nocturne`).
> After reviewing the built Zellige design, the owner asked for "something more
> elegant" and chose the dark-luxe direction. Nocturne keeps this spec's
> structure, motion plumbing, and component inventory but replaces the surface
> language: tokens become ink `#0E1116` / ivory `#EFEBE2` / champagne `#C8A96A`
> (day-gallery light variant via `data-theme="light"`), display type becomes
> Cormorant Garamond (Bricolage removed), hard offset shadows become soft
> ambient ones, and ornament is reduced to a single faint khatim maker's mark
> plus the Arabic name. GlazeWall and MosaicIntro were removed.

**Date:** 2026-07-19
**Scope:** Visual/UX overhaul of the React + Vite portfolio. All content, data files, i18n, routing, and form logic are preserved. This spec defines the design system, per-section treatments, motion language, and the small structural cleanups the redesign requires.

## Concept

The portfolio as a sunlit Tunisian courtyard. The geometry of zellige tilework is the layout system: interlocking tile grids, an eight-pointed star (khatim) motif, hard Mediterranean light. Light mode is the default; dark mode becomes a "night courtyard" variant. The look is crafted and specific — no gradient blobs, no glassmorphism, no soft blurred card shadows.

## Design tokens

All tokens live as CSS custom properties in `src/styles.css`, switched by the existing `data-theme` attribute.

### Color — day (default)

| Token | Value | Use |
|---|---|---|
| `--plaster` | `#F2F1EA` | page background |
| `--plaster-deep` | `#E9E6DC` | alternating section background |
| `--glazed-white` | `#FCFBF7` | tile/panel surfaces |
| `--kohl` | `#1A1E24` | primary text |
| `--kohl-soft` | `#4A4F58` | secondary text |
| `--glaze` | `#1D5BA6` | primary accent, links, focus rings |
| `--glaze-deep` | `#143A66` | display headings, hard shadows (translucent) |
| `--saffron` | `#D9A441` | rare accent — at most one use per screen |

### Color — night courtyard (`data-theme="dark"`)

| Token | Value |
|---|---|
| `--plaster` | `#12161C` |
| `--plaster-deep` | `#0D1015` |
| `--glazed-white` | `#1A202A` |
| `--kohl` | `#EDEAE0` |
| `--kohl-soft` | `#A8ACB4` |
| `--glaze` | `#5B8FD4` |
| `--glaze-deep` | `#8FB4E3` |
| `--saffron` | `#D9A441` |

`<html data-theme>` default flips from `dark` to `light` in `index.html`; localStorage-persisted choice still wins.

### Typography (self-hosted via @fontsource, no external font requests)

| Role | Face | Package |
|---|---|---|
| Display (h1–h3, brand) | Bricolage Grotesque | `@fontsource-variable/bricolage-grotesque` |
| Body | Instrument Sans | `@fontsource-variable/instrument-sans` |
| Data (tags, metadata, code) | Spline Sans Mono | `@fontsource-variable/spline-sans-mono` |
| Arabic mark only | Amiri (400) | `@fontsource/amiri` (latin-ext not needed; arabic subset) |

Type scale: fluid `clamp()` scale; display headings tight leading (1.05), heavy weight (700–800), slight negative tracking. Body 16–18px, 1.65 leading. Mono only at small sizes (11–13px, uppercase, letter-spaced) for tags/labels.

Google Fonts `<link>` tags are removed from `index.html`; CSP `font-src` can drop `fonts.gstatic.com`.

### Surface language

- Corner radius: `2px` everywhere (tiles are near-square). No pills except where semantically a toggle.
- Shadows: **hard-light offset** only — `6px 6px 0 rgba(20,58,102,0.12)` (day) / `6px 6px 0 rgba(0,0,0,0.35)` (night). No blur.
- Borders: 1px solid kohl at low alpha; active/hover borders switch to glaze.

## Signature elements

1. **Khatim (eight-pointed star)** — one SVG component, reused as: section dividers (star between two rules), active-nav marker, timeline nodes, list bullets, Konami/empty-state accent.
2. **Project lattice** — projects on an interlocking CSS grid where filler cells are pure SVG zellige pattern tiles interleaved between project tiles. Pattern tiles are decorative (`aria-hidden`), collapse on mobile to a single column of project tiles only.
3. **Arabic mark** — خليل فرج in Amiri, hero and footer. Decorative-but-real: rendered as text with `lang="ar"`.

## Per-section treatment (logic unchanged unless noted)

- **Topbar:** plaster background, hairline bottom border; brand becomes bilingual mark (خليل فرج · KHALIL FRAJ). Keeps theme toggle, lang toggle, hire CTA, burger. Scroll-progress bar becomes a 2px glaze line.
- **Hero:** Arabic mark above a large Bricolage headline; khatim + "Tunis — available" status line; star divider below. The char-by-char typewriter is replaced by a **word-inlay rotator**: role words swap with a tile-flip (CSS 3D flip, ~4s interval). Buttons: primary = glaze fill w/ hard shadow; ghost = kohl border.
- **About:** portrait in a tiled SVG border frame. Canvas globe **removed**; replaced by a static khatim medallion marking Tunis. `startGlobe` and its effect deleted.
- **Skills:** canvas galaxy **removed** (`startSkillsGalaxy` deleted; `src/lib/canvas.js` deleted entirely). Skills become a glazed tile wall: each group a panel, each skill a small square tile with a diagonal shine sweep on hover.
- **Projects:** the lattice (above). Tabs become a glazed segmented control. Cursor-spotlight (`trackSpotlight`, `--mx/--my`) removed; hover = shine sweep + hard-shadow lift.
- **Formation + Experience:** one visual system — vertical courtyard timeline, khatim nodes, mono metadata (period/location).
- **Certifications:** existing flip-card interaction kept, restyled: ceramic tile front, glaze-blue back.
- **Contact:** plaster panel; inputs with kohl hairline borders, glaze focus ring; EmailJS logic untouched.
- **Footer:** kohl band with plaster text; Arabic mark; social links.
- **Command palette (⌘K):** kept; restyled as a plaster sheet. The emoji icons from `COMMANDS` are not rendered; the component shows a khatim marker instead, so `src/data/content.js` stays untouched.
- **Dot-nav:** dots become tiny squares (tiles); active = glaze fill + khatim tooltip marker.
- **ProjectDetail page:** structural cleanup — inline `style` objects replaced with classes from the token system. Layout: header band (icon → replaced by a tile monogram, title, tags), then sections; architecture block in Spline Sans Mono on glazed panel; gallery as tile grid. All data access (`tp`, jsonld) unchanged.

## Elevated execution (showpiece layer)

Approved 2026-07-19 after spec review ("another level"). These raise the Zellige concept to award-site execution while keeping the zero-runtime-dependency and performance constraints.

1. **Hero mosaic build-in** — on first visit per session, the hero assembles from a coarse grid of tile facets (staggered opacity/transform, then the overlay unmounts); headline and Arabic mark rise after. Guarded by `sessionStorage` and `prefers-reduced-motion` (skip → instant hero).
2. **Interactive glaze wall** — the hero background is a faint SVG zellige lattice (~coarse grid of tile cells). Pointer proximity "glazes" nearby cells (fill/transform written directly to DOM in a rAF loop — no React re-renders, same pattern as the removed spotlight). On touch devices the wall shimmers ambiently instead. Paused when offscreen.
3. **Scroll-driven choreography** — CSS scroll-driven animations (`animation-timeline: view()`) for section-header clip reveals and slow khatim divider rotation, with the existing IntersectionObserver `.rv` classes as the fallback for unsupporting browsers.
4. **Tile-wipe route transitions** — View Transitions API (`document.startViewTransition`) with a diagonal tile-stagger wipe between home and project pages; fallback is the plain 200ms fade-rise.
5. **Oversized two-tone section headers** — display type up to ~8–9vw, kohl fill with a glaze outlined echo; eyebrow set vertically beside the header on desktop.
6. **Reactive lattice** — hovering a project tile makes neighboring pattern tiles respond (slight tilt + glaze), via one delegated pointer handler on the lattice.
7. **Monumental footer** — full-bleed kohl band with a giant, low-contrast خليل فرج watermark behind the contact/footer content.

Performance guardrails: transform/opacity only; pointer work rAF-throttled; ambient loops pause offscreen; everything honors reduced motion; still zero new runtime dependencies.

## Motion language

- **Tile-lay reveal:** sections/tiles fade-rise 12px with a slight scale (0.985→1) and staggered delays, triggered by the existing IntersectionObserver (`.rv`/`.v` pattern retained, restyled).
- **Shine sweep:** a diagonal specular gradient sweeps across tiles on hover (pseudo-element, `transform` only).
- **Tile-flip:** hero word rotator and certification cards.
- **Route transition:** brief (200ms) fade-rise of main content on route change; no library.
- All motion inside `@media (prefers-reduced-motion: no-preference)`; reduced-motion users get instant states (existing typewriter guard pattern extended).

## Files touched

| File | Change |
|---|---|
| `src/styles.css` | rewritten around the token system |
| `index.html` | theme default → light, Google Fonts links removed, CSP font-src tightened, `theme-color` updated |
| `src/App.jsx` | JSX class/markup updates; globe/galaxy/spotlight/typewriter effects removed; word-inlay rotator added |
| `src/pages/ProjectDetail.jsx` | inline styles → token classes |
| `src/lib/canvas.js` | deleted |
| `src/components/Zellige.jsx` | new — KhatimStar, StarDivider, pattern-tile SVGs |
| `src/components/SectionHeader.jsx`, `SocialLinks.jsx`, `CountUp.jsx` | restyle only |
| `src/i18n/translations.js` | only if a new label needs a key (e.g., availability line) |
| `package.json` | + 4 @fontsource packages (dev-time, bundled/subset by Vite) |

Not touched: `src/data/*`, `src/projects/*`, `src/contexts/*`, `src/hooks/*`, EmailJS flow, routing, JSON-LD, usePageMeta.

## Quality floor

- Mobile-first responsive; lattice collapses gracefully; no horizontal scroll.
- Visible keyboard focus (glaze ring) on all interactive elements.
- `prefers-reduced-motion` respected everywhere.
- Contrast: kohl on plaster ≈ 14:1; glaze on plaster ≈ 6.5:1; verify saffron never carries text under 18px.
- RTL-safe: Arabic mark is isolated (`dir`/`lang` attributes); layout stays LTR.
- Build stays green: `pnpm build` passes; bundle JS shrinks (canvas.js removed, no new runtime deps).

## Success criteria

The site is recognizably "zellige" within one viewport, reads as designed-on-purpose rather than templated, keeps every existing feature except the two canvases and the cursor spotlight (replaced deliberately), and Lighthouse performance does not regress.
