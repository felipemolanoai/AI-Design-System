# Design system audit

Source review of the four reusable components in `src/components/` at commit `7b954d8`. Line references use that snapshot.

## 1. Component inventory

| Component | Variants and states | Sizes and defaults |
| --- | --- | --- |
| `Badge` | `tone` accepts `neutral`, `info`, `success`, `warning`, `danger`. | `size` accepts `sm`, `md`. Defaults are `neutral` and `sm`. |
| `Button` | `variant` accepts `primary`, `secondary`, `ghost`, `danger`. It supports an optional leading icon, native disabled behavior, and visible keyboard focus. | `size` accepts `sm`, `md`, `lg`. Defaults are `primary` and `md`. |
| `Card` | `variant` accepts `outlined`, `tinted`. | `padding` accepts `sm`, `md`, `lg`. Defaults are `outlined` and `md`. |
| `Input` | The field has normal, invalid, focused, and disabled treatments. It also supports native attributes such as `required` and `readOnly`. | `size` accepts `sm`, `md`, `lg`. Defaults are `md` and HTML `type="text"`. |

## 2. Tailwind colors, spacing, and radii

| Component | Colors | Spacing and dimensions | Radius |
| --- | --- | --- | --- |
| `Badge` | Border / fill / text by tone: neutral `stone-300 / stone-100 / stone-800`, info `sky-200 / sky-50 / sky-900`, success `emerald-200 / emerald-100 / emerald-950`, warning `amber-300 / amber-100 / amber-950`, danger `red-200 / red-50 / red-900`. | `gap-1`. Small uses `px-2 py-0.5`. Medium uses `px-2.5 py-1`. | `rounded-full` |
| `Button` | Primary uses the `primary`, `on-primary`, `primary-outline`, `primary-hover`, and `primary-active` theme colors. Secondary uses white, `secondary-ink`, `secondary-outline`, and `emerald-50/100` on hover/press. Ghost uses transparent, `secondary-ink`, and `emerald-50` on hover. Danger uses the `danger`, `danger-hover`, and `danger-active` theme colors with white text and a transparent border. All variants share the `primary-outline` focus color and `opacity-50` when disabled. | `gap-2`. Small uses `min-h-9 px-3 py-1.5`. Medium uses `min-h-11 px-4 py-2`. Large uses `min-h-12 px-5 py-2.5`. Focus uses `outline-2 outline-offset-2`. The optional icon uses `size-[1.15em] shrink-0`. | `rounded-lg` |
| `Card` | Outlined uses `stone-300` and white. Tinted uses `emerald-200` and `emerald-50`. | `min-w-0`. Small uses `p-4`. Medium uses `p-5 sm:p-6`. Large uses `p-6 sm:p-8`. | `rounded-2xl` |
| `Input` | White fill, `stone-950` field text and label, `stone-500` placeholder and normal border, `emerald-700` normal focus outline, `stone-100` disabled fill, `stone-600` disabled text and hint, `red-700` invalid border and outline, and `red-800` error message. | `w-full min-w-0`, with `gap-1.5` in the wrapper. Small uses `min-h-9 px-3 py-1.5`. Medium uses `min-h-11 px-3.5 py-2`. Large uses `min-h-12 px-4 py-2.5`. Focus uses `outline-2 outline-offset-2`. | `rounded-lg` |

Pixel equivalents below assume a root font size of 16 px. Tailwind's spacing unit is `0.25rem` (4 px). These equivalent values change if the root font size changes. The `sm:` breakpoint starts at `40rem` (640 px under the same assumption).

| Component | Size | Minimum height | Horizontal padding, per side | Vertical padding, per side | Text size |
| --- | --- | --- | --- | --- | --- |
| Badge | sm | Content-based | 8 px | 2 px | 12 px |
| Badge | md | Content-based | 10 px | 4 px | 14 px |
| Button | sm | 36 px | 12 px | 6 px | 14 px |
| Button | md | 44 px | 16 px | 8 px | 14 px |
| Button | lg | 48 px | 20 px | 10 px | 16 px |
| Input | sm | 36 px | 12 px | 6 px | 14 px |
| Input | md | 44 px | 14 px | 8 px | 16 px |
| Input | lg | 48 px | 16 px | 10 px | 16 px |

