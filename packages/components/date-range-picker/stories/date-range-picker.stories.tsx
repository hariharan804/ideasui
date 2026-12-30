import type { Meta, StoryObj } from '@storybook/react-vite';

import { DateRangePicker } from '../src';

const meta: Meta<typeof DateRangePicker> = {
  title: 'Forms/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  args: {
    label: 'Date range',
    variant: 'outline',
    size: 'md',
    visibleMonths: 2,
  },
};

export default meta;

type Story = StoryObj<typeof DateRangePicker>;

export const Default: Story = {
  args: {
    defaultFocusedDate: '2026-12-01',
    description: 'Select check-in and check-out dates.',
  },
};

export const WithPresets: Story = {
  args: {
    showPresets: true,
    defaultFocusedDate: '2026-12-01',
  },
};

export const ApplyCancel: Story = {
  args: {
    showApplyButton: true,
    showPresets: true,
    defaultFocusedDate: '2026-12-01',
  },
};
