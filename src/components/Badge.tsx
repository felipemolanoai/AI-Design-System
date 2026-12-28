import type { ComponentPropsWithRef, ReactNode } from 'react';

const tones = {
  neutral: 'border-stone-300 bg-stone-100 text-stone-800',
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  success: 'border-emerald-200 bg-emerald-100 text-emerald-950',
  warning: 'border-amber-300 bg-amber-100 text-amber-950',
  danger: 'border-red-200 bg-red-50 text-red-900',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
};

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  children: ReactNode;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
};

export function Badge({
  children,
  tone = 'neutral',
  size = 'sm',
  className,
  ...badgeProps
}: BadgeProps) {
  const classes = [
    'inline-flex items-center gap-1 rounded-full border leading-tight font-semibold',
    tones[tone],
    sizes[size],
    className,
  ].filter(Boolean).join(' ');

  return <span {...badgeProps} className={classes}>{children}</span>;
}
