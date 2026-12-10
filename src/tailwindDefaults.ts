import defaultTheme from 'tailwindcss/theme.css?raw';

const theme = new Map(
  Array.from(defaultTheme.matchAll(/^[ \t]*(--[\w-]+):[ \t]*([^;\r\n]+);/gm), ([, name, value]) => [
    name,
    value.trim(),
  ] as const),
);

function themeValue(name: string) {
  const value = theme.get(name);

  if (value === undefined) {
    throw new Error(`Missing Tailwind default ${name}`);
  }

  return value;
}

function themeScale(prefix: string) {
  return Array.from(theme, ([name, value]) => ({ name, value }))
    .filter(({ name }) => name.startsWith(prefix))
    .map(({ name, value }) => ({ name: name.slice(prefix.length), value }));
}

export const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

export const palette = themeScale('--color-')
  .filter(({ name }) => name.endsWith('-50'))
  .map(({ name }) => {
    const family = name.slice(0, -3);

    return { family, colors: shades.map((shade) => themeValue(`--color-${family}-${shade}`)) };
  });

export const solidColors = ['white', 'black'].map((name) => ({
  name,
  value: themeValue(`--color-${name}`),
}));

export const spacingUnit = themeValue('--spacing');

// Tailwind v4 accepts any numeric multiplier. These steps provide common examples.
const spacingSteps = [
  0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28,
  32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96,
];
const spacingInRem = Number.parseFloat(spacingUnit);
const maxSpacingStep = Math.max(...spacingSteps);

export const spacingSamples = [
  { name: '0', value: '0rem', relativeWidth: 0 },
  { name: 'px', value: '1px', relativeWidth: 1 / (16 * spacingInRem * maxSpacingStep) },
  ...spacingSteps.map((step) => ({
    name: String(step),
    value: `${step * spacingInRem}rem`,
    relativeWidth: step / maxSpacingStep,
  })),
];

export const radiusSamples = [
  { name: 'none', value: '0' },
  ...themeScale('--radius-'),
  { name: 'full', value: 'calc(infinity * 1px)' },
];

export const textSamples = themeScale('--text-')
  .filter(({ name }) => /^(xs|sm|base|lg|xl|\d+xl)$/.test(name))
  .map(({ name, value }) => ({
    name,
    value,
    lineHeight: themeValue(`--text-${name}--line-height`),
  }));
