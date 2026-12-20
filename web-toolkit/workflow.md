---
name: sixtwelve-site-workflow
description: Use when building, redesigning or refining any client website or landing page for sixtwelve: research, plan, design, build, then inspect, test and refine in a real browser until it meets agency quality.
---

# sixtwelve website workflow

Never call a site finished because the code runs. A page is done only when it has been seen in a real browser at every size and passes every check below.

## Tools this workflow expects
- Skills: `impeccable` (Paul Bakaus) and Emil Kowalski's skills (`emil-design-eng`, `animate`, `review-animations`, `ui-research`, `prototype`, `break-ui`, `fix-layout-shift`, `pick-ui-library`, `learn-taste`).
- Playwright MCP (`browser_*` tools) and the Playwright kit in `/mnt/project-files/web-toolkit/playwright-kit/`.
- Figma connector (`get_design_context`, `get_screenshot`, `get_variable_defs`) when the client has Figma files.
- References: `/mnt/project-files/web-toolkit/design-references.md` and `design-principles.md`.
If a skill or tool is missing, say so and run `/mnt/project-files/web-toolkit/setup.sh`.

## 1. Research
- Read the brief. Write down audience, goal of the page, required content, constraints and what the client already has (logo, photos, copy, Figma).
- Pick 5–8 references from `design-references.md` and the galleries that match the **mode** (Persuade, Operate, Read, Experience) and the client's industry. For each, note one specific thing to take (a type pairing, a transition, a section rhythm), never the whole look.
- Use `ui-research` for any tricky component (pricing table, booking flow, nav).

## 2. Plan
- Run `impeccable init` to write `PRODUCT.md` (product truth), then `impeccable shape` for the surface.
- Choose the **world** and one **signature move**. Write `DESIGN.md`: type roles and families, color roles with contrast checked, spacing scale, radius/shadow rules, motion tokens (easing, durations), component list.
- Check the anti-slop list in `design-principles.md` against the plan before any code.

## 3. Design
- If Figma exists: pull frames with the Figma connector (`get_design_context`, `get_screenshot`, `get_variable_defs`) and map variables to tokens. The Figma frame is the reference to match.
- If not: build a static comp of the hero and one key section first (`prototype` for 2–3 variants), screenshot at 1440 and 390, and pick one before building the rest.

## 4. Develop
- Production structure: semantic HTML, design tokens as CSS variables, components, no inline magic numbers.
- Read `impeccable/reference/craft-floor.md` before UI edits. Follow `emil-design-eng` for every interaction and `pick-ui-library` before adding a dependency.
- Real content and real images; no lorem ipsum in anything shown to a client.

## 5. Inspect
- Start the dev server. With Playwright MCP: `browser_navigate`, `browser_resize` to 1440×900, 834×1112 and 390×844, `browser_take_screenshot` of every major page, and look at each screenshot yourself.
- Or run the kit: `PAGES="/,/work,/contact" BASE_URL=http://localhost:PORT npx playwright test`, then open the `shots/` PNGs.
- Compare against the Figma frame or chosen comp side by side.

## 6. Test
- Kit `site-audit.spec.ts`: console and network errors, horizontal overflow, broken internal links, one h1, alt text, focus visibility, reduced motion, small tap targets.
- Click through navigation, menus, dropdowns, forms (valid and invalid input), booking and payment flows in test mode.
- `impeccable detect <url>` for slop and contrast; `impeccable audit` for accessibility, performance, responsive; `break-ui` with worst-case content; `fix-layout-shift` on slow network.

## 7. Refine
- `impeccable critique` for a scored review, then fix in priority order (P0 to P3).
- Spacing, hierarchy and type with `impeccable layout` / `typeset`; motion with `review-animations` and `interrupt-ui`.
- `impeccable polish` as the final pass.

## 8. Repeat
- Re-run steps 5–7 after every batch of fixes until: zero console/network errors, no overflow at any size, detector clean or every finding explained, critique has no P0/P1, and the screenshots hold up next to the references.
- At the end, run `learn-taste` so corrections become rules in `DESIGN.md`.
- Report to the client with screenshots at three sizes, what was tested and what remains.
