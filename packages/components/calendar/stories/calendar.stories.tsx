import type { Meta, StoryObj } from '@storybook/react-vite';

import { Calendar } from '../src';

const meta: Meta<typeof Calendar> = {
  title: 'Data Display/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  args: {
    variant: 'bordered',
    size: 'md',
    showTodayButton: true,
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Default: Story = {};

export const WithEvents: Story = {
  args: {
    defaultValue: '2026-12-12',
    showViewSwitcher: true,
    events: [
      { id: '1', date: '2026-12-05', title: 'Design critique', color: 'primary', meta: '10:30 AM' },
      { id: '2', date: '2026-12-12', title: 'Release cut', color: 'success', meta: '2:00 PM' },
      { id: '3', date: '2026-12-18', title: 'Team retro', color: 'warning', meta: '4:00 PM' },
    ],
  },
};

export const WeekNumbers: Story = {
  args: {
    showWeekNumbers: true,
    defaultFocusedDate: '2026-12-15',
  },
};
