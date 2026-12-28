import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconCheck } from '@tabler/icons-react';
import { Button } from '../components/Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Save changes' },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Button>;

export default meta;

const variants = [
  { variant: 'primary', label: 'Save changes' },
  { variant: 'secondary', label: 'Keep editing' },
  { variant: 'ghost', label: 'View details' },
  { variant: 'danger', label: 'Discard draft' },
] as const;

const sizes = ['sm', 'md', 'lg'] as const;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: ({ children }) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
      <section className="grid gap-3" aria-labelledby="button-variants">
        <h2 id="button-variants" className="text-lg font-semibold">Variants</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-4">
          {variants.map(({ variant, label }) => (
            <li key={variant} className="grid justify-items-start gap-2">
              <Button variant={variant}>{label}</Button>
              <code className="text-xs text-stone-600">{variant}</code>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-3" aria-labelledby="button-sizes">
        <h2 id="button-sizes" className="text-lg font-semibold">Sizes</h2>
        <ul className="flex flex-wrap items-end gap-x-6 gap-y-4">
          {sizes.map((size) => (
            <li key={size} className="grid justify-items-start gap-2">
              <Button size={size}>{children}</Button>
              <code className="text-xs text-stone-600">{size}</code>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-3" aria-labelledby="button-states">
        <h2 id="button-states" className="text-lg font-semibold">Icon and disabled state</h2>
        <div className="flex flex-wrap gap-3">
          <Button icon={IconCheck}>Confirm</Button>
          <Button disabled>Confirm</Button>
        </div>
      </section>
    </div>
  ),
};
