import { useId, type ComponentPropsWithRef } from 'react';

const sizes = {
  sm: 'min-h-9 px-3 py-1.5 text-sm',
  md: 'min-h-11 px-3.5 py-2 text-base',
  lg: 'min-h-12 px-4 py-2.5 text-base',
};

export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'size' | 'children' | 'dangerouslySetInnerHTML'> & {
  label: string;
  hint?: string;
  error?: string;
  size?: keyof typeof sizes;
};

export function Input({
  label,
  hint,
  error,
  size = 'md',
  id,
  type = 'text',
  className,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...inputProps
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const descriptionIds = [describedBy, hint && hintId, error && errorId].filter(Boolean).join(' ');
  const invalid = error ? true : ariaInvalid;
  const hasInvalidState = Boolean(invalid && invalid !== 'false');

  const classes = [
    'w-full min-w-0 rounded-lg border bg-white text-stone-950 placeholder:text-stone-500',
    'focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-600',
    hasInvalidState ? 'border-red-700 focus-visible:outline-red-700' : 'border-stone-500 focus-visible:outline-emerald-700',
    sizes[size],
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="grid gap-1.5">
      <label htmlFor={inputId} className="text-sm font-semibold text-stone-950">{label}</label>
      <input
        {...inputProps}
        id={inputId}
        type={type}
        className={classes}
        aria-describedby={descriptionIds || undefined}
        aria-invalid={invalid}
      />
      {hint && <p id={hintId} className="text-sm text-stone-600">{hint}</p>}
      {error && <p id={errorId} className="text-sm font-medium text-red-800">{error}</p>}
    </div>
  );
}
