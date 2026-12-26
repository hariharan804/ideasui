import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from '../src';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outline', 'filled', 'flushed', 'unstyled', 'shadow'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    selectionMode: {
      control: 'select',
      options: ['single', 'multiple'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const FRAMEWORKS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte' },
  { id: 'solid', label: 'Solid' },
];

export const Default: Story = {
  args: {
    label: 'Framework',
    placeholder: 'Select a framework',
    description: 'Single component shorthand usage.',
    items: FRAMEWORKS,
  },
};

export const Multiple: Story = {
  args: {
    label: 'Skills',
    selectionMode: 'multiple',
    defaultSelectedKeys: ['react', 'vue'],
    items: FRAMEWORKS,
  },
};
