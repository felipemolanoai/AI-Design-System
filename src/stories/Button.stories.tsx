import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconCheck, IconPlus } from '@tabler/icons-react';
import { fn } from 'storybook/test';
import { Button } from '../components/Button';

const variants = [
  { variant: 'primary', label: 'Save changes' },
  { variant: 'secondary', label: 'Keep editing' },
  { variant: 'ghost', label: 'View details' },
  { variant: 'danger', label: 'Discard draft' },
] as const;

const sizes = ['sm', 'md', 'lg'] as const;
const controls = ['children', 'variant', 'size', 'icon', 'disabled', 'onClick'];

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Save changes',
    variant: 'primary',
    size: 'md',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: 'text', description: 'Visible button label.' },
    variant: {
      control: 'select',
      options: variants.map(({ variant }) => variant),
      description: 'Visual emphasis and purpose of the action.',
    },
    size: { control: 'inline-radio', options: sizes, description: 'Button size.' },
    icon: {
      control: 'select',
      options: ['none', 'check', 'add'],
      mapping: { none: undefined, check: IconCheck, add: IconPlus },
      description: 'Optional Tabler icon before the label.',
    },
    disabled: { control: 'boolean', description: 'Prevents activation when the action is unavailable.' },
    onClick: { control: false, description: 'Runs when an enabled button is activated.' },
  },
  parameters: {
    controls: { include: controls },
    docs: {
      controls: { include: controls },
      description: { component: 'Use Button for an action such as saving changes or discarding a draft.' },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
      <section className="grid justify-items-start gap-3" aria-labelledby="button-playground">
        <h2 id="button-playground" className="text-lg font-semibold">Playground</h2>
        <Button {...args} />
      </section>
      <section className="grid gap-3" aria-labelledby="button-variants">
        <h2 id="button-variants" className="text-lg font-semibold">Variants</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-4">
          {variants.map(({ variant, label }) => (
            <li key={variant} className="grid justify-items-start gap-2">
              <Button variant={variant} onClick={args.onClick}>{label}</Button>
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
              <Button size={size} onClick={args.onClick}>Save changes</Button>
              <code className="text-xs text-stone-600">{size}</code>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-3" aria-labelledby="button-states">
        <h2 id="button-states" className="text-lg font-semibold">Icon and disabled state</h2>
        <div className="flex flex-wrap gap-3">
          <Button icon={IconCheck} onClick={args.onClick}>Confirm</Button>
          <Button disabled>Confirm</Button>
        </div>
      </section>
    </div>
  ),
};
