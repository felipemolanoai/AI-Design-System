# ADR-001 · Alcance y principios

## Estado

Proposed.

Author: Felipe Molano.

## Contexto

AI Design System supports HealthCare App, a single-brand web application for personal health. The application includes a dashboard for health data and metrics, as well as other health-management and assistant experiences. Its interface is built with React, project-owned components, Tailwind CSS for styling, and Tabler Icons.

The initial [design system audit](../audit.md) inventories `Badge`, `Button`, `Card`, and `Input`. It also records direct Tailwind color and spacing choices and a small set of semantic color tokens. The assistant screen reviewed in section 5 reuses all four components, but also defines colors, dimensions, and compositions directly. The audit did not find copied component implementations or unsupported component names or props in that screen.

We need a shared, checkable direction for people and agents creating future interfaces. The existing audit and the `antes` branch preserve the baseline before these rules; they do not establish that the system already meets the proposed principles.

## Decisión

The proposed scope is the single-brand React web experience for HealthCare App, including its dashboard, screens, shared foundations, components, and documentation. Native applications and multi-brand support are outside this ADR's current scope. Tailwind remains the styling mechanism, Tabler Icons the icon source, and reusable UI components are maintained in this project rather than imported from a component library.

We propose five principles for new or changed design-system and application work:

1. **Semantic visual tokens.** Every color, spacing value, and corner radius used by a component or screen must resolve to a project-defined semantic token. Tailwind utilities are acceptable when they consume those tokens; direct palette names, default spacing or radius steps, and arbitrary values for these properties are not substitutes. Review the token definitions and the classes or styles used in the change.
2. **Reuse before duplication.** When an existing project component satisfies a UI need, screens must use it rather than recreate its markup and behavior. If no component fits, document the gap and compose or propose an appropriate reusable component instead of claiming one already exists. Review imports and implementations against the component inventory.
3. **Document component contracts.** Each new or changed public component must document its name, supported props, variants, sizes, defaults, and relevant states; unsupported variants must not be presented as available. Verify the documentation against the exported TypeScript API and examples.
4. **Design for accessible use.** WCAG 2.2 AA is the accessibility target for new or changed UI. Review keyboard operation, visible focus, accessible names, and text and non-text contrast for the affected states, and record the checks and any unresolved findings with the change. Passing these checks alone does not establish full WCAG conformance.
5. **Support responsive layouts and consistent icons.** New or changed screens must be usable at narrow and wide viewport widths without losing content or requiring page-level horizontal scrolling; intentionally scrollable regions must remain operable. Use Tabler Icons, hide decorative icons from assistive technology, and give icon-only controls an accessible name. Review both viewport widths and icon semantics.

## Consecuencias

- New work has reviewable rules for styling, component reuse, public APIs, accessibility, responsive behavior, and icons. Designers, engineers, and agents can evaluate the same evidence in a change.
- Existing raw Tailwind values and arbitrary dimensions identified in the audit remain part of the baseline; this ADR does not change code or assert current compliance. Semantic tokens and any missing component documentation must be defined before the corresponding proposed rules can be satisfied.
- The token rule requires a semantic mapping and may limit direct use of Tailwind defaults. Teams must maintain these mappings as the interface and the dashboard grow.
- WCAG 2.2 AA is a target, not a conformance claim. Keyboard, focus, contrast, and responsive checks add review work; a complete accessibility evaluation requires more than the checks listed here.
- The `antes` branch remains an unchanged reference for comparing future rule-guided work with the audited baseline.
