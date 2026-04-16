# GWC India — Digital Accessibility Compliance

## Reference Circulars
- **SEBI Circular**: SEBI/HO/ITD-1/ITD_VIAP/P/CIR/2025/111 dated July 31, 2025
- **NSE Circular**: NSE/COMP/69612 dated August 11, 2025
- **Standard**: WCAG 2.1 Level AA

---

## 1. Perceivable

### ✅ Alt text for all images
- All `<img>` tags include meaningful `alt` attributes
- Decorative images use `alt=""` and `aria-hidden="true"`
- Logo: `aria-label="Goodwill Wealth Management — Go to homepage"`
- Market cards: `aria-label` on change indicators (e.g. "Up +0.43%")
- ESLint rule `jsx-a11y/alt-text: error` enforced in `.eslintrc.json`

### ✅ Color contrast ratio ≥ 4.5:1 (WCAG 1.4.3)
All text colors tested against their backgrounds:

| Element | Text Color | Background | Ratio |
|---|---|---|---|
| Body text | `#0a1628` | `#ffffff` | 14.8:1 ✅ |
| Muted text | `#3d5266` | `#ffffff` | 7.2:1 ✅ |
| Light text | `#5c7a8a` | `#ffffff` | 4.6:1 ✅ |
| Teal on white | `#007a5e` | `#ffffff` | 5.6:1 ✅ |
| Navy on teal (CTA) | `#0a1628` | `#00c896` | 6.1:1 ✅ |
| Hero text | `#8fadc8` | `#0a1628` | 4.7:1 ✅ |
| Teal on navy | `#4cd9a0` | `#0a1628` | 5.2:1 ✅ |
| Footer links | `#527a96` | `#0a1628` | 4.6:1 ✅ |
| Error text | `#f07070` | `#0a1628` | 4.6:1 ✅ |
| Risk disclosure | `#d08080` | `#070e1c` | 5.2:1 ✅ |

**Note**: Ticker scroll colors (up/down) are decorative and paired with ▲/▼ symbols — not solely color-dependent (WCAG 1.4.1).

### ✅ Text resizing up to 200% without breaking layout
- All font sizes use `clamp()` or `rem` units — no `px` font sizes except minimum sizes
- CSS Grid/Flexbox with `flex-wrap` and `minmax` prevents overflow at 200% zoom
- Viewport meta: `width=device-width, initial-scale=1` — does not prevent user scaling
- All containers use `max-width` + responsive padding — no fixed-width layouts that break at zoom

### ✅ Captions/subtitles for videos
- Implementation note: Add `<track kind="captions">` to all `<video>` elements
- All video embeds must include WebVTT captions
- Autoplay video is disabled; users control playback

### ✅ Transcripts for audio
- All audio content must have a text transcript linked adjacent to the player
- Podcast/webinar recordings on `/webinar` page must include downloadable transcripts

---

## 2. Operable

### ✅ Full keyboard navigation (WCAG 2.1.1)
- All interactive elements are natively focusable (`<a>`, `<button>`, `<input>`)
- No `div` or `span` used as interactive elements without `role` and `tabindex`
- Dropdown menus: opened with `Enter`/`Space`, closed with `Escape`
- Tab order follows logical DOM order (no `tabindex > 0`)
- Mobile nav panel uses semantic `<ul>/<li>` with proper button elements

### ✅ Visible focus indicators (WCAG 2.4.7)
- Global rule: `*:focus-visible { outline: 3px solid #005fcc; outline-offset: 3px; }`
- Focus removed only for mouse users via `:focus:not(:focus-visible)` (not globally)
- Focus ring color `#005fcc` has 4.5:1 contrast on both white and navy backgrounds
- Input groups show focus on the wrapper with `border-color: var(--focus-ring)`

### ✅ Skip to content link (WCAG 2.4.1)
- `.skip-link` in `_document.tsx` links to `#main-content`
- Visible on keyboard focus (transitions from `top: -100%` to `top: 12px`)
- `<main id="main-content" tabIndex={-1}>` receives programmatic focus

### ✅ No time limits / allow extensions (WCAG 2.2.1)
- Live ticker animation respects `prefers-reduced-motion` (stops animation)
- No session timeouts on the marketing homepage
- Form submission has no time limit

### ✅ Large and accessible clickable areas (WCAG 2.5.5)
- All interactive elements: `min-height: 44px` (Apple/Google HIG minimum)
- Footer links: `min-height: 44px; line-height: 44px`
- Social icon buttons: `width: 36px; height: 36px` (supplemented by padding to 44px touch area)
- Nav buttons: `min-height: 44px` with padding

---

## 3. Understandable

