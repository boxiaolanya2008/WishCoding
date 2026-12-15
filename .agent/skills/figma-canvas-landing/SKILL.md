---
name: figma-canvas-landing
description: Build Figma-canvas-style landing pages — cream paper, red guide lines, hatch margins, selection overlays with dimension labels, collaborator cursors, and staged sweep-reveal animation. Tokens verified against winc.si on 2026-12-15.
---

# Figma Canvas Landing Style

> **Paradigm — Wish Coding (许愿式编程)**: a one-sentence wish ("make a page like winc.si") becomes a token-verified, screenshot-checked page through this skill.

## Purpose

Reproduce the editorial Figma-canvas landing aesthetic: the page looks like a design tool canvas where content is being drawn, selected, and annotated live. Verified against a real reference site (winc.si, retrieved 2026-12-15) — token values recorded in [references/design-tokens.md](references/design-tokens.md).

## When to use

- A wish asks for a landing/intro page in this style, or names winc.si / "Figma 画布风" as reference.
- Extending an existing page that already uses this style.

Do not use for: app UIs, dashboards, or any page where the canvas metaphor would hurt usability.

## Inputs

The reference site (URL), the content to present, and brand constraints if any. If no reference is given, use the recorded tokens as the default baseline.

## Workflow

1. **Extract tokens, do not guess.** Open the reference, download its CSS, and pull the real values: paper/ink colors, accent palette, serif + mono font stacks, hatch gradient, card radius, animation easings. Record them with source URL and retrieval date in [references/design-tokens.md](references/design-tokens.md). Colors and font names are facts; never copy their CSS ruleset verbatim — write your own rules with those values.
2. **Scaffold the canvas.** Cream paper background; fixed decoration layer: red guide lines (1px, ~50% opacity), hatch bands (135deg, ink 12%, 1px lines / 7px gap); content column offset right of the left guide; top toolbar icons.
3. **Selection overlays.** `.selbox` wrapper: 1.3px blue frame inset -7px with 4 corner handles (7px white squares), dimension label chip below (mono, blue bg, white text). Frame + label appear with a delay after the element reveals, as if a collaborator just selected it.
4. **Collaborator cursors.** 2–4 fixed-position SVG arrow cursors with name tags (colored, rounded tag). Gentle infinite drift keyframes, staggered negative delays. `pointer-events:none` always.
5. **Staged reveal.** Every content element gets `.rv` (opacity 0, translateY + slight scale-down) and an IntersectionObserver adds `.in`. Use the reference easing `cubic-bezier(.33,1,.68,1)` at ~0.46s. Stagger siblings by 90–220ms via transition-delay. Progress bars fill via width transition with a delay after reveal.
6. **Verify with screenshots.** Render the page headless (Playwright + system Edge/Chrome), screenshot at 5 scroll positions, wait ~1.4s per stop for reveals, and inspect each frame. Run [checklists/style-match.md](checklists/style-match.md).

## Quality gates

- [ ] Every color/font value traced to the recorded token table, not memory.
- [ ] Selection frames animate in *after* their element (delay ≥ 0.4s).
- [ ] Cursors never intercept clicks (`pointer-events:none`).
- [ ] Reveal easing matches the reference curve; siblings staggered.
- [ ] Headless screenshots at 5 scroll positions inspected, no overlap or clipped labels.
- [ ] No third-party CSS copied verbatim; only token values reused with attribution.

## Failure modes

| Failure | Response |
|---|---|
| Dimension label overlaps text below | Add bottom margin ≥ label offset + gap to the selected element |
| Reveal elements invisible in screenshots | IntersectionObserver threshold too high, or screenshot taken before transition finished |
| Guide lines misalign on resize | Use fixed percentages or calc() off the content margin, never hardcoded px |
| Tokens drift from reference | Re-download, re-record with new retrieval date, update the token file |

## Safety

Reference sites are for study: reuse observed *values* (colors, fonts, timings) with source and date recorded; never ship their markup, CSS rules, images, or fonts. Do not claim pixel-parity without screenshot evidence.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md` and the complete supporting files [references/design-tokens.md](references/design-tokens.md), [references/animation-recipes.md](references/animation-recipes.md), and [checklists/style-match.md](checklists/style-match.md) before applying the workflow. When additional files are added, enumerate and read the relevant files in this entire skill directory; do not assume this entry point is sufficient.