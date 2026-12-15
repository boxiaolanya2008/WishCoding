# UI Quality Checklist

- [ ] Existing design tokens and components reused appropriately.
- [ ] State and lifecycle behavior are explicit.
- [ ] Loading, error, empty, and disabled states are handled.
- [ ] Accessibility semantics and focus behavior are correct.
- [ ] Layout works at supported sizes and orientations.
- [ ] Localization and long content are considered.
- [ ] Interaction feedback and navigation are consistent.
- [ ] UI tests, previews, or device checks are executed where available.

## Additional checks

- [ ] No hardcoded colors, spacing, or typography outside the token system.
- [ ] Interactive elements have visible focus and adequate target size.
- [ ] Text remains readable at the project's supported font scaling.
- [ ] Destructive actions are confirmed or reversible as the project expects.
- [ ] Animations respect reduced-motion settings where supported.
- [ ] Error messages are actionable and not only codes.

## Verification record

```
Screens / components:
States checked: loading / error / empty / disabled
Sizes checked:
Input modes checked:
Accessibility checks:
Evidence: previews, tests, device checks
Not verified:
```
