# UI Inspection Protocol

Inspect source and rendered behavior where available. Identify:

- component ownership and reuse boundaries
- theme and design-token source of truth
- layout constraints and responsive breakpoints
- state ownership and lifecycle
- navigation and back behavior
- loading, error, empty, and disabled states
- accessibility labels, focus, contrast, touch targets, and keyboard behavior
- localization and text expansion
- supported platform/API versions

Compare against current project conventions and platform documentation when claims depend on external framework behavior.

## Inspection sequence

1. **Find the design system.** Tokens, theme, component library, and their versions.
2. **Find a comparable screen.** Reuse its structure before inventing new layout.
3. **Trace state.** Who owns it, when it initializes, what renders for each state.
4. **Check navigation.** Entry, back behavior, deep links where supported.
5. **Check input modes.** Touch, mouse, keyboard, assistive technology.
6. **Check content.** Localization, long strings, right-to-left if supported.
7. **Render.** Use previews, emulators, or the running app; record what was checked.

## Accessibility record

| Check | Method | Result |
|---|---|---|
| Labels and roles | Source + rendered | |
| Focus order | Keyboard / screen reader | |
| Contrast | Tool or design token values | |
| Touch target size | Measured or token values | |
| Motion / animation | Settings respected | |

## Platform caveats

- Behavior can differ by OS version and form factor.
- Framework components change between versions; verify against the project's actual dependency.
- A component's presence in the dependency does not mean the project has adopted its latest API.

## Evidence

Record paths inspected, screenshots or previews viewed, and tests run. A claim of visual correctness without a rendered check is unverified.