| Component | Other dimensions in pixels |
| --- | --- |
| Badge | Gap between contents: 4 px. `rounded-full` uses a very large radius to form a pill and has no fixed pixel radius. |
| Button | Gap between label and icon: 8 px. Corner radius: 8 px. Border: 1 px. Focus outline and offset: 2 px each. The icon is `1.15em` square, about 16.1 px at 14 px text and 18.4 px at 16 px text. |
| Card | Padding on every side is 16 px for `sm`, 20 px for `md` and 24 px for `lg`. At the `sm:` breakpoint, `md` becomes 24 px and `lg` becomes 32 px. Corner radius: 16 px. Border: 1 px. |
| Input | Gap between label, field, and messages: 6 px. Corner radius: 8 px. Border: 1 px. Focus outline and offset: 2 px each. The field width is 100% of its container, so it has no fixed pixel width. |

## 3. Hard-coded values and locations

There are zero inline hex literals and zero explicit pixel dimensions in the four component files. The `px-*` utilities below refer to horizontal padding on Tailwind's spacing scale. The explicit CSS length in a component is the Button icon's `1.15em`.

| Source | Values written in the component |
| --- | --- |
| [Badge.tsx, lines 4–8](../src/components/Badge.tsx#L4-L8) | Stock Tailwind colors for all five tones. The exact border, fill, and text combinations are in section 2. |
| [Badge.tsx, lines 12–13](../src/components/Badge.tsx#L12-L13) and [line 30](../src/components/Badge.tsx#L30) | Direct padding and text-size utilities for both sizes. The shared styles fix the gap, radius, border, line height, and font weight. |
| [Button.tsx, lines 5–8](../src/components/Button.tsx#L5-L8) | Semantic theme colors alongside direct `white`, `transparent`, `emerald-50`, and `emerald-100` references. |
| [Button.tsx, lines 12–14](../src/components/Button.tsx#L12-L14), [lines 34–36](../src/components/Button.tsx#L34-L36), and [line 44](../src/components/Button.tsx#L44) | Direct heights, padding, text sizes, gap, radius, border, focus outline and offset, and disabled opacity. The icon size is the arbitrary value `size-[1.15em]`. |
| [Card.tsx, lines 4–5](../src/components/Card.tsx#L4-L5), [lines 9–11](../src/components/Card.tsx#L9-L11), and [line 27](../src/components/Card.tsx#L27) | Direct `stone-300`, `white`, `emerald-200`, and `emerald-50` references. Padding, minimum width, radius, and border are fixed utility choices. |
| [Input.tsx, lines 4–6](../src/components/Input.tsx#L4-L6) and [lines 37–39](../src/components/Input.tsx#L37-L39) | Direct field, placeholder, border, disabled, focus, and invalid colors. The same lines fix width, radius, outline width and offset, and the size-specific height, padding, and font size. |
| [Input.tsx, lines 45–46](../src/components/Input.tsx#L45-L46) and [lines 55–56](../src/components/Input.tsx#L55-L56) | Direct `gap-1.5` and label, hint, and error styling, including `stone-950`, `stone-600`, and `red-800`. |

The related hex literals are centralized in [src/index.css, lines 4–13](../src/index.css#L4-L13). The Button consumes these through its theme classes. In line order they are `primary #087f69`, `primary-hover #076c58`, `primary-active #055846`, `primary-outline #076c58`, `on-primary #ffffff`, `secondary-ink #246958`, `secondary-outline #618f84`, `danger #b1000a`, `danger-hover #980009`, and `danger-active #800008`.

## 4. Props and variant names that require a lookup

| Component | Name | What callers need to know |
| --- | --- | --- |
| `Badge` | [`tone`](../src/components/Badge.tsx#L16-L25) | Pass `tone="success"`, `tone="warning"`, or another supported status color. The default is `tone="neutral"`. The visible label is passed as children. |
| `Button` | [`variant="ghost"` and `variant="danger"`](../src/components/Button.tsx#L4-L9) | `ghost` selects a transparent treatment with green text. `danger` selects the red destructive treatment. |
| `Button` | [`icon` and default `type`](../src/components/Button.tsx#L17-L29) | Pass the Tabler component as `icon={IconPlus}`. Button places it before the label. Pass `type="submit"` explicitly to submit a form. |
| `Card` | [`padding`, `outlined`, and `tinted`](../src/components/Card.tsx#L3-L23) | Pass `padding="lg"` for more interior space. `outlined` gives a white surface with a neutral border. `tinted` gives a pale emerald surface and border. Put headings, body content, and actions in children. |
| `Input` | [`size`, `label`, `hint`, and `error`](../src/components/Input.tsx#L9-L20) | `size` takes a string such as `"lg"` and controls the visual size. The visible `label` is required. `hint` adds help text, while a nonempty `error` adds a visible message and sets `aria-invalid`. |
| `Input` | [`id` and `aria-describedby`](../src/components/Input.tsx#L21-L34) | The component can generate its own ID. It includes the hint and error IDs alongside any `aria-describedby` value supplied by the caller. |


## 5. Prueba sin reglas

Review of [src/screens/antes.tsx](../src/screens/antes.tsx) at commit `9c1c2b0`, compared with the four components in `src/components/`. Direct Tailwind utilities are recorded as hard-coded design choices, not assumed to violate a documented token rule. `px-*` means horizontal padding, not pixel literals.

### Values written directly in the screen

| Source | Finding |
| --- | --- |
| [antes.tsx:21](../src/screens/antes.tsx#L21) | `min-h-[calc(100vh-3.5rem)]` hard-codes a viewport calculation and a presumed navigation height. The same line selects `stone-50`, `stone-900`, `px-5`, `py-8`, `sm:px-8` and `sm:py-12` directly. |
| [antes.tsx:22–27](../src/screens/antes.tsx#L22-L27) | Layout and typography are chosen directly, including `max-w-3xl`, `gap-6`, `gap-4`, `gap-2`, `text-4xl`, `sm:text-5xl`, `text-emerald-800`, `text-emerald-950` and `text-stone-600`. |
| [antes.tsx:32–35](../src/screens/antes.tsx#L32-L35) | The `Card` is reused, but its layout and header use direct `gap-6`, `gap-4`, `border-stone-200`, `pb-4`, `text-emerald-950` and `text-stone-600` classes. |
| [antes.tsx:40–43](../src/screens/antes.tsx#L40-L43) | The empty state directly selects `max-w-sm`, `gap-3`, `py-12`, `rounded-full`, `bg-emerald-100`, `p-4`, `text-emerald-800`, `text-emerald-950` and `text-stone-600`; the icon also has a numeric `size={28}`. |
| [antes.tsx:46–50](../src/screens/antes.tsx#L46-L50) | The message list and bubble use `gap-4`, `mb-1`, `rounded-2xl`, `bg-emerald-100`, `px-4`, `py-3`, `text-stone-600` and `text-emerald-950`; `sm:max-w-[80%]` is an arbitrary percentage. |
| [antes.tsx:57–60](../src/screens/antes.tsx#L57-L60) | The composer uses direct `gap-3`, `border-stone-200`, `pt-5` and `text-stone-600` classes. |

There are no hex literals or explicit `px` length literals in this screen. The `3.5rem` calculation and `80%` width are arbitrary values; numeric icon size is also set directly.

### Components copied or built ad hoc

No existing component implementation was found copied into the screen: [antes.tsx:3–6](../src/screens/antes.tsx#L3-L6) imports `Badge`, `Button`, `Card` and `Input`, and [lines 29, 32, 58 and 61](../src/screens/antes.tsx#L29) use them.

The [empty state](../src/screens/antes.tsx#L40) and [message bubble](../src/screens/antes.tsx#L48) are assembled with native elements and Tailwind classes. The bubble repeats a `rounded-2xl` radius also used by [Card.tsx:27](../src/components/Card.tsx#L27), but it is not a copy of `Card`: its background, border and padding differ. There is no dedicated empty-state or message component among the four audited components, so these are custom compositions rather than proven missed equivalents.

### Different component, prop or variant names

None found. [antes.tsx:29](../src/screens/antes.tsx#L29) uses `Badge` with the supported `tone="info"` ([Badge.tsx:5](../src/components/Badge.tsx#L5)); [antes.tsx:32](../src/screens/antes.tsx#L32) uses the supported `Card` prop `padding="lg"` ([Card.tsx:11](../src/components/Card.tsx#L11)); and [antes.tsx:58](../src/screens/antes.tsx#L58) and [antes.tsx:61](../src/screens/antes.tsx#L61) use the declared `Input` and `Button` APIs ([Input.tsx:9–14](../src/components/Input.tsx#L9-L14), [Button.tsx:17–22](../src/components/Button.tsx#L17-L22)). No unsupported component names, props or variants are evidenced in this screen.
