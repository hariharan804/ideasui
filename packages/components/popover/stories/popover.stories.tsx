import type { Meta, StoryObj } from '@storybook/react-vite';

import { Popover } from '../src';

const meta: Meta<typeof Popover> = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: () => (
    <Popover
      showArrow
      description="Quick inline configuration without leaving the page."
      title="Popover Title"
      trigger={
        <button
          className="border-border-base bg-surface text-content-primary rounded-lg border px-3 py-2 text-sm font-medium"
          type="button"
        >
          Open Popover
        </button>
      }
    >
      <p>Interactive body content goes here.</p>
    </Popover>
  ),
};
