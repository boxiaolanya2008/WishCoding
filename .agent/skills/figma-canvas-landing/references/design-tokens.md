# Design Tokens (observed)

Source: winc.si landing page and its compiled CSS (`Base.*.css`), retrieved 2026-12-15. Values are recorded facts for reuse with attribution; do not copy their ruleset.

## Core palette

| Token | Value | Use |
|---|---|---|
| paper | `#f7f6f1` | canvas background |
| ink | `#1a1a18` | text, guide-line base |
| soft | `#5f5f59` | muted text |
| rule | ink 14% over transparent | hairline borders |
| card | paper 70% mixed with white | card background |

## Accent palette

| Token | Value | Typical use |
|---|---|---|
| blue | `#2f4fb8` | selection frames, dimension labels, links |
| deep | `#1e2f7e` | dark accents |
| red | `#cf3f2c` | guide lines, big numbers |
| maroon | `#8e2a24` | deep red accents |
| ochre | `#d9a532` | warm accents, tags |
| green | `#4c7e37` | positive markers |
| olive | `#8c9b3c` | chart/secondary |
| pink | `#de7c93` | soft accent |
| violet | `#6b55b3` | tertiary markers |
| pine | `#2f5a2e` | dark green |
| rust | `#b5652a` | warm secondary |

## Type stacks

- Serif (headings + body): `"Newsreader Variable", "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", "Noto Serif SC", Georgia, serif`
- Mono (labels, hashes, dims, file trees): `"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`

## Texture and geometry

- Hatch band: `repeating-linear-gradient(135deg, ink-12% 0 1px, transparent 1px 7px)`
- Guide lines: 1px solid red at ~50% opacity
- Card radius: 14–20px; small chips 4–6px; selection frame corner handles 7px
- Selection frame: 1.3px blue border, inset about -7px around the element

## Observed animation signatures

- Reveal easing: `cubic-bezier(.33,1,.68,1)`, duration ~0.46s
- Entrance: opacity 0 → 1 with slight scale (0.95–0.97 → 1)
- Sweep light-up: `clip-path: inset(0 100% 0 0)` → `inset(0)` over ~0.46s
- Progress fill: width 0 → target via CSS variable, keyed to reveal