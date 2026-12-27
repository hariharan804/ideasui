import type { Meta, StoryObj } from '@storybook/react-vite';

import { Pagination } from '../src';

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  args: {
    total: 12,
    defaultPage: 1,
    showControls: true,
    showEdges: false,
  },
};

export const Compact: Story = {
  args: {
    total: 12,
    defaultPage: 4,
    isCompact: true,
    showEdges: true,
  },
};
