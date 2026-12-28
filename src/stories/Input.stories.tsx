import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../components/Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  args: {
    label: 'Email address',
    type: 'email',
    placeholder: 'alex@example.com',
  },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Input>;

export default meta;

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
      <section className="grid gap-3" aria-labelledby="input-sizes">
        <h2 id="input-sizes" className="text-lg font-semibold">Sizes</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {sizes.map(({ size, label }) => (
            <Input key={size} {...args} label={`${label} (${size})`} size={size} />
          ))}
        </div>
      </section>
      <section className="grid gap-3" aria-labelledby="input-states">
        <h2 id="input-states" className="text-lg font-semibold">Field states</h2>
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Input {...args} label="Required email" required hint="Use a sample email address." />
          <Input
            {...args}
            label="Email with an error"
            defaultValue="alex"
            error="Use an address in the format alex@example.com."
          />
          <Input {...args} label="Read-only email" defaultValue="alex@example.com" readOnly />
          <Input {...args} label="Disabled email" defaultValue="alex@example.com" disabled />
        </div>
      </section>
    </div>
  ),
};
