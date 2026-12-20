# sixtwelve design principles

Distilled from Emil Kowalski's skills (emilkowalski/skills), Impeccable (pbakaus/impeccable) and the reference library. These are defaults; a client brief that says otherwise wins.

## 1. Point of view first
- Pick a **world** before a layout: a material, era, place or object the brand lives in (Impeccable `new-work`). "Clean and modern" is not a direction.
- Decide the page **mode**: Persuade (marketing, pricing), Operate (apps, dashboards), Read (docs, articles), Experience (portfolios). Persuade and Experience get bold commitment; Operate and Read get precision and restraint.
- One **signature move** per site (a type treatment, transition, illustration style or interaction) that only this client has.

## 2. Anti-slop list (refuse unless the brief earns it)
- Inter/Roboto/Geist/Space Grotesk/Plus Jakarta as the whole identity.
- Purple-to-blue gradients, cyan-on-dark, gradient text.
- Same-size icon + heading + text card grids as page structure. Cards inside cards, always wrong.
- Eyebrow/kicker labels above headings. 01/02/03 section numbers without a real sequence.
- Hero-metric templates (big number, small label, three stats).
- Glass blur as decoration, colored side-bars on rounded boxes, hard offset shadows outside neobrutalism.
- Emoji or unicode as icons. Gray text on colored backgrounds.
- The same fade-up on every section.
Run `impeccable detect` to catch these mechanically.

## 3. Typography
- Fewest families that make hierarchy unmistakable; usually one display + one text face. Source distinctive faces (Fontshare, Pangram Pangram, Klim, Grilli, Commercial Type, Google Fonts' less common families) and self-host.
- Body 16px floor, measure 45–75ch, line height tuned to the face (wider lines need more).
- Display up to ~6rem, tracking no tighter than -0.04em, `text-wrap: balance` on headings, `pretty` on body.
- Light text on dark: a touch more line height, tracking and weight.
- Tabular numerals for data; trim text boxes on buttons so labels sit optically centered.

## 4. Space and layout
- Group by proximity before adding containers. Tight inside groups, generous between them, more space above a heading than below.
- A 4px-based spacing scale; express rhythm through contrast of intervals, not one repeated value.
- Squint test: with detail blurred, the primary, secondary and groups still read in order.
- Responsive is structural: reorder and collapse by priority, not just shrink. Check narrow, mid, wide, zoomed and long-content states.
- Touch targets at least 44px even when the visible mark is smaller.

## 5. Color
- Build a full palette with roles (ground, ink, accent, support, states), not a single accent on gray.
- Contrast: body ≥ 4.5:1, large text ≥ 3:1. On colored surfaces tint secondary text from the hue, never plain gray.
- Choose light or dark from the user's real setting, not the category.
- Theme the browser surfaces too: selection, caret, focus rings, scrollbars, underline offset.

## 6. Motion (Emil Kowalski)
- **Should it animate?** Seen 100+ times a day or keyboard-triggered: no. Occasional (modals, drawers, toasts): yes. Rare (onboarding, celebration): can delight.
- Every animation has a purpose: spatial consistency, state, explanation, feedback or softening a jarring change.
- **Easing:** enter/exit `ease-out`, on-screen movement `ease-in-out`, hover/color `ease`, constant motion `linear`. Never `ease-in` for UI. Use strong curves:
  `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`, `--ease-drawer: cubic-bezier(0.32,0.72,0,1)`.
- **Duration:** press 100–160ms, tooltips 125–200ms, dropdowns 150–250ms, modals/drawers 200–500ms. UI under 300ms. Exit faster than enter.
- Buttons `scale(0.97)` on `:active`. Never animate from `scale(0)`; start at 0.95 with opacity 0.
- Popovers scale from their trigger (`transform-origin`); modals stay centered.
- Transitions (interruptible) over keyframes for anything triggered rapidly. `@starting-style` for entry.
- Animate only `transform`, `opacity` (plus `clip-path`, `filter` when smooth). Blur ≤ 20px.
- Stagger 30–80ms, non-uniform, never blocking interaction. One authored moment per page beats scattered effects.
- Gate hover effects with `@media (hover: hover) and (pointer: fine)`. Respect `prefers-reduced-motion`: keep fades, drop movement.
- Springs for gestures and anything interruptible (`{type:'spring', duration:0.5, bounce:0.2}`), velocity-based dismiss (> ~0.11 px/ms).
- Review motion in slow motion and again the next day.

## 7. States and polish
- Design hover, focus, active, disabled, loading, empty, error and real-content states.
- Copy in the client's own words; buttons name their action; errors name the problem and the fix.
- Load only the fonts and weights used; no layout shift on load; images sized and lazy-loaded.
- Every brief requirement findable within seconds.

## 8. Recommended stack for client sites
- **Marketing sites:** Astro or Next.js, plain CSS or Tailwind with design tokens, Motion (motion.dev) or GSAP, Lenis for smooth scroll only where the brand needs it.
- **Components:** Base UI / Radix primitives, Sonner (toasts), Vaul (drawers). Use `pick-ui-library` before adding anything.
- **Booking and payments:** Stripe Checkout / Payment Links, Cal.com embed. Never hand-roll payment forms.
