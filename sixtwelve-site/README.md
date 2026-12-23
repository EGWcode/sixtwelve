# sixtwelve.studio — website source

Static site, no build step. Serve the folder with any static host (Netlify, Vercel, Cloudflare Pages) or locally: `python3 -m http.server`.

- `index.html` — page markup and SEO tags
- `css/site.css` — design tokens and all styles (see DESIGN.md)
- `js/main.js` — content arrays (projects, services, process, FAQ, quiz) and interactions; `CONFIG.email` at the top
- `js/hero-gl.js` — Three.js chrome sculpture and ripple field (lazy-loaded after first paint)
- `concepts/` — the five concept sites plus the law-firm before/after pages
- `vendor/` — three.js 0.170, GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.18 (self-hosted)
- `fonts/` — Manrope (stand-in for Aeonik Pro), Inter, JetBrains Mono, Fraunces (concepts only)

Inquiries: the form posts to FormSubmit (`CONFIG.inquiryEndpoint` in `js/main.js`), which emails 612creativedesign@gmail.com. The first inquiry from a new domain sends a one-time confirmation email to that inbox; click it to activate delivery. If sending fails, the visitor gets the brief with email and copy buttons.

Link preview is `img/og.jpg` (1200x630). Its address in `index.html` is absolute, so update the `og:` URLs when a custom domain is added.

Still open: swap in Aeonik Pro if licensed (add an @font-face named "Aeonik Pro"; it is already first in the --display stack).
