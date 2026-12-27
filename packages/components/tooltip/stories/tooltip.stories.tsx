import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tooltip } from '../src';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: () => (
    <Tooltip content="Copy link" placement="top">
      <button
        className="border-border-base bg-surface text-content-primary rounded-lg border px-3 py-2 text-sm font-medium"
        type="button"
      >
        Hover me
      </button>
    </Tooltip>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(['default', 'primary', 'success', 'warning', 'danger', 'info'] as const).map((color) => (
        <Tooltip key={color} color={color} content={`${color} tooltip`}>
          <button
            className="border-border-base bg-surface text-content-primary rounded-lg border px-3 py-2 text-sm"
            type="button"
          >
            {color}
          </button>
        </Tooltip>
      ))}
    </div>
  ),
};
