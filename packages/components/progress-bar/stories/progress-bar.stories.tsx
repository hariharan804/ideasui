import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProgressBar } from '../src';

const meta: Meta<typeof ProgressBar> = {
  title: 'Feedback/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  args: {
    label: 'Uploading assets...',
    value: 68,
    showValueLabel: true,
    color: 'primary',
    variant: 'solid',
    size: 'md',
    radius: 'full',
    isIndeterminate: false,
  },
  argTypes: {
    color: {
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'tertiary',
        'success',
        'warning',
        'danger',
        'info',
      ],
    },
    variant: {
      control: 'select',
      options: ['solid', 'striped', 'animated', 'gradient'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg'],
    },
    radius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'full'],
    },
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-5">
      <ProgressBar showValueLabel label="Solid" value={65} variant="solid" />
      <ProgressBar showValueLabel color="info" label="Striped" value={65} variant="striped" />
      <ProgressBar showValueLabel color="success" label="Animated" value={65} variant="animated" />
      <ProgressBar showValueLabel color="primary" label="Gradient" value={65} variant="gradient" />
    </div>
  ),
};

export const Indeterminate: Story = {
  args: {
    label: 'Preparing production build...',
    isIndeterminate: true,
    showValueLabel: false,
  },
};
