import type { ReactNode } from 'react';
import { color, dimension, font, list, namedEntries, primitives } from './tokens';
import type { TokenGroup } from './tokens';

type SamplesProps<Value> = {
  group: TokenGroup<Value>;
  format?: (value: Value) => string;
  children: (value: Value) => ReactNode;
};

function Samples<Value>({ group, format = String, children }: SamplesProps<Value>) {
  return (
    <ul role="list" className="m-0 grid list-none gap-2 p-0">
      {list(group).map(({ name, value }) => (
        <li key={name} className="grid min-w-0 gap-2 rounded-lg border border-stone-200 px-3 py-2 sm:grid-cols-[minmax(8rem,1fr)_2fr] sm:items-center">
          <span className="min-w-0 font-mono text-sm [overflow-wrap:anywhere]">
            <strong>{name}</strong> <span className="text-stone-600">{format(value)}</span>
          </span>
          <div aria-hidden="true" className="min-w-0">{children(value)}</div>
        </li>
      ))}
    </ul>
  );
}

function SampleBar({ width }: { width: string }) {
  return (
    <div className="h-2 rounded-full bg-stone-100">
      <div className="h-full max-w-full rounded-full bg-stone-700" style={{ width }} />
    </div>
  );
}

export function Colors() {
  return namedEntries(primitives.color).map(([family, ramp]) => (
    <section key={family} aria-labelledby={`palette-${family}`}>
      <h3 id={`palette-${family}`}>{family}</h3>
      <ul role="list" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-2 p-0">
        {list(ramp).map(({ name: shade, value }) => {
          const cssColor = color(value);
          return (
            <li key={shade} className="min-w-0 rounded-lg border border-stone-200 p-2">
              <div aria-hidden="true" className="mb-2 h-10 rounded-sm border border-black/10" style={{ backgroundColor: cssColor }} />
              <span className="block font-mono text-sm font-semibold">{family}-{shade}</span>
              <span className="block font-mono text-xs text-stone-600">{cssColor}</span>
            </li>
          );
        })}
      </ul>
    </section>
  ));
}

export function Spacing() {
  return (
    <Samples group={primitives.spacing} format={dimension}>
      {(value) => <SampleBar width={dimension(value)} />}
    </Samples>
  );
}

export function BorderRadii() {
  return (
    <Samples group={primitives.radius} format={dimension}>
      {(value) => <div className="h-10 w-20 border border-stone-400 bg-stone-100" style={{ borderRadius: dimension(value) }} />}
    </Samples>
  );
}

export function BorderWidths() {
  return (
    <Samples group={primitives['border-width']} format={dimension}>
      {(value) => <div className="h-10 w-20 border-solid border-stone-700 bg-stone-100" style={{ borderWidth: dimension(value) }} />}
    </Samples>
  );
}

const sansFont = font(primitives['font-family'].sans.$value);

export function FontFamilies() {
  return (
    <Samples group={primitives['font-family']} format={font}>
      {(value) => <span style={{ fontFamily: font(value) }}>HealthCare App · Aa 0123</span>}
    </Samples>
  );
}

export function FontSizes() {
  return (
    <Samples group={primitives['font-size']} format={dimension}>
      {(value) => <span style={{ fontFamily: sansFont, fontSize: dimension(value) }}>Aa 0123</span>}
    </Samples>
  );
}

export function FontWeights() {
  return (
    <Samples group={primitives['font-weight']}>
      {(value) => <span style={{ fontFamily: sansFont, fontWeight: value }}>HealthCare App · Aa 0123</span>}
    </Samples>
  );
}

export function LineHeights() {
  return (
    <Samples group={primitives['line-height']} format={dimension}>
      {(value) => (
        <div className="text-base" style={{ lineHeight: dimension(value) }}>
          HealthCare App<br />Aa 0123
        </div>
      )}
    </Samples>
  );
}

const shadow = primitives.shadow;
const shadowOffset = dimension(shadow.offset['400'].$value);
const shadowBlur = dimension(shadow.blur['800'].$value);
const shadowColor = color(shadow.color['25'].$value);

export function ShadowExampleDescription() {
  return <p>Each row varies one value. The other parts use a {shadowOffset} vertical offset, a {shadowBlur} blur, and {shadowColor}.</p>;
}

function ShadowSample({ offset = shadowOffset, blur = shadowBlur, ink = shadowColor }) {
  return (
    <div className="rounded-md bg-stone-100 p-5">
      <div className="h-7 w-16 rounded-sm border border-stone-200 bg-white" style={{ boxShadow: `0 ${offset} ${blur} ${ink}` }} />
    </div>
  );
}

export function ShadowOffsets() {
  return (
    <Samples group={shadow.offset} format={dimension}>
      {(value) => <ShadowSample offset={dimension(value)} />}
    </Samples>
  );
}

export function ShadowBlurs() {
  return (
    <Samples group={shadow.blur} format={dimension}>
      {(value) => <ShadowSample blur={dimension(value)} />}
    </Samples>
  );
}

export function ShadowColors() {
  return (
    <Samples group={shadow.color} format={color}>
      {(value) => <ShadowSample ink={color(value)} />}
    </Samples>
  );
}

export function Breakpoints() {
  const maxWidth = Math.max(...list(primitives.breakpoint).map(({ value }) => value.value));

  return (
    <Samples group={primitives.breakpoint} format={dimension}>
      {({ value }) => <SampleBar width={`${value / maxWidth * 100}%`} />}
    </Samples>
  );
}
