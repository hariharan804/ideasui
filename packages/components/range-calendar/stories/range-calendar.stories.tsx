import type { Meta, StoryObj } from '@storybook/react-vite';

import { CalendarDate } from '@ideasui/date-core';

import { RangeCalendar } from '../src';

const meta: Meta<typeof RangeCalendar> = {
  title: 'Data Display/RangeCalendar',
  component: RangeCalendar,
  tags: ['autodocs'],
  args: {
    variant: 'bordered',
    size: 'md',
    visibleMonths: 2,
    pageBehavior: 'single',
  },
};

export default meta;

type Story = StoryObj<typeof RangeCalendar>;

export const Default: Story = {
  args: {
    defaultFocusedDate: '2026-12-01',
    defaultValue: {
      start: new CalendarDate(2026, 12, 10),
      end: new CalendarDate(2026, 12, 18),
    },
  },
};

export const SingleMonth: Story = {
  args: {
    visibleMonths: 1,
    defaultFocusedDate: '2026-12-01',
  },
};

export const VisiblePaging: Story = {
  args: {
    visibleMonths: 2,
    pageBehavior: 'visible',
    defaultFocusedDate: '2026-12-01',
  },
};
