# Zellige Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reskin the React + Vite portfolio into the approved Zellige design (Tunisian tile craft, light-first, showpiece motion layer) without touching content/data/i18n/form logic.

**Architecture:** One token-driven `styles.css` rewrite staged section-by-section so every commit builds and renders coherently; new presentational components (`Zellige.jsx`, `GlazeWall.jsx`, `MosaicIntro.jsx`) carry the signature SVG/motion work; `canvas.js` and the cursor-spotlight are deleted. All motion is CSS-first (scroll-driven animations + View Transitions API) with IntersectionObserver fallbacks.

**Tech Stack:** React 18, Vite 5, plain CSS custom properties, @fontsource self-hosted fonts. No new runtime dependencies.

## Global Constraints

- Zero new runtime deps; only `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/instrument-sans`, `@fontsource-variable/spline-sans-mono`, `@fontsource/amiri` added to `dependencies` (they're build-time bundled CSS/woff2).
- Do not modify: `src/data/*`, `src/projects/*`, `src/contexts/*`, `src/hooks/*`, `src/i18n/translations.js` (except adding new keys if a new label appears in both `en`/`fr`), EmailJS logic, routing, JSON-LD blocks.
- Every task ends with `pnpm build` passing and a commit.
- All animation lives inside `@media (prefers-reduced-motion: no-preference)` or is guarded by the existing `matchMedia` pattern in JS.
- Radius 2px; shadows are hard offsets (no blur); saffron `#D9A441` at most once per screen.
- Token names and hex values come verbatim from the spec (`docs/superpowers/specs/2026-07-19-zellige-redesign-design.md`).
- Visual verification: dev server + Playwright screenshot at 390px and 1440px widths per task (webapp-testing skill), eyeballed against the spec.

---

### Task 1: Fonts + design tokens + base layer

**Files:**
- Modify: `package.json` (add 4 @fontsource packages)
- Modify: `index.html` (theme default, font links, CSP, theme-color)
- Modify: `src/main.jsx` (font imports)
- Modify: `src/styles.css:1-130` (tokens + base; legacy var names aliased)

**Interfaces:**
- Produces: CSS custom properties `--plaster --plaster-deep --glazed-white --kohl --kohl-soft --glaze --glaze-deep --saffron --shadow-tile --shadow-tile-lg --r --font-display --font-body --font-mono --font-ar --ease --t-fast --t-med --t-slow --nav-h` consumed by every later task. Legacy vars (`--bg --bg2 --bg3 --card --border --border-strong --text --text2 --text3 --accent --gold --blue --green --on-accent`) are re-pointed at the new palette so untouched legacy rules render coherently until replaced.

- [ ] **Step 1: Install fonts**

Run: `pnpm add @fontsource-variable/bricolage-grotesque @fontsource-variable/instrument-sans @fontsource-variable/spline-sans-mono @fontsource/amiri`
Expected: lockfile updated, packages in `dependencies`.

- [ ] **Step 2: Update `index.html`**

- `<html lang="en" data-theme="dark">` → `data-theme="light"`
- `<meta name="theme-color" content="#090912">` → `content="#F2F1EA"`
- Delete the two font `preconnect` links, the font `preload` link, and the Google Fonts stylesheet link (lines 36–42).
- In the CSP meta, change `font-src 'self' https://fonts.gstatic.com` → `font-src 'self'`.

- [ ] **Step 3: Import fonts in `src/main.jsx`** (before `./styles.css`)

```js
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/spline-sans-mono';
import '@fontsource/amiri/arabic-400.css';
import './styles.css';
```

(If `arabic-400.css` doesn't exist in the package, fall back to `@fontsource/amiri/400.css`.)

- [ ] **Step 4: Replace `styles.css` token + base sections (approx lines 1–130)**

```css
/* ============================================================
   Zellige design system — sunlit Tunisian courtyard.
   Day is default; data-theme="dark" is the night courtyard.
   ============================================================ */

:root {
  --plaster: #F2F1EA;
  --plaster-deep: #E9E6DC;
  --glazed-white: #FCFBF7;
  --kohl: #1A1E24;
  --kohl-soft: #4A4F58;
  --glaze: #1D5BA6;
  --glaze-deep: #143A66;
  --saffron: #D9A441;
  --hairline: rgba(26, 30, 36, 0.16);
  --hairline-strong: rgba(26, 30, 36, 0.32);
  --shadow-ink: rgba(20, 58, 102, 0.14);
  --shadow-tile: 6px 6px 0 var(--shadow-ink);
  --shadow-tile-lg: 10px 10px 0 var(--shadow-ink);

  --r: 2px;

  --s-1: 4px; --s-2: 8px; --s-3: 16px; --s-4: 24px; --s-5: 32px;
  --s-6: 40px; --s-7: 48px; --s-8: 64px; --s-9: 96px; --s-10: 128px;

  --font-display: 'Bricolage Grotesque Variable', 'Bricolage Grotesque', sans-serif;
  --font-body: 'Instrument Sans Variable', 'Instrument Sans', sans-serif;
  --font-mono: 'Spline Sans Mono Variable', 'Spline Sans Mono', monospace;
  --font-ar: 'Amiri', serif;

  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-tile: cubic-bezier(0.32, 0, 0.15, 1);
  --t-fast: 0.16s; --t-med: 0.34s; --t-slow: 0.7s;
  --nav-h: 68px;

  /* Legacy aliases — keep untouched rules coherent until each
     section task replaces them. Remove in Task 11. */
  --bg: var(--plaster); --bg2: var(--plaster-deep); --bg3: var(--glazed-white);
  --card: var(--glazed-white);
  --border: var(--hairline); --border-strong: var(--hairline-strong);
  --text: var(--kohl); --text2: var(--kohl-soft); --text3: var(--kohl-soft);
  --gold: var(--saffron); --gold-light: var(--saffron);
  --gold-glow: transparent;
  --blue: var(--glaze); --blue-light: var(--glaze);
  --green: var(--glaze); --accent: var(--glaze); --on-accent: #FCFBF7;
  --serif: var(--font-display); --sans: var(--font-body); --mono: var(--font-mono);
  --shadow-sm: 3px 3px 0 var(--shadow-ink);
  --shadow-md: var(--shadow-tile);
  --shadow-lg: var(--shadow-tile-lg);
  --shadow-gold: none;
}

[data-theme='dark'] {
  --plaster: #12161C;
  --plaster-deep: #0D1015;
  --glazed-white: #1A202A;
  --kohl: #EDEAE0;
  --kohl-soft: #A8ACB4;
  --glaze: #5B8FD4;
  --glaze-deep: #8FB4E3;
  --hairline: rgba(237, 234, 224, 0.14);
  --hairline-strong: rgba(237, 234, 224, 0.3);
  --shadow-ink: rgba(0, 0, 0, 0.35);
  --on-accent: #12161C;
}

*, *::before, *::after { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--nav-h) + var(--s-2));
  overflow-x: hidden;
}

body {
  margin: 0;
  overflow-x: hidden;
  background: var(--plaster);
  color: var(--kohl);
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3 {
  font-family: var(--font-display);
  line-height: 1.05;
  letter-spacing: -0.02em;
  font-weight: 750;
}

::selection { background: var(--glaze); color: var(--glazed-white); }

:focus-visible { outline: 2px solid var(--glaze); outline-offset: 2px; }
```

Also delete the old `body` gradient background rule and the `body::before` blueprint grid rule; delete the `.app-bg` aurora rules if present in the base section (the `.app-bg` div stays in JSX until Task 3 removes it).

- [ ] **Step 5: Verify + commit**

Run: `pnpm build` → passes. Run dev server, screenshot: page renders in plaster palette with new fonts (sections still legacy-shaped — expected).

```bash
git add -A && git commit -m "feat: zellige tokens, self-hosted fonts, light-first base"
```

---

### Task 2: Zellige primitives (SVG components + shared surface/type CSS)

**Files:**
- Create: `src/components/Zellige.jsx`
- Modify: `src/components/SectionHeader.jsx`
- Modify: `src/styles.css` (shared primitives section)

**Interfaces:**
- Produces: `KhatimStar({ size = 16, className })`, `StarDivider({ className })`, `PatternTile({ variant = 0, className })` React components; CSS classes `.tile` (glazed-white surface, hairline border, hard shadow), `.shine` (hover sweep host), `.section-tag`, `.section-title` (oversized two-tone), `.button.primary/.ghost`, `.mono-label`.

- [ ] **Step 1: Create `src/components/Zellige.jsx`**

```jsx
// Signature zellige geometry. One 8-pointed khatim star path reused
// everywhere; pattern tiles are aria-hidden decoration.
const KHATIM_PATH = 'M12 0l2.83 6.17L21 4l-2.17 6.17L24 12l-6.17 2.83L20 21l-6.17-2.17L12 24l-2.83-6.17L3 20l2.17-6.17L0 12l6.17-2.83L4 3l6.17 2.17z';

export function KhatimStar({ size = 16, className = '' }) {
  return (
    <svg className={`khatim ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={KHATIM_PATH} fill="currentColor" />
    </svg>
  );
}

