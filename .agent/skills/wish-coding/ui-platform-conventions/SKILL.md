---
name: ui-platform-conventions
description: Maintain the repository's actual UI architecture, design system, accessibility, and platform-specific interaction conventions.
---

# UI and Platform Conventions

> **Paradigm — Wish Coding (许愿式编程)**: User-facing wishes must satisfy platform and accessibility conventions; this skill inspects them before acceptance.

## Purpose

Ensure interface changes follow the project's real component system and platform conventions rather than generic visual assumptions.

A UI change that "looks fine" can still violate the design system, accessibility, navigation, localization, or platform lifecycle rules.

## When to use

Use when a change touches:

- screens, components, or navigation;
- design tokens, themes, typography, spacing, or color;
- interaction states (loading, error, empty, disabled);
- accessibility semantics, focus, or input modes;
- platform-specific lifecycle or responsive behavior.

Do not introduce a new design system, component library, or visual language without explicit direction.

## Required discovery

Inspect UI entry points, design tokens, component libraries, navigation, state management, theme configuration, accessibility practices, platform targets, and screenshot/UI tests. Read all skill-owned supporting files.

## Workflow

1. Identify the actual UI framework and supported platform versions.
2. Locate design tokens, typography, shapes, spacing, colors, and component primitives.
3. Inspect existing screens that implement similar behavior.
4. Trace state, lifecycle, navigation, loading, error, and empty states.
5. Check accessibility, localization, responsive behavior, and input modes.
6. Implement using existing primitives unless a justified gap exists.
7. Validate with available UI tests, previews, or device checks.

### Review focus

- **Tokens first** — use the project's tokens, not hardcoded values.
- **Reuse** — find an existing primitive before creating a new one.
- **States** — every interactive element has loading, error, empty, and disabled behavior where relevant.
- **Accessibility** — labels, roles, focus order, contrast, touch targets, keyboard traversal.
- **Content** — localization and long text; do not hardcode strings that the project localizes.

## Supporting material

- [UI inspection protocol](references/ui-inspection.md)
- [Accessibility and interaction checklist](checklists/ui-quality.md)

## Output

Changed components, which primitives and tokens were used, state coverage, accessibility checks, and verification evidence (tests, previews, device checks actually performed).

## Constraints

Do not claim a component is official or available without checking the project's dependency/API version. Do not introduce a parallel design system casually.

## Failure modes

| Failure | Response |
|---|---|
| Component missing from library | Check version; propose justified gap |
| Visual mismatch | Compare tokens and existing screens |
| Accessibility unverified | State it; do not claim compliance |
| No UI test available | Perform a manual check and record it |

## Completion criteria

The change uses existing primitives and tokens, covers relevant states and accessibility, and was verified with whatever means the project provides.

## Complete skill directory

This skill includes supporting material. Read this `SKILL.md`, [references/ui-inspection.md](references/ui-inspection.md), and [checklists/ui-quality.md](checklists/ui-quality.md) before applying the workflow. Enumerate and read all relevant files in this entire skill directory; do not assume this entry point is sufficient.
