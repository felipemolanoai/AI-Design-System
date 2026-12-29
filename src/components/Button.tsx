import type { TablerIcon } from '@tabler/icons-react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

const variants = {
  primary: 'border-primary-outline bg-primary text-on-primary enabled:hover:bg-primary-hover enabled:active:bg-primary-active',
  secondary: 'border-secondary-outline bg-white text-secondary-ink enabled:hover:bg-emerald-50 enabled:active:bg-emerald-100',
  ghost: 'border-transparent bg-transparent text-secondary-ink enabled:hover:bg-emerald-50',
  danger: 'border-transparent bg-danger text-white enabled:hover:bg-danger-hover enabled:active:bg-danger-active',
};

const sizes = {
  sm: 'min-h-9 px-3 py-1.5 text-sm',
  md: 'min-h-11 px-4 py-2 text-sm',
  lg: 'min-h-12 px-5 py-2.5 text-base',
};

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: TablerIcon;
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  type = 'button',
  className,
  ...buttonProps
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-lg border text-center leading-5 font-semibold',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-outline',
    'disabled:cursor-not-allowed disabled:opacity-50 motion-safe:transition-colors',
    variants[variant],
    sizes[size],
    className,
  ].filter(Boolean).join(' ');

  return (
    <button {...buttonProps} type={type} className={classes}>
      {Icon && <Icon aria-hidden="true" focusable="false" className="size-[1.15em] shrink-0" />}
      {children}
    </button>
  );
}
