import type { Meta, StoryObj } from '@storybook/react-vite';

import { Stepper } from '../src';

const STEPS = [
  { id: 'account', title: 'Account', description: 'Create credentials' },
  { id: 'workspace', title: 'Workspace', description: 'Configure team' },
  { id: 'billing', title: 'Billing', description: 'Select plan' },
  { id: 'launch', title: 'Launch', description: 'Ready to ship' },
];

const meta: Meta<typeof Stepper> = {
  title: 'Navigation/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: {
    steps: STEPS,
    activeStep: 1,
    orientation: 'horizontal',
    variant: 'default',
    size: 'md',
    color: 'primary',
    isClickable: true,
    isLinear: false,
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'solid', 'bar', 'dots'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'danger', 'info'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const Default: Story = {};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    activeStep: 2,
  },
};

export const BarVariant: Story = {
  args: {
    variant: 'bar',
    activeStep: 2,
    color: 'success',
  },
};
