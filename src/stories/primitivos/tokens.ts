import tokens from '../../../tokens/tokens.json';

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

export function font(families: string[]) {
  return families.map((name) => name.includes(' ') ? JSON.stringify(name) : name).join(', ');
}
