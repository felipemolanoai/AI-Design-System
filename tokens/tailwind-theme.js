import tokens from './tokens.json' with { type: 'json' };

const { primitive } = tokens;

function tokenEntries(group) {
  return Object.entries(group)
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, token]) => [name, token.$value]);
}

function dimension({ value, unit }) {
  return `${value}${unit}`;
}

function color({ colorSpace, components, alpha }) {
  const channels = components.join(' ');
  const opacity = alpha === undefined ? '' : ` / ${alpha}`;
  return colorSpace === 'oklch'
    ? `oklch(${channels}${opacity})`
    : `color(${colorSpace} ${channels}${opacity})`;
}

function mapScale(group, format) {
  return Object.fromEntries(tokenEntries(group).map(([name, value]) => [name, format(value)]));
}

function mapNames(group, names, format) {
  return Object.fromEntries(
    Object.entries(names).map(([name, key]) => [name, format(group[key].$value)]),
  );
}

const colors = Object.fromEntries(
  Object.entries(primitive.color)
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, palette]) => [name, mapScale(palette, color)]),
);

const spacing = Object.fromEntries(
  tokenEntries(primitive.spacing).map(([name, value]) => [Number(name) / 100, dimension(value)]),
);

// Keep breakpoints relative to the browser's default font size, like Tailwind.
const breakpoints = mapNames(primitive.breakpoint, {
  sm: '100', md: '200', lg: '300', xl: '400', '2xl': '500',
}, ({ value, unit }) => unit === 'px' ? `${value / 16}rem` : dimension({ value, unit }));

export default {
  theme: {
    extend: {
      colors: { ...colors, primary: colors.brand['600'] },
      spacing: { ...spacing, DEFAULT: spacing[1] },
      borderRadius: mapNames(primitive.radius, {
        DEFAULT: '100', xs: '050', sm: '100', md: '150', lg: '200', xl: '300', '2xl': '400', '3xl': '600',
      }, dimension),
      borderWidth: mapScale(primitive['border-width'], dimension),
      fontFamily: Object.fromEntries(tokenEntries(primitive['font-family'])),
      fontSize: mapScale(primitive['font-size'], dimension),
      fontWeight: mapNames(primitive['font-weight'], {
        normal: '400', medium: '500', semibold: '600', bold: '700',
      }, String),
      lineHeight: mapScale(primitive['line-height'], dimension),
      screens: breakpoints,
    },
  },
};
