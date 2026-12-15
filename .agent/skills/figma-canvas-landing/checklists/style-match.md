# Style Match Checklist

Run after building or modifying a page in this style.

## Token fidelity

- [ ] Background, ink, muted, guide, selection, and accent colors match the recorded token table.
- [ ] Heading/body serif stack and mono stack match the token table.
- [ ] Hatch gradient angle, line width, and gap match (135deg / 1px / 7px).

## Interaction fidelity

- [ ] Selection frames + dimension labels appear after their element, not with it.
- [ ] Cursors drift continuously and never block clicks.
- [ ] Reveal easing is the reference curve; sibling stagger present.
- [ ] Progress fills are gated on reveal.

## Screenshot verification

- [ ] Headless browser screenshots at 5 scroll positions (0%, 25%, 50%, 75%, 100%).
- [ ] ~1.4s wait per stop so transitions complete before capture.
- [ ] Each frame inspected: no overlapping labels, no clipped text, no invisible `.rv` elements.
- [ ] Record: date, browser, viewport, page height, frame results.

## Provenance

- [ ] Token file carries source URL + retrieval date.
- [ ] No third-party markup/CSS/assets shipped; only values reused.