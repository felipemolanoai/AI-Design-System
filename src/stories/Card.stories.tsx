import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../components/Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: { children: 'Tuesday at 10:30 AM' },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Card>;

export default meta;

const variants = ['outlined', 'tinted'] as const;
const paddings = ['sm', 'md', 'lg'] as const;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: ({ children }) => (
    <div className="grid max-w-3xl grid-cols-1 gap-6 text-stone-950 sm:grid-cols-2">
      {variants.map((variant) => (
        <section key={variant} className="grid content-start gap-3" aria-labelledby={`card-${variant}`}>
          <h2 id={`card-${variant}`} className="text-lg font-semibold capitalize">{variant}</h2>
          {paddings.map((padding) => (
            <div key={padding} className="grid gap-2">
              <code className="text-xs text-stone-600">padding="{padding}"</code>
              <Card variant={variant} padding={padding}>
                <h3 className="font-semibold">Appointment details</h3>
                <p className="text-sm text-stone-600">{children}</p>
              </Card>
            </div>
          ))}
        </section>
      ))}
    </div>
  ),
};
