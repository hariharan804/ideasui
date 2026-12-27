import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from 'react-aria-components';

import { Drawer } from '../src';

const meta: Meta<typeof Drawer> = {
  title: 'Overlays/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: {
    placement: 'end',
    size: 'md',
    backdrop: 'blur',
    showCloseButton: true,
    isDismissable: true,
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['start', 'end', 'top', 'bottom'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
    },
    backdrop: {
      control: 'select',
      options: ['opaque', 'blur', 'transparent'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  render: (args) => (
    <Drawer {...args}>
      <Drawer.Trigger>
        <Button className="bg-primary text-on-primary cursor-pointer rounded-lg px-4 py-2 text-sm font-medium">
          Open Drawer
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Filter Results</Drawer.Title>
          <Drawer.Description>Narrow results by status, team, and region.</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <p className="text-content-secondary text-sm">
            Slide-over panels keep users oriented to the page behind them while editing details or
            applying filters.
          </p>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.CloseButton
            aria-label="Cancel"
            className="border-border-base w-auto border px-3 text-xs font-medium"
          >
            Close
          </Drawer.CloseButton>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  ),
};
