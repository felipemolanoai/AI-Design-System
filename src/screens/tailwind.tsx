import {
  IconActivity,
  IconCalendar,
  IconClipboardList,
  IconDental,
  IconEye,
  IconHeartbeat,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react';
import { ComponentExamples } from '../ComponentExamples';
import {
  palette,
  radiusSamples,
  shades,
  solidColors,
  spacingSamples,
  spacingUnit,
  textSamples,
} from '../tailwindDefaults';

const sections = [
  { id: 'components', label: 'Components' },
  { id: 'colors', label: 'Colors' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'radii', label: 'Radii' },
  { id: 'type', label: 'Type sizes' },
  { id: 'icons', label: 'Icons' },
];

const iconSamples = [
  { name: 'activity', Icon: IconActivity },
  { name: 'calendar', Icon: IconCalendar },
  { name: 'clipboard-list', Icon: IconClipboardList },
  { name: 'dental', Icon: IconDental },
  { name: 'eye', Icon: IconEye },
  { name: 'heartbeat', Icon: IconHeartbeat },
  { name: 'pill', Icon: IconPill },
  { name: 'stethoscope', Icon: IconStethoscope },
];

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="font-serif text-4xl leading-tight tracking-tight text-emerald-950">
      {title}
    </h2>
  );
}

function ColorPalette() {
  return (
    <section id="colors" aria-labelledby="colors-title" className="grid gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <SectionTitle id="colors-title" title="Color palette" />
        <p className="text-sm text-stone-600">11 shades per family, from light to dark.</p>
      </div>
      <div
        role="region"
        aria-labelledby="colors-title"
        tabIndex={0}
        className="relative overflow-x-auto rounded-lg border border-stone-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
      >
        <table className="w-full min-w-[45rem] table-fixed border-separate border-spacing-1.5 p-2 text-sm">
          <thead className="font-mono text-xs text-stone-600">
            <tr>
              <th scope="col" className="sticky left-0 z-10 w-24 bg-stone-50 px-2 py-2 text-left font-normal">
                Family
              </th>
              {shades.map((shade) => (
                <th key={shade} scope="col" className="font-normal">{shade}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {palette.map(({ family, colors }) => (
              <tr key={family}>
                <th scope="row" className="sticky left-0 z-10 bg-stone-50 px-2 text-left font-mono text-xs font-medium">
                  {family}
                </th>
                {colors.map((value, index) => (
                  <td key={shades[index]} title={`${family}-${shades[index]}: ${value}`}>
                    <span
                      aria-hidden="true"
                      className="block h-8 rounded-sm border border-black/5"
                      style={{ backgroundColor: value }}
                    />
                    <span className="sr-only">{value}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul aria-label="Black and white" className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs">
        {solidColors.map(({ name, value }) => (
          <li key={name} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-5 rounded-sm border border-stone-300" style={{ backgroundColor: value }} />
            <span>{name}</span>
            <span className="text-stone-600">{value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpacingScale() {
  return (
    <section id="spacing" aria-labelledby="spacing-title" className="grid gap-5 border-t border-stone-300 pt-8">
      <div className="grid gap-2">
        <SectionTitle id="spacing-title" title="Spacing" />
        <p className="max-w-[62ch] text-sm leading-relaxed text-stone-600">
          Multiply the {spacingUnit} base unit by the step number. The bars show the relative sizes.
        </p>
      </div>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {spacingSamples.map(({ name, value, relativeWidth }) => (
          <li key={name} className="grid min-h-9 grid-cols-[3rem_4.75rem_minmax(0,1fr)] items-center gap-2 border-b border-stone-200 font-mono text-xs sm:gap-4">
            <span className="font-medium">{name}</span>
            <span className="tabular-nums text-stone-600">{value}</span>
            <span aria-hidden="true" className="h-2 rounded-full bg-stone-200">
              <span className="block h-full rounded-full bg-emerald-800" style={{ width: `${relativeWidth * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RadiusScale() {
  return (
    <section id="radii" aria-labelledby="radii-title" className="grid gap-5 border-t border-stone-300 pt-8">
      <SectionTitle id="radii-title" title="Border radius" />
      <ul className="grid grid-cols-2 gap-2 min-[390px]:grid-cols-3 sm:grid-cols-5 lg:grid-cols-10">
        {radiusSamples.map(({ name, value }) => (
          <li key={name} className="grid justify-items-center gap-2 px-1 py-3 text-center">
            <span
              aria-hidden="true"
              className="block h-16 w-[min(100%,5rem)] border border-emerald-900/30 bg-emerald-100"
              style={{ borderRadius: value }}
            />
            <code className="text-xs font-medium">rounded-{name}</code>
            <span className="font-mono text-xs text-stone-600">{name === 'full' ? 'Pill' : value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TypeScale() {
  return (
    <section id="type" aria-labelledby="type-title" className="grid gap-5 border-t border-stone-300 pt-8">
      <SectionTitle id="type-title" title="Type sizes" />
      <ul className="grid gap-x-10 md:grid-cols-2">
        {textSamples.map(({ name, value, lineHeight }) => (
          <li key={name} className="grid min-h-16 grid-cols-[7rem_minmax(0,1fr)] items-center gap-4 border-b border-stone-200 py-3">
            <div className="grid gap-1">
              <code className="text-xs font-medium">text-{name}</code>
              <span className="font-mono text-xs text-stone-600">{value}</span>
            </div>
            <span aria-hidden="true" className="text-emerald-950" style={{ fontSize: value, lineHeight }}>
              Aa
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TablerIcons() {
  return (
    <section id="icons" aria-labelledby="icons-title" className="grid gap-5 border-t border-stone-300 pt-8">
      <SectionTitle id="icons-title" title="Tabler Icons" />
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-stone-300 bg-stone-300 sm:grid-cols-4 lg:grid-cols-8">
        {iconSamples.map(({ name, Icon }) => (
          <li key={name} className="grid min-h-25 content-center justify-items-center gap-3 bg-stone-50 px-2 py-4 text-center">
            <Icon size={28} stroke={1.5} aria-hidden="true" className="text-emerald-900" />
            <code className="text-xs break-all">{name}</code>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TailwindScreen() {
  return (
    <div lang="en" className="min-h-screen bg-stone-50 text-stone-900">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-stone-300 py-5 text-sm">
          <span className="font-semibold tracking-tight text-emerald-950">AI Design System</span>
          <a href="https://tailwindcss.com/docs/theme" className="text-emerald-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            Tailwind CSS docs <span aria-hidden="true">↗</span>
          </a>
        </header>
        <main className="pb-16">
          <div className="grid gap-6 pt-12 pb-9 sm:pt-16 sm:pb-11 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-12">
            <h1 className="font-serif text-[clamp(3.75rem,10vw,8rem)] leading-[0.9] tracking-[-0.065em] text-emerald-950">
              Tailwind
            </h1>
            <p className="max-w-[48ch] text-base leading-relaxed text-stone-700">
              A reference for Tailwind CSS v4 defaults and the first components for HealthCare App.
            </p>
          </div>
          <nav aria-label="On this page" className="mb-9 border-y border-stone-300 py-3">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm sm:gap-x-9">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-block py-1 text-emerald-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-12">
            <section id="components" aria-labelledby="components-title" className="grid gap-5">
              <SectionTitle id="components-title" title="Components" />
              <ComponentExamples />
            </section>
            <ColorPalette />
            <SpacingScale />
            <RadiusScale />
            <TypeScale />
            <TablerIcons />
          </div>
        </main>
      </div>
    </div>
  );
}
