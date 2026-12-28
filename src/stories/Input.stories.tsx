import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Input } from '../components/Input';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

const emailExample = { type: 'email', placeholder: 'alex@example.com' } as const;
const controls = ['label', 'type', 'placeholder', 'hint', 'error', 'size', 'required', 'readOnly', 'disabled', 'onChange'];

const meta = {
  title: 'Components/Input',
  component: Input,
  args: {
    ...emailExample,
    label: 'Email address',
    hint: 'Use the address where you want to receive appointment reminders.',
    error: '',
    size: 'md',
    required: false,
    readOnly: false,
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    label: { control: 'text', description: 'Visible label linked to the field.' },
    type: { control: 'select', options: ['text', 'email', 'password', 'search', 'tel', 'url', 'number'] },
    placeholder: { control: 'text', description: 'Example shown while the field is empty.' },
    hint: { control: 'text', description: 'Extra guidance below the field.' },
    error: { control: 'text', description: 'Message shown in the invalid state.' },
    size: { control: 'inline-radio', options: sizes.map(({ size }) => size) },
    required: { control: 'boolean', description: 'Requires a value for form submission.' },
    readOnly: { control: 'boolean', description: 'Keeps the value readable and prevents editing.' },
    disabled: { control: 'boolean', description: 'Makes the field unavailable.' },
    onChange: { control: false, description: 'Runs when the value changes.' },
  },
  parameters: {
    controls: { include: controls },
    docs: {
      controls: { include: controls },
      description: { component: 'Use Input to collect a single line of information. Add a label and offer guidance or an error when needed.' },
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
      <section className="grid max-w-sm gap-3" aria-labelledby="input-playground">
        <h2 id="input-playground" className="text-lg font-semibold">Playground</h2>
        <Input {...args} />
      </section>
      <section className="grid gap-3" aria-labelledby="input-sizes">
        <h2 id="input-sizes" className="text-lg font-semibold">Sizes</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {sizes.map(({ size, label }) => (
            <Input key={size} {...emailExample} label={`${label} (${size})`} size={size} />
          ))}
        </div>
      </section>
      <section className="grid gap-3" aria-labelledby="input-states">
        <h2 id="input-states" className="text-lg font-semibold">Field states</h2>
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Input {...emailExample} label="Required email" required hint="Use a sample email address." />
          <Input
            {...emailExample}
            label="Email with an error"
            defaultValue="alex"
            error="Use an address in the format alex@example.com."
          />
          <Input {...emailExample} label="Read-only email" defaultValue="alex@example.com" readOnly />
          <Input {...emailExample} label="Disabled email" defaultValue="alex@example.com" disabled />
        </div>
      </section>
    </div>
  ),
};