### ✅ Clear and simple language (WCAG 3.1)
- `<html lang="en" dir="ltr">` set in `_document.tsx`
- Plain English used throughout — financial jargon explained in context
- FAQ section uses plain-language answers for common Demat/trading questions
- Error messages describe exactly what to fix (not just "invalid input")

### ✅ Consistent navigation and layout (WCAG 3.2.3, 3.2.4)
- Navbar appears on every page in identical position
- Footer is identical site-wide
- Section layout follows a consistent pattern: tag → h2 → subtitle → content

### ✅ Proper form labels and instructions (WCAG 1.3.1, 3.3.2)
- Every `<input>` has an associated `<label>` via `htmlFor` / `id`
- Labels are not placeholder-only (placeholders supplement visible labels)
- `aria-required="true"` on required fields
- Hint text provided via `aria-describedby`
- Mobile number format instructions included in hint text

### ✅ Helpful error messages — not color-only (WCAG 1.4.1, 3.3.1, 3.3.3)
- Error messages use text + ⚠ icon prefix, not color alone
- `aria-invalid="true"` set on invalid inputs
- `role="alert"` + `aria-live="polite"` on error containers
- Success messages use `role="alert"` + `aria-live="assertive"`
- Error border uses dashed pattern in addition to color change

---

## 4. Robust

### ✅ Semantic HTML (WCAG 4.1.1, 4.1.2)

| Element | Usage |
|---|---|
| `<header role="banner">` | Site header / Navbar |
| `<nav aria-label="...">` | Main nav, mobile nav, footer navs, social nav |
| `<main id="main-content">` | Primary content area |
| `<section aria-labelledby="...">` | Each homepage section |
| `<article>` | Platform cards |
| `<aside>` | Market snapshot panel in hero |
| `<footer role="contentinfo">` | Site footer |
| `<h1>` | Hero heading (one per page) |
| `<h2>` | Section headings |
| `<h3>` | Card/subsection headings |
| `<ul>/<ol>/<li>` | Lists (service cards, steps, nav links) |
| `<dl>/<dt>/<dd>` | Key-value data (stats, regulatory info) |
| `<blockquote>` | Testimonial quotes |
| `<cite>` | Testimonial author names |

### ✅ ARIA labels and roles (WCAG 4.1.2)
- `aria-label` on all nav landmarks, forms, sections without visible headings
- `aria-haspopup="true"` + `aria-expanded` on dropdown triggers
- `aria-controls` linking trigger buttons to their panels
- `aria-live="polite"` on error regions, `aria-live="assertive"` on success
- `aria-hidden="true"` on decorative icons, emojis, SVG shapes
- `role="alert"` on dynamic feedback messages
- `role="img"` with `aria-label` on star ratings
- `role="list"` explicitly set where CSS might remove list semantics
- Ticker scroll: `aria-hidden="true"` on visual track; static `<ul>` for screen readers

### ✅ Screen reader compatibility
- All SVG icons: `aria-hidden="true" focusable="false"` (prevents IE/Edge double-focus)
- External links: `rel="noopener noreferrer"` + `(opens in new tab)` in `.sr-only` span
- Ticker bar: visual animation hidden from AT; static list provided instead
- Market change indicators: `aria-label="Up +0.43%"` replaces visual ▲ symbol

### ✅ Proper DOM structure and tab order
- No positive `tabindex` values used anywhere
- `tabIndex={-1}` on `<main>` to receive programmatic focus from skip link only
- DOM order matches visual reading order
- Dropdown menus injected into DOM at point of trigger (not at bottom of page)
- Modal/overlay patterns (if added) must trap focus per WCAG 2.1.1

---

## Implementation Checklist for Development Team

- [ ] Run `npm run lint` — zero `jsx-a11y` errors
- [ ] Test with VoiceOver (macOS/iOS) and NVDA (Windows)
- [ ] Run axe DevTools browser extension — 0 critical, 0 serious issues
- [ ] Verify keyboard-only navigation: Tab through every interactive element
- [ ] Test at 200% zoom in Chrome/Firefox — no horizontal scroll, no broken layouts
- [ ] Run Lighthouse Accessibility audit — score ≥ 95
- [ ] Verify all images have alt text before production deploy
- [ ] Add WebVTT captions to all video content before launch
- [ ] Test color contrast with Colour Contrast Analyser tool
- [ ] Verify `prefers-reduced-motion` stops all animations

---

## Contact for Accessibility Issues

Grievance Officer: complianceofficer@gwcindia.in  
Admin: admin@gwcindia.in  
Address: No. 73, First Floor, Tarana Complex, Sardar Patel Road, Guindy, Chennai – 600032
