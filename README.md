# YK Enterprise — Flexible Business Website Template

> A polished, conservative-yet-modern business website template that any company can adopt by swapping copy, logos, and one accent color. Light + dark theme, zero dependencies, push-to-GitHub ready.

Designed and built by **YK**. Signature: `YK-ENTERPRISE-2026-TEMPLATE-v1.0`.

![Status](https://img.shields.io/badge/status-production%20ready-success)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-4f46e5)
![Deps](https://img.shields.io/badge/dependencies-zero-brightgreen)
![License](https://img.shields.io/badge/license-proprietary-red)

---

## What's inside

A 13-section single-page business website that's flexible enough to work for **SaaS, agencies, fintech, healthcare, law firms, consultancies, e-commerce, and more** — change one accent color and rewrite the copy, and it slots into any vertical.

### Sections (in order)

1. Announcement bar (dismissable, persisted)
2. Sticky navbar with theme toggle and CTA
3. Hero with eyebrow tag, headline, dual CTAs, dashboard mockup, and floating cards
4. Trust bar — logo cloud of 8 placeholder companies
5. Features bento grid — 6 cards in varying sizes
6. How it works — 3 numbered steps connected by a dotted flow
7. Product showcase — tabbed UI (Dashboard / Analytics / Integrations)
8. Stats band — full-bleed dark band with 4 animated counters
9. Testimonials — 3 quote cards with avatars + ratings
10. Pricing — 3 tiers, monthly/annual toggle, "Most popular" highlight
11. FAQ — single-open accordion
12. Big CTA panel with gradient
13. Multi-column footer with newsletter signup

### YK watermark and authorship

- Fixed bottom-right creator badge: `YK crafted website`
- Footer credit: `Website crafted by YK`
- HTML/CSS/JS source signatures
- Console signature in DevTools
- Proprietary license assigned to YK

### Interactive features

- Light + dark theme toggle (persists to `localStorage`, respects `prefers-color-scheme`)
- Mobile menu drawer with focus management
- Scroll-spy active nav link with auto-styling
- Keyboard-accessible product showcase tabs (arrow keys)
- Pricing monthly/annual toggle with live price swapping
- FAQ accordion with single-open behavior
- Animated stat counters (cubic easing, `IntersectionObserver`)
- Scroll reveal animations
- Announcement bar dismiss with persistence
- Smooth anchor scrolling
- Newsletter form with validation

### Accessibility

- Semantic HTML5 throughout (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ARIA labels on icon-only buttons
- Proper `role="tablist"` / `role="tab"` / `role="tabpanel"`
- Keyboard navigation for tabs and menu
- Focus-visible outlines
- `prefers-reduced-motion` respected — disables animations entirely

## Quick start

```bash
# 1. Open directly
start index.html      # Windows
open index.html       # macOS
xdg-open index.html   # Linux

# 2. Or serve locally (recommended for fonts + assets)
npx serve .
python -m http.server 8000
```

No build step. No dependencies. No `node_modules`.

## Make it yours

Everything you need to customize lives in the same three files.

### 1. Change the brand name — `index.html`

The public demo brand is `YK Enterprise`, which makes the site feel finished while clearly tying it back to YK. If you want to adapt it for a real client, find and replace `YK Enterprise` (case-sensitive) with the company name. There are also two SVG `<svg>` brand-mark blocks (in the navbar and footer) — replace those with your own logo SVG or `<img>`.

### 2. Change the accent color — `styles.css`

The entire site is themed off a single variable. Open [styles.css](styles.css) and edit the top `:root` block:

```css
:root {
    --accent: #4f46e5;        /* primary brand color — change this */
    --accent-hover: #4338ca;  /* slightly darker for hover */
    --accent-soft: #eef2ff;   /* very light tint for backgrounds */
    --accent-ink: #312e81;    /* very dark for "btn-on-dark" text */
}
```

The dark theme has its own `--accent` variables in `[data-theme="dark"]` — tune those too if you want a different dark-mode accent.

**Recommended palettes for different industries:**

| Industry | `--accent` | Vibe |
| --- | --- | --- |
| SaaS / Tech | `#4f46e5` (indigo, default) | Trustworthy, modern |
| Finance | `#0f766e` (teal) | Stable, established |
| Healthcare | `#0ea5e9` (sky) | Calm, clinical |
| Agency | `#dc2626` (red) | Bold, confident |
| Legal / Consulting | `#1e3a8a` (deep blue) | Authoritative |
| Eco / Wellness | `#16a34a` (green) | Natural, fresh |
| Luxury / Boutique | `#a16207` (amber) | Premium, warm |

### 3. Rewrite the copy — `index.html`

Every section has clear, generic placeholder copy you can swap. Quick map:

- **Hero headline**: `<h1 class="hero-title">` — keep it to 2 lines, 5–8 words
- **Features**: Each `<article class="bento-card">` has an `<h3>` and `<p>` — keep titles short, body 1–2 sentences
- **How it works**: Three `<li class="step">` items — title + 1 sentence
- **Testimonials**: Change blockquote text, name, role/company, avatar initials, and avatar background color (`style="background:#..."`)
- **Pricing**: Each `.price-card` has `data-monthly` and `data-annual` numbers — edit these for live monthly/annual swapping. Edit the `<li>` features list per tier.
- **FAQ**: Each `<details class="faq-item">` is one Q+A. Add/remove freely.
- **Footer**: Edit the four `<div class="footer-col">` blocks with your actual links.

### 4. Wire up the forms — `script.js`

The newsletter form currently simulates a submit. Replace the `setTimeout` block in [script.js](script.js) (search for "Demo: simulate submit") with a real fetch to:

- [Mailchimp](https://mailchimp.com), [ConvertKit](https://convertkit.com), [Buttondown](https://buttondown.email) for newsletters
- [Formspree](https://formspree.io), [Basin](https://usebasin.com), [Netlify Forms](https://docs.netlify.com/forms/setup/) for general forms

## Deploy

### GitHub Pages

```bash
cd website_dev2
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOURUSER/YOURREPO.git
git push -u origin main
```

On GitHub: **Settings → Pages → Source: main / root**. Live in ~30 seconds.

### Other hosts (drag & drop the folder)

- [Vercel](https://vercel.com)
- [Netlify](https://app.netlify.com/drop)
- [Cloudflare Pages](https://pages.cloudflare.com)

## File structure

```
website_dev2/
├── index.html       # Single-page site, all 13 sections
├── styles.css       # Design tokens, light + dark themes, all components
├── script.js        # Interactive behavior (theme, tabs, counters, etc.)
├── 404.html         # Branded 404 page
├── LICENSE          # Proprietary, all rights reserved
├── README.md        # You are here
└── .gitignore       # Standard exclusions
```

## Why this works for any business

| Section | Adapts to |
| --- | --- |
| Hero | Any value proposition — swap the headline and image |
| Logo cloud | Client list, partner network, "Featured in" press logos |
| Bento features | Services, features, capabilities, focus areas |
| How it works | Onboarding flow, methodology, service process |
| Product showcase | Software UI, plans, case studies, portfolio |
| Stats | Any KPIs (revenue, customers, lives improved, awards) |
| Testimonials | Customer quotes, partner endorsements, press blurbs |
| Pricing | SaaS plans, packages, consultation tiers, course pricing |
| FAQ | Onboarding questions, policy, anything |
| CTA | Trial signup, demo booking, lead capture |

## Browser support

Tested on the latest two versions of Chrome, Firefox, Safari, and Edge. Uses modern CSS (custom properties, `aspect-ratio`, `backdrop-filter`) — gracefully degrades on older browsers.

## License

**Proprietary — All Rights Reserved.** See [LICENSE](LICENSE) for full terms.

---

<p align="center"><sub>Website crafted by YK · YK-ENTERPRISE-2026-TEMPLATE-v1.0</sub></p>
