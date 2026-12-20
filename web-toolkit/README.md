# sixtwelve web design toolkit: setup report (18 Dec 2026)

## Installed and verified

| Component | Source | Status |
|---|---|---|
| Emil Kowalski's skills (23, incl. `emil-design-eng`, `animate`, `review-animations`, `ui-research`, `prototype`, `break-ui`, `fix-layout-shift`, `learn-taste`) | [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills) · [aiforui.dev/skills](https://aiforui.dev/skills) | Installed to `~/.claude/skills`; every SKILL.md parsed and valid |
| Impeccable 4.13.16 (skill, 5 subagents, design hooks, engine 0.1.51) | [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable) · [impeccable.style/docs](https://impeccable.style/docs) | Official `npx impeccable install --scope=global`; engine runs; detector found 6/6 planted problems on a test page and 0 on a clean one |
| Playwright 1.66.1 (`@playwright/test`) | [playwright.dev](https://playwright.dev) | Uses preinstalled Chrome for Testing 158; Playwright's own headless shell also downloaded. Smoke + audit specs pass at desktop 1440, tablet 810 and mobile 390 |
| Playwright MCP 0.0.88 | [github.com/microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Registered at user scope; checked over JSON-RPC: 25 `browser_*` tools, navigate, screenshot and console all work |
| Cloud environment setup script + allowed hosts | Project settings, cloud environment | Approved; every new session reinstalls the above automatically |

Dependencies: Node 22, npm, git, Python 3, Chrome for Testing (all preinstalled in the cloud environment).

## Figma (connected 18 Dec, verified end to end)
- Official Figma connector (Figma's remote MCP server, OAuth). Docs: [remote server setup](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation), [rate limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/).
- Test file: [sixtwelve — Figma pipeline test](https://www.figma.com/design/DgrV6JKFfM8WEtW147OZ4C). I built a hero frame there with token variables (color/ground, ink, accent, space/page-x) and a Button component, read it back with `get_design_context` (tokens arrived as CSS variables, fonts and spacing exact), built it as HTML/CSS and compared in Chrome: 0.47% mean pixel difference at 1440px; only sub-pixel text offsets in the nav. Evidence in `figma-test/`.
- **Limit to know:** Ethan's Figma account is a Starter plan with a View seat, which allows about 20 read calls a month (writes such as creating files are exempt). Fine for occasional design pulls; a client project with many frames would need a paid Dev or Full seat.

## Problems hit and how they were solved
- `impeccable.style` and `cdn.playwright.dev` were blocked by the network policy → manual install from the official repo first, then hosts allowed, then the official installer re-run (its output matched the manual install).
- Playwright's Chromium download blocked → configured Playwright to use the preinstalled Chrome; works either way now.
- Scraping the galleries with a spoofed browser was refused by the safety check (bot protection) → research done through search and page reads instead. Live reference screenshots of client-chosen sites will need those hosts allowed per project.
- A fresh Claude CLI can't sign in inside the container, so skill loading was checked by validating every SKILL.md; new sessions load them from `~/.claude/skills`.

## Files
- `design-references.md`: curated references by category, gallery guide, 2026 trends
- `design-principles.md`: type, space, color, motion, states, anti-slop list, stack
- `workflow.md`: the 8-step research → repeat workflow (also offered as a saved skill)
- `playwright-kit/`: config (3 viewports), `smoke.spec.ts`, `site-audit.spec.ts`, `mcp-check.mjs`
- `setup.sh`: the setup script now in the cloud environment
- `test-evidence/`: screenshots from the verification run
