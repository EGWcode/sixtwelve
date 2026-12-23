# sixtwelve — design system (from brand kit v1.0)

## World
06:12, the minute before first light, seen through a precision instrument. Black room, one machined chrome object, the brand's ripple rings spreading from it. Bone is the light, Signal lime the single spark.

Signature move: **the chrome sculpture in the ripple field.** A liquid chrome form (Three.js, custom noise displacement) sits in concentric rings taken from the brand's ripple pattern; moving or clicking sends a ripple through them. A Signal-lime light strip shows only as a reflection in the chrome.

Mode: Persuade + Experience. Bold in the hero and the work, quiet and exact elsewhere.

## Type
| Role | Family | Notes |
|---|---|---|
| Display | Aeonik Pro Bold (licensed) → Manrope 800 stand-in | Sentence case, tracking -0.045 to -0.06em, line-height .9 |
| Wordmark | Same, lowercase "sixtwelve®" | Letters rise in on load |
| Text / UI | Inter 400/500/600 | 17px / 1.6 |
| Data | JetBrains Mono 500, 12px caps | Timecodes, labels, meta only |

## Color
| Token | Value | Use |
|---|---|---|
| Onyx | #000000 | Ground |
| Charcoal | #0b0b0c / #121214 | Bands (services, contact) |
| Bone | #f5f5f5 | Text on dark, light band (process) |
| Mute | #a6a6a6 | Secondary text on dark (8.6:1) |
| Graphite | #6b6b6b | Meta only, never body text on black |
| Signal | #d7ff3c | Focus, selection, CTA fill on hover, status pulse, Concept tag, the floating "Book a consultation" button, the contact form's corner marks, its "Send inquiry" button and the full stop in "Let's build what's next." Chosen chips in the form go bone, so Signal marks the one action |
| Silver | gradient #fafafa → #7c7e83 | Hero line two, chrome |

## Patterns (brand kit)
Ripple → hero rings. Line wave → dotted canvas behind the statement. Cross grid/dot grid → work and viewer backgrounds. Halftone → contact band and quiz panel.

## Shape and space
Square corners on frames, buttons and chips; circles only for the cursor, plus buttons and the compare handle. 4px base spacing; sections clamp(96px, 13vw, 200px); content max 1440px.

## Motion
ease-out cubic-bezier(.23,1,.32,1), ease-io cubic-bezier(.77,0,.175,1). Press scale(.97). One authored moment per section: hero intro (06:12 counter then type rise), statement word-light, work frames unclip + phone parallax, process line draw, footer wordmark rise. Reduced motion: no intro, no smooth scroll, static WebGL frame, fades only.
