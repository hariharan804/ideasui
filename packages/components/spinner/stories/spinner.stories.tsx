import type { Meta, StoryObj } from '@storybook/react-vite';

import { Spinner } from '../src';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {
    size: 'md',
    color: 'primary',
    variant: 'circular',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-8">
      {(['circular', 'ring', 'dots', 'bars', 'gradient'] as const).map((variant) => (
        <Spinner key={variant} label={variant} variant={variant} />
      ))}
    </div>
  ),
};
