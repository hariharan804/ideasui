import type { Meta, StoryObj } from '@storybook/react-vite';

import { DatePicker } from '../src';

const meta: Meta<typeof DatePicker> = {
  title: 'Forms/DatePicker',
  component: DatePicker,
  args: {
    label: 'Departure date',
    description: 'Select your preferred travel date.',
  },
};

export default meta;

type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {};

export const WithPresets: Story = {
  args: {
    showPresets: true,
    defaultValue: '2026-12-28',
  },
};

export const Invalid: Story = {
  args: {
    isRequired: true,
    isInvalid: true,
    errorMessage: 'Please select a valid date.',
  },
};
