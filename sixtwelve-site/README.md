# sixtwelve.studio — website source

Static site, no build step. Serve the folder with any static host (Netlify, Vercel, Cloudflare Pages) or locally: `python3 -m http.server`.

- `index.html` — page markup and SEO tags
- `css/site.css` — design tokens and all styles (see DESIGN.md)
- `js/main.js` — content arrays (projects, services, process, FAQ, quiz) and interactions; `CONFIG.email` at the top
- `js/hero-gl.js` — Three.js chrome sculpture and ripple field (lazy-loaded after first paint)
- `concepts/` — the five concept sites plus the law-firm before/after pages
- `img/previews/` — screenshots of the concept pages shown in the Work cards and the before/after slider (live pages there made scrolling stutter). Retake them whenever a concept page changes; the device viewer still opens the live page.
- `vendor/` — three.js 0.170, GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.18 (self-hosted)
- `fonts/` — Manrope (stand-in for Aeonik Pro), Inter, JetBrains Mono, Fraunces (concepts only)

Inquiries: the form posts to Web3Forms, which emails the inbox its access key was created with (612creativedesign@gmail.com). Set the key in `CONFIG.inquiryKey` in `js/main.js`; it is meant to be public. Without a key, or if sending fails, the visitor gets the brief with email and copy buttons.

Link preview is `img/og.jpg` (1200x630). Its address in `index.html` is absolute, so update the `og:` URLs when a custom domain is added.

Still open: swap in Aeonik Pro if licensed (add an @font-face named "Aeonik Pro"; it is already first in the --display stack).
