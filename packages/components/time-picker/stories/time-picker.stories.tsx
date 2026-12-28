import type { Meta, StoryObj } from '@storybook/react-vite';

import { TimePicker } from '../src';

const meta: Meta<typeof TimePicker> = {
  title: 'Forms/TimePicker',
  component: TimePicker,
  args: {
    label: 'Meeting time',
    description: 'Choose a time slot for the sync.',
  },
};

export default meta;

type Story = StoryObj<typeof TimePicker>;

export const Default: Story = {};

export const TwentyFourHour: Story = {
  args: {
    hourCycle: 24,
    showSeconds: true,
    showPresets: true,
    defaultValue: '14:30:00',
  },
};

export const Invalid: Story = {
  args: {
    isRequired: true,
    isInvalid: true,
    errorMessage: 'Please select a valid time.',
  },
};
