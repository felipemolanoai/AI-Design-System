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

1. **Semantic visual tokens.** Every color, spacing value, and corner radius used by a component or screen must resolve to a project-defined semantic token. Tailwind utilities are acceptable when they consume those tokens; direct palette names, default spacing or radius steps, and arbitrary values for these properties are not substitutes. Review the token definitions and the classes or styles used in the change.
2. **Reuse before duplication.** When a project component already supports the required purpose, semantics, behavior, and states, screens must import and use it rather than recreate its implementation. If no existing component supports them, record the gap in the change and compose or propose a reusable component.
3. **Document component contracts.** Each new or changed public component must document its name, props, variants, sizes, defaults, and relevant states. Mark categories that do not apply as such, and do not document unsupported options. Documentation and Storybook examples must agree with the exported TypeScript API.
4. **Design for accessible use.** WCAG 2.2 AA is the accessibility target. For each new or changed UI state, keyboard users must be able to reach and operate controls with visible focus; controls must have accessible names; and applicable text, control, and graphic contrast must meet WCAG 2.2 AA thresholds. Record the checks and unresolved findings with the change. These checks do not establish full WCAG conformance.
5. **Support responsive layouts and consistent icons.** Each new or changed screen must have a Storybook story with representative content and states. At viewport widths of 320 and 1280 CSS pixels, content and controls must remain available without page-level horizontal scrolling; intentionally scrollable regions must remain operable. Use Tabler Icons, hide decorative icons from assistive technology, and provide an accessible name for icon-only controls.

### Comprobación de los principios

| Principle | How to check it |
| --- | --- |
| 1. Semantic visual tokens | **Code:** trace every color, spacing, and radius declaration in the changed components or screens, including Tailwind utilities and arbitrary values, to a project-defined semantic token. Flag direct palette colors and default spacing or radius steps. |
| 2. Reuse before duplication | **Code:** compare the changed screen's markup and imports with the component inventory and APIs. For each equivalent component, check that it is imported and used; if none meets the required purpose, semantics, behavior, and states, check that the gap is documented in the change. |
| 3. Document component contracts | **Code and Storybook:** compare exported types and defaults with the component documentation; check that props, variants, sizes, defaults, and states match, or are marked not applicable. Open the component's Storybook examples and verify that documented options render as described. |
| 4. Design for accessible use | **Code and Storybook:** inspect accessible names and state semantics in code. In Storybook, navigate and operate each affected state with a keyboard and check visible focus. Resolve the actual foreground and background colors from the implementation, then calculate contrast: at least 4.5:1 for normal text and 3:1 for large text, and 3:1 for applicable UI boundaries, state indicators, and essential graphics, subject to WCAG exceptions. Record results and unresolved findings in the change. |
| 5. Support responsive layouts and consistent icons | **Storybook and code:** view each changed screen story at 320 and 1280 CSS pixels; check content, controls, page-level overflow, and keyboard operation of intentional scroll regions. Inspect imports and accessibility attributes to verify Tabler icons, decorative `aria-hidden` icons, and names for icon-only controls. |

A check is pending if the relevant story, token definition, documentation, or evidence is missing; it must not be marked as passed by assumption. The repository currently has stories for the four audited components, but no screen story for `antes`.

## Consecuencias

- New work has reviewable rules for styling, component reuse, public APIs, accessibility, responsive behavior, and icons. Designers, engineers, and agents can evaluate the same evidence in a change.
- Existing raw Tailwind values and arbitrary dimensions identified in the audit remain part of the baseline; accepting this ADR does not change code or assert current compliance. Semantic tokens, missing component documentation, and screen stories must be added as needed before the corresponding checks can pass.
- The token rule requires a semantic mapping and may limit direct use of Tailwind defaults. Teams must maintain these mappings as the interface and the dashboard grow.
- WCAG 2.2 AA is a target, not a conformance claim. Keyboard, focus, contrast, and responsive checks add review work; a complete accessibility evaluation requires more than the checks listed here.
- The `antes` branch remains an unchanged reference for comparing future rule-guided work with the audited baseline.
