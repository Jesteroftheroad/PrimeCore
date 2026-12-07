# Design analysis and system

## 1. Reference research

> **Note:** The build environment could not reach linear.app, stripe.com, vercel.com or nativestudio.design (DNS blocked), so no live visits or screenshots were possible. The analysis below draws on general, well-documented knowledge of these sites' design languages. It was not checked against their current pages.

| Reference | What we took | How it shows up in PrimeCore |
| --- | --- | --- |
| **Linear** | Dark, low-contrast surfaces, a restrained single accent, tight negative tracking on large headlines, hairline borders, motion used for meaning | Graphite and slate surfaces, mint used sparingly (route lines, status, active states), −0.04em display tracking, 1px rules everywhere |
| **Stripe** | Structured information architecture: eyebrow, headline, lead, detail; strong grid; product UI shown as illustration | Every section uses the same 3/9 editorial heading grid; the checklist is shown as a product-style UI card, clearly labelled illustrative |
| **Vercel** | Minimal technical aesthetic, monospace metadata, grid backgrounds, black-and-white confidence | Geist Sans and Geist Mono, mono eyebrows and indices, architectural grid backgrounds masked with radial fades |
| **Daymark** (commercial cleaning case study) | A cleaning brand made credible through restraint, industrial context and operational language instead of sparkle imagery | No bubbles or cartoons; the visual language is facility mapping (floor plans, cleaning routes, inspection checkpoints) |

### Principles applied
1. **Show the system, not the suds.** The visuals depict scope, routes and inspection: what a property manager is actually buying.
2. **One accent, earned.** Electric mint marks only routes, completion, and the active state.
3. **Editorial hierarchy.** Large headlines, generous negative space, and a consistent 3/9 asymmetric grid.
4. **Dark/light rhythm.** Dark hero, light standard and services, dark method, light industries and quality, slate map, dark CTA.
5. **Motion with intent.** Mask-reveal headline, scroll reveals, an auto-advancing method timeline (pauses on hover and focus, respects reduced motion), animated route dashes.
6. **Honesty as a premium signal.** No invented statistics, testimonials, certifications, email addresses or street addresses. Illustrative UI is labelled as illustrative.

## 2. Brand system
- **Wordmark:** PRIMECORE (semibold, +0.16em tracking) with FACILITY SERVICES in mono.
- **Mark:** a mint core square inside four corner brackets, meaning "under control". Original artwork in `components/layout/logo.tsx`, also used as the favicon (`app/icon.svg`).
- **Palette:** Midnight graphite `#101923`, Deep slate `#182734`, Off-white `#F5F6F3`, White, Muted steel `#8998A5`, Electric mint `#8FE4D3` (accent). On light backgrounds the accent shifts to `#2F8F7D` for contrast.
- **Type:** Geist Sans for display and body; Geist Mono for eyebrows, indices and annotations. The fluid scale is defined in `app/globals.css`.

## 3. QA checklist (completed)
- [x] Desktop (1440px) and mobile (390px) screenshots reviewed for every homepage section, the service detail page, the quote form and the confirmation
- [x] Hero headline fits on two lines on desktop; nav scroll state works; mobile menu has focus-friendly controls and Escape to close
- [x] Phone number shown in the desktop nav, the mobile "Call Us" button and sticky bar, the contact page, the CTAs and the footer, all `tel:+12506087356`
- [x] Quote form: per-step validation with focus on the first error, back and next, progress rail, live summary, server-side validation, honeypot, confirmation screen
- [x] Form delivery tested end to end against a local webhook; production with no target returns 503 and shows a phone fallback
- [x] Accessibility: skip link, semantic landmarks, `aria-current`, tablists for the method and industries sections, radio and checkbox roles with keyboard support on choice cards, visible focus rings, `prefers-reduced-motion`
- [x] No fictional claims: no statistics, testimonials, certifications, insurance claims, email addresses or street addresses