export function StarDivider({ className = '' }) {
  return (
    <div className={`star-divider ${className}`} aria-hidden="true">
      <span className="star-divider-rule" />
      <KhatimStar size={14} />
      <span className="star-divider-rule" />
    </div>
  );
}

// Interlocking star-and-cross motif used as filler cells in the
// project lattice and the hero glaze wall.
export function PatternTile({ variant = 0, className = '' }) {
  return (
    <svg className={`pattern-tile ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" fill="none" />
      <path d={KHATIM_PATH} transform={`translate(12 12) rotate(${variant * 22.5} 12 12)`} fill="currentColor" opacity="0.55" />
      <path d="M0 24h9M39 24h9M24 0v9M24 39v9" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
    </svg>
  );
}
```

- [ ] **Step 2: Rework `SectionHeader.jsx`** — same props, new structure:

```jsx
import { KhatimStar } from './Zellige';

export default function SectionHeader({ tag, title, titleHtml, subtitle }) {
  return (
    <div className="section-head rv">
      <div className="section-tag"><KhatimStar size={10} /> {tag}</div>
      {titleHtml ? (
        <h2 className="section-title" dangerouslySetInnerHTML={{ __html: titleHtml }} />
      ) : (
        <h2 className="section-title">{title}</h2>
      )}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
```

- [ ] **Step 3: Shared CSS primitives** (replacing legacy `.section-title`, `.button`, card bases):

```css
.tile {
  background: var(--glazed-white);
  border: 1px solid var(--hairline);
  border-radius: var(--r);
  box-shadow: var(--shadow-tile);
}

/* Diagonal specular sweep on hover — transform-only. */
.shine { position: relative; overflow: hidden; }
.shine::after {
  content: '';
  position: absolute;
  inset: -60% auto auto -60%;
  width: 60%;
  height: 220%;
  transform: rotate(25deg) translateX(-220%);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .shine:hover::after { transition: transform 0.7s var(--ease); transform: rotate(25deg) translateX(420%); }
}

.section-head { position: relative; margin-bottom: var(--s-7); }
.section-tag {
  display: inline-flex; align-items: center; gap: var(--s-2);
  font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--glaze);
}
.section-title {
  margin: var(--s-2) 0 0;
  font-size: clamp(38px, 7.5vw, 84px);
  color: var(--kohl);
}
.section-title em, .section-title span { color: var(--glaze); font-style: normal; }
.section-subtitle { max-width: 56ch; color: var(--kohl-soft); margin-top: var(--s-3); }

/* Desktop: eyebrow rotates to sit vertically beside the oversized title. */
@media (min-width: 1024px) {
  .section-head { padding-left: var(--s-6); }
  .section-tag {
    position: absolute; left: 0; top: 8px;
    transform-origin: 0 0; transform: rotate(90deg) translateY(-100%);
  }
}

.star-divider { display: flex; align-items: center; gap: var(--s-3); color: var(--glaze); margin: var(--s-5) 0; }
.star-divider-rule { flex: 1; height: 1px; background: var(--hairline-strong); }

.button {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 14px 26px; border-radius: var(--r);
  font-family: var(--font-mono); font-size: 13px; letter-spacing: 0.08em;
  text-transform: uppercase; text-decoration: none; cursor: pointer;
  border: 1px solid var(--kohl);
  transition: transform var(--t-fast) var(--ease), box-shadow var(--t-fast) var(--ease);
}
.button.primary { background: var(--glaze); border-color: var(--glaze-deep); color: var(--on-accent); box-shadow: var(--shadow-tile); }
.button.ghost { background: transparent; color: var(--kohl); }
.button:hover { transform: translate(-2px, -2px); box-shadow: 8px 8px 0 var(--shadow-ink); }
.button:active { transform: translate(0, 0); box-shadow: 3px 3px 0 var(--shadow-ink); }

.mono-label { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--kohl-soft); }
```

Remove the legacy `.section-title` / `.section-divider` / `.button` rules; `SectionHeader` no longer renders `.section-divider`.

- [ ] **Step 4: Verify + commit** — `pnpm build`; screenshot: headers oversized, buttons hard-shadowed.

```bash
git add -A && git commit -m "feat: zellige SVG primitives and shared surface/type system"
```

---

### Task 3: Chrome — topbar, mobile menu, dotnav, progress, footer, palette

**Files:**
- Modify: `src/App.jsx:321-372` (topbar/brand/dotnav), `:635-690` (footer, palette, egg)
- Modify: `src/styles.css` (chrome sections)

**Interfaces:**
- Consumes: `KhatimStar` from Task 2.
- Produces: final chrome markup; `.app-bg` div and its CSS removed.

- [ ] **Step 1: Markup changes in `App.jsx`**
  - Delete `<div className="app-bg" aria-hidden="true" />`.
  - Brand: `<a href="#hero" className="brand"><span className="brand-ar" lang="ar" dir="rtl">خليل فرج</span><span className="brand-sep" aria-hidden="true">·</span><span className="brand-latin">KHALIL FRAJ</span></a>`
  - Dotnav: inside each `.dot` button, keep `.dot-tip`; the square-tile look is pure CSS.
  - Palette items: drop `<span className="palette-item-icon">{item.icon}</span>`, render `<KhatimStar size={10} className="palette-item-star" />` instead.
  - Footer: wrap existing `.footer-inner` in a band with watermark: add `<div className="footer-watermark" aria-hidden="true" lang="ar" dir="rtl">خليل فرج</div>` as first child of `<footer className="footer">`.

- [ ] **Step 2: Chrome CSS** — rewrite `.topbar` (plaster, hairline bottom border, no blur/glass), `.scroll-progress` (2px, `background: var(--glaze)`), `.nav-links a` (mono-label style, active = glaze + khatim-colored underline `border-bottom: 2px solid var(--glaze)`), `.brand-ar { font-family: var(--font-ar); font-size: 20px; }`, `.dot` (10×10px square, hairline border; `.active` = glaze fill rotated 45°), `.mobile-menu` (full plaster sheet, oversized display links), `.footer` (kohl band: `background: var(--kohl); color: var(--plaster);` in both themes via literal values `#1A1E24`/`#EDEAE0` day, inverted night — use `--footer-bg: var(--kohl); --footer-fg: var(--plaster);`), `.footer-watermark { position: absolute; font-family: var(--font-ar); font-size: clamp(120px, 22vw, 320px); opacity: 0.06; }` with `.footer { position: relative; overflow: hidden; }`, `.palette-box` (glazed-white tile, hard shadow, mono input), `.egg` (tile with saffron border — the screen's one saffron use).

- [ ] **Step 3: Verify + commit** — `pnpm build`; screenshots at 390/1440px: topbar, open mobile menu, footer watermark visible, ⌘K palette styled.

```bash
git add -A && git commit -m "feat: zellige chrome — topbar, nav, footer watermark, palette"
```

---

### Task 4: Hero — word-inlay rotator, glaze wall, mosaic build-in

**Files:**
- Create: `src/components/GlazeWall.jsx`
- Create: `src/components/MosaicIntro.jsx`
- Modify: `src/App.jsx` (hero JSX `:376-394`; delete typewriter effect `:184-220` and `typedText` state; add `wordIndex` state)
- Modify: `src/styles.css` (hero section)

**Interfaces:**
- Consumes: `TYPE_LINES` (existing translation keys), `StarDivider`, `KhatimStar`.
- Produces: `<GlazeWall />` (self-contained, renders `.glaze-wall` behind hero), `<MosaicIntro />` (self-unmounting overlay).

- [ ] **Step 1: Replace typewriter with word-inlay rotator.** Delete the typing effect and `typedText`/caret. Add:

```jsx
const [wordIndex, setWordIndex] = useState(0);
useEffect(() => {
  if (!isHome) return undefined;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const id = window.setInterval(() => setWordIndex((i) => (i + 1) % TYPE_LINES.length), 4000);
  return () => window.clearInterval(id);
}, [isHome]);
```

JSX (replaces `.typewriter` div):

```jsx
<div className="word-inlay" aria-hidden="true">
  {TYPE_LINES.map((key, i) => (
    <span key={key} className={`inlay-word ${i === wordIndex ? 'on' : ''}`}>{t(key)}</span>
  ))}
</div>
```

CSS: absolutely stacked words; `.inlay-word` = `transform: rotateX(90deg); opacity: 0;`, `.on` = `rotateX(0); opacity: 1;` with `transition: transform 0.6s var(--ease-tile), opacity 0.4s;` and `perspective: 600px` on the host. Reduced motion: all words hidden except `.on`, no transition.

- [ ] **Step 2: `GlazeWall.jsx`** — pointer-reactive tile lattice behind hero copy:

```jsx
import { useEffect, useRef } from 'react';

const COLS = 10;
const ROWS = 6;

// Pointer-proximity "glazing" writes opacity directly to cell DOM nodes
// in a rAF loop — no React re-renders (same budget as the old spotlight).
export default function GlazeWall() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = Array.from(host.children);
    if (reduced) return undefined;

    let raf = 0;
    let px = -1;
    let py = -1;

    const paint = () => {
      raf = 0;
      const rect = host.getBoundingClientRect();
      const cw = rect.width / COLS;
      const ch = rect.height / ROWS;
      cells.forEach((cell, i) => {
        const cx = ((i % COLS) + 0.5) * cw;
        const cy = (Math.floor(i / COLS) + 0.5) * ch;
        const d = Math.hypot(cx - (px - rect.left), cy - (py - rect.top));
        const near = Math.max(0, 1 - d / 260);
        cell.style.opacity = (0.05 + near * 0.55).toFixed(3);
        cell.style.transform = `scale(${1 + near * 0.12})`;
      });
    };

    const onMove = (e) => {
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) {
      window.addEventListener('pointermove', onMove, { passive: true });
    } else {
      host.classList.add('ambient');
    }
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const cells = Array.from({ length: COLS * ROWS }, (_, i) => i);
  return (
    <div ref={hostRef} className="glaze-wall" aria-hidden="true">
      {cells.map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="glaze-cell">
          <path d="M12 0l2.83 6.17L21 4l-2.17 6.17L24 12l-6.17 2.83L20 21l-6.17-2.17L12 24l-2.83-6.17L3 20l2.17-6.17L0 12l6.17-2.83L4 3l6.17 2.17z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
```

CSS: `.glaze-wall { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(10, 1fr); grid-template-rows: repeat(6, 1fr); color: var(--glaze); pointer-events: none; padding: 5%; gap: 4%; } .glaze-cell { opacity: 0.05; transition: opacity 0.3s; width: 100%; height: 100%; }` plus `.glaze-wall.ambient .glaze-cell { animation: glaze-breathe 6s ease-in-out infinite; animation-delay: calc(var(--i, 0) * 0.1s); }` — set `style={{ '--i': i % 12 }}` on each cell for the stagger.

- [ ] **Step 3: `MosaicIntro.jsx`** — one-per-session assembly overlay:

```jsx
import { useEffect, useState } from 'react';

const TILES = 48; // 8×6 cover grid

export default function MosaicIntro() {
  const [gone, setGone] = useState(() =>
    window.sessionStorage.getItem('mosaic-done') === '1'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (gone) return undefined;
    const id = window.setTimeout(() => {
      window.sessionStorage.setItem('mosaic-done', '1');
      setGone(true);
    }, 1400);
    return () => window.clearTimeout(id);
  }, [gone]);

  if (gone) return null;
  return (
    <div className="mosaic-intro" aria-hidden="true">
      {Array.from({ length: TILES }, (_, i) => (
        <span key={i} className="mosaic-tile" style={{ '--d': `${(i % 8) * 0.05 + Math.floor(i / 8) * 0.07}s` }} />
      ))}
    </div>
  );
}
```

CSS: fixed full-viewport 8×6 grid of `--glaze-deep` tiles; each tile plays `mosaic-lay` (`opacity 1→1, transform scale(1)→scale(1)` hold then `opacity→0` with `animation-delay: var(--d)`), overall overlay fades; hero copy (`.ha` elements) keeps its existing staggered rise, delayed 0.9s on first visit via a `mosaic-fresh` class on `<body>` toggled by the component (add/remove in the effect).

- [ ] **Step 4: Hero JSX + CSS.** Replace `.hero-aurora` div with `<GlazeWall />`; render `<MosaicIntro />` first inside the home fragment. New hero copy order: Arabic mark (`<div className="hero-ar" lang="ar" dir="rtl">خليل فرج</div>`), status line (`<div className="hero-status"><KhatimStar size={12} /> {t('hero.badge')}</div>` — reuses existing key), eyebrow, `h1.hero-title` (existing `hero.title` HTML), lead, word-inlay, actions, socials, then `<StarDivider />`. CSS: `.hero-title { font-size: clamp(52px, 9vw, 128px); }`, `.hero-ar { font-family: var(--font-ar); color: var(--glaze); font-size: clamp(22px, 3vw, 34px); }`, delete `.hero-aurora`, `.typewriter`, `.caret`, `.pill` rules.

- [ ] **Step 5: Verify + commit** — `pnpm build`; screenshots: fresh-session mosaic assembles then reveals hero; pointer glazes wall; words flip every 4s; reduced-motion browser profile skips all three.

```bash
git add -A && git commit -m "feat: zellige hero — mosaic intro, glaze wall, word-inlay rotator"
```

---

### Task 5: About + Skills — canvases removed, tile wall

**Files:**
- Delete: `src/lib/canvas.js`
- Modify: `src/App.jsx` (remove `startGlobe`/`startSkillsGalaxy` imports, refs, effects `:296-304`; about/skills JSX `:396-444`; remove `trackSpotlight` usage on skill cards)
- Modify: `src/styles.css` (about + skills sections)

**Interfaces:**
- Consumes: `.tile`, `.shine`, `KhatimStar`.

- [ ] **Step 1:** Remove canvas imports/refs/effects; delete `src/lib/canvas.js`. In about JSX, replace `<canvas className="about-globe">` with `<div className="about-medallion" aria-hidden="true"><KhatimStar size={28} /><span className="mono-label">Tunis · 36.8°N 10.2°E</span></div>`. Portrait keeps `.about-frame`, now styled as a tiled border (layered `outline` + `box-shadow: var(--shadow-tile-lg)` + a `repeating-linear-gradient` 8px border band).
- [ ] **Step 2:** Skills JSX: delete `.skills-canvas-wrap` block entirely (canvas + hint). Skill cards lose `onMouseMove={trackSpotlight}`; classes become `skill-card tile shine`. Each `.skill-tag` becomes a small square tile (`border: 1px solid var(--hairline); border-radius: var(--r); font-family: var(--font-mono); font-size: 12px; padding: 6px 10px; background: var(--plaster);` hover: `background: var(--glaze); color: var(--on-accent); transform: translateY(-2px);`).
- [ ] **Step 3:** Stats row (`.mini-stat`) restyle: display numerals in Bricolage (`font-family: var(--font-display); font-size: 44px; color: var(--glaze);`), mono labels.
- [ ] **Step 4: Verify + commit** — `pnpm build` (must succeed with canvas.js gone); screenshots.

```bash
git add -A && git commit -m "feat: zellige about + skills; remove canvas globe and galaxy"
```

---

### Task 6: Project lattice + tabs + reactive hover

**Files:**
- Modify: `src/App.jsx:446-495` (projects section), remove `trackSpotlight` function `:44-50`
- Modify: `src/styles.css` (projects section)

**Interfaces:**
- Consumes: `PatternTile`, `.tile`, `.shine`.

- [ ] **Step 1: Lattice markup.** Interleave pattern tiles between project cards:

```jsx
<div className="lattice rv rv-d3" onPointerOver={latticeGlow} onPointerOut={latticeUnglow}>
  {filteredProjects.map((project, index) => (
    <Fragment key={project.slug}>
      {index > 0 && index % 2 === 0 && (
        <div className="lattice-filler" aria-hidden="true"><PatternTile variant={index % 4} /></div>
      )}
      <article className={`project-card tile shine ${...existing flags}`}>…existing card body, minus onMouseMove…</article>
    </Fragment>
  ))}
</div>
```

`latticeGlow`/`latticeUnglow`: one delegated handler pair on the lattice — on entering a `.project-card`, add class `glow` to the sibling `.lattice-filler` elements immediately before/after it (`previousElementSibling`/`nextElementSibling` checks); remove on out.

- [ ] **Step 2: Lattice CSS.**

```css
.lattice { display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--s-4); }
.project-card { grid-column: span 3; }
.project-card.featured { grid-column: span 4; }
.lattice-filler {
  grid-column: span 2;
  display: grid; place-items: center;
  color: var(--glaze); opacity: 0.35;
  border: 1px solid var(--hairline); border-radius: var(--r);
  transition: opacity var(--t-med) var(--ease), color var(--t-med) var(--ease);
}
.lattice-filler.glow { opacity: 0.9; color: var(--glaze-deep); }
.lattice-filler svg { width: 56px; height: 56px; }
@media (max-width: 900px) {
  .lattice { grid-template-columns: 1fr; }
  .project-card, .project-card.featured { grid-column: auto; }
  .lattice-filler { display: none; }
}
```

- [ ] **Step 3:** Tabs → glazed segmented control: `.tabs { display: inline-flex; border: 1px solid var(--hairline-strong); border-radius: var(--r); background: var(--glazed-white); box-shadow: var(--shadow-tile); overflow-x: auto; max-width: 100%; }`, `.tab { border: 0; background: none; font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; padding: 12px 18px; }`, `.tab.active { background: var(--glaze); color: var(--on-accent); }`. Card internals: kicker = `.mono-label`, badges = square mono tags (same recipe as `.skill-tag`), `.project-hover` overlay = deep-glaze wash with primary button.
- [ ] **Step 4: Verify + commit** — `pnpm build`; screenshots: lattice with breathing filler tiles desktop, clean single column mobile; tab filtering still works.

```bash
git add -A && git commit -m "feat: zellige project lattice with reactive filler tiles"
```

---

### Task 7: Formation/Experience timeline + Certifications

**Files:**
- Modify: `src/App.jsx:497-561` (timeline dots → khatim nodes; cert icons)
- Modify: `src/styles.css` (timeline + certs)

- [ ] **Step 1:** In both timelines replace `<div className="timeline-dot" />` with `<div className="timeline-node" aria-hidden="true"><KhatimStar size={14} /></div>`. CSS: vertical hairline rail; node = glazed-white square rotated 45° with the star (counter-rotated) centered, glaze colored; `.timeline-card` = `.tile` recipe; `.timeline-period` = `.mono-label`; `.timeline-tag` = square mono tag.
- [ ] **Step 2:** Certifications: keep flip markup/behavior. `.cert-front` = glazed tile; replace `cert.icon` emoji render with `<KhatimStar size={22} className="cert-star" />` (data untouched — the `icon` field is simply no longer rendered); `.cert-back` = `background: var(--glaze); color: var(--on-accent);` with the existing back copy; replace 🏆 with `<KhatimStar size={28} />`. `.cert-badge` = mono chip, saffron border for `Certified` (this screen's saffron use).
- [ ] **Step 3: Verify + commit** — `pnpm build`; screenshots incl. hover-flip.

```bash
git add -A && git commit -m "feat: zellige timelines and ceramic certification tiles"
```

---

### Task 8: Contact + form

**Files:**
- Modify: `src/App.jsx:563-629` (drop the fake window-chrome bar `.form-window` and its dots; contact icons → KhatimStar)
- Modify: `src/styles.css` (contact section)

- [ ] **Step 1:** Delete the `.form-window` div (macOS traffic-light chrome is off-concept). Replace the three `contact-ico` emoji with `<KhatimStar size={14} />`. Form panel = `.tile` on `--plaster-deep` section; `.input` = `background: var(--glazed-white); border: 1px solid var(--hairline-strong); border-radius: var(--r); padding: 12px 14px; font-family: var(--font-body);` focus = glaze ring; labels = `.mono-label`. Submit button already `.button.primary`. Status messages: success = glaze, error = `#B3382C`-family red kept accessible (`#A03A2E` on plaster).
- [ ] **Step 2: Verify + commit** — `pnpm build`; test the form validation path renders (submit empty → error text visible).

```bash
git add -A && git commit -m "feat: zellige contact section"
```

---

### Task 9: ProjectDetail page — inline styles → token classes

**Files:**
- Modify: `src/pages/ProjectDetail.jsx` (delete the `s` style object; classes instead)
- Modify: `src/styles.css` (add `detail-*` section)

**Interfaces:**
- Consumes: `.tile`, `.mono-label`, `StarDivider`, `KhatimStar`, square-tag recipe.

- [ ] **Step 1:** Replace all `style={...}` usages: page shell `.detail container`, header card `.detail-head tile` (emoji icon replaced by `.detail-monogram` — first letter of title in Bricolage on a glaze square), sections `.detail-section` with `h2.detail-title` (display face, `clamp(26px, 4vw, 40px)`), feature/tech/role/challenge/result cards `.tile detail-card`, architecture block `.detail-arch` (Spline Sans Mono, pre-wrap, glazed panel), gallery `.detail-gallery` (tile grid, images `border-radius: var(--r)`), tags via shared square-tag class, back link = `.button.ghost`. Not-found and coming-soon branches get the same classes (`.detail-empty`, centered, KhatimStar accent).
- [ ] **Step 2: Verify + commit** — `pnpm build`; visit `/projects/learnify` and `/projects/<coming-soon slug>`; screenshots both themes.

```bash
git add -A && git commit -m "refactor: ProjectDetail onto zellige token classes"
```

---

### Task 10: Motion layer — scroll choreography + tile-wipe route transitions

**Files:**
- Modify: `src/styles.css` (motion section)
- Modify: `src/App.jsx` (route transition hook)

- [ ] **Step 1: Scroll-driven reveals.** Keep `.rv/.v` observer as the baseline (restyle: `opacity: 0; transform: translateY(12px) scale(0.985);` → `.v` resets, staggered by existing `rv-d*` delays, `transition: 0.7s var(--ease-tile)`). Add progressive enhancement:

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .section-head .section-title {
      animation: title-unclip both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
    .star-divider .khatim {
      animation: khatim-turn linear both;
      animation-timeline: view();
      animation-range: entry 0% exit 100%;
    }
  }
}
@keyframes title-unclip { from { clip-path: inset(0 0 100% 0); transform: translateY(20px); } to { clip-path: inset(0); transform: none; } }
@keyframes khatim-turn { from { transform: rotate(0); } to { transform: rotate(90deg); } }
```

- [ ] **Step 2: Tile-wipe route transition.** In `App.jsx`, wrap navigation-driven content swap:

```jsx
// Tile-wipe between routes where the browser supports View Transitions.
const prevPath = useRef(location.pathname);
useEffect(() => {
  prevPath.current = location.pathname;
}, [location.pathname]);
```

Use `<Link>` clicks as-is; instead intercept at router level with `document.startViewTransition` via a small wrapper on `useNavigate` calls is invasive — simpler: CSS-only view-transition on the root swap:

```css
@supports (view-transition-name: none) {
  main, #main-content { view-transition-name: page; }
  ::view-transition-old(page) { animation: wipe-out 0.28s var(--ease-tile) both; }
  ::view-transition-new(page) { animation: wipe-in 0.32s 0.08s var(--ease-tile) both; }
}
@keyframes wipe-out { to { clip-path: inset(0 0 0 100%); opacity: 0.4; } }
@keyframes wipe-in { from { clip-path: inset(0 100% 0 0); opacity: 0.6; } to { clip-path: inset(0); opacity: 1; } }
```

plus opt-in `react-router-dom` v6.30 supports `<RouterProvider future={{ v7_startTransition }}>`… — if the app uses `<BrowserRouter>` (check `src/main.jsx`), enable document-level transitions by calling `document.startViewTransition` inside a tiny custom `useViewTransitionNavigate` used by project links; if that grows past ~20 lines, ship the CSS fallback (200ms fade-rise on `location.pathname` change via a keyed wrapper div) and skip the API. Fallback (all browsers):

```css
.route-fade { animation: route-in 0.2s var(--ease) both; }
@keyframes route-in { from { opacity: 0; transform: translateY(8px); } }
```

(keyed `<div className="route-fade" key={location.pathname}>` around home fragment and `<Outlet />`).

- [ ] **Step 3: Reduced-motion audit.** Grep styles.css for `animation`/`transition` outside reduced-motion guards; wrap stragglers. JS guards already exist for rotator/mosaic/wall.
- [ ] **Step 4: Verify + commit** — `pnpm build`; navigate home ↔ project detail (wipe or fade), scroll home (clip reveals in Chromium, observer reveals in Firefox profile).

```bash
git add -A && git commit -m "feat: scroll choreography and tile-wipe route transitions"
```

---

### Task 11: Purge, QA, performance

**Files:**
- Modify: `src/styles.css` (delete legacy alias block + dead rules)
- Modify: `src/i18n/translations.js` (only if any key was added)

- [ ] **Step 1:** Delete the legacy alias variables from Task 1; grep for `--gold|--blue-light|--bg2|--card|var(--accent)|--serif|--shadow-gold` and migrate any remaining rule to real tokens. Delete dead rule blocks: `.app-bg`, `.hero-aurora`, `.typewriter`, `.caret`, `.skills-canvas*`, `.about-globe`, `.form-window`, `.window-dot`, spotlight `--mx/--my` rules.
- [ ] **Step 2:** Responsive sweep at 360, 390, 768, 1024, 1440px: no horizontal scroll, lattice collapse, mobile menu, footer watermark scale.
- [ ] **Step 3:** Keyboard pass: tab through nav → hero actions → tabs → cards → form; visible glaze focus ring everywhere; palette ⌘K + arrows + Enter; Escape closes.
- [ ] **Step 4:** Contrast spot-checks (kohl/plaster, glaze/plaster, on-accent/glaze, night variants) — all body text ≥ 4.5:1.
- [ ] **Step 5:** `pnpm build` — record `dist/assets/*.js` size vs `git stash`-free baseline (expect JS smaller: canvas.js gone). Fonts subset check: only woff2 files for used subsets in dist.
- [ ] **Step 6: Final commit**

```bash
git add -A && git commit -m "chore: purge legacy styles, responsive/a11y/perf QA pass"
```
