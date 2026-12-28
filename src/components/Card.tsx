import type { ComponentPropsWithRef, ReactNode } from 'react';

const variants = {
  outlined: 'border-stone-300 bg-white',
  tinted: 'border-emerald-200 bg-emerald-50',
};

const paddings = {
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export type CardProps = ComponentPropsWithRef<'div'> & {
  children: ReactNode;
  variant?: keyof typeof variants;
  padding?: keyof typeof paddings;
};

export function Card({
  children,
  variant = 'outlined',
  padding = 'md',
  className,
  ...cardProps
}: CardProps) {
  const classes = ['min-w-0 rounded-2xl border', variants[variant], paddings[padding], className]
    .filter(Boolean)
    .join(' ');

  return <div {...cardProps} className={classes}>{children}</div>;
}
