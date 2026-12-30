import type { Meta, StoryObj } from '@storybook/react-vite';

import { TimeClock } from '../src';

const meta: Meta<typeof TimeClock> = {
  title: 'Forms/TimeClock',
  component: TimeClock,
  tags: ['autodocs'],
  args: {
    defaultValue: '09:30',
    hourCycle: 12,
    minuteStep: 5,
    variant: 'bordered',
    size: 'md',
  },
};

export default meta;

type Story = StoryObj<typeof TimeClock>;

export const Default: Story = {};

export const TwentyFourHour: Story = {
  args: {
    hourCycle: 24,
    defaultValue: '14:30',
  },
};

export const BusinessHours: Story = {
  args: {
    hourCycle: 24,
    minTime: '09:00',
    maxTime: '18:00',
    defaultValue: '10:00',
    showNowButton: true,
  },
};
