import type { Preview } from '@storybook/react-vite';
import '../src/index.css';

const preview = {
  parameters: {
    options: {
      storySort: { order: ['Status', 'Components'] },
    },
  },
} satisfies Preview;

export default preview;
