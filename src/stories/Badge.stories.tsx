import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../components/Badge';

const tones = [
  { tone: 'neutral', label: 'Draft' },
  { tone: 'info', label: 'Scheduled' },
  { tone: 'success', label: 'Confirmed' },
  { tone: 'warning', label: 'Needs review' },
  { tone: 'danger', label: 'Cancelled' },
] as const;

const controls = ['children', 'tone', 'size'];

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Scheduled', tone: 'info', size: 'sm' },
  argTypes: {
    children: { control: 'text', description: 'Visible status label.' },
    tone: {
      control: 'select',
      options: tones.map(({ tone }) => tone),
      description: 'Color treatment for the status.',
    },
    size: { control: 'inline-radio', options: ['sm', 'md'], description: 'Label size.' },
  },
  parameters: {
    controls: { include: controls },
    docs: {
      controls: { include: controls },
      description: { component: 'Use Badge to identify a status in a short label.' },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
      <section className="grid justify-items-start gap-3" aria-labelledby="badge-playground">
        <h2 id="badge-playground" className="text-lg font-semibold">Playground</h2>
        <Badge {...args} />
      </section>
      <section className="grid gap-3" aria-labelledby="badge-tones">
        <h2 id="badge-tones" className="text-lg font-semibold">Tones</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-4">
          {tones.map(({ tone, label }) => (
            <li key={tone} className="grid justify-items-start gap-2">
              <Badge tone={tone}>{label}</Badge>
              <code className="text-xs text-stone-600">{tone}</code>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-3" aria-labelledby="badge-sizes">
        <h2 id="badge-sizes" className="text-lg font-semibold">Sizes</h2>
        <ul className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <li className="grid justify-items-start gap-2">
            <Badge tone="info" size="sm">Scheduled</Badge>
            <code className="text-xs text-stone-600">sm</code>
          </li>
          <li className="grid justify-items-start gap-2">
            <Badge tone="info" size="md">Scheduled</Badge>
            <code className="text-xs text-stone-600">md</code>
          </li>
        </ul>
      </section>
    </div>
  ),
};
