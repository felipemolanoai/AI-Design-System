import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../components/Card';

const variants = ['outlined', 'tinted'] as const;
const paddings = ['sm', 'md', 'lg'] as const;
const controls = ['children', 'variant', 'padding'];

const meta = {
  title: 'Components/Card',
  component: Card,
  args: { children: 'Tuesday at 10:30 AM', variant: 'outlined', padding: 'md' },
  argTypes: {
    children: { control: 'text', description: 'Content inside the card.' },
    variant: { control: 'inline-radio', options: variants, description: 'Border and background treatment.' },
    padding: { control: 'inline-radio', options: paddings, description: 'Space between the content and the card edges.' },
  },
  parameters: {
    controls: { include: controls },
    docs: {
      controls: { include: controls },
      description: { component: 'Group related information, such as appointment details, in a Card.' },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;

export const VariantsAndStates: StoryObj<typeof meta> = {
  render: (args) => (
    <div className="grid max-w-3xl gap-8 text-stone-950">
      <section className="grid max-w-sm gap-3" aria-labelledby="card-playground">
        <h2 id="card-playground" className="text-lg font-semibold">Playground</h2>
        <Card {...args}>
          <h3 className="font-semibold">Next appointment</h3>
          <p className="text-sm text-stone-600">{args.children}</p>
        </Card>
      </section>
      <div className="grid gap-6 sm:grid-cols-2">
        {variants.map((variant) => (
          <section key={variant} className="grid content-start gap-3" aria-labelledby={`card-${variant}`}>
            <h2 id={`card-${variant}`} className="text-lg font-semibold capitalize">{variant}</h2>
            {paddings.map((padding) => (
              <div key={padding} className="grid gap-2">
                <code className="text-xs text-stone-600">padding="{padding}"</code>
                <Card variant={variant} padding={padding}>
                  <h3 className="font-semibold">Appointment details</h3>
                  <p className="text-sm text-stone-600">Tuesday at 10:30 AM</p>
                </Card>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  ),
};
