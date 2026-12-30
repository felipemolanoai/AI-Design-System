# ADR-001 · Alcance y principios

## Estado

- **Status:** Accepted
- **Status date:** 2026-12-29
- **Created:** 2026-12-29
- **Author:** Felipe Molano

Every ADR records its author, creation date, current status, and the date that status was last decided, using the `YYYY-MM-DD` format. The status date records the decision; it is not necessarily the date a pull request is merged.

## Contexto

AI Design System supports HealthCare App, a single-brand web application for personal health. The application includes a dashboard for health data and metrics, as well as other health-management and assistant experiences. Its interface is built with React, project-owned components, Tailwind CSS for styling, and Tabler Icons.

The initial [design system audit](../audit.md) inventories `Badge`, `Button`, `Card`, and `Input`. It also records direct Tailwind color and spacing choices and a small set of semantic color tokens. The assistant screen reviewed in section 5 reuses all four components, but also defines colors, dimensions, and compositions directly. The audit did not find copied component implementations or unsupported component names or props in that screen.

We need a shared, checkable direction for people and agents creating future interfaces. The existing audit and the `antes` branch preserve the baseline before these rules; they do not establish that the system already meets the principles.

## Decisión

The scope is the single-brand React web experience for HealthCare App, including its dashboard, screens, shared foundations, components, and documentation. Native applications and multi-brand support are outside this ADR's current scope. Tailwind remains the styling mechanism, Tabler Icons the icon source, and reusable UI components are maintained in this project rather than imported from a component library.

We adopt five principles for new or changed design-system and application work:

1. **All visual values come from tokens.** [`tokens/tokens.json`](../../tokens/tokens.json) is the source of truth for design-controlled colors, spacing, typography, radii, borders, dimensions, shadows, and icon sizes. Palette colors, hex values, arbitrary Tailwind values, and hard-coded visual numbers belong in the token definitions, not scattered across components or screens. Tailwind utilities may be used when they consume project tokens.
2. **Components use semantic tokens and a common vocabulary.** Components consume semantic tokens rather than primitive palette or scale values. Their public APIs use a shared vocabulary: `variant` for visual treatment, `size` for component size, `tone` for semantic intent, and `padding` for internal spacing. Component-specific props and supported values must be documented; a new name or meaning must be added to the vocabulary rather than invented silently. Docs, Storybook, exported types, defaults, and states must agree.
3. **Screens compose AI Design System components.** Screens use project components for UI and interactions. Semantic HTML and classes for layout are allowed for composition, but screens do not recreate component styling or pass `className` to project components. When a required component is missing, document the gap and add or propose it in the design system. Each new or changed screen needs a Storybook story with representative states; review it at widths of 320 and 1280 CSS pixels, including intentional scroll regions.
4. **Aim for WCAG 2.2 AA.** New and changed UI must target WCAG 2.2 AA. Controls need accessible names, keyboard operation, visible focus, adequate target size, and applicable contrast; states must not rely on color alone. Check each affected story and record results and unresolved findings. These checks do not establish full WCAG conformance.
5. **Build components with our technology.** Components are maintained in this repository using React and Tailwind, without a third-party UI component library. Icons come from Tabler Icons; decorative icons are hidden from assistive technology and icon-only controls have accessible names.

### Comprobación de los principios

| Principle | Reviewing code | In Storybook |
| --- | --- | --- |
| 1. Visual tokens | Trace visual values to centralized tokens; flag direct values. | — |
| 2. Semantic tokens and vocabulary | Check component tokens and props against the documented vocabulary. | Check documented props, variants, defaults, and states. |
| 3. Screen composition | Check project component imports, layout-only classes, and no `className` props. | Check usage and screen layouts at 320 and 1280 px. |
| 4. Accessibility | Check names, labels, and state cues in the implementation. | Check contrast, keyboard, focus, and target size per story. |
| 5. Own components and icons | Check dependencies and imports for UI libraries and non-Tabler icons. | — |

For contrast, check at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for applicable UI boundaries, state indicators, and essential graphics, subject to WCAG exceptions. Target-size checks must use the WCAG 2.2 AA criteria and their exceptions. Responsive checks must verify that content and controls remain available without page-level horizontal scrolling and that intentional scroll regions remain operable.

A check is pending if the relevant story, token definition, vocabulary, documentation, or evidence is missing; it must not be marked as passed by assumption. The primitive layer is in `tokens/tokens.json`. Storybook reads those values for its samples, and Tailwind consumes the selected primitives through `tokens/tailwind-theme.js`. Some semantic colors still live in `src/index.css` and are pending migration. The four audited components have stories. A screen story for `antes` remains pending.

## Consecuencias

- New work has reviewable rules for styling, component reuse, public APIs, accessibility, responsive behavior, and icons. Designers, engineers, and agents can evaluate the same evidence in a change.
- Existing raw Tailwind values, direct screen styling, and `className` props identified in the audit remain part of the baseline; accepting this ADR does not change code or assert current compliance. Semantic tokens, a documented prop vocabulary, component documentation, and screen stories must be completed as needed before the corresponding checks can pass.
- The token rule requires a semantic mapping and may limit direct use of Tailwind defaults. Teams must maintain these mappings as the interface and the dashboard grow.
- WCAG 2.2 AA is a target, not a conformance claim. Keyboard, focus, contrast, and responsive checks add review work; a complete accessibility evaluation requires more than the checks listed here.
- The `antes` branch remains an unchanged reference for comparing future rule-guided work with the audited baseline.
