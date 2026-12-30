import { ColorSpace, inGamut, OKLCH, parse, serialize, sRGB, to } from 'colorjs.io/fn';
import tokens from '../../../tokens/tokens.json';

ColorSpace.register(OKLCH);
ColorSpace.register(sRGB);

type DimensionValue = { value: number; unit: string };
type ColorValue = {
  colorSpace: string;
  components: (number | string)[];
  alpha?: number;
  hex?: string;
};

export type TokenGroup<Value> = Record<string, { $value: Value } | string>;

export const primitives = tokens.primitive;

export function namedEntries<Value extends object>(group: Record<string, Value | string>) {
  return Object.entries(group)
    .filter((entry): entry is [string, Value] => !entry[0].startsWith('$') && typeof entry[1] === 'object')
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }));
}

export function list<Value>(group: TokenGroup<Value>) {
  return namedEntries(group).map(([name, { $value }]) => ({ name, value: $value }));
}

export function dimension({ value, unit }: DimensionValue) {
  return `${value}${unit}`;
}

export function color({ colorSpace, components, alpha, hex }: ColorValue) {
  const [first, second, third] = components;
  if (colorSpace === 'oklch') {
    const lightness = typeof first === 'number' ? `${Number((first * 100).toFixed(6))}%` : first;
    return `oklch(${lightness} ${second} ${third})`;
  }

  return hex ?? `color(${colorSpace} ${components.join(' ')} / ${(alpha ?? 1) * 100}%)`;
}

export function colorFamilies() {
  const { brand, stone, ...otherColors } = primitives.color;
  return [['brand', brand], ['stone', stone], ...namedEntries(otherColors)] as const;
}

export function describeColor(value: ColorValue) {
  const css = color(value);
  const parsed = parse(css);
  return {
    css,
    hex: (value.hex ?? serialize(to(parsed, sRGB), { format: 'hex', collapse: false })).toUpperCase(),
    mapped: !inGamut(parsed, sRGB, { epsilon: 0.00001 }),
    oklch: value.colorSpace === 'oklch'
      ? css
      : serialize(to(parsed, OKLCH), { precision: 5 }),
  };
}

export function font(families: string[]) {
  return families.map((name) => name.includes(' ') ? JSON.stringify(name) : name).join(', ');
}
