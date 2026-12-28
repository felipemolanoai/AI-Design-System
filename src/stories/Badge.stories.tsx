import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../components/Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Badge>;

export default meta;

const tones = [
  { tone: 'neutral', label: 'Draft' },
  { tone: 'info', label: 'Scheduled' },
  { tone: 'success', label: 'Confirmed' },
  { tone: 'warning', label: 'Needs review' },
  { tone: 'danger', label: 'Cancelled' },
] as const;

export const VariantsAndStates: StoryObj<typeof meta> = {
  args: { children: 'Scheduled' },
  render: ({ children }) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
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
            <Badge tone="info" size="sm">{children}</Badge>
            <code className="text-xs text-stone-600">sm</code>
          </li>
          <li className="grid justify-items-start gap-2">
            <Badge tone="info" size="md">{children}</Badge>
            <code className="text-xs text-stone-600">md</code>
          </li>
        </ul>
      </section>
    </div>
  ),
};
