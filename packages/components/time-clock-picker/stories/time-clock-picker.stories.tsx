import type { Meta, StoryObj } from '@storybook/react-vite';

import { TimeClockPicker } from '../src';

const meta: Meta<typeof TimeClockPicker> = {
  title: 'Forms/TimeClockPicker',
  component: TimeClockPicker,
  tags: ['autodocs'],
  args: {
    label: 'Alarm time',
    variant: 'outline',
    size: 'md',
    hourCycle: 12,
  },
};

export default meta;

type Story = StoryObj<typeof TimeClockPicker>;

export const Default: Story = {
  args: {
    defaultValue: '09:30',
    description: 'Click to open the analog clock face popover.',
  },
};

export const TwentyFourHour: Story = {
  args: {
    hourCycle: 24,
    defaultValue: '14:30',
  },
};

export const ApplyCancel: Story = {
  args: {
    showApplyButton: true,
    showNowButton: true,
    defaultValue: '09:00',
  },
};
