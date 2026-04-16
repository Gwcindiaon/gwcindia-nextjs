# GWC India — Next.js Website

**Goodwill Wealth Management Pvt. Ltd.**  
WCAG 2.1 AA compliant | SEBI Circular SEBI/HO/ITD-1/ITD_VIAP/P/CIR/2025/111 compliant  
Next.js 14 · TypeScript · CSS Modules

---

## Quick Start

```bash
# Install dependencies
npm install

# Install accessibility ESLint plugin
npm install --save-dev eslint-plugin-jsx-a11y

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
gwcindia-nextjs/
├── pages/
│   ├── _app.tsx          # App wrapper + global styles
│   ├── _document.tsx     # HTML document + skip link + font loading
│   └── index.tsx         # Homepage (ISR — revalidates every 60s)
│
├── components/
│   ├── Navbar.tsx / .module.css          # Sticky nav, dropdown, mobile menu
│   ├── TickerBar.tsx / .module.css       # Live market ticker (accessible)
│   ├── HeroSection.tsx / .module.css     # Hero + demat signup form
│   ├── Sections.tsx / .module.css        # Stats, Services, Platforms, Steps, Tools
│   ├── TestimonialsResearch.tsx / .css   # Testimonials + Telegram channels
│   ├── CTASection.tsx / .module.css      # Bottom CTA with form
│   └── Footer.tsx / .module.css          # Footer + regulatory disclosures
│
├── styles/
│   └── globals.css       # CSS variables, reset, accessibility base styles
│
├── public/               # Static assets (favicon, og-image, etc.)
│
├── ACCESSIBILITY.md      # Full WCAG 2.1 compliance documentation
├── next.config.js
├── tsconfig.json
└── .eslintrc.json        # jsx-a11y rules enforced
```

---

## Accessibility Compliance

See [ACCESSIBILITY.md](./ACCESSIBILITY.md) for the full compliance checklist.

### Key features implemented per SEBI circular:

| Requirement | Implementation |
|---|---|
| Alt text for all images | `jsx-a11y/alt-text` ESLint rule (error) |
| Color contrast ≥ 4.5:1 | All colors tested — see ACCESSIBILITY.md |
| Text resize to 200% | `clamp()` + `rem` units + flex-wrap layouts |
| Keyboard navigation | Native elements only, `Escape` closes dropdowns |
| Visible focus indicators | `3px solid #005fcc` focus ring site-wide |
| Skip to content | `.skip-link` in `_document.tsx` → `#main-content` |
| Large click targets | `min-height: 44px` on all interactive elements |
| Form labels | `<label htmlFor>` + `aria-describedby` on all inputs |
| Error messages | Text + icon (not color-only), `role="alert"` |
| Semantic HTML | `header`, `nav`, `main`, `section`, `article`, `footer` |
| ARIA labels/roles | `aria-label`, `aria-expanded`, `aria-haspopup`, etc. |
| Screen reader support | `aria-hidden` on decorative, SR-only text for icons |
| Reduced motion | `@media (prefers-reduced-motion)` stops all animations |

---

## Design System

| Token | Value | Usage |
|---|---|---|
| `--navy` | `#0a1628` | Primary background, text |
| `--teal` | `#007a5e` | CTA, links (5.6:1 on white) |
| `--teal-light` | `#00a87a` | Hover states |
| `--teal-bg` | `#e6f5f0` | Tag backgrounds |
| `--text-primary` | `#0a1628` | Body text (14.8:1 on white) |
| `--text-muted` | `#3d5266` | Secondary text (7.2:1) |
| `--focus-ring` | `#005fcc` | Keyboard focus outline |

---

## Performance

- **Next.js 14 App Router** with ISR (60s revalidation)
- **CSS Modules** — zero runtime CSS-in-JS
- **No external UI libraries** — pure CSS, minimal JS
- **Google Fonts preconnect** — non-blocking font load
- **Image optimization** via `next/image` (WebP/AVIF)
- **Security headers** set in `next.config.js`
- **`compress: true`** — gzip enabled
- **`poweredByHeader: false`** — removes `X-Powered-By`

---

## Regulatory Compliance

All SEBI/NSE regulatory disclosures are included in the Footer:
- Risk Disclosure on Derivatives (SEBI mandated)
- Attention Investor notice (SCORES / ODR links)
- Full registration details (NSE, BSE, MCX, SEBI, CDSL, RA, MF ARN)
- Grievance contact details
- Fraud awareness notices

---

## Business Contact

- **Business Enquiry**: +91 8012278000  
- **Customer Support**: 7530009999 / 044 40329999 / 044 40205050  
- **Grievance**: complianceofficer@gwcindia.in  
- **Admin**: admin@gwcindia.in
